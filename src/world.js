import * as T from "three";
import { coin as makeCoin, districts, letter, tone } from "./models.js";

const clamp = T.MathUtils.clamp,
  mix = T.MathUtils.lerp,
  smooth = T.MathUtils.smoothstep;
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const canvas = document.querySelector("#world");
const hero = document.querySelector("#hero");
const stops = [...document.querySelectorAll("[data-stop]")];
const FOV = 24,
  GAP = 24,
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
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.clippingPlanes = [new T.Plane(new T.Vector3(0, 1, 0), 0)];
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(FOV, 1, 1, 220);
  scene.add(new T.HemisphereLight(0xffffff, tone("lift"), 1.75));
  const sun = new T.DirectionalLight(0xffffff, 2.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 3;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);

  // The ground is the page colour itself; only shadows are drawn on it.
  const ground = new T.Mesh(
    new T.PlaneGeometry(2000, 2000).rotateX(-Math.PI / 2),
    new T.ShadowMaterial({ color: tone("shade"), opacity: 0.62 }),
  );
  ground.receiveShadow = true;
  scene.add(ground);

  // One district per stop after the hero, strung along the road.
  const towns = stops.map((el, i) => {
    if (!i) return null;
    const town = districts[el.dataset.stop]();
    town.root.position.x = i * GAP;
    town.build(0);
    scene.add(town.root);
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
    const strip = new T.Mesh(geo, new T.MeshBasicMaterial({ color: tone("road"), side: T.DoubleSide }));
    strip.renderOrder = -1;
    ground.position.y = 0.012;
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
    ratio = Math.min(devicePixelRatio, 1.75),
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
    });
    renderer.render(scene, camera);
    if (canvas.dataset.ready !== "true") {
      canvas.dataset.ready = "true";
      document.documentElement.classList.add("world-on");
    }
    // Trade sharpness for smoothness on slower graphics.
    slow = raw > 0.026 && raw < 0.2 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow > 40 && ratio > 1) {
      ratio = Math.max(1, ratio - 0.35);
      slow = 0;
      resize();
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
  resize();
  onScroll();
}

if (canvas) {
  try {
    start();
  } catch (error) {
    document.documentElement.classList.add("no-world");
    console.warn("3D unavailable", error);
  }
}
