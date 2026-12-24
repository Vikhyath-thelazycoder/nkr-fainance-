import * as T from "three";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";
import { GAP, POOLS, gradeGLSL, lit, shared, untone } from "./surface.js";

const vertexShader = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";
const pass = (fragmentShader, uniforms, more) =>
  new T.ShaderMaterial({ vertexShader, fragmentShader: "varying vec2 vUv;\n" + fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...more });
const LEVELS = 5;

// Scene in linear light -> occlusion and fog at half size -> bloom -> ACES -> grade.
export function makePost(renderer, sun, light) {
  const quad = new FullScreenQuad();
  const float = { type: T.HalfFloatType, depthBuffer: false };
  const view = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: light ? 2 : 4 });
  view.depthTexture = new T.DepthTexture(4, 4, T.UnsignedIntType);
  const air = new T.WebGLRenderTarget(4, 4, float),
    soft = new T.WebGLRenderTarget(4, 4, float);
  const glow = Array.from({ length: LEVELS }, () => new T.WebGLRenderTarget(4, 4, float));

  const airPass = pass(`
    uniform sampler2D uDepth, uNoise; uniform sampler2DShadow uShade;
    uniform mat4 uUnproject, uCamera, uLight; uniform vec2 uTexel; uniform float uTime, uScale;
    uniform vec4 uPools[${POOLS}];
    vec3 viewAt(vec2 uv) {
      vec4 p = uUnproject * vec4(vec3(uv, texture2D(uDepth, uv).r) * 2.0 - 1.0, 1.0);
      return p.xyz / p.w;
    }
    float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
    void main() {
      vec3 p = viewAt(vUv);
      vec3 r = viewAt(vUv + vec2(uTexel.x, 0.0)) - p, l = p - viewAt(vUv - vec2(uTexel.x, 0.0));
      vec3 u = viewAt(vUv + vec2(0.0, uTexel.y)) - p, d = p - viewAt(vUv - vec2(0.0, uTexel.y));
      vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(d.z) ? u : d));
      float turn = dither(gl_FragCoord.xy), dark = 0.0;
      // Ambient occlusion: how much nearby geometry stands above this surface.
      for (int i = 0; i < 12; i++) {
        float a = (float(i) + turn) * 2.39996, s = sqrt((float(i) + 0.5) / 12.0);
        vec3 v = viewAt(vUv + vec2(cos(a), sin(a)) * s * 0.75 * uScale / -p.z * vec2(uTexel.x / uTexel.y, 1.0)) - p;
        float far = dot(v, v);
        dark += max(0.0, dot(v, n) - 0.035) / (far + 0.06) * smoothstep(1.7, 0.5, far);
      }
      float open = clamp(1.0 - dark * 0.115, 0.0, 1.0);
      // Volumetric fog: walk the ray through the low air and ask the shadow map at each step.
      vec3 eye = uCamera[3].xyz, end = (uCamera * vec4(p, 1.0)).xyz, ray = end - eye;
      float t0 = clamp((4.6 - eye.y) / min(ray.y, -0.001), 0.0, 1.0);
      float mist = 0.0, bright = 0.0, stride = length(ray) * (1.0 - t0) / 10.0;
      for (int i = 0; i < 10; i++) {
        vec3 q = eye + ray * mix(t0, 1.0, (float(i) + turn) / 10.0);
        int k = clamp(int(floor(q.x / ${GAP}.0 + 0.5)), 0, ${POOLS - 1});
        vec4 pool = uPools[k];
        if (pool.z < 0.01) continue;
        vec2 e = (q.xz - vec2(float(k) * ${GAP}.0 + pool.x, pool.y)) / (pool.zw * 1.25);
        float wisps = texture2D(uNoise, q.xz * 0.05 + vec2(uTime * 0.008, q.y * 0.05)).a * texture2D(uNoise, q.zx * 0.11 - uTime * 0.006).a;
        float amount = smoothstep(1.0, 0.35, length(e)) * exp(-max(q.y, 0.0) * 0.8) * smoothstep(0.1, 0.42, wisps) * stride * 0.024;
        vec4 s = uLight * vec4(q, 1.0);
        bright += amount * texture(uShade, vec3(s.xy / s.w, s.z / s.w - 0.002));
        mist += amount;
      }
      gl_FragColor = vec4(open, mist, bright, -p.z);
    }`, {
    uDepth: { value: view.depthTexture }, uNoise: shared.uNoise, uShade: { value: null }, uTime: shared.uTime, uPools: shared.uPools,
    uUnproject: { value: new T.Matrix4() }, uCamera: { value: new T.Matrix4() }, uLight: { value: new T.Matrix4() },
    uTexel: { value: new T.Vector2() }, uScale: { value: 1 },
  });
  // Averages the dither away without smearing across edges.
  const blurPass = pass(`
    uniform sampler2D uFrom; uniform vec2 uTexel;
    void main() {
      vec4 mid = texture2D(uFrom, vUv); vec3 sum = vec3(0.0); float all = 0.0;
      for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {
        vec4 s = texture2D(uFrom, vUv + vec2(x, y) * uTexel);
        float w = 1.0 / (0.02 + abs(s.a - mid.a)); sum += s.rgb * w; all += w;
      }
      gl_FragColor = vec4(sum / all, mid.a);
    }`, { uFrom: { value: air.texture }, uTexel: { value: new T.Vector2() } });
  const downPass = pass(`
    uniform sampler2D uFrom; uniform vec2 uTexel; uniform float uFirst;
    vec3 take(vec2 o) { vec4 s = texture2D(uFrom, vUv + o * uTexel); return uFirst > 0.5 ? min(s.rgb, vec3(16.0)) * clamp(s.a, 0.0, 1.0) : s.rgb; }
    void main() { gl_FragColor = vec4((take(vec2(-1.0)) + take(vec2(1.0)) + take(vec2(-1.0, 1.0)) + take(vec2(1.0, -1.0))) * 0.25, 1.0); }`,
    { uFrom: { value: null }, uTexel: { value: new T.Vector2() }, uFirst: { value: 0 } });
  const upPass = pass(`
    uniform sampler2D uFrom; uniform vec2 uTexel;
    void main() {
      vec3 c = texture2D(uFrom, vUv).rgb * 4.0;
      for (int i = 0; i < 4; i++) { float a = float(i) * 1.5708; vec2 o = vec2(cos(a), sin(a));
        c += texture2D(uFrom, vUv + o * uTexel).rgb * 2.0 + texture2D(uFrom, vUv + vec2(o.x - o.y, o.x + o.y) * uTexel).rgb; }
      gl_FragColor = vec4(c / 16.0, 1.0);
    }`, { uFrom: { value: null }, uTexel: { value: new T.Vector2() } },
    { blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneFactor, transparent: true });
  const lastPass = pass(`
    uniform sampler2D uView, uAir, uGlow; uniform vec3 uSunMist, uShadeMist; uniform float uRich;
    ${gradeGLSL}
    void main() {
      vec3 c = texture2D(uView, vUv).rgb;
      vec4 air = texture2D(uAir, vUv);
      if (uRich > 0.5) {
        c *= mix(vec3(0.2, 0.18, 0.36), vec3(1.0), air.r);
        float mist = 1.0 - exp(-air.g);
        c = mix(c, mix(uShadeMist, uSunMist, air.b / max(air.g, 0.0001)), mist);
      }
      c += texture2D(uGlow, vUv).rgb * 0.34;
      gl_FragColor = vec4(c, 1.0);
      #include <tonemapping_fragment>
      gl_FragColor.rgb = grade(gl_FragColor.rgb);
      #include <colorspace_fragment>
      gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
    }`, {
    uView: { value: view.texture }, uAir: { value: soft.texture }, uGlow: { value: glow[0].texture }, uRich: { value: light ? 0 : 1 },
    uSunMist: { value: untone(new T.Color("#f3f7ff")) }, uShadeMist: { value: lit("line") },
  }, { toneMapped: true });

  const run = (material, target) => {
    renderer.setRenderTarget(target);
    quad.material = material;
    quad.render(renderer);
  };
  return {
    view,
    // Slow graphics lose the fog and occlusion before they lose smoothness.
    set rich(on) { lastPass.uniforms.uRich.value = on ? 1 : 0; },
    get rich() { return lastPass.uniforms.uRich.value > 0; },
    resize(w, h) {
      view.setSize(w, h);
      const a = Math.ceil(w / 2), b = Math.ceil(h / 2);
      air.setSize(a, b);
      soft.setSize(a, b);
      airPass.uniforms.uTexel.value.set(1 / a, 1 / b);
      blurPass.uniforms.uTexel.value.set(1 / a, 1 / b);
      glow.forEach((t, i) => t.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1))));
    },
    finish(camera) {
      const auto = renderer.autoClear;
      renderer.autoClear = false;
      if (this.rich) {
        const u = airPass.uniforms;
        u.uShade.value = sun.shadow.map?.depthTexture ?? null;
        u.uLight.value.copy(sun.shadow.matrix);
        u.uUnproject.value.copy(camera.projectionMatrixInverse);
        u.uCamera.value.copy(camera.matrixWorld);
        u.uScale.value = camera.projectionMatrix.elements[5] / 2;
        run(airPass, air);
        run(blurPass, soft);
      }
      glow.forEach((target, i) => {
        const from = i ? glow[i - 1] : view;
        downPass.uniforms.uFrom.value = from.texture;
        downPass.uniforms.uTexel.value.set(1 / from.width, 1 / from.height);
        downPass.uniforms.uFirst.value = i ? 0 : 1;
        run(downPass, target);
      });
      for (let i = LEVELS - 1; i > 0; i--) {
        upPass.uniforms.uFrom.value = glow[i].texture;
        upPass.uniforms.uTexel.value.set(1 / glow[i].width, 1 / glow[i].height);
        run(upPass, glow[i - 1]);
      }
      run(lastPass, null);
      renderer.autoClear = auto;
    },
  };
}
