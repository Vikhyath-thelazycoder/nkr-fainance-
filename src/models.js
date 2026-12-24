import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import glyphs from "./glyphs.json";

const TAU = Math.PI * 2;
const paint = (color, roughness = 0.62, more) =>
  new T.MeshStandardMaterial({ color, roughness, ...more });
const css = getComputedStyle(document.documentElement);
export const tone = (name) => new T.Color(css.getPropertyValue("--" + name).trim());
export const M = {
  white: paint(0xf7f8ff),
  type: paint(tone("type")),
  sky: paint(tone("sky")),
  lift: paint(tone("lift")),
  deep: paint(tone("deep")),
  accent: paint(tone("accent")),
  ink: paint(tone("ink")),
};

// Reflections for the metal coin only: bright panels with dark gaps.
function studio() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const g = c.getContext("2d");
  const sky = g.createLinearGradient(0, 0, 0, 256);
  ["#fff", "#ececec", "#6b6b6b", "#fff", "#262626", "#a8a8a8", "#3a3a3a"].forEach(
    (v, i) => sky.addColorStop(i / 6, v),
  );
  g.fillStyle = sky;
  g.fillRect(0, 0, 512, 256);
  g.translate(256, 128);
  g.rotate(-0.33);
  for (let x = -320; x < 320; x += 118) {
    g.fillStyle = "#1c1c1c";
    g.fillRect(x, -200, 16, 400);
    g.fillStyle = "#fff";
    g.fillRect(x + 20, -200, 26, 400);
  }
  const map = new T.CanvasTexture(c);
  map.mapping = T.EquirectangularReflectionMapping;
  map.colorSpace = T.SRGBColorSpace;
  return map;
}

export function outline(commands) {
  const path = new T.ShapePath();
  for (const [op, ...v] of commands) {
    if (op === "M") path.moveTo(...v);
    else if (op === "L") path.lineTo(...v);
    else if (op === "Q") path.quadraticCurveTo(...v);
    else path.bezierCurveTo(...v);
  }
  return path.toShapes(false);
}
const polygon = (points) =>
  new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
const extrude = (shape, depth, bevel = 0.04, curveSegments = 10) =>
  new T.ExtrudeGeometry(shape, {
    depth,
    curveSegments,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelOffset: -bevel,
    bevelSegments: 2,
  });

// Letters lie on the ground and read from above, like blocks on a street plan.
export function letter(char) {
  const { w, d } = glyphs[char];
  const mesh = new T.Mesh(
    extrude(outline(d), 0.24, 0.012, 14)
      .translate(-w / 2, -0.5, 0)
      .rotateX(-Math.PI / 2),
    [M.type, M.deep],
  );
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.userData.w = w;
  return mesh;
}

// The N from the NKR logo, traced from the supplied artwork.
const logoN = polygon([
  [-1.63, 1.25], [-0.58, 1.25], [0.74, -0.07], [0.74, 0.9], [1.63, 0.9],
  [1.63, -1.26], [0.66, -1.26], [-0.74, 0.26], [-0.74, -1.26], [-1.63, -1.26],
]);

const rupee = new T.Shape();
rupee.moveTo(-0.34, 0.56);
const lines = (points) => points.forEach((p) => rupee.lineTo(...p));
lines([[0.39, 0.56], [0.31, 0.432], [0.115, 0.432], [0.175, 0.33], [0.39, 0.33], [0.31, 0.21], [0.185, 0.21]]);
rupee.quadraticCurveTo(0.145, -0.03, -0.098, -0.057);
lines([[0.33, -0.56], [0.083, -0.56], [-0.34, -0.047], [-0.34, 0.047]]);
rupee.quadraticCurveTo(-0.028, 0.027, 0, 0.21);
lines([[-0.39, 0.21], [-0.31, 0.33], [-0.01, 0.33]]);
rupee.quadraticCurveTo(-0.045, 0.45, -0.39, 0.432);
rupee.closePath();

// Radius 1, facing +z. One side carries the rupee, the other the NKR mark.
export function coin() {
  const envMap = studio();
  const metal = paint(tone("coin"), 0.2, { metalness: 1, envMap });
  const enamel = paint(tone("brand"), 0.3, { metalness: 0.35, envMap });
  const accent = paint(tone("accent"), 0.35, { metalness: 0.2, envMap });
  const group = new T.Group();
  const add = (geo, mat, parent = group) => {
    const m = new T.Mesh(geo, mat);
    m.castShadow = true;
    parent.add(m);
    return m;
  };
  const rim = [
    [0.8, -0.1], [0.84, -0.13], [0.96, -0.13], [1, -0.1], [1, 0.1],
    [0.96, 0.13], [0.84, 0.13], [0.8, 0.1], [0.8, -0.1],
  ].map(([r, z]) => new T.Vector2(r, z));
  add(new T.LatheGeometry(rim, 96).rotateX(Math.PI / 2), metal);
  const rib = new T.BoxGeometry(0.03, 0.026, 0.17);
  add(
    mergeGeometries(
      Array.from({ length: 110 }, (_, i) =>
        rib.clone().translate(0.995, 0, 0).rotateZ((i * TAU) / 110),
      ),
    ),
    metal,
  );
  add(new T.CylinderGeometry(0.82, 0.82, 0.19, 72).rotateX(Math.PI / 2), enamel);
  const inlay = paint(0xffffff, 0.45, { metalness: 0.1 });
  add(extrude(rupee, 0.05, 0.014), inlay).position.z = 0.09;
  const back = new T.Group();
  back.rotation.x = Math.PI; // the coin flips end over end
  group.add(back);
  const n = add(extrude(logoN, 0.12, 0.03), inlay, back);
  n.scale.setScalar(0.31);
  n.position.set(0, -0.06, 0.09);
  add(new T.BoxGeometry(0.25, 0.25, 0.05), accent, back).position.set(0.37, 0.39, 0.115);
  return group;
}

// A district is a set of parts. Each part is merged per material and grows from
// its own footprint, so the town can assemble itself as the coin arrives.
class District {
  constructor() {
    this.root = new T.Group();
    this.parts = [];
  }
  part(delay, x, z, draw) {
    const group = new T.Group();
    group.position.set(x, 0, z);
    const buckets = new Map();
    const put = (mat, geo, px = 0, py = 0, pz = 0, rx = 0, ry = 0, rz = 0) => {
      const g = geo.index ? geo.toNonIndexed() : geo;
      g.deleteAttribute("uv");
      g.applyMatrix4(
        new T.Matrix4()
          .makeRotationFromEuler(new T.Euler(rx, ry, rz))
          .setPosition(px, py, pz),
      );
      if (!buckets.has(mat)) buckets.set(mat, []);
      buckets.get(mat).push(g);
    };
    draw({
      put,
      box: (mat, w, h, d, px, py, pz, rx, ry, rz, r = 0.05) =>
        put(mat, new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), px, py, pz, rx, ry, rz),
      cyl: (mat, r1, r2, h, px, py, pz, rx, ry, rz, seg = 28) =>
        put(mat, new T.CylinderGeometry(r1, r2, h, seg), px, py, pz, rx, ry, rz),
      ball: (mat, r, px, py, pz) =>
        put(mat, new T.SphereGeometry(r, 24, 16), px, py, pz),
      ring: (mat, r, t, px, py, pz, rx, ry, rz, arc = TAU) =>
        put(mat, new T.TorusGeometry(r, t, 12, 40, arc), px, py, pz, rx, ry, rz),
      poly: (mat, points, depth, px, py, pz, rx, ry, rz) =>
        put(mat, extrude(polygon(points), depth), px, py, pz, rx, ry, rz),
    });
    for (const [mat, list] of buckets) {
      const mesh = new T.Mesh(mergeGeometries(list), mat);
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);
    }
    this.root.add(group);
    this.parts.push({ group, delay });
    return group;
  }
  // p: 0 = bare ground, 1 = built
  build(p) {
    this.root.visible = p > 0.01;
    for (const { group, delay } of this.parts) {
      const k = T.MathUtils.clamp((p - delay * 0.5) / 0.5, 0, 1);
      const e = 1 - (1 - k) ** 3;
      const over = e * (1 + 0.16 * Math.sin(k * Math.PI));
      group.visible = k > 0;
      group.scale.set(0.35 + 0.65 * e, Math.max(over, 0.001), 0.35 + 0.65 * e);
    }
  }
  tick() {}
}

const tree = (d, delay, x, z, s = 1) =>
  d.part(delay, x, z, ({ cyl, ball }) => {
    cyl(M.deep, 0.09 * s, 0.12 * s, 0.9 * s, 0, 0.45 * s, 0);
    ball(M.sky, 0.62 * s, 0, 1.35 * s, 0);
    ball(M.lift, 0.42 * s, 0.36 * s, 1.05 * s, 0.2 * s);
  });

function personal() {
  const d = new District();
  // Scooter, seen from its side along x.
  d.part(0.1, -0.3, 0.7, ({ box, cyl, ring, poly, ball }) => {
    for (const x of [-1.5, 1.55]) {
      ring(M.ink, 0.46, 0.17, x, 0.62, 0);
      cyl(M.white, 0.3, 0.3, 0.2, x, 0.62, 0, Math.PI / 2);
    }
    poly(M.accent, [[-2.25, 0.95], [-2.05, 1.62], [-0.55, 1.72], [-0.3, 0.62], [-0.95, 0.5], [-1.2, 1.0], [-1.8, 1.05]], 0.78, 0, 0, -0.39);
    box(M.accent, 1.55, 0.16, 0.8, 0.25, 0.6, 0);
    box(M.ink, 1.1, 0.05, 0.6, 0.25, 0.7, 0);
    box(M.accent, 0.18, 1.75, 0.95, 1.14, 1.35, 0, 0, 0, 0.24, 0.09);
    box(M.white, 0.05, 1.0, 0.5, 1.27, 1.42, 0, 0, 0, 0.24);
    poly(M.accent, [[0.98, 0.85], [1.1, 1.17], [1.6, 1.26], [2.05, 1.05], [2.14, 0.82], [1.85, 1.0], [1.4, 0.98]], 0.44, 0, 0, -0.22);
    cyl(M.white, 0.06, 0.06, 0.85, 0.84, 2.36, 0, 0, 0, 0.24);
    cyl(M.ink, 0.07, 0.07, 1.5, 0.74, 2.7, 0, Math.PI / 2);
    box(M.accent, 0.42, 0.42, 0.62, 0.86, 2.62, 0, 0, 0, 0.1, 0.16);
    ball(M.white, 0.2, 1.05, 2.62, 0);
    box(M.ink, 1.65, 0.24, 0.62, -1.3, 1.86, 0, 0, 0, 0.03, 0.12);
    ring(M.white, 0.3, 0.05, -2.2, 1.75, 0, Math.PI / 2);
    for (const z of [-0.8, 0.8]) {
      cyl(M.ink, 0.03, 0.03, 0.5, 0.72, 2.95, z * 0.8, 0, 0, 0.1);
      ball(M.sky, 0.17, 0.7, 3.2, z * 0.8);
    }
  });
  d.part(0.5, -2.1, -1.9, ({ box, cyl, ring }) => {
    box(M.white, 1.7, 2.3, 0.85, 0, 1.4, 0, 0, 0, 0, 0.2);
    for (const x of [-0.5, 0, 0.5]) box(M.sky, 0.14, 2.32, 0.9, x, 1.4, 0);
    for (const x of [-0.55, 0.55]) cyl(M.ink, 0.13, 0.13, 0.5, x, 0.14, 0, Math.PI / 2);
    ring(M.deep, 0.36, 0.06, 0, 2.55, 0, 0, 0, 0, Math.PI);
  });
  d.part(0.75, 1.3, -1.9, ({ box, ring }) => {
    box(M.lift, 1.5, 1.2, 1.5, 0, 0.6, 0);
    box(M.sky, 1.64, 0.3, 1.64, 0, 1.3, 0);
    box(M.white, 0.26, 1.5, 1.68, 0, 0.76, 0);
    box(M.white, 1.68, 1.5, 0.26, 0, 0.76, 0);
    ring(M.white, 0.26, 0.08, -0.27, 1.72, 0, 0, 0, -0.5);
    ring(M.white, 0.26, 0.08, 0.27, 1.72, 0, 0, 0, 0.5);
  });
  return d;
}

function home() {
  const d = new District();
  d.part(0, 0, 0, ({ box }) => box(M.lift, 7, 0.16, 5, 0, 0.08, 0));
  d.part(0.2, -0.5, -0.2, ({ box, poly, cyl, ball }) => {
    poly(M.white, [[-1.5, 0], [1.5, 0], [1.5, 2.2], [0, 3.55], [-1.5, 2.2]], 3, 0, 0.1, -1.5);
    for (const s of [-1, 1])
      box(M.accent, 2.4, 0.17, 3.7, s * 0.93, 2.98, 0, 0, 0, -s * 0.733);
    box(M.accent, 0.5, 1.1, 0.5, 0.85, 3.4, -0.7);
    box(M.deep, 0.78, 1.45, 0.12, -0.55, 0.85, 1.52);
    ball(M.white, 0.06, -0.3, 0.85, 1.62);
    box(M.sky, 0.95, 0.85, 0.1, 0.65, 1.25, 1.52);
    box(M.white, 0.07, 0.85, 0.14, 0.65, 1.25, 1.54);
    box(M.white, 0.95, 0.07, 0.14, 0.65, 1.25, 1.54);
    cyl(M.sky, 0.34, 0.34, 0.1, 0, 2.55, 1.52, Math.PI / 2);
    for (const z of [-0.7, 0.55]) box(M.sky, 0.1, 0.85, 0.8, 1.52, 1.3, z);
    box(M.sky, 1.1, 0.16, 0.6, -0.55, 0.18, 1.85);
  });
  d.part(0.45, 2.25, -0.9, ({ box }) => {
    box(M.white, 1.7, 1.5, 2, 0, 0.85, 0);
    box(M.accent, 1.95, 0.16, 2.25, 0, 1.66, 0);
    box(M.deep, 1.25, 1.1, 0.1, 0, 0.7, 1.0);
    for (const y of [0.4, 0.7, 1]) box(M.lift, 1.25, 0.05, 0.14, 0, y, 1.0);
  });
  tree(d, 0.7, -2.85, -1.2, 1.35);
  tree(d, 0.8, -2.8, 0.7, 0.85);
  d.part(0.9, 1.75, 2.05, ({ box }) => {
    for (let i = 0; i < 8; i++) box(M.white, 0.13, 0.62, 0.1, -1.4 + i * 0.4, 0.42, 0);
    box(M.white, 3, 0.09, 0.07, 0, 0.5, 0);
  });
  return d;
}

function business() {
  const d = new District();
  d.part(0, 0, 0, ({ box }) => box(M.lift, 6.4, 0.16, 4.8, 0, 0.08, 0));
  d.part(0.2, 0, -0.6, ({ box }) => {
    box(M.white, 4.8, 3.6, 0.2, 0, 1.9, -1.2);
    for (const s of [-1, 1]) box(M.white, 0.22, 3.6, 2.5, s * 2.3, 1.9, 0);
    box(M.white, 4.8, 0.2, 2.6, 0, 3.7, 0);
    box(M.deep, 4.4, 3.4, 0.1, 0, 1.8, -1.05);
    for (const y of [1.55, 2.3, 3.0]) {
      box(M.sky, 4.3, 0.09, 0.55, 0, y, -0.75);
      for (let i = 0; i < 9; i++)
        box([M.white, M.accent, M.sky, M.lift][(i * 3 + Math.round(y * 2)) % 4], 0.32, 0.34 + ((i * 7) % 3) * 0.08, 0.3, -1.85 + i * 0.46, y + 0.24, -0.72);
    }
  });
  d.part(0.4, 0, 1.0, ({ box, cyl }) => {
    box(M.white, 3.7, 1.15, 0.8, -0.3, 0.7, 0);
    box(M.sky, 3.9, 0.12, 1, -0.3, 1.32, 0);
    for (let i = 0; i < 3; i++) {
      cyl(M.white, 0.2, 0.2, 0.42, -1.7 + i * 0.52, 1.6, 0.05);
      cyl(M.accent, 0.21, 0.21, 0.12, -1.7 + i * 0.52, 1.86, 0.05);
    }
    box(M.ink, 0.62, 0.4, 0.5, 0.95, 1.58, 0);
  });
  d.part(0.55, 0, 0.8, ({ box }) => {
    for (let i = 0; i < 9; i++)
      box(i % 2 ? M.white : M.accent, 0.56, 0.12, 1.9, -2.24 + i * 0.56, 3.2, 0.62, 0.42);
    for (let i = 0; i < 9; i++)
      box(i % 2 ? M.white : M.accent, 0.56, 0.36, 0.1, -2.24 + i * 0.56, 2.66, 1.5);
  });
  d.part(0.7, 0, 0.55, ({ box, put }) => {
    box(M.ink, 3.2, 0.95, 0.18, 0, 4.25, 0);
    put(M.white, extrude(rupee, 0.08, 0.01).scale(0.62, 0.62, 1), 0, 4.25, 0.1);
  });
  d.part(0.85, 2.25, 1.75, ({ box, ball }) => {
    box(M.sky, 1.25, 0.6, 0.95, 0, 0.45, 0);
    for (let i = 0; i < 12; i++)
      ball(M.accent, 0.18, -0.42 + (i % 4) * 0.28, 0.8 + (i % 3) * 0.05, -0.28 + Math.floor(i / 4) * 0.28);
  });
  d.part(0.9, -2.6, 1.7, ({ cyl, ball }) => {
    cyl(M.white, 0.42, 0.48, 0.85, 0, 0.55, 0);
    ball(M.sky, 0.38, 0, 0.95, 0);
  });
  return d;
}

// ₹10,000 a month at an example 12%: what was paid in, and the estimated gain.
export const sipYears = [2, 4, 6, 8, 10].map((y) => {
  const paid = 120000 * y;
  return { y, paid, gain: (10000 * 1.01 * (1.01 ** (12 * y) - 1)) / 0.01 - paid };
});
function invest() {
  const d = new District();
  d.part(0, 0, 0, ({ box }) => box(M.lift, 7.4, 0.16, 2.9, 0, 0.08, 0));
  const unit = 5.2 / 2323391;
  sipYears.forEach(({ paid, gain }, i) =>
    d.part(0.15 + i * 0.17, -2.7 + i * 1.35, 0, ({ box }) => {
      box(M.white, 0.98, paid * unit, 1.2, 0, 0.16 + (paid * unit) / 2, 0, 0, 0, 0, 0.04);
      box(M.accent, 0.98, gain * unit, 1.2, 0, 0.16 + (paid + gain / 2) * unit, 0, 0, 0, 0, 0.04);
    }),
  );
  return d;
}

function deposit() {
  const d = new District();
  d.part(0, 0, 0, ({ box }) => box(M.lift, 6, 0.16, 4.4, 0, 0.08, 0));
  const body = d.part(0.15, 0, -0.3, ({ box, cyl, ring }) => {
    box(M.white, 4.2, 0.4, 3, 0, 4.0, 0, 0, 0, 0, 0.14);
    box(M.white, 4.2, 0.4, 3, 0, 0.5, 0, 0, 0, 0, 0.14);
    for (const s of [-1, 1]) box(M.white, 0.4, 3.9, 3, s * 1.9, 2.25, 0, 0, 0, 0, 0.14);
    box(M.deep, 3.7, 3.4, 0.3, 0, 2.25, -1.3);
    box(M.sky, 3.4, 0.1, 2.2, 0, 2.2, -0.1);
    // Bars below, coin stacks above.
    for (const [x, y, z] of [[-0.9, 0.86, 0.3], [0.1, 0.86, 0.3], [-0.4, 1.17, 0.3], [-0.9, 0.86, -0.5], [0.1, 0.86, -0.5]])
      box(M.accent, 0.9, 0.3, 0.5, x, y, z, 0, 0, 0, 0.07);
    [4, 7, 5, 8].forEach((n, i) => {
      for (let k = 0; k < n; k++)
        cyl(k % 2 ? M.sky : M.white, 0.32, 0.32, 0.13, -1.15 + i * 0.77, 2.33 + k * 0.14, 0.2);
    });
    for (const y of [1.1, 3.4]) cyl(M.deep, 0.14, 0.14, 0.6, -2.05, y, 1.5);
  });
  const hinge = new T.Group();
  hinge.position.set(-2.05, 0, 1.55);
  body.add(hinge);
  const slab = new District().part(0, 2.05, 0, ({ box, cyl, ring }) => {
    box(M.white, 3.9, 3.7, 0.4, 0, 2.25, 0.05, 0, 0, 0, 0.16);
    box(M.sky, 3.2, 3, 0.12, 0, 2.25, 0.26);
    ring(M.ink, 0.72, 0.1, 0, 2.25, 0.62);
    for (let i = 0; i < 3; i++) box(M.ink, 0.13, 1.5, 0.12, 0, 2.25, 0.62, 0, 0, (i * Math.PI) / 3);
    cyl(M.accent, 0.24, 0.24, 0.5, 0, 2.25, 0.5, Math.PI / 2);
    for (const y of [1.2, 2.25, 3.3]) cyl(M.deep, 0.12, 0.12, 0.5, 1.9, y, 0, 0, 0, Math.PI / 2);
  });
  hinge.add(slab);
  // Hinged on the right, so the door opens away from the copy.
  d.root.scale.x = -1;
  d.tick = (t, p) => {
    hinge.rotation.y = -1.75 * T.MathUtils.smoothstep(p, 0.7, 1);
  };
  return d;
}

const person = (d, delay, x, z, s, mat) =>
  d.part(delay, x, z, ({ put, ball }) => {
    put(mat, new T.CapsuleGeometry(0.3 * s, 0.7 * s, 6, 20), 0, 0.68 * s, 0);
    ball(M.white, 0.28 * s, 0, 1.6 * s, 0);
  });
function cover() {
  const d = new District();
  d.part(0, 0, 0, ({ cyl }) => cyl(M.lift, 3.1, 3.1, 0.16, 0, 0.08, 0, 0, 0, 0, 72));
  person(d, 0.3, -1.3, 0.3, 1.4, M.accent);
  person(d, 0.4, 1.2, 0.35, 1.28, M.sky);
  person(d, 0.5, 0.05, 1.3, 0.82, M.white);
  const R = 3.1;
  const top = d.part(0.15, 0, 0, ({ put, cyl, ring, ball }) => {
    cyl(M.ink, 0.075, 0.075, 4.9, 0, 2.55, 0);
    ring(M.ink, 0.3, 0.075, 0.3, 0.42, 0, Math.PI, 0, 0, Math.PI);
    for (let i = 0; i < 8; i++)
      put(i % 2 ? M.white : M.accent, new T.SphereGeometry(R, 10, 14, (i * TAU) / 8, TAU / 8, 0, Math.PI * 0.42).scale(1, 0.62, 1), 0, 3.05, 0);
    ball(M.ink, 0.13, 0, 5.05, 0);
  });
  top.children.forEach((m) => {
    if (m.material !== M.ink) {
      m.material = m.material.clone();
      m.material.side = T.DoubleSide;
    }
  });
  const drops = new T.InstancedMesh(
    new T.CapsuleGeometry(0.028, 0.34, 3, 6),
    new T.MeshBasicMaterial({ color: tone("lift") }),
    110,
  );
  const seeds = Array.from({ length: 110 }, (_, i) => {
    const a = i * 2.39996,
      r = 4.6 * Math.sqrt((i + 0.5) / 110);
    const inside = r < R * 0.97;
    return {
      x: Math.cos(a) * r,
      z: Math.sin(a) * r,
      floor: inside ? 3.05 + 0.62 * Math.sqrt(R * R - r * r) : 0,
      phase: (i * 0.618) % 1,
    };
  });
  const at = new T.Matrix4();
  drops.frustumCulled = false;
  d.root.add(drops);
  d.tick = (t, p) => {
    seeds.forEach(({ x, z, floor, phase }, i) => {
      const fall = (phase + t * 0.85) % 1;
      const y = 8.4 - fall * (8.4 - floor);
      const k = p > 0.8 ? 1 : 0;
      at.makeScale(k, k, k).setPosition(x, y, z);
      drops.setMatrixAt(i, at);
    });
    drops.instanceMatrix.needsUpdate = true;
  };
  return d;
}

// Four plinths, one per goal. The chosen one rises.
function goals() {
  const d = new District();
  const minis = [home, business, invest, cover].map((make) => make());
  const spots = [[-1.75, -1.55], [1.75, -1.55], [-1.75, 1.6], [1.75, 1.6]];
  const lifts = [1, 0, 0, 0];
  const plinths = spots.map(([x, z], i) => {
    const group = d.part(0.1 + i * 0.2, x, z, () => {});
    const block = new T.Mesh(new RoundedBoxGeometry(3, 2.4, 2.7, 2, 0.08), paint(tone("lift")));
    block.castShadow = block.receiveShadow = true;
    minis[i].build(1);
    minis[i].tick(0, 0);
    minis[i].root.scale.setScalar(0.4);
    group.add(block, minis[i].root);
    return { block, mini: minis[i].root };
  });
  d.choice = 0;
  const on = tone("accent"),
    off = tone("lift");
  d.tick = (t, p, ease) =>
    plinths.forEach(({ block, mini }, i) => {
      lifts[i] += ((d.choice === i ? 1 : 0) - lifts[i]) * ease;
      const top = 0.35 + lifts[i] * 1.5;
      block.position.y = top - 1.2;
      mini.position.y = top;
      mini.rotation.y = lifts[i] * Math.sin(t * 0.6) * 0.35;
      block.material.color.lerpColors(off, on, lifts[i]);
    });
  return d;
}

// 40 discs always stand for the whole amount; they fly between the two stacks.
export const DISCS = 40;
function sums() {
  const d = new District();
  d.part(0, 0, 0, ({ box }) => box(M.lift, 6.6, 0.16, 3.2, 0, 0.08, 0));
  const discs = new T.InstancedMesh(
    new T.CylinderGeometry(1, 1, 0.135, 48),
    paint(0xffffff, 0.5),
    DISCS,
  );
  discs.castShadow = discs.receiveShadow = true;
  discs.frustumCulled = false;
  const white = M.white.color,
    red = M.accent.color,
    shade = new T.Color();
  const at = new T.Matrix4();
  const state = Array.from({ length: DISCS }, () => ({ k: 0 }));
  for (let i = 0; i < DISCS; i++) discs.setColorAt(i, white);
  d.root.add(discs);
  d.ratio = 0.2;
  d.amount = 0.2;
  let size = 1;
  d.tick = (t, p, ease) => {
    const count = Math.round(DISCS * d.ratio);
    size += (0.85 + 0.5 * d.amount - size) * ease;
    state.forEach((disc, i) => {
      // The top of one stack becomes the top of the other.
      const second = i >= DISCS - count;
      disc.k += ((second ? 1 : 0) - disc.k) * ease * (0.55 + (i % 7) * 0.07);
      if (Math.abs((second ? 1 : 0) - disc.k) < 0.002) disc.k = second ? 1 : 0;
      const a = 0.24 + i * 0.142,
        b = 0.24 + (DISCS - 1 - i) * 0.142;
      const drop = T.MathUtils.clamp((p - 0.2 - (i / DISCS) * 0.45) / 0.35, 0, 1);
      const y = T.MathUtils.lerp(a, b, disc.k) + Math.sin(disc.k * Math.PI) * 1.4 + (1 - drop) ** 2 * 6;
      const s = drop > 0 ? size : 0;
      at.makeScale(s, drop > 0 ? 1 : 0, s).setPosition(
        T.MathUtils.lerp(-1.55, 1.55, disc.k) + 0.035 * Math.sin(i * 2.4),
        y,
        0.035 * Math.cos(i * 3.1),
      );
      discs.setMatrixAt(i, at);
      shade.lerpColors(white, red, disc.k);
      if (i % 2) shade.multiplyScalar(0.86);
      discs.setColorAt(i, shade);
    });
    discs.instanceMatrix.needsUpdate = discs.instanceColor.needsUpdate = true;
  };
  return d;
}

function talk() {
  const d = new District();
  d.part(0, 0, 0, ({ cyl }) => cyl(M.lift, 3.7, 3.7, 0.16, 0, 0.08, 0, 0, 0, 0, 72));
  d.part(0.2, 0, 0, ({ cyl, box, ring }) => {
    cyl(M.white, 1.45, 1.45, 0.16, 0, 1.95, 0, 0, 0, 0, 64);
    cyl(M.sky, 0.13, 0.13, 1.8, 0, 1, 0);
    cyl(M.sky, 0.75, 0.85, 0.14, 0, 0.22, 0);
    // Two glasses of chai and a page of questions.
    for (const [x, z] of [[-0.75, 0.3], [0.78, -0.25]]) {
      cyl(M.sky, 0.22, 0.17, 0.46, x, 2.26, z);
      cyl(M.accent, 0.185, 0.185, 0.03, x, 2.49, z);
      ring(M.white, 0.21, 0.02, x, 2.49, z, Math.PI / 2);
    }
    box(M.sky, 0.78, 0.03, 1.0, 0.02, 2.05, 0.25, 0, 0.3, 0, 0.01);
    for (let i = 0; i < 4; i++) box(M.deep, 0.5, 0.02, 0.05, 0.02 + (i - 1.5) * 0.06, 2.07, 0.25 + (i - 1.5) * 0.2, 0, 0.3, 0, 0.005);
  });
  for (const s of [-1, 1])
    d.part(0.45 + s * 0.12, s * 2.35, 0, ({ box, cyl }) => {
      const mat = s < 0 ? M.accent : M.white;
      box(mat, 1.3, 0.2, 1.35, 0, 1.2, 0, 0, 0, 0, 0.09);
      box(mat, 0.2, 1.6, 1.35, s * 0.62, 2.05, 0, 0, 0, -s * 0.1, 0.09);
      for (const x of [-0.5, 0.5])
        for (const z of [-0.5, 0.5]) cyl(M.ink, 0.06, 0.05, 1.1, x, 0.65, z);
    });
  return d;
}

function mark() {
  const d = new District();
  d.part(0, 0, 0, ({ put }) =>
    put(M.type, extrude(logoN, 0.62, 0.03), 0, 1.28, -0.31),
  );
  d.parts[0].group.children[0].scale.set(1.55, 1.55, 1.55);
  const cube = d.part(0, 0, 0, ({ box }) => box(M.accent, 1.27, 1.27, 1.27, 0, 0, 0));
  d.tick = (t, p) => {
    const k = T.MathUtils.clamp((p - 0.45) / 0.45, 0, 1);
    cube.scale.setScalar(1);
    cube.visible = k > 0;
    cube.position.set(1.92, 4.1 + (1 - k) ** 2 * 7, 0);
    cube.rotation.set((1 - k) * 2.2, 0, (1 - k) * 1.4);
  };
  return d;
}

export const districts = { personal, home, business, invest, deposit, cover, goals, sums, talk, mark };
