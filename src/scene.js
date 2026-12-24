import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const TAU = Math.PI * 2;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const mix = T.MathUtils.lerp;
const clamp = (n) => T.MathUtils.clamp(n, 0, 1);

// Studio panorama with alternating dark flags and broad softboxes.
function studio() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  [
    "#eef4ff",
    "#ffffff",
    "#647085",
    "#fafafa",
    "#101422",
    "#fdfdfd",
    "#9096a3",
    "#eef3ff",
    "#293142",
  ].forEach((color, i) => g.addColorStop(i / 8, color));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1024, 512);
  ctx.save();
  ctx.translate(512, 256);
  ctx.rotate(-0.33);
  for (let x = -600; x < 600; x += 238) {
    ctx.fillStyle = "#111625";
    ctx.fillRect(x, -350, 35, 700);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x + 40, -350, 55, 700);
  }
  ctx.restore();
  const map = new T.CanvasTexture(canvas);
  map.mapping = T.EquirectangularReflectionMapping;
  map.colorSpace = T.SRGBColorSpace;
  return map;
}
const metal = (color, roughness = 0.17, metalness = 1) =>
  new T.MeshStandardMaterial({ color, roughness, metalness });
const silver = metal(0xf5f7ff),
  dark = metal(0x525869),
  blue = metal(0x0524ef, 0.27, 0.49),
  enamel = metal(0xa8afc1, 0.39, 0.8);
const mesh = (geo, mat) => new T.Mesh(geo, mat);
function turn(profile) {
  return new T.LatheGeometry(
    profile.map(([r, z]) => new T.Vector2(r, z)),
    144,
  ).rotateX(Math.PI / 2);
}
const rim = turn([
  [0.8, -0.115],
  [0.84, -0.132],
  [0.97, -0.132],
  [0.993, -0.12],
  [1, -0.106],
  [1, -0.095],
  [0.977, -0.084],
  [0.977, 0.084],
  [1, 0.095],
  [1, 0.106],
  [0.993, 0.12],
  [0.97, 0.132],
  [0.84, 0.132],
  [0.8, 0.115],
  [0.8, -0.115],
]);
function repeat(geo, r, n) {
  return mergeGeometries(
    Array.from({ length: n }, (_, i) =>
      geo
        .clone()
        .translate(r, 0, 0)
        .rotateZ((i * TAU) / n),
    ),
  );
}
const ribs = repeat(new T.BoxGeometry(0.025, 0.021, 0.18), 0.987, 150);
const ticks = repeat(new T.BoxGeometry(0.055, 0.012, 0.006), 0.905, 120);
const face = new T.CircleGeometry(0.83, 128);
const glyph = new T.Shape();
glyph.moveTo(-0.34, 0.56);
[
  [0.39, 0.56],
  [0.31, 0.432],
  [0.115, 0.432],
  [0.175, 0.33],
  [0.39, 0.33],
  [0.31, 0.21],
  [0.185, 0.21],
].forEach((p) => glyph.lineTo(...p));
glyph.quadraticCurveTo(0.145, -0.03, -0.098, -0.057);
[
  [0.33, -0.56],
  [0.083, -0.56],
  [-0.34, -0.047],
  [-0.34, 0.047],
].forEach((p) => glyph.lineTo(...p));
glyph.quadraticCurveTo(-0.028, 0.027, 0, 0.21);
[
  [-0.39, 0.21],
  [-0.31, 0.33],
  [-0.01, 0.33],
].forEach((p) => glyph.lineTo(...p));
glyph.quadraticCurveTo(-0.045, 0.45, -0.39, 0.432);
glyph.closePath();
const sign = new T.ExtrudeGeometry(glyph, {
  depth: 0.055,
  bevelSegments: 4,
  bevelThickness: 0.016,
  bevelSize: 0.014,
});
// Convex normal field gives each minted surface a travelling highlight.
for (const geo of [sign, face, rim]) {
  const { position, normal } = geo.attributes;
  for (let i = 0; i < normal.count; i++) {
    if (normal.getZ(i) < 0.99) continue;
    const v = new T.Vector3(
      position.getX(i),
      position.getY(i),
      geo === face ? 4.5 : 1.65,
    ).normalize();
    normal.setXYZ(i, v.x, v.y, v.z);
  }
}
const ring = (r) => new T.TorusGeometry(r, 0.009, 8, 120);
const trim = mergeGeometries([ring(0.825), ring(0.968), ring(0.778)]);
function coin(cobalt, detail = true) {
  const group = new T.Group();
  group.add(mesh(rim, silver), mesh(ribs, silver));
  const side = new T.Group();
  const disk = mesh(face, cobalt ? blue : enamel);
  disk.position.z = 0.114;
  const logo = mesh(sign, cobalt ? silver : blue);
  logo.position.z = 0.131;
  const edge = mesh(trim, silver);
  edge.position.z = 0.125;
  const cuts = mesh(ticks, dark);
  cuts.position.z = 0.132;
  side.add(disk, logo, edge, cuts);
  group.add(side);
  if (detail) {
    const reverse = side.clone();
    reverse.rotation.y = Math.PI;
    group.add(reverse);
  }
  return group;
}
function start(canvas, hero) {
  if (!canvas) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene();
  scene.environment = studio();
  scene.environmentIntensity = 0.88;
  const key = new T.DirectionalLight(0xfffcf9, 2.35);
  key.position.set(-3, 5, 4);
  scene.add(key);
  if (hero && !reduced.matches)
    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      key.position.x = ((e.clientX - rect.left) / rect.width - 0.5) * 9;
      key.position.y = 5 - ((e.clientY - rect.top) / rect.height) * 6;
    });
  const fill = new T.DirectionalLight(0xb9d6ff, 1.5);
  fill.position.set(4, -1, 2);
  scene.add(fill);
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 30);
  camera.position.z = 8;
  const coins = Array.from({ length: hero ? 3 : 11 }, (_, i) =>
    coin(hero ? i !== 1 : true, hero),
  );
  scene.add(...coins);
  let active = false,
    raf = 0,
    last = 0,
    t = 0,
    angle = 0,
    velocity = 0,
    drag = null,
    scroll = 0;
  let amount = 0.46,
    ratio = 0.5,
    height = amount;
  function draw(now) {
    raf = 0;
    if (!active) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!reduced.matches) t += dt;
    const ease = reduced.matches ? 1 : 1 - Math.exp(-dt * 9);
    if (hero) {
      if (reduced.matches) scroll = 0;
      else
        scroll +=
          (clamp((window.scrollY - 25) / (canvas.clientHeight * 0.67)) -
            scroll) *
          ease;
      if (drag === null && !reduced.matches) {
        angle += velocity * dt;
        velocity *= Math.exp(-dt * 4);
      }
      const target = Math.round(angle / TAU) * TAU;
      if (drag === null && !reduced.matches)
        angle += (target - angle) * ease * 0.35;
      coins.forEach((obj, i) => {
        const orbit = t * 0.51 + i * 2.6;
        const x =
          [0, 0.656, -0.665][i] + Math.sin(orbit) * [0.017, 0.07, 0.074][i];
        const y =
          [0, 0.67, -0.645][i] + Math.cos(orbit) * [0.035, 0.065, 0.076][i];
        obj.position.set(
          mix(x, 0, scroll),
          mix(y, (i - 1) * 0.18, scroll),
          mix([0, -0.52, 0.63][i], (i - 1) * 0.1, scroll),
        );
        obj.scale.setScalar(mix([0.744, 0.243, 0.26][i], 0.59, scroll));
        obj.rotation.set(
          mix([-0.32, -0.73, 0.57][i] + 0.08 * Math.sin(orbit), -1.08, scroll),
          mix(
            [-0.67, 0.8, 0.75][i] + 0.12 * Math.cos(orbit) + angle,
            0,
            scroll,
          ),
          mix([-0.19, 0.32, 0.13][i] + 0.1 * Math.sin(orbit), 0, scroll),
          "ZXY",
        );
      });
    } else {
      height += (amount - height) * ease;
      const count = 3 + height * 8;
      const visible = Math.ceil(count);
      coins.forEach((obj, i) => {
        obj.visible = i < visible;
        if (!obj.visible) return;
        const fraction = clamp(count - i);
        obj.scale.set(0.496, 0.496, 0.496 * fraction);
        obj.rotation.set(-1.12, 0, 0.16 * Math.sin(t * 0.45) + i * 0.034);
        obj.position.set(
          0,
          (i + 0.5 * fraction - count / 2) * 0.132,
          i * 0.072,
        );
        const disk = obj.children[2].children[0],
          logo = obj.children[2].children[1];
        const isBlue = i >= Math.round(count * ratio);
        obj.children[0].material = isBlue ? blue : silver;
        obj.children[1].material = isBlue ? blue : silver;
        disk.material = isBlue ? blue : enamel;
        logo.material = isBlue ? silver : blue;
      });
    }
    renderer.render(scene, camera);
    if (canvas.dataset.ready !== "true") canvas.dataset.ready = "true";
    if (!reduced.matches) request();
  }
  function request() {
    if (!raf && active) raf = requestAnimationFrame(draw);
  }
  if (hero) {
    canvas.addEventListener("keydown", (event) => {
      if (!["ArrowRight", "ArrowLeft"].includes(event.key)) return;
      event.preventDefault();
      const sign = event.key === "ArrowRight" ? 1 : -1;
      angle += sign * (reduced.matches ? Math.PI / 8 : 0.5);
      velocity = sign * 12;
      request();
    });
    canvas.style.touchAction = "pan-y";
    canvas.addEventListener("pointerdown", (e) => {
      canvas.setPointerCapture(e.pointerId);
      drag = e.clientX;
      velocity = 0;
    });
    canvas.addEventListener("pointermove", (e) => {
      if (drag === null) return;
      const delta = ((e.clientX - drag) * TAU) / canvas.clientWidth;
      angle += delta;
      velocity = T.MathUtils.clamp(delta * 60, -14, 14);
      drag = e.clientX;
      request();
    });
    canvas.addEventListener("lostpointercapture", () => {
      drag = null;
      velocity = reduced.matches ? 0 : velocity;
      request();
    });
  } else
    window.addEventListener("balance", ({ detail }) => {
      amount = clamp(detail.amount);
      ratio = clamp(detail.ratio);
      request();
    });
  new ResizeObserver(() => {
    const size = Math.min(
      1300,
      Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio)),
    );
    if (size > 0) renderer.setSize(size, size, false);
    request();
  }).observe(canvas);
  new IntersectionObserver(([item]) => {
    active = item.isIntersecting;
    request();
  }).observe(canvas);
  reduced.addEventListener("change", request);
}
for (const id of ["coins", "stack"]) {
  try {
    start(document.getElementById(id), id === "coins");
  } catch (error) {
    document.body.classList.add(id === "coins" ? "no-webgl" : "no-stack");
    console.warn("3D unavailable", error);
  }
}

// A shared stage moves between the service directory and its navigation preview.
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
function serviceStage(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1.55, 1.55, 1.55, -1.55, 0.01, 30);
  camera.position.z = 8;
  scene.environment = studio();
  const light = new T.DirectionalLight(0xffffff, 2.3);
  light.position.set(-2, 4, 6);
  scene.add(light);
  const models = Array.from({ length: 6 }, () => new T.Group());
  const [cash, home, chart, savings, vault, shield] = models;
  const paint = metal(0x2446ee, 0.28, 0.36);
  const box = (parent, w, h, d, x, y, z, mat = silver, r = 0.05) => {
    const obj = mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat);
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  };
  const shape = (parent, coords, depth, mat, z = 0) => {
    const s = new T.Shape(coords.map(([x, y]) => new T.Vector2(x, y)));
    const obj = mesh(
      new T.ExtrudeGeometry(s, {
        depth,
        bevelSize: 0.04,
        bevelThickness: 0.045,
        bevelSegments: 5,
      }),
      mat,
    );
    obj.position.z = z;
    parent.add(obj);
    return obj;
  };
  const rupee = coin(true);
  cash.add(rupee);
  rupee.rotation.z = -0.2;
  rupee.scale.setScalar(1.13);
  shape(
    home,
    [
      [-0.82, -0.86],
      [0.82, -0.86],
      [0.82, 0.28],
      [0, 1],
      [-0.82, 0.28],
    ],
    1.18,
    silver,
    -0.59,
  );
  for (const sign of [-1, 1]) {
    box(home, 1.47, 0.16, 1.58, 0.49 * sign, 0.68, 0, paint).rotation.z =
      -sign * 0.72;
    box(home, 0.41, 0.45, 0.08, 0.4 * sign, -0.15, 0.64, paint);
  }
  box(home, 0.35, 0.83, 0.12, 0, -0.49, 0.65, dark);
  box(home, 2.13, 0.16, 1.7, 0, -0.96, 0, paint);
  box(home, 0.24, 0.54, 0.34, 0.54, 0.78, -0.28);
  for (let i = 0; i < 4; i++) {
    const h = 0.45 + i * 0.42;
    box(
      chart,
      0.41,
      h,
      0.52,
      (i - 1.5) * 0.53,
      -0.95 + h / 2,
      0,
      i % 2 ? silver : paint,
    );
  }
  shape(
    chart,
    [
      [-1.05, 0.01],
      [-0.42, 0.75],
      [0.04, 0.58],
      [0.56, 1.05],
      [0.4, 1.12],
      [1, 1.23],
      [0.94, 0.68],
      [0.74, 0.91],
      [0.09, 0.37],
      [-0.36, 0.53],
      [-0.94, -0.1],
    ],
    0.1,
    paint,
    0.33,
  );
  for (let i = 0; i < 7; i++) {
    const disk = coin(i % 2 === 0);
    disk.rotation.x = -Math.PI / 2;
    disk.position.y = (i - 3) * 0.28;
    disk.position.x = 0.08 * Math.sin(i * 3);
    savings.add(disk);
  }
  box(vault, 2.04, 2.03, 1.28, 0, 0, 0, paint, 0.16);
  box(vault, 1.77, 1.76, 0.18, 0, 0, 0.66, dark, 0.12);
  box(vault, 1.63, 1.62, 0.18, 0, 0, 0.76, silver, 0.11);
  const wheel = mesh(new T.TorusGeometry(0.46, 0.075, 16, 64), paint);
  wheel.position.z = 1;
  vault.add(wheel);
  for (let i = 0; i < 3; i++)
    box(vault, 0.1, 0.99, 0.11, 0, 0, 1, paint).rotation.z = (i * Math.PI) / 3;
  for (const s of [-1, 1]) box(vault, 0.18, 0.38, 0.23, -0.82, s * 0.49, 0.8);
  const outline = [
    [0, 1.19],
    [0.99, 0.81],
    [0.89, -0.35],
    [0.52, -0.88],
    [0, -1.21],
    [-0.52, -0.88],
    [-0.89, -0.35],
    [-0.99, 0.81],
  ];
  shape(shield, outline, 0.23, silver, -0.18);
  shape(
    shield,
    outline.map((a) => a.map((v) => v * 0.86)),
    0.12,
    paint,
    0.08,
  );
  shape(
    shield,
    [
      [-0.55, 0.03],
      [-0.4, 0.19],
      [-0.12, -0.08],
      [0.42, 0.49],
      [0.55, 0.34],
      [-0.12, -0.37],
    ],
    0.07,
    silver,
    0.24,
  );
  scene.add(...models);
  let chosen = 0,
    active = false,
    frame = 0,
    entered = 0;
  function draw(now) {
    frame = 0;
    if (!active) return;
    const t = reduced.matches ? 1 : clamp((now - entered) / 520),
      ease = (1 - t) ** 3;
    models.forEach((model, i) => (model.visible = chosen === i));
    const current = models[chosen];
    const incoming =
      reduced.matches || canvas.parentElement.id === "mini"
        ? 0
        : clamp(
            (canvas.getBoundingClientRect().top - innerHeight * 0.48) /
              (innerHeight * 0.52),
          );
    const wave = reduced.matches ? 0 : Math.sin(now * 0.001);
    current.rotation.set(
      chosen === 3 ? 0.42 : chosen === 0 ? -0.2 : 0.21,
      -0.39 + wave * 0.21 + ease * 1.75 + incoming * Math.PI,
      chosen === 0 ? -0.13 : 0,
    );
    current.scale.setScalar((1 - ease * 0.42) * (1 - incoming * 0.35));
    current.position.y = wave * 0.05;
    renderer.render(scene, camera);
    if (!reduced.matches) request();
  }
  function request() {
    if (active && !frame) frame = requestAnimationFrame(draw);
  }
  addEventListener("preview", (e) => {
    chosen = e.detail;
    entered = performance.now();
    request();
  });
  new ResizeObserver(() => {
    if (canvas.clientWidth) {
      const size = Math.round(
        canvas.clientWidth * Math.min(2, devicePixelRatio),
      );
      renderer.setSize(size, size, false);
      request();
    }
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    entered = performance.now();
    request();
  }).observe(canvas);
  reduced.addEventListener("change", request);
}
try {
  serviceStage(document.querySelector("#model"));
} catch {
  document.body.classList.add("no-model");
}
