// A reusable three.js view of a fold-engine pattern folding itself.
// Adapted from the engine's own preview (viewer/main.ts) so it can swap patterns live.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import earcut from "earcut";
import { transforms, stepState } from "./engine.bundle.js";
import type { Pattern, Panel, Affine } from "./engine.bundle.js";

const FOLD_BLUE = 0x1a94cf;

const FINISHES = {
  kraft: { out: 0xc4986a, inn: 0xcfab80, edge: 0x8f6a45, grain: 0.1, rough: 0.92 },
  white: { out: 0xf3f1ec, inn: 0xe4ded2, edge: 0xcfc7b8, grain: 0.035, rough: 0.78 },
  black: { out: 0x242427, inn: 0xcdbf9f, edge: 0x2e2c2a, grain: 0.05, rough: 0.6 },
} as const;
type Finish = keyof typeof FINISHES;

const textureCache = new Map<string, THREE.CanvasTexture>();
function fiberTexture(base: number, amount: number): THREE.CanvasTexture {
  const key = `${base}:${amount}`;
  const hit = textureCache.get(key);
  if (hit) return hit;
  const s = 512;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d")!;
  g.fillStyle = `#${new THREE.Color(base).getHexString()}`;
  g.fillRect(0, 0, s, s);
  const img = g.getImageData(0, 0, s, s);
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rnd() - 0.5) * 255 * amount * 0.55;
    img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
  g.globalAlpha = amount * 1.6;
  for (let i = 0; i < 1400; i++) {
    const x = rnd() * s, y = rnd() * s, len = 4 + rnd() * 16, a = rnd() * Math.PI;
    g.strokeStyle = rnd() < 0.55 ? "rgba(60,40,20,0.5)" : "rgba(255,245,230,0.5)";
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
  textureCache.set(key, t);
  return t;
}

function slab(panel: Panel, T: number): THREE.BufferGeometry {
  const o = panel.outline;
  const z0 = -(panel.layer ?? 0) * (T * 1.02);
  const z1 = z0 - T;
  const idx = earcut(o.flat());
  const pos: number[] = [], nor: number[] = [], uv: number[] = [];
  const groups: [number, number, number][] = [];
  const uvs = 1 / 120;
  let start = 0;
  for (let k = 0; k < idx.length; k += 3) for (const j of [idx[k], idx[k + 1], idx[k + 2]]) {
    pos.push(o[j][0], o[j][1], z0); nor.push(0, 0, 1); uv.push(o[j][0] * uvs, o[j][1] * uvs);
  }
  groups.push([start, idx.length, 0]); start += idx.length;
  for (let k = 0; k < idx.length; k += 3) for (const j of [idx[k + 2], idx[k + 1], idx[k]]) {
    pos.push(o[j][0], o[j][1], z1); nor.push(0, 0, -1); uv.push(o[j][0] * uvs, o[j][1] * uvs);
  }
  groups.push([start, idx.length, 1]); start += idx.length;
  let n = 0;
  for (let i = 0; i < o.length; i++) {
    const a = o[i], b = o[(i + 1) % o.length];
    const ex = b[0] - a[0], ey = b[1] - a[1];
    const l = Math.hypot(ex, ey) || 1;
    const nx = ey / l, ny = -ex / l;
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

const MAP = new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1);
const toM4 = (a: Affine) => new THREE.Matrix4().set(a.r[0], a.r[1], a.r[2], a.t[0], a.r[3], a.r[4], a.r[5], a.t[1], a.r[6], a.r[7], a.r[8], a.t[2], 0, 0, 0, 1);
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export interface ViewerOptions {
  /** Share of the height kept free at the top and bottom (px) when framing the box. */
  padTop?: number;
  padBottom?: number;
  /** Share of the width the box may use. */
  widthShare?: number;
  /** Shadow darkness on the ground. */
  shadow?: number;
  interactive?: boolean;
  /** Slow turn of the camera once the box is folded. */
  idleSpin?: boolean;
  speed?: number;
  /** Fixed size instead of the host's size (offscreen snapshots). */
  size?: [number, number];
  pixelRatio?: number;
}

export interface ViewerState {
  u: number;
  steps: number;
  playing: boolean;
  label: string;
  stepText: string;
}

export class FoldViewer {
  readonly renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls | null = null;
  private sun: THREE.DirectionalLight;
  private rim: THREE.DirectionalLight;
  /** Light from the viewer, raised in step-by-step mode so the folding panels are never in shadow. */
  private fill = new THREE.DirectionalLight(0xfffaf3, 0);
  private edgeLineMat: THREE.LineBasicMaterial | null = null;
  private edgeFocusMat = new THREE.LineBasicMaterial({ color: FOLD_BLUE, transparent: true, opacity: 0.8 });
  private focus = new Set<string>();
  private focusDir: THREE.Vector3 | null = null;
  private stepAnim: { u0: number; u1: number; t0: number; dur: number } | null = null;
  private stepMode = false;
  private ground: THREE.Mesh;
  private root = new THREE.Group();
  private P: Pattern | null = null;
  private T = 0.4;
  private meshes = new Map<string, THREE.Mesh>();
  private outlines = new Map<string, THREE.Line>();
  private creaseLines: { line: THREE.LineSegments; panel: Panel }[] = [];
  private disposables: { dispose(): void }[] = [];
  private baseMats: THREE.Material[] = [];
  private hlMats: THREE.Material[] = [];
  private FRONT = new THREE.Vector3(0, 0, 1);
  private SIDE = new THREE.Vector3(1, 0, 0);
  private VIEW_DIR = new THREE.Vector3(0, 1, 1).normalize();
  private target = new THREE.Vector3();
  private userMoved = false;
  private raf = 0;
  private last = 0;
  private spin = 0;
  private ro: ResizeObserver | null = null;
  private opts: Required<Omit<ViewerOptions, "size">> & { size?: [number, number] };
  u = 0;
  playing = false;
  onState: ((s: ViewerState) => void) | null = null;
  onFinish: (() => void) | null = null;

  constructor(private host: HTMLElement, options: ViewerOptions = {}) {
    this.opts = {
      padTop: 120, padBottom: 140, widthShare: 0.82, shadow: 0.22, interactive: true, idleSpin: false, speed: 1 / 1.05,
      pixelRatio: Math.min(window.devicePixelRatio, 2), ...options,
    };
    const [w, h] = this.size();
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(this.opts.pixelRatio);
    renderer.setSize(w, h);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.outline = "none";
    host.appendChild(renderer.domElement);
    this.renderer = renderer;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = env;
    this.scene.environmentIntensity = 0.4;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(30, w / h, 1, 20000);
    this.applyViewOffset();
    if (this.opts.interactive) {
      const c = new OrbitControls(this.camera, renderer.domElement);
      c.enableDamping = true;
      c.dampingFactor = 0.08;
      c.maxPolarAngle = Math.PI * 0.495;
      c.addEventListener("start", () => { this.userMoved = true; });
      this.controls = c;
    }
    this.scene.add(new THREE.HemisphereLight(0xfffaf2, 0xb9c4bc, 0.6));
    this.sun = new THREE.DirectionalLight(0xfff8ef, 2.6);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.radius = 6;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.6;
    this.scene.add(this.sun, this.sun.target);
    this.rim = new THREE.DirectionalLight(0xf0fff6, 0.7);
    this.scene.add(this.rim, this.fill, this.fill.target);
    this.ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ opacity: this.opts.shadow }));
    this.ground.rotation.x = -Math.PI / 2;
    this.ground.receiveShadow = true;
    this.scene.add(this.ground, this.root);

    if (!this.opts.size) {
      this.ro = new ResizeObserver(() => this.resize());
      this.ro.observe(host);
    }
  }

  private size(): [number, number] {
    if (this.opts.size) return this.opts.size;
    return [Math.max(1, this.host.clientWidth), Math.max(1, this.host.clientHeight)];
  }

  get steps() { return this.P?.steps.length ?? 1; }

  /** Show another pattern. With keep, the fold progress (as a share) and the user's camera are kept. */
  setPattern(p: Pattern, keep = false) {
    const share = this.P ? this.u / this.steps : 0;
    this.clear();
    this.P = p;
    this.T = p.material.thickness;
    const T = this.T;
    const fin = FINISHES[(p.material.finish as Finish)] ?? FINISHES.kraft;
    const matOut = new THREE.MeshStandardMaterial({ color: 0xffffff, map: fiberTexture(fin.out, fin.grain), roughness: fin.rough, metalness: 0 });
    const matIn = new THREE.MeshStandardMaterial({ color: 0xffffff, map: fiberTexture(fin.inn, fin.grain * 0.9), roughness: 0.95, metalness: 0 });
    const matEdge = new THREE.MeshStandardMaterial({ color: fin.edge, roughness: 0.95, metalness: 0 });
    const edgeLineMat = new THREE.LineBasicMaterial({ color: 0x3a2a1a, transparent: true, opacity: p.material.finish === "black" ? 0.5 : 0.16 });
    this.edgeLineMat = edgeLineMat;
    this.focus.clear();
    this.focusDir = null;
    this.stepAnim = null;
    this.disposables.push(matOut, matIn, matEdge, edgeLineMat);
    this.baseMats = [matOut, matIn, matEdge];
    const hlOut = new THREE.MeshStandardMaterial({ color: 0xe8644f, roughness: 0.8, metalness: 0, emissive: 0x5a1208, emissiveIntensity: 0.35 });
    const hlIn = new THREE.MeshStandardMaterial({ color: 0xf08a76, roughness: 0.9, metalness: 0 });
    const hlEdge = new THREE.MeshStandardMaterial({ color: 0xa23a2a, roughness: 0.9, metalness: 0 });
    this.hlMats = [hlOut, hlIn, hlEdge];
    this.disposables.push(hlOut, hlIn, hlEdge);
    for (const panel of p.panels) {
      const geo = slab(panel, T);
      this.disposables.push(geo);
      const mesh = new THREE.Mesh(geo, [matOut, matIn, matEdge]);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = false;
      this.root.add(mesh);
      this.meshes.set(panel.id, mesh);
      const z = -(panel.layer ?? 0) * (T * 1.02) + 0.03;
      const pts = panel.outline.map((q) => new THREE.Vector3(q[0], q[1], z));
      const og = new THREE.BufferGeometry().setFromPoints([...pts, pts[0]]);
      this.disposables.push(og);
      const edge = new THREE.Line(og, edgeLineMat);
      edge.matrixAutoUpdate = false;
      this.root.add(edge);
      this.outlines.set(panel.id, edge);
      if (panel.hinge) {
        const zz = -(panel.layer ?? 0) * T + 0.06;
        const hg = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(panel.hinge.a[0], panel.hinge.a[1], zz), new THREE.Vector3(panel.hinge.b[0], panel.hinge.b[1], zz),
        ]);
        const cm = new THREE.LineBasicMaterial({ color: 0x5b4632, transparent: true, opacity: 0.35 });
        this.disposables.push(hg, cm);
        const line = new THREE.LineSegments(hg, cm);
        line.matrixAutoUpdate = false;
        this.root.add(line);
        this.creaseLines.push({ line, panel });
      }
    }
    // framing directions
    this.pose(this.steps);
    const frontId = p.view?.front;
    const n = new THREE.Vector3(0, 0, 1);
    const fm = frontId ? this.meshes.get(frontId) : null;
    if (fm) n.transformDirection(fm.matrix);
    n.y = 0;
    if (n.lengthSq() < 1e-6) n.set(0, 0, 1);
    this.FRONT.copy(n.normalize());
    this.SIDE.crossVectors(new THREE.Vector3(0, 1, 0), this.FRONT).normalize();
    this.VIEW_DIR.copy(this.FRONT).add(this.SIDE.clone().multiplyScalar(-0.62)).add(new THREE.Vector3(0, 0.78, 0)).normalize();
    const finalBox = this.pose(this.steps);
    const flatBox = this.pose(0);
    this.placeLights(flatBox.clone().union(finalBox));
    this.u = keep ? Math.min(this.steps, share * this.steps) : 0;
    if (!keep) {
      this.userMoved = false;
      this.spin = 0;
      this.snapCamera();
    }
    this.emit();
    if (!this.raf) this.renderOnce();
  }

  private clear() {
    for (const o of [...this.root.children]) this.root.remove(o);
    for (const d of this.disposables) d.dispose();
    this.disposables = [];
    this.meshes.clear();
    this.outlines.clear();
    this.creaseLines = [];
  }

  private tmp = new THREE.Vector3();
  private pose(u: number): THREE.Box3 {
    const P = this.P!;
    const T = this.T;
    const tr = transforms(P, stepState(P, u, ease));
    let minY = Infinity;
    const mats = new Map<string, THREE.Matrix4>();
    for (const panel of P.panels) {
      const m = new THREE.Matrix4().multiplyMatrices(MAP, toM4(tr.get(panel.id)!));
      mats.set(panel.id, m);
      for (const q of panel.outline) for (const z of [0, -T * (1 + (panel.layer ?? 0))]) {
        this.tmp.set(q[0], q[1], z).applyMatrix4(m);
        if (this.tmp.y < minY) minY = this.tmp.y;
      }
    }
    const lift = new THREE.Matrix4().makeTranslation(0, -minY, 0);
    const box = new THREE.Box3();
    for (const panel of P.panels) {
      const m = new THREE.Matrix4().multiplyMatrices(lift, mats.get(panel.id)!);
      const mesh = this.meshes.get(panel.id)!;
      mesh.matrix.copy(m);
      mesh.matrixWorldNeedsUpdate = true;
      const ol = this.outlines.get(panel.id)!;
      ol.matrix.copy(m);
      ol.matrixWorldNeedsUpdate = true;
      for (const q of panel.outline) box.expandByPoint(this.tmp.set(q[0], q[1], 0).applyMatrix4(m));
    }
    for (const { line, panel } of this.creaseLines) {
      const parent = panel.parent ? this.meshes.get(panel.parent)! : null;
      line.matrix.copy(parent ? parent.matrix : this.meshes.get(panel.id)!.matrix);
      line.matrixWorldNeedsUpdate = true;
      const k = Math.min(1, u - ((panel.step ?? 1) - 1));
      const mat = line.material as THREE.LineBasicMaterial;
      if (this.focus.has(panel.id)) { mat.color.setHex(FOLD_BLUE); mat.opacity = 1; }
      else { mat.color.setHex(0x5b4632); mat.opacity = 0.4 - 0.26 * Math.max(0, Math.min(1, k)); }
    }
    return box;
  }

  private viewDir() {
    if (this.stepMode && this.focusDir) return this.focusDir;
    if (!this.spin) return this.VIEW_DIR;
    return this.VIEW_DIR.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), this.spin);
  }

  private fitDistance(box: THREE.Box3, dir: THREE.Vector3) {
    const c = box.getCenter(new THREE.Vector3());
    const f = dir.clone().normalize();
    const r = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), f).normalize();
    const up = new THREE.Vector3().crossVectors(f, r);
    const [, H] = this.size();
    const usable = Math.max(0.35, (H - this.opts.padTop - this.opts.padBottom) / H);
    const tanV = Math.tan((this.camera.fov * Math.PI) / 360) * usable;
    const tanH = Math.tan((this.camera.fov * Math.PI) / 360) * this.camera.aspect * this.opts.widthShare;
    let d = 1;
    for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
      const v = new THREE.Vector3(x, y, z).sub(c);
      d = Math.max(d, Math.abs(v.dot(r)) / tanH + v.dot(f), Math.abs(v.dot(up)) / tanV + v.dot(f));
    }
    return d * 1.04;
  }

  /** Moves the picture so the box sits in the middle of the free band between the paddings. */
  private applyViewOffset() {
    const [w, h] = this.size();
    this.camera.aspect = w / h;
    this.camera.setViewOffset(w, h, 0, (this.opts.padBottom - this.opts.padTop) / 2, w, h);
    this.camera.updateProjectionMatrix();
  }

  private placeLights(box: THREE.Box3) {
    const c = box.getCenter(new THREE.Vector3());
    const r = Math.max(60, box.getSize(new THREE.Vector3()).length());
    const d = r * 2.2;
    this.sun.position.copy(c).add(this.FRONT.clone().multiplyScalar(0.35 * d)).add(this.SIDE.clone().multiplyScalar(-0.75 * d)).add(new THREE.Vector3(0, 1.25 * d, 0));
    this.sun.target.position.copy(c);
    const cam = this.sun.shadow.camera as THREE.OrthographicCamera;
    cam.left = cam.bottom = -r * 1.2; cam.right = cam.top = r * 1.2;
    cam.near = 1; cam.far = d * 4;
    cam.updateProjectionMatrix();
    this.rim.position.copy(c).add(this.FRONT.clone().multiplyScalar(-d)).add(this.SIDE.clone().multiplyScalar(d)).add(new THREE.Vector3(0, 0.5 * d, 0));
    this.ground.scale.set(r * 12, r * 12, 1);
    this.ground.position.set(c.x, 0, c.z);
  }

  snapCamera() {
    if (!this.P) return;
    const box = this.pose(this.u);
    const dir = this.viewDir();
    const dist = this.fitDistance(box, dir);
    this.target.copy(box.getCenter(new THREE.Vector3()));
    if (this.controls) this.controls.target.copy(this.target);
    this.camera.position.copy(this.target).add(dir.clone().multiplyScalar(dist));
    this.camera.lookAt(this.target);
  }

  /** Paints the given panels red, for example the ones a failed check names. */
  setHighlight(ids: string[]) {
    const set = new Set(ids);
    for (const [id, mesh] of this.meshes) mesh.material = set.has(id) ? this.hlMats : this.baseMats;
    if (!this.raf) this.renderOnce();
  }

  /** Step-by-step mode: the model holds still at each step and the camera turns toward what folds. */
  setStepMode(on: boolean) {
    this.stepMode = on;
    this.stepAnim = null;
    if (!on) this.setFocus([]);
    this.setPlaying(false);
  }

  /**
   * Show step n (0 = flat). With animate, that step's folds play once from the step before, then the model holds still.
   * The panels that fold in it get a blue outline and crease, and the camera turns toward them.
   */
  showStep(n: number, focus: string[], animate: boolean) {
    if (!this.P) return;
    n = Math.max(0, Math.min(this.steps, Math.round(n)));
    this.setFocus(focus);
    this.focusDir = this.aimAt(n);
    this.userMoved = false;
    if (animate && n > 0) { this.u = n - 1; this.stepAnim = { u0: n - 1, u1: n, t0: performance.now(), dur: 1150 }; }
    else { this.stepAnim = null; this.u = n; }
    this.goal = null;
    this.playing = false;
    this.emit();
    if (!this.raf) this.renderOnce();
  }

  private setFocus(ids: string[]) {
    this.focus = new Set(ids);
    for (const [id, line] of this.outlines) line.material = this.focus.has(id) ? this.edgeFocusMat : this.edgeLineMat!;
  }

  /** Camera direction that shows the focused panels where they end up at step n. */
  private aimAt(n: number): THREE.Vector3 | null {
    if (!this.focus.size || n === 0) return null;
    const box = this.pose(n);
    const c = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3()).length();
    const m = new THREE.Vector3();
    for (const id of this.focus) {
      const mesh = this.meshes.get(id);
      if (!mesh) continue;
      mesh.geometry.computeBoundingSphere();
      m.add(mesh.geometry.boundingSphere!.center.clone().applyMatrix4(mesh.matrix));
    }
    m.divideScalar(this.focus.size).sub(c);
    this.pose(this.u);
    const h = new THREE.Vector3(m.x, 0, m.z);
    if (h.length() < size * 0.12) return null;
    const base = new THREE.Vector3(this.VIEW_DIR.x, 0, this.VIEW_DIR.z).normalize();
    const dir = base.multiplyScalar(0.45).add(h.normalize().multiplyScalar(0.9)).normalize();
    dir.y = m.y > size * 0.15 ? 0.95 : 0.62;
    return dir.normalize();
  }

  /** Let the camera follow the box again after the user orbited. */
  recenter() { this.userMoved = false; }

  setU(u: number) {
    this.u = Math.max(0, Math.min(this.steps, u));
    this.setPlaying(false);
    this.emit();
    if (!this.raf) this.renderOnce();
  }

  setPlaying(p: boolean) {
    this.playing = p;
    if (p && this.u >= this.steps - 1e-3) this.u = 0;
    this.last = performance.now();
    this.emit();
  }

  /** Steps towards a fold value at the normal speed (used by the hero loop). */
  private goal: number | null = null;
  animateTo(u: number) {
    this.goal = Math.max(0, Math.min(this.steps, u));
    this.playing = false;
  }

  private emit() {
    if (!this.onState || !this.P) return;
    const P = this.P;
    const S = this.steps;
    const i = Math.min(S, Math.max(1, Math.ceil(this.u - 1e-6) || 1));
    const done = this.u >= S - 1e-3;
    this.onState({
      u: this.u, steps: S, playing: this.playing,
      stepText: this.u <= 1e-3 ? "Flat" : done ? "Done" : `Step ${i} of ${S}`,
      label: this.u <= 1e-3 ? "Cut out, printed side down" : done ? "Assembled" : P.steps[i - 1].label,
    });
  }

  start() {
    if (this.raf) return;
    this.last = performance.now();
    const frame = (now: number) => {
      this.raf = requestAnimationFrame(frame);
      this.tick(now);
    };
    this.raf = requestAnimationFrame(frame);
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private tick(now: number) {
    if (!this.P) return;
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    const S = this.steps;
    let changed = false;
    if (this.stepAnim) {
      const k = Math.min(1, (now - this.stepAnim.t0) / this.stepAnim.dur);
      this.u = this.stepAnim.u0 + (this.stepAnim.u1 - this.stepAnim.u0) * k;
      if (k >= 1) this.stepAnim = null;
      changed = true;
    } else if (this.playing) {
      this.u = Math.min(S, this.u + dt * this.opts.speed);
      changed = true;
      if (this.u >= S) { this.playing = false; this.onFinish?.(); }
    } else if (this.goal !== null) {
      const dir = Math.sign(this.goal - this.u);
      this.u += dir * dt * this.opts.speed * 2.2;
      if ((dir > 0 && this.u >= this.goal) || (dir < 0 && this.u <= this.goal) || dir === 0) {
        this.u = this.goal;
        this.goal = null;
        this.onFinish?.();
      }
      changed = true;
    }
    if (this.opts.idleSpin && !this.userMoved) this.spin += dt * 0.12;
    const box = this.pose(this.u);
    if (!this.userMoved) {
      const dir = this.viewDir();
      const desired = box.getCenter(new THREE.Vector3());
      const desiredDist = this.fitDistance(box, dir);
      const k = 1 - Math.pow(0.0015, dt);
      this.target.lerp(desired, k);
      const base = this.controls ? this.controls.target : this.target;
      const curDir = this.camera.position.clone().sub(base).normalize();
      const curDist = this.camera.position.distanceTo(base);
      const dist = curDist + (desiredDist - curDist) * k;
      if (this.controls) this.controls.target.copy(this.target);
      this.camera.position.copy(this.target).add(curDir.lerp(dir, this.opts.idleSpin ? 0.9 : k * 0.5).normalize().multiplyScalar(dist));
      this.camera.lookAt(this.target);
    }
    this.fill.intensity += ((this.stepMode ? 0.85 : 0) - this.fill.intensity) * Math.min(1, dt * 6);
    this.fill.position.copy(this.camera.position);
    this.fill.target.position.copy(this.controls ? this.controls.target : this.target);
    this.controls?.update();
    if (changed) this.emit();
    this.renderer.render(this.scene, this.camera);
  }

  renderOnce() {
    if (!this.P) return;
    this.pose(this.u);
    this.renderer.render(this.scene, this.camera);
  }

  /** A still picture of the pattern at fold value u, as a data URL. */
  snapshot(p: Pattern, u = Infinity, type = "image/png"): string {
    this.setPattern(p);
    this.u = Math.min(this.steps, u);
    this.snapCamera();
    this.renderer.render(this.scene, this.camera);
    return this.renderer.domElement.toDataURL(type);
  }

  /** Space kept free above and below the box (px), for overlays such as the title and the play bar. */
  setPadding(top: number, bottom: number) {
    this.opts.padTop = top;
    this.opts.padBottom = bottom;
    this.applyViewOffset();
    if (!this.raf) this.renderOnce();
  }

  resize() {
    const [w, h] = this.size();
    this.renderer.setSize(w, h);
    this.applyViewOffset();
    if (!this.raf) this.renderOnce();
  }

  dispose() {
    this.stop();
    this.ro?.disconnect();
    this.controls?.dispose();
    this.clear();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
