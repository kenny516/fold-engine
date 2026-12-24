// A three.js view of a fold-engine pop-up card opening and closing, for the workshop.
// Adapted from the engine's own card preview (viewer/card.ts) so it can swap cards live and sit on the mat.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import earcut from "earcut";
import { cardTransforms } from "./engine.bundle.js";
import type { Pattern, Panel, Affine } from "./engine.bundle.js";

/** Smallest opening shown: the card is almost shut. */
export const MIN_OPEN = 2;
const OPEN_S = 2.6, HOLD_OPEN = 2.2, HOLD_CLOSED = 0.7;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
function invEase(y: number) { let lo = 0, hi = 1; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (ease(m) < y) lo = m; else hi = m; } return lo; }
const toM4 = (a: Affine) => new THREE.Matrix4().set(a.r[0], a.r[1], a.r[2], a.t[0], a.r[3], a.r[4], a.r[5], a.t[1], a.r[6], a.r[7], a.r[8], a.t[2], 0, 0, 0, 1);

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

/** Paper slab for one panel, windows included: printed face at z = 0, back face T below it. */
function slab(panel: Panel, T: number): THREE.BufferGeometry {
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
      const s = k ? -1 : 1;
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

export interface CardViewerOptions {
  padTop?: number;
  padBottom?: number;
  widthShare?: number;
  interactive?: boolean;
  size?: [number, number];
  pixelRatio?: number;
}

export interface CardViewerState {
  /** Opening angle, degrees, from MIN_OPEN to display. */
  angle: number;
  /** 90 for cards cut from one sheet, 180 for glued V-folds. */
  display: number;
  playing: boolean;
}

export class CardViewer {
  readonly renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls | null = null;
  private sun: THREE.DirectionalLight;
  private fill: THREE.DirectionalLight;
  private back: THREE.DirectionalLight;
  private ground: THREE.Mesh;
  private root = new THREE.Group();
  private P: Pattern | null = null;
  private T = 0.3;
  private MAP = new THREE.Matrix4();
  private VIEW_DIR = new THREE.Vector3(0.34, 0.58, 1).normalize();
  private shown = new THREE.Box3();
  private meshes = new Map<string, THREE.Mesh>();
  private lines = new Map<string, THREE.Line[]>();
  private baseMats = new Map<string, THREE.Material[]>();
  private hlMats: THREE.Material[] = [];
  private textures: THREE.Texture[] = [];
  private disposables: { dispose(): void }[] = [];
  private target = new THREE.Vector3();
  private userMoved = false;
  private raf = 0;
  private last = 0;
  private phase = 0; // 0 opening, 1 holding open, 2 closing, 3 holding closed
  private phaseT = 0;
  private ro: ResizeObserver | null = null;
  private opts: Required<Omit<CardViewerOptions, "size">> & { size?: [number, number] };
  angle = MIN_OPEN;
  display = 90;
  playing = false;
  onState: ((s: CardViewerState) => void) | null = null;

  constructor(private host: HTMLElement, options: CardViewerOptions = {}) {
    this.opts = { padTop: 110, padBottom: 130, widthShare: 0.84, interactive: true, pixelRatio: Math.min(window.devicePixelRatio, 2), ...options };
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
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.42;
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(30, w / h, 1, 20000);
    this.applyViewOffset();
    if (this.opts.interactive) {
      const c = new OrbitControls(this.camera, renderer.domElement);
      c.enableDamping = true;
      c.dampingFactor = 0.08;
      c.maxPolarAngle = Math.PI * 0.49;
      c.addEventListener("start", () => { this.userMoved = true; });
      this.controls = c;
    }
    this.scene.add(new THREE.HemisphereLight(0xfffaf2, 0xb9c4bc, 0.6));
    this.sun = new THREE.DirectionalLight(0xfff6ea, 2.5);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.radius = 5;
    this.sun.shadow.bias = -0.0003;
    this.sun.shadow.normalBias = 0.4;
    this.fill = new THREE.DirectionalLight(0xe6f2ea, 0.35);
    // warm light from behind the card: it shines through the windows and the cut-outs
    this.back = new THREE.DirectionalLight(0xffc98a, 1.3);
    this.back.castShadow = true;
    this.back.shadow.mapSize.set(2048, 2048);
    this.back.shadow.radius = 3;
    this.back.shadow.bias = -0.0003;
    this.back.shadow.normalBias = 0.4;
    this.scene.add(this.sun, this.sun.target, this.fill, this.back, this.back.target);
    this.ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ opacity: 0.3 }));
    this.ground.rotation.x = -Math.PI / 2;
    this.ground.receiveShadow = true;
    this.scene.add(this.ground, this.root);

    this.hlMats = [
      new THREE.MeshStandardMaterial({ color: 0xe8644f, roughness: 0.8, metalness: 0, emissive: 0x5a1208, emissiveIntensity: 0.35 }),
      new THREE.MeshStandardMaterial({ color: 0xf08a76, roughness: 0.9, metalness: 0 }),
      new THREE.MeshStandardMaterial({ color: 0xa23a2a, roughness: 0.9, metalness: 0 }),
    ];

    if (!this.opts.size) {
      this.ro = new ResizeObserver(() => this.resize());
      this.ro.observe(host);
    }
  }

  private size(): [number, number] {
    if (this.opts.size) return this.opts.size;
    return [Math.max(1, this.host.clientWidth), Math.max(1, this.host.clientHeight)];
  }

  private materials(hex: string): THREE.Material[] {
    const hit = this.baseMats.get(hex);
    if (hit) return hit;
    const base = new THREE.Color(hex);
    const tf = paperTexture(`#${base.getHexString()}`);
    const tb = paperTexture(`#${base.clone().multiplyScalar(0.93).getHexString()}`);
    this.textures.push(tf, tb);
    const m = [
      new THREE.MeshStandardMaterial({ color: 0xffffff, map: tf, roughness: 0.86, metalness: 0 }),
      new THREE.MeshStandardMaterial({ color: 0xffffff, map: tb, roughness: 0.9, metalness: 0 }),
      new THREE.MeshStandardMaterial({ color: base.clone().multiplyScalar(0.82), roughness: 0.95, metalness: 0 }),
    ];
    this.baseMats.set(hex, m);
    return m;
  }

  /** Show another card. With keep, the opening angle and the user's camera stay where they are. */
  setPattern(p: Pattern, keep = false) {
    const prevDisplay = this.display;
    this.clear();
    this.P = p;
    const card = p.card!;
    this.T = p.material.thickness;
    this.display = card.display;
    const W = card.width;
    this.MAP = this.display === 90
      ? new THREE.Matrix4().set(1, 0, 0, -W / 2, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1)
      : new THREE.Matrix4().set(0, -1, 0, 0, 0, 0, 1, 0, -1, 0, 0, W / 2, 0, 0, 0, 1);
    this.VIEW_DIR.copy(this.display === 90 ? new THREE.Vector3(0.34, 0.58, 1) : new THREE.Vector3(0.36, 0.62, 1)).normalize();
    const lineMat = new THREE.LineBasicMaterial({ color: 0x4a3f33, transparent: true, opacity: 0.14 });
    this.disposables.push(lineMat);
    for (const panel of p.panels) {
      const geo = slab(panel, this.T);
      this.disposables.push(geo);
      const mesh = new THREE.Mesh(geo, this.materials(card.colors[panel.id] ?? "#f5f1e8"));
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.matrixAutoUpdate = false;
      this.root.add(mesh);
      this.meshes.set(panel.id, mesh);
      const ls: THREE.Line[] = [];
      for (const ring of [panel.outline, ...(panel.holes ?? [])]) {
        const pts = ring.map((q) => new THREE.Vector3(q[0], q[1], 0.02));
        const g = new THREE.BufferGeometry().setFromPoints([...pts, pts[0]]);
        this.disposables.push(g);
        const line = new THREE.Line(g, lineMat);
        line.matrixAutoUpdate = false;
        this.root.add(line);
        ls.push(line);
      }
      this.lines.set(panel.id, ls);
    }
    this.shown = this.pose(this.display);
    this.placeLights();
    const sameKind = keep && prevDisplay === this.display;
    if (sameKind) this.angle = Math.min(this.display, Math.max(MIN_OPEN, this.angle));
    else {
      this.angle = MIN_OPEN;
      this.userMoved = false;
      this.snapCamera();
    }
    this.emit();
    if (!this.raf) this.renderOnce();
  }

  private clear() {
    for (const o of [...this.root.children]) this.root.remove(o);
    for (const d of this.disposables) d.dispose();
    for (const ms of this.baseMats.values()) for (const m of ms) m.dispose();
    for (const t of this.textures) t.dispose();
    this.disposables = [];
    this.baseMats.clear();
    this.textures = [];
    this.meshes.clear();
    this.lines.clear();
  }

  private tmp = new THREE.Vector3();
  private pose(theta: number): THREE.Box3 {
    const P = this.P!;
    const tr = cardTransforms(P, theta);
    const box = new THREE.Box3();
    for (const panel of P.panels) {
      const m = new THREE.Matrix4().multiplyMatrices(this.MAP, toM4(tr.get(panel.id)!));
      const mesh = this.meshes.get(panel.id)!;
      mesh.matrix.copy(m);
      mesh.matrixWorldNeedsUpdate = true;
      for (const l of this.lines.get(panel.id)!) { l.matrix.copy(m); l.matrixWorldNeedsUpdate = true; }
      for (const q of panel.outline) box.expandByPoint(this.tmp.set(q[0], q[1], 0).applyMatrix4(m));
    }
    return box;
  }

  private fitDistance(box: THREE.Box3) {
    const c = box.getCenter(new THREE.Vector3());
    const f = this.VIEW_DIR;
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

  private applyViewOffset() {
    const [w, h] = this.size();
    this.camera.aspect = w / h;
    this.camera.setViewOffset(w, h, 0, (this.opts.padBottom - this.opts.padTop) / 2, w, h);
    this.camera.updateProjectionMatrix();
  }

  private placeLights() {
    const b = this.shown;
    const c = b.getCenter(new THREE.Vector3());
    const size = Math.max(60, b.getSize(new THREE.Vector3()).length());
    const d = size * 1.6;
    this.sun.position.copy(c).add(new THREE.Vector3(-0.55 * d, 1.25 * d, 0.75 * d));
    this.sun.target.position.copy(c);
    for (const l of [this.sun, this.back]) {
      const cam = l.shadow.camera as THREE.OrthographicCamera;
      cam.left = cam.bottom = -size; cam.right = cam.top = size;
      cam.near = 1; cam.far = d * 4;
      cam.updateProjectionMatrix();
    }
    this.fill.position.copy(c).add(new THREE.Vector3(d, 0.4 * d, 0.6 * d));
    this.back.position.copy(c).add(this.display === 90 ? new THREE.Vector3(0.35 * d, 0.85 * d, -1.3 * d) : new THREE.Vector3(0.6 * d, 0.9 * d, -1.2 * d));
    this.back.target.position.copy(c);
    this.ground.scale.set(size * 14, size * 14, 1);
    this.ground.position.set(c.x, b.min.y - this.T - 0.05, c.z);
  }

  private desiredTarget() {
    const b = this.shown;
    const c = b.getCenter(new THREE.Vector3());
    c.y = b.min.y + (b.max.y - b.min.y) * (this.display === 90 ? 0.42 : 0.3);
    return c;
  }

  snapCamera() {
    if (!this.P) return;
    this.target.copy(this.desiredTarget());
    if (this.controls) this.controls.target.copy(this.target);
    this.camera.position.copy(this.target).add(this.VIEW_DIR.clone().multiplyScalar(this.fitDistance(this.shown)));
    this.camera.lookAt(this.target);
  }

  /** Paints the given panels red, for example the ones a failed check names. */
  setHighlight(ids: string[]) {
    const set = new Set(ids);
    const card = this.P?.card;
    for (const [id, mesh] of this.meshes) mesh.material = set.has(id) ? this.hlMats : this.materials(card?.colors[id] ?? "#f5f1e8");
    if (!this.raf) this.renderOnce();
  }

  recenter() { this.userMoved = false; }

  setAngle(a: number) {
    this.angle = Math.max(MIN_OPEN, Math.min(this.display, a));
    this.playing = false;
    this.emit();
    if (!this.raf) this.renderOnce();
  }

  setPlaying(p: boolean) {
    this.playing = p;
    if (p) {
      const k = (this.angle - MIN_OPEN) / (this.display - MIN_OPEN);
      if (k > 0.999) { this.phase = 1; this.phaseT = HOLD_OPEN; } else { this.phase = 0; this.phaseT = invEase(k) * OPEN_S; }
    }
    this.last = performance.now();
    this.emit();
  }

  private emit() {
    this.onState?.({ angle: this.angle, display: this.display, playing: this.playing });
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
    const D = this.display;
    if (this.playing) {
      this.phaseT += dt;
      if (this.phase === 0) { this.angle = MIN_OPEN + (D - MIN_OPEN) * ease(Math.min(1, this.phaseT / OPEN_S)); if (this.phaseT >= OPEN_S) { this.phase = 1; this.phaseT = 0; } }
      else if (this.phase === 1) { if (this.phaseT >= HOLD_OPEN) { this.phase = 2; this.phaseT = 0; } }
      else if (this.phase === 2) { this.angle = D - (D - MIN_OPEN) * ease(Math.min(1, this.phaseT / OPEN_S)); if (this.phaseT >= OPEN_S) { this.phase = 3; this.phaseT = 0; } }
      else if (this.phaseT >= HOLD_CLOSED) { this.phase = 0; this.phaseT = 0; }
      this.emit();
    }
    this.pose(this.angle);
    if (!this.userMoved) {
      const k = 1 - Math.pow(0.0015, dt);
      this.target.lerp(this.desiredTarget(), k);
      const base = this.controls ? this.controls.target : this.target;
      const curDist = this.camera.position.distanceTo(base);
      const dist = curDist + (this.fitDistance(this.shown) - curDist) * k;
      const curDir = this.camera.position.clone().sub(base).normalize();
      if (this.controls) this.controls.target.copy(this.target);
      this.camera.position.copy(this.target).add(curDir.lerp(this.VIEW_DIR, k * 0.5).normalize().multiplyScalar(dist));
      this.camera.lookAt(this.target);
    }
    this.controls?.update();
    this.renderer.render(this.scene, this.camera);
  }

  renderOnce() {
    if (!this.P) return;
    this.pose(this.angle);
    this.renderer.render(this.scene, this.camera);
  }

  /** A still picture of a card at the given opening (default: its display angle), as a data URL. */
  snapshot(p: Pattern, angle?: number, type = "image/png"): string {
    this.setPattern(p);
    this.angle = angle ?? this.display;
    this.pose(this.angle);
    this.snapCamera();
    this.renderer.render(this.scene, this.camera);
    return this.renderer.domElement.toDataURL(type);
  }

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
    for (const m of this.hlMats) m.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
