import * as T from "three";
import { bank, coin as makeCoin, districts, letter, pools } from "./models.js";
import { makePost } from "./post.js";
import { GAP, floorMaterial, lit, shared, skylight, untone } from "./surface.js";

const clamp = T.MathUtils.clamp,
  mix = T.MathUtils.lerp,
  smooth = T.MathUtils.smoothstep;
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const canvas = document.querySelector("#world");
const hero = document.querySelector("#hero");
const stops = [...document.querySelectorAll("[data-stop]")];
// Phones: no reflection pass, fog or occlusion, and fewer pixels. Decided once, at load.
const light = matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 600;
const FOV = 24,
  R = 0.95;

// Camera per stop: azimuth, elevation, distance, height of the subject, and
// which side of the screen it takes on a wide display (1 = right). The last
// number is where the coin parks, left or right of the subject.
const views = {
  personal: [0.42, 0.42, 23, 1.4, 1, -0.7],
  home: [-0.5, 0.48, 25, 1.5, -1, 0.6],
  business: [0.38, 0.4, 25, 2, 1, -1.7],
  invest: [-0.42, 0.42, 25, 2.2, -1, -0.6],
  deposit: [-0.3, 0.38, 29, 2, 0.74, -1.8],
  cover: [-0.3, 0.34, 27, 2.5, -1, -3.4],
  goals: [0.5, 0.62, 29, 1.2, -1, -1.9],
  sums: [0.22, 0.5, 26, 2.4, 0.12, 1.4],
  talk: [-0.35, 0.5, 25, 1.3, -1, 0.4],
  mark: [0.4, 0.3, 27, 2.4, 1, -2.4],
};

// Scroll positions between which each stop holds still.
let holds = [];
function measure() {
  holds = stops.map((el) => {
    const top = el.getBoundingClientRect().top + scrollY;
    return [top, Math.max(top, top + el.offsetHeight - innerHeight)];
  });
  const end = document.documentElement.scrollHeight - innerHeight;
  const last = holds.at(-1);
  last[0] = Math.min(last[0], end);
  last[1] = Math.max(last[0], last[1]);
}
// Whole numbers are stops; fractions are the road between them.
function position() {
  const y = scrollY;
  for (let i = 0; i < holds.length; i++) {
    const [a, b] = holds[i];
    if (y < a) {
      if (!i) return 0;
      const from = holds[i - 1][1];
      // The first and last fifth belong to the copy, so nothing crosses the words.
      return i - 1 + clamp(((y - from) / Math.max(1, a - from) - 0.2) / 0.6, 0, 1);
    }
    if (y <= b) return i;
  }
  return holds.length - 1;
}
// Copy leaves before the camera moves and arrives after it has settled.
const copies = [...document.querySelectorAll(".stop-copy")].map((el) => ({
  el,
  i: stops.indexOf(el.closest("[data-stop]")),
}));
const index = document.querySelector(".index");
function show(el, amount) {
  el.style.opacity = clamp(amount, 0, 1).toFixed(3);
  el.style.pointerEvents = amount > 0.3 ? "" : "none";
}
function fade() {
  let list = 0;
  for (const { el, i } of copies) {
    const [a, b] = holds[i];
    const away = Math.max(a - scrollY, scrollY - b, 0) / innerHeight;
    show(el, 1.4 - away * 5);
    if (stops[i].matches(".stop")) list = Math.max(list, 1.2 - away * 14);
  }
  show(index, list);
}

function start() {
  const renderer = new T.WebGLRenderer({ canvas, alpha: false, premultipliedAlpha: false, antialias: false, powerPreference: "high-performance" });
  renderer.clippingPlanes = [new T.Plane(new T.Vector3(0, 1, 0), 0)];
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  // Alpha is the bloom mask, so the empty floor clears to none.
  const scene = new T.Scene();
  function prepare() {
    renderer.setClearColor(lit("ground"), 0);
    scene.environment = skylight(renderer);
  }
  prepare();
  scene.environmentIntensity = 0.42;
  const camera = new T.PerspectiveCamera(FOV, 1, 1, 220);
  scene.add(new T.HemisphereLight(0xffffff, 0x9fb0ff, 1.1));
  const sun = new T.DirectionalLight(0xfff4e4, 6.4);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(light ? 1024 : 2048);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  // One warm lamp, carried to whichever stop is on screen.
  const lamp = new T.PointLight(0xffb052, 0, 9, 1.6);
  scene.add(sun, sun.target, lamp);
  const post = makePost(renderer, sun, light);

  // Planar reflection: the same scene from below the floor, into a small picture.
  const mirror = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, generateMipmaps: !light, minFilter: light ? T.LinearFilter : T.LinearMipmapLinearFilter });
  const below = new T.PerspectiveCamera();
  below.matrixAutoUpdate = true;
  const mirrorAt = { texture: { value: mirror.texture }, matrix: { value: new T.Matrix4() } };
  const half = new T.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
  function reflect() {
    below.position.set(camera.position.x, -camera.position.y, camera.position.z);
    below.up.set(0, -1, 0);
    below.lookAt(look.x, -look.y, look.z);
    below.updateMatrixWorld();
    below.projectionMatrix.copy(camera.projectionMatrix);
    below.projectionMatrix.elements[8] *= -1;
    below.projectionMatrixInverse.copy(below.projectionMatrix).invert();
    mirrorAt.matrix.value.copy(half).multiply(below.projectionMatrix).multiply(below.matrixWorldInverse);
    for (const o of flat) o.visible = false;
    renderer.setRenderTarget(mirror);
    renderer.clear();
    renderer.render(scene, below);
    for (const o of flat) o.visible = true;
  }

  const rainAt = stops.findIndex((el) => el.dataset.stop === "cover") * GAP;
  const ground = new T.Mesh(
    new T.PlaneGeometry(2000, 2000).rotateX(-Math.PI / 2),
    floorMaterial(lit("ground"), mirrorAt, rainAt),
  );
  ground.receiveShadow = true;
  scene.add(ground);
  const flat = [ground]; // what the mirror leaves out

  // One district per stop after the hero, strung along the road.
  const towns = stops.map((el, i) => {
    if (!i) return null;
    const town = districts[el.dataset.stop]();
    town.root.position.x = i * GAP;
    town.build(0);
    scene.add(town.root);
    const pool = pools[el.dataset.stop];
    if (pool) {
      town.pool = pool;
      shared.uPools.value[i].set(...pool);
      town.bank = bank(shared.uPools.value[i], i);
      town.bank.position.x = i * GAP;
      scene.add(town.bank);
    }
    if (town.lamp) town.root.localToWorld(town.lampAt = new T.Vector3(...town.lamp));
    return town;
  });
  const last = stops.length - 1;

  const road = new T.CatmullRomCurve3(
    Array.from({ length: last * 2 + 5 }, (_, k) => {
      const i = k / 2 - 1;
      const rest = Number.isInteger(i);
      return new T.Vector3(i * GAP, 0, i <= 0 ? 7.2 - i * 6 : rest ? 4 : (Math.floor(i) % 2 ? -1 : 1) * 2.6 + 3);
    }),
    false,
    "centripetal",
  );
  road.arcLengthDivisions = 2000;
  const length = road.getLength();
  const parkAt = (i) => i * GAP + (views[stops[i].dataset.stop]?.[5] ?? 0);
  // Arc length at each stop, found once.
  const marks = Array.from({ length: last + 1 }, (_, i) => {
    let lo = 0,
      hi = 1;
    for (let n = 0; n < 24; n++) {
      const mid = (lo + hi) / 2;
      if (road.getPointAt(mid).x < parkAt(i)) lo = mid;
      else hi = mid;
    }
    return lo;
  });
  // Whole turns between stops, so the rupee is upright whenever the coin rests.
  const rolls = marks.map((u) => Math.round(((u - marks[0]) * length) / R / (2 * Math.PI)) * 2 * Math.PI);
  {
    const n = 900,
      pos = [],
      index = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      const p = road.getPointAt(u),
        d = road.getTangentAt(u);
      for (const s of [-0.55, 0.55]) pos.push(p.x - d.z * s, 0.006, p.z + d.x * s);
      if (i < n) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geo.setIndex(index);
    geo.computeVertexNormals();
    const strip = new T.Mesh(geo, floorMaterial(lit("road"), mirrorAt, rainAt));
    strip.material.side = T.DoubleSide;
    strip.receiveShadow = true;
    strip.position.y = 0.006;
    flat.push(strip);
    scene.add(strip);
  }

  // The headline. The O of MOVE is the coin.
  const word = new T.Group();
  scene.add(word);
  const letters = [..."MAKEMONEYMVE"].map((c) => {
    const mesh = letter(c);
    word.add(mesh);
    return mesh;
  });
  const slot = new T.Vector3();
  let slotSize = 2.5,
    wide = true,
    wordWidth = 1,
    wordDepth = 1,
    wordZ = 0;
  function setType() {
    const rows = wide
      ? [[[0, 1, 2, 3, null, 4, 5, 6, 7, 8], 3.4, 3.4], [[9, "coin", 10, 11], 5.9, 5.9]]
      : [[[0, 1, 2, 3], 4.05, 4.4], [[4, 5, 6, 7, 8], 3.25, 4.4], [[9, "coin", 10, 11], 3, 4.4]];
    let z = 0;
    wordWidth = 0;
    rows.forEach(([row, sx, sz]) => {
      let x = 0;
      for (const item of row) {
        if (item === null) x += 0.26 * sx;
        else if (item === "coin") {
          slotSize = sz / 2;
          slot.set(x + slotSize + 0.06, 0.13 * slotSize, z + sz / 2);
          x += sz + 0.16;
        } else {
          const m = letters[item],
            w = m.userData.w * sx;
          m.scale.set(sx, 3, sz);
          m.position.set(x + w / 2, 0, z + sz / 2);
          x += w;
        }
      }
      wordWidth = Math.max(wordWidth, x);
      z += sz + 0.42;
    });
    wordDepth = z - 0.42;
    wordZ = 5 - wordDepth;
    word.position.set(-wordWidth / 2, 0, wordZ);
    slot.add(word.position);
  }

  const coin = makeCoin();
  coin.rotation.order = "YXZ";
  scene.add(coin);

  // Gold dust: motes drifting in the air, and sparks thrown off the rolling coin.
  const dust = (count, fill) => {
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.BufferAttribute(new Float32Array(count * 3), 3));
    geo.setAttribute("life", new T.BufferAttribute(new Float32Array(count), 1));
    for (let i = 0; i < count; i++) fill?.(geo.attributes, i);
    const points = new T.Points(geo, new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uTime: shared.uTime, uAround: { value: new T.Vector3() }, uSize: { value: 1 }, uDrift: { value: fill ? 1 : 0 }, uColor: { value: untone(new T.Color("#ffbe2e")) } },
      vertexShader: `attribute float life; uniform float uTime, uSize, uDrift; uniform vec3 uAround; varying float vLife;
        void main() {
          vec3 p = position; vLife = life;
          if (uDrift > 0.5) {
            vec3 box = vec3(26.0, 7.0, 15.0);
            p = p * box + vec3(sin(uTime * 0.2 + life * 40.0) * 0.6 + uTime * 0.12, uTime * (0.08 + life * 0.12), sin(uTime * 0.27 + life * 90.0) * 0.5);
            p = mod(p - uAround, box) - box * 0.5 + uAround; p.y = mod(p.y, 7.0);
            vLife = (0.35 + 0.65 * abs(sin(uTime * (0.5 + life) + life * 50.0))) * smoothstep(0.0, 0.8, p.y) * smoothstep(7.0, 5.0, p.y);
          }
          vec4 m = viewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * m;
          gl_PointSize = vLife > 0.01 ? uSize * (0.035 + 0.05 * fract(life * 7.0 + position.x)) / -m.z : 0.0;
        }`,
      fragmentShader: `uniform vec3 uColor; varying float vLife;
        void main() { float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(uColor, smoothstep(1.0, 0.3, d) * min(vLife, 1.0)); }`,
    }));
    points.frustumCulled = false;
    flat.push(points);
    scene.add(points);
    return points;
  };
  let seed = 11;
  const chance = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const motes = dust(150, ({ position, life }, i) => {
    position.setXYZ(i, chance(), chance(), chance());
    life.setX(i, chance());
  });
  const sparks = dust(90),
    flying = Array.from({ length: 90 }, () => ({ left: 0, at: new T.Vector3(), go: new T.Vector3() })),
    coinWas = new T.Vector3();
  let nextSpark = 0;
  function throwSparks(dt) {
    const moved = Math.min(coin.position.distanceTo(coinWas), 1);
    if (dt && s > 0.02)
      for (let n = Math.min(4, Math.floor(moved * 14 + chance())); n > 0; n--) {
        const spark = flying[nextSpark++ % flying.length];
        spark.left = 1;
        spark.at.copy(coin.position).add(new T.Vector3((chance() - 0.5) * 0.8, -coin.scale.x * 0.9, (chance() - 0.5) * 0.5));
        spark.go.set((chance() - 0.5) * 2, 1.2 + chance() * 2.6, (chance() - 0.5) * 2);
      }
    coinWas.copy(coin.position);
    const { position, life } = sparks.geometry.attributes;
    flying.forEach((spark, i) => {
      spark.left = Math.max(0, spark.left - dt * 1.1);
      spark.go.y -= dt * 5;
      spark.at.addScaledVector(spark.go, dt);
      if (spark.at.y < 0.05) spark.go.y = Math.abs(spark.go.y) * 0.4;
      position.setXYZ(i, spark.at.x, Math.max(0.05, spark.at.y), spark.at.z);
      life.setX(i, spark.left);
    });
    position.needsUpdate = life.needsUpdate = true;
  }

  // Camera targets
  const shot = (i, narrow) => {
    if (!i) {
      const aspect = camera.aspect,
        el = wide ? 1.02 : 1.08;
      const tan = Math.tan(T.MathUtils.degToRad(FOV / 2)) * 2;
      const across = wordWidth / (0.9 * tan * aspect);
      const tall = (wordDepth * Math.sin(el)) / ((innerHeight < 500 ? 0.5 : wide ? 0.63 : 0.6) * tan);
      const off = wide ? 0.12 : 0.17;
      return { x: 0, y: 0, z: wordZ + wordDepth / 2, az: 0, el, dist: Math.max(across, tall) + 1.5, sx: 0, sy: off };
    }
    const [az, el, dist, y, side] = views[stops[i].dataset.stop];
    return narrow
      ? { x: i * GAP - (stops[i].dataset.stop === "goals" ? 0 : Math.max(0, az) * 1.3), y, z: 0.8, az: az * 0.8, el, dist: dist * Math.max(1.42, 0.7 / camera.aspect) * (stops[i].dataset.stop === "invest" ? 1.1 : 1), sx: stops[i].dataset.stop === "sums" && camera.aspect > 0.6 ? 0.22 : 0, sy: { sums: 0.1, goals: 0.17, talk: 0.02, invest: 0.35 }[stops[i].dataset.stop] ?? 0.42 }
      : { x: i * GAP, y, z: 0.8, az, el, dist: dist * Math.max(1, 1.45 / camera.aspect), sx: side * 0.44, sy: stops[i].dataset.stop === "talk" ? -0.16 : -0.02 };
  };

  let s = 0,
    target = 0,
    drift = 0,
    spin = 0,
    spinTo = 0,
    hop = 0,
    time = 0,
    intro = calm.matches ? 1 : 0,
    last_ = performance.now(),
    raf = 0,
    ratio = Math.min(devicePixelRatio, light ? 1.5 : 1.75),
    slow = 0,
    hovered = null;
  const pointer = new T.Vector2(),
    sway = new T.Vector2();

  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    const [pw, ph] = [Math.floor(w * ratio), Math.floor(h * ratio)];
    post.resize(pw, ph);
    if (light) {
      // A mirror of the bare floor: polished surfaces then show the plain page colour.
      // It has no mipmaps, because clear() would leave them black.
      renderer.setRenderTarget(mirror);
      renderer.clear();
    } else mirror.setSize(pw >> 1, ph >> 1);
    motes.material.uniforms.uSize.value = sparks.material.uniforms.uSize.value = (ph / 2) / Math.tan(T.MathUtils.degToRad(FOV / 2));
    camera.aspect = w / h;
    wide = !matchMedia("(max-width: 900px) and (max-aspect-ratio: 1/1)").matches;
    setType();
    measure();
    wake();
  }

  const up = new T.Vector3(),
    look = new T.Vector3();
  function placeCamera(i, f) {
    const a = shot(i, !wide),
      b = shot(Math.min(i + 1, last), !wide);
    const k = smooth(f, 0, 1),
      arc = Math.sin(k * Math.PI);
    const v = (key) => mix(a[key], b[key], k);
    const az = v("az") + drift + sway.x * 0.07,
      el = v("el") + arc * 0.1 - sway.y * 0.035,
      dist = v("dist") * (1 + arc * 0.12);
    look.set(v("x"), v("y"), v("z"));
    up.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    camera.position.copy(look).addScaledVector(up, dist);
    camera.lookAt(look);
    camera.updateProjectionMatrix();
    // Shift the lens, so the subject moves aside without changing perspective.
    camera.projectionMatrix.elements[8] = -v("sx") * (1 - arc * 0.45);
    camera.projectionMatrix.elements[9] = -v("sy");
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    const reach = mix(i ? 9.5 : 14, 9.5, k);
    const cam = sun.shadow.camera;
    if (Math.abs(cam.right - reach) > 0.05) {
      cam.left = cam.bottom = -reach;
      cam.right = cam.top = reach;
      cam.near = 1;
      cam.far = 60;
      cam.updateProjectionMatrix();
    }
    sun.target.position.copy(look);
    sun.position.set(look.x - 9, 21, look.z + 7);
  }

  const point = new T.Vector3(),
    tangent = new T.Vector3();
  function placeCoin() {
    const i = Math.min(Math.floor(s), last - 1),
      k = smooth(s - i, 0, 1);
    const u = mix(marks[i], marks[i + 1], k);
    road.getPointAt(u, point);
    road.getTangentAt(u, tangent);
    const angle = mix(rolls[i], rolls[i + 1], k);
    const rise = smooth(s, 0.02, 0.4);
    const size = mix(slotSize, R, smooth(s, 0.05, 0.7));
    const yaw = Math.atan2(-tangent.z, tangent.x);
    const settled = 1 - smooth(Math.abs(s - Math.round(s)), 0, 0.2);
    const facing = s > 0.5 ? views[stops[Math.round(s)].dataset.stop][0] * 0.7 : 0;
    coin.scale.setScalar(size);
    coin.position.set(
      mix(slot.x, point.x, rise),
      mix(slot.y, size * 0.985, rise) + Math.sin(rise * Math.PI) * 1.6 + hop,
      mix(slot.z, point.z, rise),
    );
    // Flat in its slot, then upright and rolling, then turned to face us.
    coin.rotation.set(
      mix(-Math.PI / 2, -0.16, rise) + spin,
      mix(0, yaw + settled * facing, rise),
      -angle * rise,
    );
  }

  function draw(now) {
    raf = 0;
    const raw = (now - last_) / 1000,
      dt = Math.min(raw, 0.05);
    last_ = now;
    const still = calm.matches;
    if (!still) time += dt;
    const ease = still ? 1 : 1 - Math.exp(-dt * 7);
    target = position();
    if (still) s = Math.round(target);
    else {
      // A menu jump should not drag the camera through the whole town.
      if (Math.abs(target - s) > 1.6) s = target - Math.sign(target - s) * 0.85;
      s += (target - s) * ease;
      if (Math.abs(target - s) < 0.0004) s = target;
    }
    const near = Math.round(s),
      [a, b] = holds[near];
    const inHold = b > a ? clamp((scrollY - a) / (b - a), 0, 1) - 0.5 : 0;
    drift = still || !near ? 0 : mix(drift, inHold * 0.34, ease);
    sway.lerp(pointer, still ? 0 : ease * 0.5);
    if (!still) intro = Math.min(1, intro + dt / 1.15);

    const i = Math.min(Math.floor(s), last);
    placeCamera(i, s - i);
    const left = spinTo - spin;
    spin += left * (still ? 1 : Math.min(1, dt * 5.5));
    hop = still ? 0 : Math.abs(Math.sin(clamp(left / Math.PI, -1, 1) * Math.PI)) * 2.4;
    placeCoin();

    word.visible = s < 0.98;
    if (word.visible)
      letters.forEach((m, n) => {
        const grown = 1 - (1 - clamp(intro * 1.9 - n * 0.075, 0, 1)) ** 3;
        const sunk = smooth(s, 0.35 + n * 0.02, 0.7 + n * 0.02);
        m.userData.lift = mix(m.userData.lift || 0, hovered === m ? 1.1 : 0, ease);
        m.scale.y = Math.max(0.02, 3 * grown * (1 - sunk) + m.userData.lift * 3);
        m.visible = sunk < 0.999;
      });
    towns.forEach((town, n) => {
      if (!town) return;
      const p = clamp(1.42 - Math.abs(s - n) * 1.75, 0, 1);
      town.build(p);
      if (p > 0) town.tick(time, p, ease);
      if (town.bank) {
        // The water spreads as the town goes up, and its stones move with the shore.
        const wet = smooth(p, 0, 0.6),
          [x, z, across, deep] = town.pool;
        shared.uPools.value[n].set(x, z, across * wet, deep * wet);
        town.bank.visible = wet > 0.01;
        town.bank.scale.setScalar(Math.max(wet, 0.001));
        town.bank.position.set(n * GAP + x * (1 - wet), 0, z * (1 - wet));
      }
      if (n === near) {
        if (town.lampAt) lamp.position.copy(town.lampAt);
        lamp.intensity = town.lampAt ? town.lamp[3] * p : 0;
      }
    });
    if (!near) lamp.intensity = 0;
    shared.uTime.value = time;
    motes.material.uniforms.uAround.value.copy(look);
    throwSparks(still ? 0 : dt);
    renderer.shadowMap.needsUpdate = true;
    if (!light) reflect();
    renderer.setRenderTarget(post.view);
    renderer.clear();
    renderer.render(scene, camera);
    post.finish(camera);
    if (canvas.dataset.ready !== "true") {
      canvas.dataset.ready = "true";
      document.documentElement.classList.add("world-on");
    }
    // Trade sharpness for smoothness on slower graphics.
    slow = raw > 0.026 && raw < 0.2 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 40) {
      slow = 0;
      if (ratio > 1) {
        ratio = Math.max(1, ratio - 0.35);
        resize();
      } else post.rich = false;
    }
    if (!still) wake();
  }
  let covered = false;
  function wake() {
    if (!raf && !covered && !document.hidden) raf = requestAnimationFrame(draw);
  }

  // Nothing to draw while an opaque sheet covers the whole screen.
  const sheets = document.querySelectorAll(".sheet");
  function onScroll() {
    fade();
    covered = [...sheets].some((el) => {
      const r = el.getBoundingClientRect();
      return r.top <= 0 && r.bottom >= innerHeight;
    });
    wake();
  }
  addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", () => {
    last_ = performance.now();
    wake();
  });
  new ResizeObserver(resize).observe(canvas);
  new ResizeObserver(() => {
    measure();
    onScroll();
  }).observe(document.body);
  calm.addEventListener("change", wake);

  const ray = new T.Raycaster(),
    at = new T.Vector2();
  const aim = (e) => {
    at.set((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2);
    ray.setFromCamera(at, camera);
  };
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || calm.matches) return;
    pointer.set((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    if (s > 0.2) return void (hovered = null);
    aim(e);
    hovered = ray.intersectObjects(letters, false)[0]?.object ?? null;
    hero.style.cursor = !hovered && ray.intersectObject(coin).length ? "pointer" : "";
  });
  let side = 0;
  const flip = () => {
    if (Math.abs(spinTo - spin) > 0.4) return;
    side++;
    spinTo -= Math.PI * (calm.matches ? 1 : 3);
    document.querySelector("#side").textContent = side % 2 ? "NKR side up" : "Rupee side up";
    wake();
  };
  document.querySelector("#flip").onclick = flip;
  hero.addEventListener("click", (e) => {
    if (e.target.closest("a,button") || s > 0.2) return;
    aim(e);
    if (ray.intersectObject(coin).length) flip();
  });

  const sums = towns[stops.findIndex((el) => el.dataset.stop === "sums")],
    goals = towns[stops.findIndex((el) => el.dataset.stop === "goals")];
  addEventListener("balance", ({ detail }) => {
    sums.ratio = clamp(detail.ratio, 0, 1);
    sums.amount = clamp(detail.amount, 0, 1);
    wake();
  });
  addEventListener("goal", ({ detail }) => {
    goals.choice = detail;
    wake();
  });
  canvas.addEventListener("webglcontextlost", () =>
    document.documentElement.classList.remove("world-on"),
  );
  canvas.addEventListener("webglcontextrestored", () => {
    document.documentElement.classList.add("world-on");
    prepare(); // both are lost with the context
    resize();
  });
  resize();
  onScroll();
}

if (canvas) {
  try {
    start();
  } catch (error) {
    document.documentElement.classList.replace("world-on", "no-world");
    console.warn("3D unavailable", error);
  }
}
