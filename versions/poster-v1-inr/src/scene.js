import * as T from "three";
import denomination from "../public/one-rupee.webp";
import emblem from "../public/lion.webp";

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
const silver = metal(0xd4d7db, 0.31, 0.93);
const rim = new T.LatheGeometry(
  [
    [0.95, -0.063],
    [0.981, -0.068],
    [0.995, -0.061],
    [1, -0.05],
    [1, 0.05],
    [0.995, 0.061],
    [0.981, 0.068],
    [0.95, 0.063],
  ].map(([r, z]) => new T.Vector2(r, z)),
  160,
).rotateX(Math.PI / 2);
const face = new T.CircleGeometry(0.967, 160);
const loader = new T.TextureLoader();
const redraw = new Set();
let loaded = 0;
function surface(url, x, y, w, h) {
  const map = loader.load(url, () => {
    loaded++;
    redraw.forEach((fn) => fn());
  });
  map.colorSpace = T.SRGBColorSpace;
  map.repeat.set(w, h);
  map.offset.set(x, y);
  map.anisotropy = 8;
  const material = new T.MeshStandardMaterial({
    map,
    roughness: 0.35,
    metalness: 0.68,
    bumpMap: map,
    bumpScale: 0.0016,
  });
  // Keep the pale relief legible even under the brightest studio lights.
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      "outgoingLight = outgoingLight / (vec3(.94) + outgoingLight);\n#include <opaque_fragment>",
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      `#include <map_fragment>
 float tone=dot(diffuseColor.rgb,vec3(.299,.587,.114));
 diffuseColor.rgb = vec3(.96,.975,1.)*clamp((tone-.78)*1.48+.47,.045,.85);`,
    );
  };
  return material;
}
const tails = surface(denomination, 0.064, 0.057, 0.896, 0.885);
const heads = surface(emblem, 0.046, 0.051, 0.903, 0.897);
function coin(showHead = false) {
  const group = new T.Group();
  const front = new T.Mesh(face, showHead ? heads : tails);
  const reverse = new T.Mesh(face, showHead ? tails : heads);
  front.position.z = 0.063;
  reverse.position.z = -0.063;
  reverse.rotation.y = Math.PI;
  group.add(new T.Mesh(rim, silver), front, reverse);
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
    coin(hero && i === 1),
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
    if (!active || loaded < 2) return;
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
      const target = Math.round(angle / Math.PI) * Math.PI;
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
          mix(y, (i - 1) * 0.085, scroll),
          mix([0, -0.52, 0.63][i], (i - 1) * 0.1, scroll),
        );
        obj.scale.setScalar(mix([0.744, 0.243, 0.26][i], 0.59, scroll));
        obj.rotation.set(
          mix([-0.24, -0.48, 0.44][i] + 0.08 * Math.sin(orbit), -1.08, scroll),
          mix(
            [-0.51, 0.48, 0.64][i] + 0.12 * Math.cos(orbit) + angle,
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
        obj.scale.set(0.496, 0.496, 0.5 * fraction);
        obj.rotation.set(-1.12, 0, 0.16 * Math.sin(t * 0.45) + i * 0.034);
        obj.position.set(
          0,
          (i + 0.5 * fraction - count / 2) * 0.063,
          i * 0.031,
        );
        // Separate principal and interest with a small offset.
        if (i < Math.round(count * ratio)) obj.position.x = -0.075;
      });
    }
    renderer.render(scene, camera);
    if (canvas.dataset.ready !== "true") canvas.dataset.ready = "true";
    if (!reduced.matches) request();
  }
  function request() {
    if (!raf && active) raf = requestAnimationFrame(draw);
  }
  redraw.add(request);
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
