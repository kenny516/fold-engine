import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import earcut from "earcut";
import { cardTransforms } from "../src/popup/motion.js";
import type { Pattern, Panel } from "../src/pattern.js";
import type { Affine } from "../src/geometry/vec.js";

interface Payload {
  pattern: Pattern;
  report: { ok: boolean; summary: string; checks: { name: string; passed: boolean; detail: string }[]; issues: { severity: string; message: string; fix?: string }[] };
  svg: string;
  dxf: string;
  slug: string;
}
const DATA: Payload = (window as any).__CARD__;
const P = DATA.pattern;
const CARD = P.card!;
const T = P.material.thickness;
const DISPLAY = CARD.display;
const MIN_OPEN = 2;

// ---------- paper ----------
function paperTexture(hex: string): THREE.CanvasTexture {
  const s = 512;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d")!;
  g.fillStyle = hex;
  g.fillRect(0, 0, s, s);
  const img = g.getImageData(0, 0, s, s);
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rnd() - 0.5) * 9;
    img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
  g.globalAlpha = 0.05;
  for (let i = 0; i < 900; i++) {
    const x = rnd() * s, y = rnd() * s, len = 3 + rnd() * 10, a = rnd() * Math.PI;
    g.strokeStyle = rnd() < 0.5 ? "#000" : "#fff";
    g.lineWidth = 0.5;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
const mats = new Map<string, THREE.Material[]>();
function materialsFor(hex: string): THREE.Material[] {
  if (!mats.has(hex)) {
    const base = new THREE.Color(hex);
    const face = new THREE.MeshStandardMaterial({ color: 0xffffff, map: paperTexture(`#${base.getHexString()}`), roughness: 0.86, metalness: 0 });
    const back = new THREE.MeshStandardMaterial({ color: 0xffffff, map: paperTexture(`#${base.clone().multiplyScalar(0.93).getHexString()}`), roughness: 0.9, metalness: 0 });
    const edge = new THREE.MeshStandardMaterial({ color: base.clone().multiplyScalar(0.82), roughness: 0.95, metalness: 0 });
    mats.set(hex, [face, back, edge]);
  }
  return mats.get(hex)!;
}

/** Paper slab for one panel, windows included: printed face at z = 0, back face T below it. */
function slab(panel: Panel): THREE.BufferGeometry {
  const rings = [panel.outline, ...(panel.holes ?? [])];
  const flat: number[] = [];
  const holeIdx: number[] = [];
  for (const [k, r] of rings.entries()) {
    if (k) holeIdx.push(flat.length / 2);
    for (const q of r) flat.push(q[0], q[1]);
  }
  const idx = earcut(flat, holeIdx);
  const pos: number[] = [], nor: number[] = [], uv: number[] = [];
  const groups: [number, number, number][] = [];
  const z0 = 0, z1 = -T;
  const uvs = 1 / 140;
  let start = 0;
  const vx = (j: number) => [flat[2 * j], flat[2 * j + 1]];
  for (let k = 0; k < idx.length; k += 3) for (const j of [idx[k], idx[k + 1], idx[k + 2]]) { const [x, y] = vx(j); pos.push(x, y, z0); nor.push(0, 0, 1); uv.push(x * uvs, y * uvs); }
  groups.push([start, idx.length, 0]); start += idx.length;
  for (let k = 0; k < idx.length; k += 3) for (const j of [idx[k + 2], idx[k + 1], idx[k]]) { const [x, y] = vx(j); pos.push(x, y, z1); nor.push(0, 0, -1); uv.push(x * uvs, y * uvs); }
  groups.push([start, idx.length, 1]); start += idx.length;
  let n = 0;
  for (const [k, o] of rings.entries()) {
    for (let i = 0; i < o.length; i++) {
      const a = o[i], b = o[(i + 1) % o.length];
      const ex = b[0] - a[0], ey = b[1] - a[1];
      const l = Math.hypot(ex, ey) || 1;
      const s = k ? -1 : 1; // holes run counter-clockwise too, their wall faces inward
      const nx = (s * ey) / l, ny = (-s * ex) / l;
      for (const [p, z] of [[a, z0], [b, z0], [b, z1], [a, z0], [b, z1], [a, z1]] as const) { pos.push(p[0], p[1], z); nor.push(nx, ny, 0); uv.push(0, 0); n++; }
    }
  }
  groups.push([start, n, 2]);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  for (const [s, c, m] of groups) g.addGroup(s, c, m);
  return g;
}

// ---------- renderer ----------
const host = document.getElementById("stage")!;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(host.clientWidth, host.clientHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.95;
renderer.outputColorSpace = THREE.SRGBColorSpace;
host.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const BG = new THREE.Color("#2a2825");
scene.background = BG;
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.42;
const camera = new THREE.PerspectiveCamera(30, host.clientWidth / host.clientHeight, 1, 20000);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI * 0.49;

scene.add(new THREE.HemisphereLight(0xf4f1ec, 0x2a2622, 0.55));
const sun = new THREE.DirectionalLight(0xfff4e6, 2.7);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.radius = 5;
sun.shadow.bias = -0.0003;
sun.shadow.normalBias = 0.4;
scene.add(sun, sun.target);
const fill = new THREE.DirectionalLight(0xdfe7f7, 0.35);
scene.add(fill);
// warm light from behind the card: it shines through the cut-outs
const back = new THREE.DirectionalLight(0xffc98a, 1.5);
back.castShadow = true;
back.shadow.mapSize.set(2048, 2048);
back.shadow.radius = 3;
back.shadow.bias = -0.0003;
back.shadow.normalBias = 0.4;
scene.add(back, back.target);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 0x34312d, roughness: 0.96, metalness: 0 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// pattern frame -> world: at 90° the floor page lies on the table and we face the back page;
// at 180° the card lies open and we look along the spine from its x = 0 end.
const W = CARD.width;
const MAP = DISPLAY === 90
  ? new THREE.Matrix4().set(1, 0, 0, -W / 2, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1)
  : new THREE.Matrix4().set(0, -1, 0, 0, 0, 0, 1, 0, -1, 0, 0, W / 2, 0, 0, 0, 1);

const root = new THREE.Group();
scene.add(root);
const meshes = new Map<string, THREE.Object3D[]>();
const lineMat = new THREE.LineBasicMaterial({ color: 0x4a3f33, transparent: true, opacity: 0.12 });
for (const panel of P.panels) {
  const color = CARD.colors[panel.id] ?? "#f5f1e8";
  const mesh = new THREE.Mesh(slab(panel), materialsFor(color));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.matrixAutoUpdate = false;
  root.add(mesh);
  const objs: THREE.Object3D[] = [mesh];
  for (const ring of [panel.outline, ...(panel.holes ?? [])]) {
    const pts = ring.map((q) => new THREE.Vector3(q[0], q[1], 0.02));
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([...pts, pts[0]]), lineMat);
    line.matrixAutoUpdate = false;
    root.add(line);
    objs.push(line);
  }
  meshes.set(panel.id, objs);
}

const toM4 = (a: Affine) => new THREE.Matrix4().set(a.r[0], a.r[1], a.r[2], a.t[0], a.r[3], a.r[4], a.r[5], a.t[1], a.r[6], a.r[7], a.r[8], a.t[2], 0, 0, 0, 1);
const tmp = new THREE.Vector3();
function pose(theta: number): THREE.Box3 {
  const tr = cardTransforms(P, theta);
  const box = new THREE.Box3();
  for (const panel of P.panels) {
    const m = new THREE.Matrix4().multiplyMatrices(MAP, toM4(tr.get(panel.id)!));
    for (const o of meshes.get(panel.id)!) { o.matrix.copy(m); o.matrixWorldNeedsUpdate = true; }
    for (const q of panel.outline) box.expandByPoint(tmp.set(q[0], q[1], 0).applyMatrix4(m));
  }
  return box;
}

// ---------- framing ----------
const VIEW_DIR = (DISPLAY === 90 ? new THREE.Vector3(0.34, 0.58, 1) : new THREE.Vector3(0.36, 0.62, 1)).normalize();
const shownBox = pose(DISPLAY);
const fitDistance = (box: THREE.Box3) => {
  const c = box.getCenter(new THREE.Vector3());
  const f = VIEW_DIR.clone();
  const r = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), f).normalize();
  const up = new THREE.Vector3().crossVectors(f, r);
  const H = host.clientHeight;
  const usable = Math.max(0.42, (H - 280) / H);
  const tanV = Math.tan((camera.fov * Math.PI) / 360) * usable;
  const tanH = Math.tan((camera.fov * Math.PI) / 360) * camera.aspect * 0.86;
  let d = 1;
  for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
    const v = new THREE.Vector3(x, y, z).sub(c);
    d = Math.max(d, Math.abs(v.dot(r)) / tanH + v.dot(f), Math.abs(v.dot(up)) / tanV + v.dot(f));
  }
  return d * 1.02;
};
function frameView() {
  const c = shownBox.getCenter(new THREE.Vector3());
  c.y = shownBox.min.y + (shownBox.max.y - shownBox.min.y) * (DISPLAY === 90 ? 0.42 : 0.3);
  controls.target.copy(c);
  camera.position.copy(c).add(VIEW_DIR.clone().multiplyScalar(fitDistance(shownBox)));
  const size = shownBox.getSize(new THREE.Vector3()).length();
  const d = size * 1.6;
  sun.position.copy(c).add(new THREE.Vector3(-0.55 * d, 1.25 * d, 0.75 * d));
  sun.target.position.copy(c);
  const cam = sun.shadow.camera as THREE.OrthographicCamera;
  cam.left = cam.bottom = -size; cam.right = cam.top = size;
  cam.near = 1; cam.far = d * 4;
  cam.updateProjectionMatrix();
  fill.position.copy(c).add(new THREE.Vector3(d, 0.4 * d, 0.6 * d));
  back.position.copy(c).add(DISPLAY === 90 ? new THREE.Vector3(0.35 * d, 0.85 * d, -1.3 * d) : new THREE.Vector3(0.6 * d, 0.9 * d, -1.2 * d));
  back.target.position.copy(c);
  const bc = back.shadow.camera as THREE.OrthographicCamera;
  bc.left = bc.bottom = -size; bc.right = bc.top = size;
  bc.near = 1; bc.far = d * 4;
  bc.updateProjectionMatrix();
  const camDist = camera.position.distanceTo(controls.target);
  scene.fog = new THREE.Fog(BG, camDist + size * 0.9, camDist + size * 3.2);
  ground.scale.set(size * 14, size * 14, 1);
  ground.position.set(c.x, shownBox.min.y - T - 0.05, c.z);
}
frameView();

// ---------- timeline ----------
const $ = (id: string) => document.getElementById(id)!;
const scrub = $("scrub") as HTMLInputElement;
scrub.min = String(MIN_OPEN);
scrub.max = String(DISPLAY);
const angleEl = $("angle");
const playBtn = $("play");
let theta = MIN_OPEN;
let playing = false;
let phase = 0; // 0 opening, 1 holding open, 2 closing, 3 holding closed
let phaseT = 0;
let last = performance.now();
const OPEN_S = 2.6, HOLD_OPEN = 2.2, HOLD_CLOSED = 0.7;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
function setPlaying(p: boolean) {
  playing = p;
  playBtn.classList.toggle("on", p);
  playBtn.setAttribute("aria-label", p ? "Pause" : "Play");
  if (p) {
    const k = (theta - MIN_OPEN) / (DISPLAY - MIN_OPEN);
    if (k > 0.999) { phase = 2; phaseT = 0; } else { phase = 0; phaseT = invEase(k) * OPEN_S; }
  }
  last = performance.now();
}
function invEase(y: number) { let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (ease(m) < y) lo = m; else hi = m; } return lo; }
playBtn.addEventListener("click", () => setPlaying(!playing));
scrub.addEventListener("input", () => { setPlaying(false); theta = Number(scrub.value); });
$("to-closed").addEventListener("click", () => { setPlaying(false); theta = MIN_OPEN; });
$("to-open").addEventListener("click", () => { setPlaying(false); theta = DISPLAY; });
window.addEventListener("keydown", (e) => { if (e.code === "Space") { e.preventDefault(); setPlaying(!playing); } });

function tick(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (playing) {
    phaseT += dt;
    if (phase === 0) { theta = MIN_OPEN + (DISPLAY - MIN_OPEN) * ease(Math.min(1, phaseT / OPEN_S)); if (phaseT >= OPEN_S) { phase = 1; phaseT = 0; } }
    else if (phase === 1) { if (phaseT >= HOLD_OPEN) { phase = 2; phaseT = 0; } }
    else if (phase === 2) { theta = DISPLAY - (DISPLAY - MIN_OPEN) * ease(Math.min(1, phaseT / OPEN_S)); if (phaseT >= OPEN_S) { phase = 3; phaseT = 0; } }
    else if (phaseT >= HOLD_CLOSED) { phase = 0; phaseT = 0; }
  }
  pose(theta);
  scrub.value = String(theta);
  scrub.style.setProperty("--p", `${((theta - MIN_OPEN) / (DISPLAY - MIN_OPEN)) * 100}%`);
  angleEl.textContent = `${Math.round(theta)}°`;
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
function resize() {
  renderer.setSize(host.clientWidth, host.clientHeight);
  camera.aspect = host.clientWidth / host.clientHeight;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", () => { resize(); frameView(); });

// ---------- checks and dieline ----------
const r = DATA.report;
$("checks-btn").textContent = r.ok ? `${r.checks.length} checks passed` : r.summary;
if (!r.ok) $("checks-btn").classList.add("bad");
const list = $("checks");
const item = (cls: string, mark: string, name: string, detail?: string) => {
  const li = document.createElement("li");
  li.className = cls;
  li.innerHTML = `<span class="mark">${mark}</span><span class="cn"></span>${detail ? '<span class="cd"></span>' : ""}`;
  (li.querySelector(".cn") as HTMLElement).textContent = name;
  if (detail) (li.querySelector(".cd") as HTMLElement).textContent = detail;
  list.appendChild(li);
};
for (const c of r.checks) item(c.passed ? "pass" : "fail", c.passed ? "✓" : "✕", c.name, c.detail);
for (const i of r.issues) item(i.severity === "error" ? "fail" : "warn", i.severity === "error" ? "✕" : "!", i.message, i.fix);
$("checks-btn").addEventListener("click", () => document.body.classList.toggle("show-checks"));
$("dieline-btn").addEventListener("click", () => document.body.classList.toggle("show-dieline"));
$("dieline-close").addEventListener("click", () => document.body.classList.remove("show-dieline"));
$("dieline-art").innerHTML = DATA.svg.replace(/^<\?xml[^>]*>/, "").replace(/<svg([^>]*?) width="[^"]*" height="[^"]*"/, "<svg$1");
const download = (name: string, text: string, type: string) => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
};
$("dl-svg").addEventListener("click", () => download(`${DATA.slug}.svg`, DATA.svg, "image/svg+xml"));
$("dl-dxf").addEventListener("click", () => download(`${DATA.slug}.dxf`, DATA.dxf, "application/dxf"));

const params = new URLSearchParams(location.search);
if (params.has("a")) theta = Math.max(MIN_OPEN, Math.min(DISPLAY, Number(params.get("a"))));
if (params.has("dieline")) document.body.classList.add("show-dieline");
if (params.has("checks")) document.body.classList.add("show-checks");
(window as any).__setAngle = (a: number) => { setPlaying(false); theta = a; };
(window as any).__view = (x: number, y: number, z: number) => { camera.position.copy(controls.target).add(new THREE.Vector3(x, y, z).normalize().multiplyScalar(camera.position.distanceTo(controls.target))); };
requestAnimationFrame(tick);
if (!params.has("a") && !params.has("still")) setTimeout(() => setPlaying(true), 700);
