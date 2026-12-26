import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import earcut from "earcut";
import { transforms, stepState } from "../src/fold.js";
import { stepGuide, FLAT_INSTRUCTION } from "../src/instructions.js";
import { stepCues } from "../src/cues.js";
import type { Pattern, Panel } from "../src/pattern.js";
import type { Affine } from "../src/geometry/vec.js";

interface Payload {
  pattern: Pattern;
  report: { ok: boolean; summary: string; checks: { name: string; passed: boolean; detail: string }[]; issues: { severity: string; message: string }[]; measurements: any };
  svg: string;
  dxf: string;
  slug: string;
}
const DATA: Payload = (window as any).__FOLD__;
const P = DATA.pattern;
const T = P.material.thickness;

// ---------- palette ----------
const FINISHES = {
  kraft: { out: 0xc4986a, inn: 0xcfab80, edge: 0x8f6a45, grain: 0.10, rough: 0.92 },
  white: { out: 0xf3f1ec, inn: 0xe4ded2, edge: 0xcfc7b8, grain: 0.035, rough: 0.78 },
  black: { out: 0x242427, inn: 0xcdbf9f, edge: 0x2e2c2a, grain: 0.05, rough: 0.6 },
} as const;
const fin = FINISHES[P.material.finish] ?? FINISHES.kraft;

function fiberTexture(base: number, amount: number): THREE.CanvasTexture {
  const s = 512;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d")!;
  const col = new THREE.Color(base);
  g.fillStyle = `#${col.getHexString()}`;
  g.fillRect(0, 0, s, s);
  const img = g.getImageData(0, 0, s, s);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  // fine noise
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rnd() - 0.5) * 255 * amount * 0.55;
    img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
  // fibres
  g.globalAlpha = amount * 1.6;
  for (let i = 0; i < 1400; i++) {
    const x = rnd() * s, y = rnd() * s, len = 4 + rnd() * 16, a = rnd() * Math.PI;
    const dark = rnd() < 0.55;
    g.strokeStyle = dark ? "rgba(60,40,20,0.5)" : "rgba(255,245,230,0.5)";
    g.lineWidth = 0.4 + rnd() * 0.6;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// ---------- renderer ----------
const host = document.getElementById("stage")!;
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(host.clientWidth, host.clientHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.92;
renderer.outputColorSpace = THREE.SRGBColorSpace;
host.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.38;

const camera = new THREE.PerspectiveCamera(32, host.clientWidth / host.clientHeight, 1, 20000);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI * 0.495;

const hemi = new THREE.HemisphereLight(0xfffaf2, 0xcfc4b4, 0.55);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff8ef, 2.6);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.radius = 6;
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.6;
scene.add(sun, sun.target);
const rim = new THREE.DirectionalLight(0xfff1e0, 0.6);
scene.add(rim);
// soft light from the viewer, raised in step-by-step mode so the folding panels are never in shadow
const fill = new THREE.DirectionalLight(0xfffaf3, 0);
scene.add(fill, fill.target);

const ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ opacity: 0.16 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// ---------- panels ----------
const matOut = new THREE.MeshStandardMaterial({ color: 0xffffff, map: fiberTexture(fin.out, fin.grain), roughness: fin.rough, metalness: 0 });
const matIn = new THREE.MeshStandardMaterial({ color: 0xffffff, map: fiberTexture(fin.inn, fin.grain * 0.9), roughness: 0.95, metalness: 0 });
const matEdge = new THREE.MeshStandardMaterial({ color: fin.edge, roughness: 0.95, metalness: 0 });
const FOLD_BLUE = 0x1a94cf;
// the folding panels glow a touch lighter in their own colour; their outline and crease turn fold-line blue
const hi = (m: THREE.MeshStandardMaterial, base: number) => { const c = m.clone(); c.emissive = new THREE.Color(base); c.emissiveIntensity = P.material.finish === "black" ? 0.12 : 0.16; return c; };
const HI = [hi(matOut, fin.out), hi(matIn, fin.inn), matEdge];
const NORMAL = [matOut, matIn, matEdge];

/** Board slab for one panel: printed face at z = -layer*T, inside face T below it. UVs in sheet millimetres. */
function slab(panel: Panel): THREE.BufferGeometry {
  const o = panel.outline;
  const z0 = -(panel.layer ?? 0) * (T * 1.02);
  const z1 = z0 - T;
  const idx = earcut(o.flat());
  const pos: number[] = [], nor: number[] = [], uv: number[] = [];
  const groups: [number, number, number][] = [];
  const uvs = 1 / 120;
  let start = 0;
  // printed face
  for (let k = 0; k < idx.length; k += 3) for (const j of [idx[k], idx[k + 1], idx[k + 2]]) {
    pos.push(o[j][0], o[j][1], z0); nor.push(0, 0, 1); uv.push(o[j][0] * uvs, o[j][1] * uvs);
  }
  groups.push([start, idx.length, 0]); start += idx.length;
  // inside face (reversed winding)
  for (let k = 0; k < idx.length; k += 3) for (const j of [idx[k + 2], idx[k + 1], idx[k]]) {
    pos.push(o[j][0], o[j][1], z1); nor.push(0, 0, -1); uv.push(o[j][0] * uvs, o[j][1] * uvs);
  }
  groups.push([start, idx.length, 1]); start += idx.length;
  // edges
  let n = 0;
  for (let i = 0; i < o.length; i++) {
    const a = o[i], b = o[(i + 1) % o.length];
    const ex = b[0] - a[0], ey = b[1] - a[1];
    const l = Math.hypot(ex, ey) || 1;
    const nx = ey / l, ny = -ex / l; // outward for CCW
    const quad = [[a, z0], [b, z0], [b, z1], [a, z0], [b, z1], [a, z1]] as const;
    for (const [p, z] of quad) { pos.push(p[0], p[1], z); nor.push(nx, ny, 0); uv.push(0, 0); n++; }
  }
  groups.push([start, n, 2]);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  for (const [s, c, m] of groups) g.addGroup(s, c, m);
  return g;
}

const root = new THREE.Group();
scene.add(root);
const MAP = new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1); // pattern (x, y, z) -> world (x, -z, y)
const meshes = new Map<string, THREE.Mesh>();
const creaseLines: { line: THREE.LineSegments; panel: Panel }[] = [];
const outlines = new Map<string, THREE.Line>();
const edgeLineMat = new THREE.LineBasicMaterial({ color: 0x3a2a1a, transparent: true, opacity: P.material.finish === "black" ? 0.5 : 0.16 });
const creaseMat = new THREE.LineBasicMaterial({ color: 0x5b4632, transparent: true, opacity: 0.35 });
const edgeHiMat = new THREE.LineBasicMaterial({ color: FOLD_BLUE, transparent: true, opacity: 0.75 });
let highlighted = new Set<string>();
for (const panel of P.panels) {
  const mesh = new THREE.Mesh(slab(panel), [matOut, matIn, matEdge]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.matrixAutoUpdate = false;
  root.add(mesh);
  meshes.set(panel.id, mesh);
  {
    const z = -(panel.layer ?? 0) * (T * 1.02) + 0.03;
    const pts = panel.outline.map((q) => new THREE.Vector3(q[0], q[1], z));
    const g = new THREE.BufferGeometry().setFromPoints([...pts, pts[0]]);
    const edge = new THREE.Line(g, edgeLineMat);
    edge.matrixAutoUpdate = false;
    root.add(edge);
    outlines.set(panel.id, edge);
  }
  if (panel.hinge) {
    const z = -(panel.layer ?? 0) * T + 0.06;
    const g = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(panel.hinge.a[0], panel.hinge.a[1], z), new THREE.Vector3(panel.hinge.b[0], panel.hinge.b[1], z),
    ]);
    const line = new THREE.LineSegments(g, creaseMat.clone());
    line.matrixAutoUpdate = false;
    root.add(line);
    creaseLines.push({ line, panel });
  }
}

// ---------- cues: fold arrows, x-ray of tuck flaps, see-through pieces ----------
const ARROW_DRAW_MS = 520;
const GHOST_OPACITY = 0.38;
const CUES = stepCues(P);
const cueRoot = new THREE.Group();
cueRoot.matrixAutoUpdate = false;
scene.add(cueRoot);
/**
 * A flat arrow, like the ones printed in assembly instructions: a band that follows the path with a sharp
 * triangular head, turned to face the camera so it never shows edge-on. White with a dark ink edge, so it reads
 * on kraft, white board and the cutting mat alike.
 */
function flatArrow(path: THREE.Vector3[], reach: number, onTop = false) {
  let len = 0;
  for (let i = 1; i < path.length; i++) len += path[i].distanceTo(path[i - 1]);
  if (len < 4) return null;
  const w = Math.max(1.5, Math.min(3.4, 0.48 * Math.sqrt(reach))); // band width, mm
  const headLen = Math.min(w * 3.4, len * 0.4), headW = w * 2.7;
  const curve = new THREE.CatmullRomCurve3(path);
  const t0 = Math.min(0.06, 3 / len), t1 = 1 - headLen / len;
  const N = 60;
  const C: THREE.Vector3[] = [], TAN: THREE.Vector3[] = [], HALF: number[] = [];
  for (let i = 0; i <= N; i++) {
    const t = t0 + ((t1 - t0) * i) / N;
    C.push(curve.getPointAt(t)); TAN.push(curve.getTangentAt(t));
    HALF.push((w / 2) * (0.35 + 0.65 * Math.min(1, i / N / 0.25))); // thin tail, full body
  }
  const tip = curve.getPointAt(1);
  const idx: number[] = [];
  for (let i = 1; i <= N; i++) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const body = new THREE.BufferGeometry();
  body.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array((N + 1) * 6), 3));
  body.setIndex(idx);
  const head = new THREE.BufferGeometry();
  head.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(9), 3));
  const edgeB = new THREE.BufferGeometry();
  edgeB.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array((2 * N + 2) * 3), 3));
  const edgeH = new THREE.BufferGeometry();
  edgeH.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(15), 3));
  const fill = new THREE.MeshBasicMaterial({ color: 0xfbf8f1, side: THREE.DoubleSide, transparent: true, opacity: 0, depthTest: !onTop });
  const ink = new THREE.LineBasicMaterial({ color: 0x17251f, transparent: true, opacity: 0, depthTest: !onTop });
  const bodyMesh = new THREE.Mesh(body, fill), headMesh = new THREE.Mesh(head, fill);
  const edgeBody = new THREE.Line(edgeB, ink), edgeHead = new THREE.Line(edgeH, ink);
  const group = new THREE.Group();
  for (const o of [bodyMesh, headMesh, edgeBody, edgeHead]) { o.renderOrder = onTop ? 7 : 3; o.frustumCulled = false; group.add(o); }
  group.visible = false;
  const s = new THREE.Vector3(), v = new THREE.Vector3();
  const side = (c: THREE.Vector3, tan: THREE.Vector3, eye: THREE.Vector3) => {
    s.crossVectors(tan, v.subVectors(eye, c));
    if (s.lengthSq() < 1e-9) s.set(1, 0, 0);
    return s.normalize();
  };
  return {
    group, fill, ink, geos: [body, head, edgeB, edgeH],
    /** Turn the band toward the eye (given in the arrow's own frame). */
    face(eye: THREE.Vector3) {
      const bp = body.attributes.position as THREE.BufferAttribute, ep = edgeB.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i <= N; i++) {
        side(C[i], TAN[i], eye);
        const h = HALF[i];
        bp.setXYZ(2 * i, C[i].x + s.x * h, C[i].y + s.y * h, C[i].z + s.z * h);
        bp.setXYZ(2 * i + 1, C[i].x - s.x * h, C[i].y - s.y * h, C[i].z - s.z * h);
        // edge: left side from head to tail, then right side from tail to head
        ep.setXYZ(N - i, C[i].x + s.x * h, C[i].y + s.y * h, C[i].z + s.z * h);
        ep.setXYZ(N + 1 + i, C[i].x - s.x * h, C[i].y - s.y * h, C[i].z - s.z * h);
      }
      bp.needsUpdate = ep.needsUpdate = true;
      side(C[N], TAN[N], eye);
      const hl = C[N].clone().addScaledVector(s, headW / 2), hr = C[N].clone().addScaledVector(s, -headW / 2);
      const hp = head.attributes.position as THREE.BufferAttribute, eh = edgeH.attributes.position as THREE.BufferAttribute;
      hp.setXYZ(0, hl.x, hl.y, hl.z); hp.setXYZ(1, hr.x, hr.y, hr.z); hp.setXYZ(2, tip.x, tip.y, tip.z);
      const l = C[N].clone().addScaledVector(s, HALF[N]), r = C[N].clone().addScaledVector(s, -HALF[N]);
      for (const [k, q] of [l, hl, tip, hr, r].entries()) eh.setXYZ(k, q.x, q.y, q.z);
      hp.needsUpdate = eh.needsUpdate = true;
    },
    /** Show the first share of the arrow (0..1), head last. */
    reveal(k: number) {
      const n = Math.max(0, Math.min(N, Math.round(N * k)));
      body.setDrawRange(0, n * 6);
      edgeB.setDrawRange(N - n, 2 * n + 2);
      headMesh.visible = edgeHead.visible = k >= 0.999;
    },
    setOpacity(o: number) { fill.opacity = o; ink.opacity = 0.9 * o; },
  };
}
const arrows = new Map<number, NonNullable<ReturnType<typeof flatArrow>>[]>();
for (const cue of CUES) {
  const list: NonNullable<ReturnType<typeof flatArrow>>[] = [];
  for (const a of cue.arrows) {
    const arrow = flatArrow(a.path.map((q) => new THREE.Vector3(q[0], q[1], q[2])), a.reach, a.kind === "slide");
    if (!arrow) continue;
    cueRoot.add(arrow.group);
    list.push(arrow);
  }
  arrows.set(cue.n, list);
}
// tuck flaps drawn through the wall they slide behind
const xrayFill = new THREE.MeshBasicMaterial({ color: FOLD_BLUE, transparent: true, opacity: 0.3, depthTest: false, depthWrite: false });
const xrayLine = new THREE.LineDashedMaterial({ color: 0x0d6fa3, dashSize: 2.2, gapSize: 1.6, transparent: true, opacity: 0.95, depthTest: false, depthWrite: false });
const xrays = new Map<string, { fill: THREE.Mesh; line: THREE.Line }>();
for (const cue of CUES) for (const id of cue.xray) {
  if (xrays.has(id)) continue;
  const fill = new THREE.Mesh(meshes.get(id)!.geometry, xrayFill);
  const line = new THREE.Line(outlines.get(id)!.geometry, xrayLine);
  line.computeLineDistances();
  for (const o of [fill, line]) { o.matrixAutoUpdate = false; o.renderOrder = 6; o.visible = false; root.add(o); }
  xrays.set(id, { fill, line });
}
// a piece that another slides into or over shows as frosted film
const GHOST = [0xf6f1e7, 0xf0e8da, 0xd9cfbf].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0, transparent: true, opacity: GHOST_OPACITY, depthWrite: false }));
const ghostEdgeMat = new THREE.LineBasicMaterial({ color: 0x2a1c10, transparent: true, opacity: 0.85, depthWrite: false });
let ghosted = new Set<string>();
let revealT0 = -1e9;
/** Set once the timeline state below exists (pose runs earlier, for framing). */
let cuesLive = false;
function cueWeight(x: number, s: number): number {
  const a = x - (s - 1);
  if (a <= -0.02 || a >= 1.1) return 0;
  return Math.min(Math.min(1, (a + 0.02) / 0.1), a <= 0.92 ? 1 : Math.max(0, 1 - (a - 0.92) / 0.18));
}
function applyMaterials() {
  for (const panel of P.panels) {
    const id = panel.id, mesh = meshes.get(id)!, ghost = ghosted.has(id), on = highlighted.has(id);
    mesh.material = ghost ? GHOST : on ? HI : NORMAL;
    mesh.renderOrder = ghost ? 2 : 0;
    mesh.castShadow = !ghost;
    outlines.get(id)!.material = on ? edgeHiMat : ghost ? ghostEdgeMat : edgeLineMat;
  }
}
function updateCues(x: number) {
  const now = performance.now();
  const ghost = new Set<string>();
  let gw = 0, xw = 0;
  const xrayOn = new Set<string>();
  for (const cue of CUES) {
    let w = 0, reveal = 1;
    if (mode === "steps") {
      if (cue.n === cur) { w = 1; reveal = Math.max(0, Math.min(1, (now - revealT0) / ARROW_DRAW_MS)); }
    } else if (playing || (x > 1e-3 && x < STEPS - 1e-3)) w = cueWeight(x, cue.n);
    for (const a of arrows.get(cue.n) ?? []) {
      a.group.visible = w > 0.01;
      a.setOpacity(w);
      a.reveal(1 - Math.pow(1 - reveal, 3));
    }
    if (w > 0.01) {
      for (const id of cue.ghost) { ghost.add(id); gw = Math.max(gw, w); }
      for (const id of cue.xray) { xrayOn.add(id); xw = Math.max(xw, w); }
    }
  }
  for (const [id, o] of xrays) {
    const on = xrayOn.has(id);
    o.fill.visible = o.line.visible = on;
    if (!on) continue;
    const m = meshes.get(id)!.matrix;
    o.fill.matrix.copy(m); o.line.matrix.copy(m);
    o.fill.matrixWorldNeedsUpdate = o.line.matrixWorldNeedsUpdate = true;
  }
  xrayFill.opacity = 0.3 * xw;
  xrayLine.opacity = 0.95 * xw;
  for (const m of GHOST) m.opacity = 1 - (1 - GHOST_OPACITY) * gw;
  if (ghost.size !== ghosted.size || [...ghost].some((id) => !ghosted.has(id))) { ghosted = ghost; applyMaterials(); }
}
/** In step-by-step mode the step's arrows are part of what the camera keeps in view. */
function withArrows(box: THREE.Box3): THREE.Box3 {
  if (mode !== "steps" || !cur) return box;
  // a piece sliding onto another: keep both pieces and the arrow in view
  if (CUES[cur - 1]?.arrows.some((a) => a.kind === "slide")) {
    const b = box.clone();
    for (const a of CUES[cur - 1].arrows) for (const q of a.path) b.expandByPoint(new THREE.Vector3(q[0], q[1], q[2]).applyMatrix4(cueRoot.matrix));
    return b;
  }
  // frame what this step moves (its panels and arrows), never less than about half the box, so small flaps read
  const b = new THREE.Box3();
  const v = new THREE.Vector3();
  for (const id of highlighted) {
    const mesh = meshes.get(id), panel = P.panels.find((x) => x.id === id);
    if (!mesh || !panel) continue;
    for (const q of panel.outline) b.expandByPoint(v.set(q[0], q[1], 0).applyMatrix4(mesh.matrix));
  }
  for (const a of CUES[cur - 1]?.arrows ?? []) for (const q of a.path) b.expandByPoint(v.set(q[0], q[1], q[2]).applyMatrix4(cueRoot.matrix));
  if (b.isEmpty()) return box;
  const full = box.clone().union(b).getSize(new THREE.Vector3()).length();
  const size = b.getSize(new THREE.Vector3()).length();
  const want = Math.min(full, Math.max(size * 1.5, full * 0.45));
  if (size < want) {
    const c = b.getCenter(new THREE.Vector3());
    const k = want / Math.max(size, 1e-3);
    b.min.sub(c).multiplyScalar(k).add(c);
    b.max.sub(c).multiplyScalar(k).add(c);
    b.min.y = Math.max(b.min.y, 0);
  }
  return b;
}

const toM4 = (a: Affine) => new THREE.Matrix4().set(a.r[0], a.r[1], a.r[2], a.t[0], a.r[3], a.r[4], a.r[5], a.t[1], a.r[6], a.r[7], a.r[8], a.t[2], 0, 0, 0, 1);
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const STEPS = P.steps.length;

/** Places every panel for timeline value u in [0, STEPS]; returns the world bounding box. */
const tmp = new THREE.Vector3();
function pose(u: number): THREE.Box3 {
  const tr = transforms(P, stepState(P, u, ease));
  let minY = Infinity;
  const mats = new Map<string, THREE.Matrix4>();
  for (const panel of P.panels) {
    const m = new THREE.Matrix4().multiplyMatrices(MAP, toM4(tr.get(panel.id)!));
    mats.set(panel.id, m);
    for (const q of panel.outline) for (const z of [0, -T * (1 + (panel.layer ?? 0))]) {
      tmp.set(q[0], q[1], z).applyMatrix4(m);
      if (tmp.y < minY) minY = tmp.y;
    }
  }
  const lift = new THREE.Matrix4().makeTranslation(0, -minY, 0);
  cueRoot.matrix.multiplyMatrices(lift, MAP);
  cueRoot.matrixWorldNeedsUpdate = true;
  const box = new THREE.Box3();
  for (const panel of P.panels) {
    const m = new THREE.Matrix4().multiplyMatrices(lift, mats.get(panel.id)!);
    const mesh = meshes.get(panel.id)!;
    mesh.matrix.copy(m);
    mesh.matrixWorldNeedsUpdate = true;
    const ol = outlines.get(panel.id)!;
    ol.matrix.copy(m);
    ol.matrixWorldNeedsUpdate = true;
    for (const q of panel.outline) box.expandByPoint(tmp.set(q[0], q[1], 0).applyMatrix4(m));
  }
  for (const { line, panel } of creaseLines) {
    const parent = panel.parent ? meshes.get(panel.parent)! : null;
    line.matrix.copy(parent ? parent.matrix : meshes.get(panel.id)!.matrix);
    line.matrixWorldNeedsUpdate = true;
    const k = Math.min(1, u - ((panel.step ?? 1) - 1));
    const mat = line.material as THREE.LineBasicMaterial;
    if (highlighted.has(panel.id)) { mat.color.setHex(FOLD_BLUE); mat.opacity = 1; }
    else { mat.color.setHex(0x5b4632); mat.opacity = 0.4 - 0.26 * Math.max(0, Math.min(1, k)); }
  }
  if (cuesLive) updateCues(u);
  return box;
}

// ---------- framing ----------
const finalBox = pose(STEPS);
const flatBox = pose(0);
const frontId = P.view?.front;
function frontDir(): THREE.Vector3 {
  pose(STEPS);
  const m = frontId ? meshes.get(frontId)!.matrix : null;
  const n = new THREE.Vector3(0, 0, 1);
  if (m) n.transformDirection(m);
  n.y = 0;
  if (n.lengthSq() < 1e-6) n.set(0, 0, 1);
  return n.normalize();
}
const FRONT = frontDir();
const SIDE = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), FRONT).normalize();
const VIEW_DIR = FRONT.clone().multiplyScalar(1).add(SIDE.clone().multiplyScalar(-0.62)).add(new THREE.Vector3(0, 0.78, 0)).normalize();

/** Smallest camera distance along `dir` that shows every corner of the box between the header and the dock. */
/** Screen space taken by the title above and the controls below, px. The model is framed between them. */
const insets = { top: 150, bottom: 150 };
function measureInsets() {
  const H = host.clientHeight;
  const head = document.querySelector("header")?.getBoundingClientRect();
  const tr = document.querySelector(".top-right")?.getBoundingClientRect();
  const panel = document.getElementById(document.body.classList.contains("mode-steps") ? "guide" : "dock-el")?.getBoundingClientRect()
    ?? document.querySelector(".dock")?.getBoundingClientRect();
  insets.top = Math.max(head?.bottom ?? 0, tr?.bottom ?? 0) + 8;
  insets.bottom = panel && panel.height ? H - panel.top + 8 : 120;
  camera.setViewOffset(host.clientWidth, H, 0, (insets.bottom - insets.top) / 2, host.clientWidth, H);
}
const fitDistance = (box: THREE.Box3, dir: THREE.Vector3 = VIEW_DIR) => {
  const c = box.getCenter(new THREE.Vector3());
  const f = dir.clone().normalize();
  const r = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), f).normalize();
  const up = new THREE.Vector3().crossVectors(f, r);
  const H = host.clientHeight;
  const usable = Math.max(0.35, (H - insets.top - insets.bottom - 40) / H);
  const tanV = Math.tan(((camera.fov * Math.PI) / 180) / 2) * usable;
  const tanH = Math.tan(((camera.fov * Math.PI) / 180) / 2) * camera.aspect * 0.82;
  let d = 1;
  for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
    const v = new THREE.Vector3(x, y, z).sub(c);
    d = Math.max(d, Math.abs(v.dot(r)) / tanH + v.dot(f), Math.abs(v.dot(up)) / tanV + v.dot(f));
  }
  return d * 1.04;
};
const target = new THREE.Vector3();
/** Direction the camera settles on: the default three-quarter view, or turned toward what folds in the current step. */
const viewDir = VIEW_DIR.clone();
let desiredTarget = new THREE.Vector3();
let desiredDist = 0;
let userMoved = false;
controls.addEventListener("start", () => { userMoved = true; });

function placeLights(box: THREE.Box3) {
  const c = box.getCenter(new THREE.Vector3());
  const r = Math.max(60, box.getSize(new THREE.Vector3()).length());
  const d = r * 2.2;
  sun.position.copy(c).add(FRONT.clone().multiplyScalar(0.35 * d)).add(SIDE.clone().multiplyScalar(-0.75 * d)).add(new THREE.Vector3(0, 1.25 * d, 0));
  sun.target.position.copy(c);
  const cam = sun.shadow.camera as THREE.OrthographicCamera;
  cam.left = cam.bottom = -r * 1.2; cam.right = cam.top = r * 1.2;
  cam.near = 1; cam.far = d * 4;
  cam.updateProjectionMatrix();
  rim.position.copy(c).add(FRONT.clone().multiplyScalar(-d)).add(SIDE.clone().multiplyScalar(d)).add(new THREE.Vector3(0, 0.5 * d, 0));
  ground.scale.set(r * 12, r * 12, 1);
  ground.position.set(c.x, 0, c.z);
}
measureInsets();
const both = flatBox.clone().union(finalBox);
placeLights(both);
{
  const c = flatBox.getCenter(new THREE.Vector3());
  target.copy(c);
  camera.position.copy(c).add(VIEW_DIR.clone().multiplyScalar(fitDistance(flatBox) * 0.92));
  controls.target.copy(target);
}

// ---------- timeline ----------
let u = 0;
let playing = false;
let last = performance.now();
const SPEED = 1 / 1.05; // steps per second
let holdUntil = 0;

const $ = (id: string) => document.getElementById(id)!;
const scrub = $("scrub") as HTMLInputElement;
scrub.max = String(STEPS);
const stepLabel = $("step-label");
const stepCount = $("step-count");
const playBtn = $("play");
const ticks = $("ticks");
for (let i = 1; i < STEPS; i++) {
  const s = document.createElement("span");
  s.style.left = `${(i / STEPS) * 100}%`;
  ticks.appendChild(s);
}
function setPlaying(p: boolean) {
  playing = p;
  playBtn.classList.toggle("on", p);
  playBtn.setAttribute("aria-label", p ? "Pause" : "Play");
  if (p && u >= STEPS - 1e-3) u = 0;
  last = performance.now();
}
playBtn.addEventListener("click", () => setPlaying(!playing));
scrub.addEventListener("input", () => { setPlaying(false); u = Number(scrub.value); });
$("to-flat").addEventListener("click", () => { setPlaying(false); u = 0; });
$("to-folded").addEventListener("click", () => { setPlaying(false); u = STEPS; });
window.addEventListener("keydown", (e) => {
  if (mode === "steps") {
    if (e.code === "ArrowRight" || e.code === "Space" || e.code === "Enter") { e.preventDefault(); goStep(cur + 1); }
    if (e.code === "ArrowLeft") { e.preventDefault(); goStep(cur - 1); }
    return;
  }
  if (e.code === "Space") { e.preventDefault(); setPlaying(!playing); }
  if (e.code === "ArrowRight") { setPlaying(false); u = Math.min(STEPS, Math.floor(u + 1e-6) + 1); }
  if (e.code === "ArrowLeft") { setPlaying(false); u = Math.max(0, Math.ceil(u - 1e-6) - 1); }
});

// ---------- step by step ----------
const GUIDE = stepGuide(P);
let mode: "play" | "steps" = "play";
let cur = 0;
cuesLive = true;
/** Current step animation: from u0 to u1, started at t0 (ms). The model holds still once it arrives. */
let anim: { u0: number; u1: number; t0: number; dur: number } | null = null;
const gCount = $("g-count"), gTitle = $("g-title"), gActions = $("g-actions"), gDots = $("g-dots");
const gPrev = $("g-prev") as HTMLButtonElement, gNext = $("g-next") as HTMLButtonElement;
for (let i = 0; i <= STEPS; i++) {
  const b = document.createElement("button");
  b.setAttribute("aria-label", i === 0 ? "Start" : `Step ${i}`);
  b.addEventListener("click", () => goStep(i, true));
  gDots.appendChild(b);
}
function setHighlight(ids: string[]) {
  highlighted = new Set(ids);
  applyMaterials();
}
function renderGuide() {
  const g = cur > 0 ? GUIDE[cur - 1] : null;
  gCount.textContent = cur === 0 ? `Before you start · ${STEPS} steps` : `Step ${cur} of ${STEPS}`;
  gTitle.textContent = g ? g.title : "Cut it out";
  gActions.replaceChildren(...(g ? g.actions : [FLAT_INSTRUCTION]).map((a) => { const li = document.createElement("li"); li.textContent = a; return li; }));
  [...gDots.children].forEach((d, i) => { d.classList.toggle("done", i < cur); d.classList.toggle("now", i === cur); });
  gPrev.disabled = cur === 0;
  gNext.disabled = cur === STEPS;
  gNext.textContent = cur === 0 ? "Start" : cur === STEPS ? "Done" : "Next";
  measureInsets();
}
/** Go to step n: the step's folds play once, then the model holds still. Going back jumps. Clicking the current step replays it. */
function goStep(n: number, replay = false) {
  n = Math.max(0, Math.min(STEPS, n));
  if (n === cur && !replay) return;
  const forward = n === cur + 1 || (n === cur && n > 0);
  cur = n;
  const end = n;
  // the arrow draws itself first, then the panels follow it
  revealT0 = forward ? performance.now() : -1e9;
  if (forward && n > 0) anim = { u0: n - 1, u1: end, t0: performance.now() + (arrows.get(n)?.length ? ARROW_DRAW_MS * 0.8 : 0), dur: 1250 };
  else { anim = null; u = end; }
  setHighlight(n > 0 ? [...GUIDE[n - 1].moving, ...GUIDE[n - 1].tucked, ...P.panels.filter((x) => GUIDE[n - 1].pieces.includes(x.piece)).map((x) => x.id)] : []);
  aimAt(n);
  userMoved = false;
  renderGuide();
}
/** Turn the camera toward the panels that fold in step n (seen where they end up), so a fold under or behind the box is not hidden. */
function aimAt(n: number) {
  viewDir.copy(VIEW_DIR);
  if (n === 0 || !highlighted.size) return;
  const box = pose(n);
  const c = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3()).length();
  const m = new THREE.Vector3();
  const nrm = new THREE.Vector3(), axis = new THREE.Vector3();
  const base0 = new THREE.Vector3(VIEW_DIR.x, 0, VIEW_DIR.z).normalize();
  let k = 0, faces = 0;
  for (const id of highlighted) {
    const mesh = meshes.get(id)!;
    mesh.geometry.computeBoundingSphere();
    m.add(mesh.geometry.boundingSphere!.center.clone().applyMatrix4(mesh.matrix));
    k++;
    const panel = P.panels.find((x) => x.id === id)!;
    if (CUES[n - 1]?.xray.includes(id)) continue;
    nrm.add(new THREE.Vector3(0, 0, 1).transformDirection(mesh.matrix));
    faces++;
    if (panel.hinge) {
      const d = new THREE.Vector3(panel.hinge.b[0] - panel.hinge.a[0], panel.hinge.b[1] - panel.hinge.a[1], 0).transformDirection(mesh.matrix);
      d.y = 0;
      if (d.dot(base0) < 0) d.negate();
      axis.add(d);
    }
  }
  m.divideScalar(k).sub(c);
  const base = base0.clone();
  const hn = new THREE.Vector3(nrm.x, 0, nrm.z);
  // panels that close an end or a side: look at that face from a three-quarter angle, so the fold arrow shows from the side
  if (faces && hn.length() > 0.5 * faces && Math.abs(nrm.y) < hn.length() * 1.5) {
    const ax = axis.length() > 0.3 ? axis.normalize().multiplyScalar(0.75) : new THREE.Vector3();
    const dir = hn.normalize().add(ax).add(base.multiplyScalar(0.28)).normalize();
    dir.y = (CUES[n - 1]?.xray.length ?? 0) > 0 ? 0.58 : 0.24;
    viewDir.copy(dir.normalize());
    pose(u);
    return;
  }
  const h = new THREE.Vector3(m.x, 0, m.z);
  if (h.length() < size * 0.12) { pose(u); return; }
  h.normalize();
  const dir = base.multiplyScalar(0.45).add(h.multiplyScalar(0.9)).normalize();
  dir.y = m.y > size * 0.15 ? 0.95 : 0.62;
  viewDir.copy(dir.normalize());
  pose(u);
}
function setMode(m: "play" | "steps") {
  mode = m;
  document.body.classList.toggle("mode-steps", m === "steps");
  $("mode-play").classList.toggle("on", m === "play");
  $("mode-steps").classList.toggle("on", m === "steps");
  $("mode-play").setAttribute("aria-pressed", String(m === "play"));
  $("mode-steps").setAttribute("aria-pressed", String(m === "steps"));
  setPlaying(false);
  if (m === "steps") {
    // start from the step nearest to where the animation was
    cur = Math.max(0, Math.min(STEPS, Math.round(u)));
    anim = null;
    u = cur;
    setHighlight(cur > 0 ? [...GUIDE[cur - 1].moving, ...GUIDE[cur - 1].tucked] : []);
    aimAt(cur);
    renderGuide();
  } else { setHighlight([]); viewDir.copy(VIEW_DIR); }
  measureInsets();
}
$("mode-play").addEventListener("click", () => setMode("play"));
$("mode-steps").addEventListener("click", () => setMode("steps"));
gPrev.addEventListener("click", () => goStep(cur - 1));
gNext.addEventListener("click", () => goStep(cur + 1));
$("g-replay").addEventListener("click", () => goStep(cur, true));

function updateUi() {
  scrub.value = String(u);
  scrub.style.setProperty("--p", `${(u / STEPS) * 100}%`);
  const i = Math.min(STEPS, Math.max(1, Math.ceil(u - 1e-6) || 1));
  const done = u >= STEPS - 1e-3;
  stepCount.textContent = u <= 1e-3 ? "Flat" : done ? "Done" : `${i} / ${STEPS}`;
  stepLabel.textContent = u <= 1e-3 ? "Cut out, printed side down" : done ? "Assembled" : P.steps[i - 1].label;
}

function frame(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (mode === "play" && playing && now > holdUntil) {
    u = Math.min(STEPS, u + dt * SPEED);
    if (u >= STEPS) setPlaying(false);
  }
  if (mode === "steps" && anim) {
    const k = Math.max(0, Math.min(1, (now - anim.t0) / anim.dur));
    u = anim.u0 + (anim.u1 - anim.u0) * k;
    if (k >= 1) anim = null;
  }
  const box = withArrows(pose(u));
  if (!userMoved) {
    desiredTarget = box.getCenter(new THREE.Vector3());
    desiredDist = fitDistance(box, viewDir);
    const k = 1 - Math.pow(0.0015, dt);
    target.lerp(desiredTarget, k);
    const curDir = camera.position.clone().sub(controls.target).normalize();
    const curDist = camera.position.distanceTo(controls.target);
    const dist = curDist + (desiredDist - curDist) * k;
    controls.target.copy(target);
    camera.position.copy(target).add(curDir.lerp(viewDir, k * 0.5).normalize().multiplyScalar(dist));
  }
  fill.intensity += ((mode === "steps" ? 0.85 : 0) - fill.intensity) * Math.min(1, dt * 6);
  fill.position.copy(camera.position);
  fill.target.position.copy(controls.target);
  controls.update();
  {
    const eye = camera.position.clone().applyMatrix4(cueRoot.matrix.clone().invert());
    for (const list of arrows.values()) for (const a of list) if (a.group.visible) a.face(eye);
  }
  updateUi();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

function resize() {
  renderer.setSize(host.clientWidth, host.clientHeight);
  camera.aspect = host.clientWidth / host.clientHeight;
  measureInsets();
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);

// ---------- panels: report and dieline ----------
const r = DATA.report;
const badge = $("badge");
badge.classList.add(r.ok ? "ok" : "bad");
$("badge-text").textContent = r.ok ? `Folds correctly · ${r.checks.length} checks` : r.summary;
const checksEl = $("checks");
for (const c of r.checks) {
  const li = document.createElement("li");
  li.className = c.passed ? "pass" : "fail";
  li.innerHTML = `<span class="mark">${c.passed ? "✓" : "✕"}</span><span class="cn"></span><span class="cd"></span>`;
  (li.querySelector(".cn") as HTMLElement).textContent = c.name;
  (li.querySelector(".cd") as HTMLElement).textContent = c.detail;
  checksEl.appendChild(li);
}
for (const i of r.issues) {
  const li = document.createElement("li");
  li.className = i.severity === "error" ? "fail" : "warn";
  li.innerHTML = `<span class="mark">${i.severity === "error" ? "✕" : "!"}</span><span class="cn"></span>`;
  (li.querySelector(".cn") as HTMLElement).textContent = i.message;
  checksEl.appendChild(li);
}
badge.addEventListener("click", () => document.body.classList.toggle("show-checks"));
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
if (params.has("u")) u = Math.max(0, Math.min(STEPS, Number(params.get("u"))));
if (params.has("dieline")) document.body.classList.add("show-dieline");
if (params.has("checks")) document.body.classList.add("show-checks");
(window as any).__setU = (x: number) => { u = x; userMoved = false; };
(window as any).__snapCamera = () => {
  const box = pose(u);
  target.copy(box.getCenter(new THREE.Vector3()));
  controls.target.copy(target);
  camera.position.copy(target).add(viewDir.clone().multiplyScalar(fitDistance(box, viewDir)));
};
if (params.has("u")) (window as any).__snapCamera();
(window as any).__goStep = (n: number) => { if (mode !== "steps") setMode("steps"); goStep(n, true); anim = null; u = n; };
requestAnimationFrame(frame);
if (params.get("mode") === "steps") {
  setMode("steps");
  if (params.has("step")) { const n = Math.max(0, Math.min(STEPS, Math.round(Number(params.get("step"))))); goStep(n, true); anim = null; u = n; }
} else if (!params.has("u") && !params.has("still")) setTimeout(() => setPlaying(true), 900);
