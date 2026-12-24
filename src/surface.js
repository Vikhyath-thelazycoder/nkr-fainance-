import * as T from "three";

// ---- Colour: ACES and the grade run on the GPU; this is the same maths in
// JS, run backwards, so a palette colour still arrives on screen as itself.
const LUMA = [0.2126, 0.7152, 0.0722];
const GRADE = { saturation: 1.12, shadow: [-0.004, 0.0, 0.016] };
const dot = (m, c) => m.map((r) => r[0] * c[0] + r[1] * c[1] + r[2] * c[2]);
const IN = [[0.59719, 0.35458, 0.04823], [0.076, 0.90834, 0.01566], [0.0284, 0.13383, 0.83777]];
const OUT = [[1.60475, -0.53108, -0.07367], [-0.10208, 1.10813, -0.00605], [-0.00327, -0.07276, 1.07602]];
function film(c) {
  const fit = dot(IN, c.map((v) => v / 0.6)).map((v) => (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.432951) + 0.238081));
  const a = dot(OUT, fit).map((v) => Math.min(1, Math.max(0, v)));
  const l = dot([LUMA], a)[0];
  return a.map((v, i) => Math.max(1e-4, l + (v - l) * GRADE.saturation + GRADE.shadow[i] * (1 - l) ** 3));
}
export function untone(color) {
  const goal = color.toArray();
  let x = goal.map((v) => v + 0.02);
  for (let n = 0; n < 400; n++) {
    const now = film(x);
    x = x.map((v, i) => Math.min(20, v * (goal[i] / now[i]) ** 0.6));
  }
  return new T.Color(...x);
}
export const gradeGLSL = /* glsl */ `
  vec3 grade(vec3 c) {
    float l = dot(c, vec3(${LUMA}));
    return max(mix(vec3(l), c, ${GRADE.saturation}) + vec3(${GRADE.shadow.map((v) => v.toFixed(4))}) * pow(1.0 - l, 3.0), 0.0);
  }`;

const styles = getComputedStyle(document.documentElement);
export const css = (name) => new T.Color(styles.getPropertyValue("--" + name).trim());
// Light a white surface sends back in full sun. Albedo is screen colour over this.
const FULL = 3;
export const lit = (name) => untone(css(name));
export const tone = (name) => {
  const c = lit(name).multiplyScalar(1 / FULL);
  return c.setRGB(Math.min(c.r, 0.94), Math.min(c.g, 0.94), Math.min(c.b, 0.94));
};

// ---- One tiling noise texture: normal in RG, roughness in B, height in A.
function noiseMap(size = 256) {
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const layers = [4, 8, 16, 32, 64].map((n) => ({ n, v: Float32Array.from({ length: n * n }, random) }));
  const ease = (t) => t * t * (3 - 2 * t);
  const value = ({ n, v }, x, y) => {
    const fx = (x / size) * n, fy = (y / size) * n;
    const i = Math.floor(fx), j = Math.floor(fy), a = ease(fx - i), b = ease(fy - j);
    const at = (p, q) => v[(q % n) * n + (p % n)];
    return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
  };
  const sum = (x, y, from) => {
    let total = 0, weight = 0;
    layers.slice(from).forEach((layer, k) => {
      total += value(layer, x, y) * 0.5 ** k;
      weight += 0.5 ** k;
    });
    return total / weight;
  };
  const height = new Float32Array(size * size), data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) height[y * size + x] = sum(x, y, 0);
  const h = (x, y) => height[((y + size) % size) * size + ((x + size) % size)];
  const byte = (v) => Math.max(0, Math.min(255, Math.round(v * 255)));
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++)
      data.set([
        byte(0.5 + (h(x - 1, y) - h(x + 1, y)) * 7),
        byte(0.5 + (h(x, y - 1) - h(x, y + 1)) * 7),
        byte(sum((x + 91) % size, (y + 37) % size, 2)),
        byte(h(x, y)),
      ], (y * size + x) * 4);
  const map = new T.DataTexture(data, size, size);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = 4;
  map.needsUpdate = true;
  return map;
}

// ---- Shared by every material, the ground and the fog.
export const POOLS = 11, GAP = 24;
export const shared = {
  uNoise: { value: noiseMap() },
  uTime: { value: 0 },
  // Centre and radii of the water at each stop. No radius, no water.
  uPools: { value: Array.from({ length: POOLS }, () => new T.Vector4(0, 0, 0, 0)) },
  uSun: { value: new T.Vector3(-9, 21, 7).normalize() },
};
// The shoreline, in JS for the pebbles and in GLSL for the water.
export const shore = (angle, i) => 1 + 0.05 * Math.sin(3 * angle + i) + 0.035 * Math.sin(5 * angle - 2 * i);
export const waterGLSL = /* glsl */ `
  uniform sampler2D uNoise;
  uniform float uTime;
  uniform vec3 uSun;
  uniform vec4 uPools[${POOLS}];
  // 0 at the shore, 1 in the middle, below 0 on land.
  float poolAt(vec2 p) {
    int i = clamp(int(floor(p.x / ${GAP}.0 + 0.5)), 0, ${POOLS - 1});
    vec4 pool = uPools[i];
    if (pool.z < 0.01) return -1.0;
    vec2 q = (p - vec2(float(i) * ${GAP}.0 + pool.x, pool.y)) / pool.zw;
    float a = atan(q.y, q.x), n = float(i);
    return 1.0 - length(q) / (1.0 + 0.05 * sin(3.0 * a + n) + 0.035 * sin(5.0 * a - 2.0 * n));
  }
  float caustic(vec2 at, float t) {
    vec2 p = mod(at * 6.2832, 6.2832) - 250.0, i = p;
    float c = 1.0;
    for (int n = 0; n < 4; n++) {
      float k = t * (1.0 - 3.5 / float(n + 1));
      i = p + vec2(cos(k - i.x) + sin(k + i.y), sin(k - i.y) + cos(k + i.x));
      c += 1.0 / length(vec2(p.x / (sin(i.x + k) / 0.005), p.y / (cos(i.y + k) / 0.005)));
    }
    return min(pow(abs(1.17 - pow(c / 4.0, 1.4)), 8.0), 2.0);
  }`;

// Every material goes through here: PBR, plus normal and roughness maps read
// from three sides, light through thin parts, a Fresnel rim and pool caustics.
export function surface({ bump = 0.12, grain = 1.1, rough = 0.35, through = 0, rim = 0.5, glow = 0, sway = 0, ...more }) {
  const Kind = more.clearcoat ? T.MeshPhysicalMaterial : T.MeshStandardMaterial;
  const material = new Kind(more);
  const own = {
    uSkin: { value: new T.Vector4(bump, grain, rough, through) },
    uEdge: { value: new T.Vector3(rim, glow, sway) },
    uRim: { value: lit("sky").multiplyScalar(0.4) },
  };
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared, own);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>
        varying vec3 vAt; varying vec3 vFace; varying vec3 vW;
        uniform vec3 uEdge; uniform float uTime;`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>
        vAt = position; vFace = normal;
        #ifdef USE_INSTANCING
          vAt += float(gl_InstanceID) * 0.37;
          transformed.xz += uEdge.z * position.y * position.y * vec2(sin(uTime * 1.7 + vAt.x * 3.0), cos(uTime * 1.3 + vAt.x * 5.0));
        #endif`)
      .replace("#include <fog_vertex>", `
        vec4 placed = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          placed = instanceMatrix * placed;
        #endif
        vW = (modelMatrix * placed).xyz;`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>
        varying vec3 vAt; varying vec3 vFace; varying vec3 vW;
        uniform mat3 normalMatrix;
        uniform vec4 uSkin; uniform vec3 uEdge; uniform vec3 uRim;
        ${waterGLSL}
        vec4 skin(vec3 p, vec3 n) {
          vec3 w = pow(abs(n), vec3(4.0)); w /= w.x + w.y + w.z;
          vec4 a = texture2D(uNoise, p.zy), b = texture2D(uNoise, p.xz), c = texture2D(uNoise, p.xy);
          vec3 tilt = vec3(0.0, a.g - 0.5, a.r - 0.5) * w.x + vec3(b.r - 0.5, 0.0, b.g - 0.5) * w.y + vec3(c.r - 0.5, c.g - 0.5, 0.0) * w.z;
          return vec4(tilt * 2.0, a.b * w.x + b.b * w.y + c.b * w.z);
        }`)
      .replace("#include <roughnessmap_fragment>", `
        vec4 grain = skin(vAt * uSkin.y * 0.5, normalize(vFace));
        float roughnessFactor = clamp(roughness * (1.0 + (grain.w - 0.5) * 2.0 * uSkin.z), 0.05, 1.0);`)
      .replace("#include <normal_fragment_maps>", `
        normal = normalize(normal + normalMatrix * grain.xyz * uSkin.x);`)
      .replace("#include <aomap_fragment>", `
        vec3 toEye = normalize(cameraPosition - vW);
        vec3 worldN = inverseTransformDirection(normal, viewMatrix);
        // Subsurface: light wraps round the edge and shines through from behind.
        float wrap = saturate((dot(worldN, uSun) + 0.6) / 1.6) - saturate(dot(worldN, uSun));
        float behind = pow(saturate(dot(toEye, -normalize(uSun + worldN * 0.35))), 2.0) + 0.35 * saturate(-dot(worldN, uSun));
        reflectedLight.directDiffuse += diffuseColor.rgb * uSkin.w * (wrap * 1.4 + behind * 2.4);
        // Fresnel rim, stronger towards the sky.
        float edge = pow(1.0 - saturate(dot(worldN, toEye)), 3.5);
        reflectedLight.indirectSpecular += uRim * edge * uEdge.x * (0.55 + 0.45 * worldN.y);
        // Sunlight thrown back up by the water.
        if (vW.y < 3.2 && poolAt(vW.xz) > -0.12) {
          float up = exp(-vW.y * 0.75) * (1.0 - 0.75 * saturate(worldN.y));
          reflectedLight.directDiffuse += diffuseColor.rgb * up * 1.3 * caustic(vW.xz * 0.2 + vW.y * vec2(0.16, 0.21), uTime * 0.6);
        }`)
      // Alpha is free on solid objects, so it carries how much of a pixel blooms.
      .replace("#include <dithering_fragment>", `
        gl_FragColor.a = max(uEdge.y, 0.35 * smoothstep(5.0, 14.0, dot(totalSpecular, vec3(0.333))));`);
  };
  return material;
}

// ---- The ground: polished cream floor, planar reflection, and the pools.
export function floorMaterial(base, mirror, rain) {
  const material = new T.ShadowMaterial();
  material.transparent = false;
  const own = {
    uBase: { value: base },
    uGround: { value: lit("ground") },
    uShadow: { value: untone(css("ground").lerp(css("shade"), 0.5)) },
    uShallow: { value: untone(new T.Color("#7cc4ff")) },
    uDeep: { value: untone(new T.Color("#1c5cf0")) },
    uMirror: mirror.texture,
    uMirrorAt: mirror.matrix,
    uRain: { value: rain },
  };
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared, own);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vW;")
      .replace("#include <fog_vertex>", "vW = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>
        varying vec3 vW;
        uniform vec3 uBase, uGround, uShadow, uShallow, uDeep;
        uniform sampler2D uMirror; uniform mat4 uMirrorAt; uniform float uRain;
        ${waterGLSL}
        // Rings where drops land: each cell of a grid gets its own clock.
        vec2 rings(vec2 p) {
          vec2 sum = vec2(0.0);
          for (int k = 0; k < 2; k++) {
            vec2 q = p * 1.15 + float(k) * 7.31, cell = floor(q);
            float r = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5);
            float t = fract(uTime * 0.8 + r);
            vec2 d = fract(q) - 0.5 - 0.2 * vec2(cos(r * 40.0), sin(r * 40.0));
            float l = length(d), ring = l - t * 0.3;
            sum += d / max(l, 0.01) * sin(ring * 70.0) * exp(-ring * ring * 900.0) * (1.0 - t);
          }
          return sum;
        }`)
      .replace("#include <shadowmask_pars_fragment>", `
        // Sharp where things touch, wide and soft further out.
        float softShadow() {
          #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
            DirectionalLightShadow s = directionalLightShadows[0];
            float sum = 0.0;
            sum += getShadow(directionalShadowMap[0], s.shadowMapSize, 1.0, s.shadowBias, 3.0, vDirectionalShadowCoord[0]) * 0.3;
            sum += getShadow(directionalShadowMap[0], s.shadowMapSize, 1.0, s.shadowBias, 10.0, vDirectionalShadowCoord[0]) * 0.35;
            sum += getShadow(directionalShadowMap[0], s.shadowMapSize, 1.0, s.shadowBias, 24.0, vDirectionalShadowCoord[0]) * 0.35;
            return sum;
          #else
            return 1.0;
          #endif
        }`)
      .replace(/gl_FragColor = vec4\( color[^;]*;/, `
        vec2 p = vW.xz;
        vec3 toEye = normalize(cameraPosition - vW);
        float sun = softShadow(), glow = 0.0;
        vec4 at = uMirrorAt * vec4(vW, 1.0);
        vec2 seen = at.xy / at.w;
        vec4 worn = texture2D(uNoise, p * 0.13);
        vec3 c = mix(uShadow, uBase, sun);
        float gloss = (0.12 + 0.55 * pow(1.0 - toEye.y, 2.0)) * (0.65 + 0.7 * worn.b);
        vec3 image = textureLod(uMirror, seen + (worn.rg - 0.5) * 0.01, 1.6 + worn.b * 2.0).rgb;
        // Relative to the bare floor, so an empty floor stays the page colour.
        c = max(c + (image - uGround) * gloss, uShadow * 0.4);

        float d = poolAt(p);
        if (d > -0.02) {
          vec2 w = texture2D(uNoise, p * 0.09 + uTime * vec2(0.016, 0.011)).rg + texture2D(uNoise, p * 0.14 - uTime * vec2(0.012, 0.019)).rg - 1.0;
          if (abs(p.x - uRain) < 8.0) w += rings(p) * 0.9;
          vec3 n = normalize(vec3(w.x * 0.3, 1.0, w.y * 0.3));
          float deep = smoothstep(0.0, 0.5, d);
          float web = caustic(p * 0.17 + w * 0.04, uTime * 0.6);
          vec3 water = mix(uShallow, uDeep, deep * 0.85) * mix(0.5, 1.0, sun);
          water += web * (0.6 + 1.5 * sun) * mix(vec3(1.8, 2.1, 2.3), uShallow, 0.4) * smoothstep(0.0, 0.15, d);
          vec3 sky = textureLod(uMirror, seen + w * 0.035, 0.6).rgb;
          float fresnel = 0.05 + 0.95 * pow(1.0 - saturate(dot(n, toEye)), 3.0);
          water = mix(water, sky, clamp(fresnel * 0.6, 0.0, 0.5));
          float glint = pow(saturate(dot(normalize(vec3(w.x, 1.0, w.y)), normalize(toEye + uSun))), 700.0) * sun;
          water += glint * 14.0;
          float foam = smoothstep(0.045, 0.0, abs(d - 0.02 - 0.02 * sin(uTime * 0.9 + worn.a * 9.0))) * (0.5 + worn.b * 0.6);
          water = mix(water, vec3(3.4), foam * 0.6);
          float wet = smoothstep(-0.006, 0.006, d);
          c = mix(c, water, wet);
          glow = wet * min(glint * 0.8 + web * sun * 0.07, 0.8);
        }
        gl_FragColor = vec4(c, glow);`)
      .replace("#include <premultiplied_alpha_fragment>", "");
  };
  return material;
}

// Procedural sky and softboxes that every glossy surface reflects.
export function skylight(renderer) {
  const room = new T.Scene();
  const dome = new T.Mesh(
    new T.SphereGeometry(10, 48, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      vertexShader: "varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `varying vec3 d;
        float box(vec2 p, vec2 s) { vec2 q = smoothstep(s + 0.08, s, abs(p)); return q.x * q.y; }
        void main() {
          vec3 n = normalize(d);
          vec3 c = mix(vec3(0.75, 0.7, 0.62), vec3(0.8, 0.95, 1.35), smoothstep(-0.3, 0.7, n.y));
          if (n.y > 0.05) c += 7.0 * box(n.xz / n.y - vec2(-0.8, 0.5), vec2(0.6, 0.35));
          if (n.z > 0.05) c += 3.5 * box(n.xy / n.z - vec2(1.1, 0.7), vec2(0.16, 0.8));
          if (n.x < -0.05) c += 2.5 * box(n.zy / -n.x - vec2(0.0, 0.5), vec2(0.7, 0.12));
          gl_FragColor = vec4(c, 1.0);
        }`,
    }),
  );
  room.add(dome);
  const maker = new T.PMREMGenerator(renderer);
  const { texture } = maker.fromScene(room, 0.02);
  maker.dispose();
  return texture;
}
