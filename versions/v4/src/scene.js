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
  const fill = new T.DirectionalLight(0xb9d6ff, 1.5);
  fill.position.set(4, -1, 2);
  scene.add(fill);
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 30);
  camera.position.z = 8;
  const coins = Array.from({ length: hero ? 3 : 11 }, (_, i) =>
    coin(hero ? i !== 0 : true, hero),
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
  let boost = 0;
  if (hero)
    window.addEventListener("loan-preview", ({ detail }) => {
      boost = detail;
      request();
    });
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
        obj.scale.setScalar(
          mix([0.72 + boost * 0.17, 0.24, 0.25][i], 0.59, scroll),
        );
        obj.rotation.set(
          mix([-0.32, -0.73, 0.57][i] + 0.08 * Math.sin(orbit), -1.08, scroll),
          mix(
            [-0.67, 0.8, 0.75][i] +
              0.12 * Math.cos(orbit) +
              angle +
              boost * 0.44,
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
