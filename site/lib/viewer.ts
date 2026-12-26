// A reusable three.js view of a fold-engine pattern folding itself.
// Adapted from the engine's own preview (viewer/main.ts) so it can swap patterns live.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import earcut from "earcut";
import { transforms, stepState, stepCues } from "./engine.bundle.js";
import type { Pattern, Panel, Affine, StepCue } from "./engine.bundle.js";

const FOLD_BLUE = 0x1a94cf;
/** How see-through a wall gets while a flap slides in behind it. */
const GHOST_OPACITY = 0.38;
/** Step-by-step: time the arrow takes to draw itself before the panels move. */
const ARROW_DRAW_MS = 520;

/** Weight of step s's cues at fold value u while the animation plays: on through the step, fading at both ends. */
function cueWeight(u: number, s: number): number {
  const a = u - (s - 1);
  if (a <= -0.02 || a >= 1.1) return 0;
  const up = Math.min(1, (a + 0.02) / 0.1);
  const down = a <= 0.92 ? 1 : Math.max(0, 1 - (a - 0.92) / 0.18);
  return Math.min(up, down);
}

type ArrowObj = NonNullable<ReturnType<typeof flatArrow>>;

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
  /** Fold arrows and see-through walls that show how each step goes (off for the landing page loop). */
  cues?: boolean;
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
  private shownStep = 0;
  private cues: StepCue[] = [];
  private cueRoot = new THREE.Group();
  private arrows = new Map<number, ArrowObj[]>();
  private ghostMats: THREE.MeshStandardMaterial[] = [];
  private ghostEdgeMat = new THREE.LineBasicMaterial({ color: 0x2a1c10, transparent: true, opacity: 0.85, depthWrite: false });
  /** Tuck flaps sliding in behind a wall get a light blue tint so they stand out through it. */
  private tuckMats: THREE.Material[] = [];
  private tucked = new Set<string>();
  /** X-ray copies of tuck flaps, drawn through the wall they slide behind. */
  private xrayFill = new THREE.MeshBasicMaterial({ color: FOLD_BLUE, transparent: true, opacity: 0.3, depthTest: false, depthWrite: false });
  private xrayLine = new THREE.LineDashedMaterial({ color: 0x0d6fa3, dashSize: 2.2, gapSize: 1.6, transparent: true, opacity: 0.95, depthTest: false, depthWrite: false });
  private xrays = new Map<string, { fill: THREE.Mesh; line: THREE.Line }>();
  private ghosted = new Set<string>();
  private highlighted = new Set<string>();
  /** Step-by-step: time the current step's arrow started drawing itself. */
  private revealT0 = 0;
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
      padTop: 120, padBottom: 140, widthShare: 0.82, shadow: 0.22, interactive: true, cues: true, idleSpin: false, speed: 1 / 1.05,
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
    this.cueRoot.matrixAutoUpdate = false;
    this.scene.add(this.ground, this.root, this.cueRoot);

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
    // see-through walls read as frosted film: pale, so they never pass for an opening in the kraft
    this.ghostMats = [0xf6f1e7, 0xf0e8da, 0xd9cfbf].map((c) => new THREE.MeshStandardMaterial({
      color: c, roughness: 0.55, metalness: 0, transparent: true, opacity: GHOST_OPACITY, depthWrite: false,
    }));
    this.disposables.push(...this.ghostMats);
    this.tuckMats = [matOut, matIn, matEdge].map((m) => {
      const g = m.clone();
      g.emissive = new THREE.Color(FOLD_BLUE);
      g.emissiveIntensity = 0.5;
      return g;
    });
    this.disposables.push(...this.tuckMats);
    this.tucked.clear();
    this.ghosted.clear();
    this.highlighted.clear();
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
    this.cues = this.opts.cues ? stepCues(p) : [];
    this.buildArrows();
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
    for (const o of [...this.cueRoot.children]) this.cueRoot.remove(o);
    this.arrows.clear();
    this.xrays.clear();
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
    this.cueRoot.matrix.multiplyMatrices(lift, MAP);
    this.cueRoot.matrixWorldNeedsUpdate = true;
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
    this.updateCues(u);
    return box;
  }

  /** One arrow per fold of each step, along the path the panel's free edge takes, with its head where the edge lands. */
  private buildArrows() {
    for (const cue of this.cues) {
      const list: ArrowObj[] = [];
      for (const a of cue.arrows) {
        const arrow = flatArrow(a.path.map((q) => new THREE.Vector3(q[0], q[1], q[2])), a.reach, a.kind === "slide");
        if (!arrow) continue;
        this.cueRoot.add(arrow.group);
        this.disposables.push(arrow.fill, arrow.ink, ...arrow.geos);
        list.push(arrow);
      }
      this.arrows.set(cue.n, list);
      for (const id of cue.xray) {
        if (this.xrays.has(id)) continue;
        const mesh = this.meshes.get(id), ol = this.outlines.get(id);
        if (!mesh || !ol) continue;
        const fill = new THREE.Mesh(mesh.geometry, this.xrayFill);
        const line = new THREE.Line(ol.geometry, this.xrayLine);
        line.computeLineDistances();
        for (const o of [fill, line]) { o.matrixAutoUpdate = false; o.renderOrder = 6; o.visible = false; this.root.add(o); }
        this.xrays.set(id, { fill, line });
      }
    }
  }

  /** Arrows and see-through walls for fold value u: the shown step in step-by-step mode, a soft window around each step while playing. */
  private updateCues(u: number) {
    if (!this.cues.length) return;
    const now = performance.now();
    const ghost = new Map<string, number>();
    for (const cue of this.cues) {
      let w = 0, reveal = 1;
      if (this.stepMode) {
        if (cue.n === this.shownStep) {
          w = 1;
          reveal = Math.max(0, Math.min(1, (now - this.revealT0) / ARROW_DRAW_MS));
        }
      } else if (this.playing || (u > 1e-3 && u < this.steps - 1e-3)) {
        w = cueWeight(u, cue.n);
      }
      for (const a of this.arrows.get(cue.n) ?? []) {
        a.group.visible = w > 0.01;
        a.setOpacity(w);
        a.reveal(1 - Math.pow(1 - reveal, 3));
      }
      if (w > 0.01) for (const id of cue.ghost) ghost.set(id, Math.max(ghost.get(id) ?? 0, w));
    }
    let xw = 0;
    const xrayOn = new Set<string>();
    for (const cue of this.cues) {
      const w = this.stepMode ? (cue.n === this.shownStep ? 1 : 0) : (this.playing || (u > 1e-3 && u < this.steps - 1e-3)) ? cueWeight(u, cue.n) : 0;
      if (w > 0.01) for (const id of cue.xray) { xrayOn.add(id); xw = Math.max(xw, w); }
    }
    for (const [id, x] of this.xrays) {
      const on = xrayOn.has(id);
      x.fill.visible = x.line.visible = on;
      if (!on) continue;
      const m = this.meshes.get(id)!.matrix;
      x.fill.matrix.copy(m); x.line.matrix.copy(m);
      x.fill.matrixWorldNeedsUpdate = x.line.matrixWorldNeedsUpdate = true;
    }
    this.xrayFill.opacity = 0.3 * xw;
    this.xrayLine.opacity = 0.95 * xw;
    let gw = 0;
    for (const v of ghost.values()) gw = Math.max(gw, v);
    for (const m of this.ghostMats) m.opacity = 1 - (1 - GHOST_OPACITY) * gw;
    const ids = new Set(ghost.keys());
    // the flaps that go in behind a see-through wall
    const tk = new Set<string>();
    for (const id of xrayOn) tk.add(id);
    const differs = (a: Set<string>, b: Set<string>) => a.size !== b.size || [...a].some((id) => !b.has(id));
    if (differs(ids, this.ghosted) || differs(tk, this.tucked)) {
      this.ghosted = ids;
      this.tucked = tk;
      this.applyMaterials();
    }
  }

  private applyMaterials() {
    for (const [id, mesh] of this.meshes) {
      const ghost = this.ghosted.has(id);
      mesh.material = this.highlighted.has(id) ? this.hlMats : ghost ? this.ghostMats : this.tucked.has(id) ? this.tuckMats : this.baseMats;
      mesh.renderOrder = ghost ? 2 : 0;
      mesh.castShadow = !ghost;
      const ol = this.outlines.get(id);
      if (ol) ol.material = this.focus.has(id) ? this.edgeFocusMat : ghost ? this.ghostEdgeMat : this.edgeLineMat!;
    }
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

  /** In step-by-step mode the step's arrows are part of what the camera keeps in view. */
  private withArrows(box: THREE.Box3): THREE.Box3 {
    if (!this.stepMode || !this.shownStep) return box;
    const cue = this.cues[this.shownStep - 1];
    // a piece sliding onto another: keep both pieces and the arrow in view
    if (cue?.arrows.some((a) => a.kind === "slide")) {
      const b = box.clone();
      for (const a of cue.arrows) for (const q of a.path) b.expandByPoint(this.tmp.set(q[0], q[1], q[2]).applyMatrix4(this.cueRoot.matrix));
      return b;
    }
    // frame what this step moves (its panels and arrows), never less than about half the box, so small flaps read
    const b = new THREE.Box3();
    for (const id of this.focus) {
      const mesh = this.meshes.get(id), panel = this.P!.panels.find((x) => x.id === id);
      if (!mesh || !panel) continue;
      for (const q of panel.outline) b.expandByPoint(this.tmp.set(q[0], q[1], 0).applyMatrix4(mesh.matrix));
    }
    for (const a of cue?.arrows ?? []) for (const q of a.path) b.expandByPoint(this.tmp.set(q[0], q[1], q[2]).applyMatrix4(this.cueRoot.matrix));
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

  snapCamera() {
    if (!this.P) return;
    const box = this.withArrows(this.pose(this.u));
    const dir = this.viewDir();
    const dist = this.fitDistance(box, dir);
    this.target.copy(box.getCenter(new THREE.Vector3()));
    if (this.controls) this.controls.target.copy(this.target);
    this.camera.position.copy(this.target).add(dir.clone().multiplyScalar(dist));
    this.camera.lookAt(this.target);
  }

  /** Paints the given panels red, for example the ones a failed check names. */
  setHighlight(ids: string[]) {
    this.highlighted = new Set(ids);
    this.applyMaterials();
    if (!this.raf) this.renderOnce();
  }

  /** Step-by-step mode: the model holds still at each step and the camera turns toward what folds. */
  setStepMode(on: boolean) {
    this.stepMode = on;
    this.shownStep = 0;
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
    this.shownStep = n;
    this.revealT0 = animate ? performance.now() : -1e9;
    // the flap that slides in behind a wall is part of the step too
    const tucked = n > 0 ? (this.cues[n - 1]?.tucks ?? []).filter((t) => this.P!.panels.find((x) => x.id === t.panel)?.role === "tuck").map((t) => t.panel) : [];
    this.setFocus([...focus, ...tucked]);
    this.focusDir = this.aimAt(n);
    this.userMoved = false;
    // the arrow draws itself first, then the panels follow it
    if (animate && n > 0) { this.u = n - 1; this.stepAnim = { u0: n - 1, u1: n, t0: performance.now() + (this.arrows.get(n)?.length ? ARROW_DRAW_MS * 0.8 : 0), dur: 1250 }; }
    else { this.stepAnim = null; this.u = n; }
    this.goal = null;
    this.playing = false;
    this.emit();
    if (!this.raf) this.renderOnce();
  }

  private setFocus(ids: string[]) {
    this.focus = new Set(ids);
    this.applyMaterials();
  }

  /** Camera direction that shows the focused panels where they end up at step n. */
  private aimAt(n: number): THREE.Vector3 | null {
    if (!this.focus.size || n === 0) return null;
    const box = this.pose(n);
    const c = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3()).length();
    const m = new THREE.Vector3();
    // where the moving panels end up, and which way their printed (outside) face then looks
    const nrm = new THREE.Vector3();
    const axis = new THREE.Vector3();
    const base0 = new THREE.Vector3(this.VIEW_DIR.x, 0, this.VIEW_DIR.z).normalize();
    let faces = 0;
    for (const id of this.focus) {
      const mesh = this.meshes.get(id);
      if (!mesh) continue;
      mesh.geometry.computeBoundingSphere();
      m.add(mesh.geometry.boundingSphere!.center.clone().applyMatrix4(mesh.matrix));
      const panel = this.P!.panels.find((x) => x.id === id);
      const hiddenTuck = this.cues[n - 1]?.xray.includes(id) ?? false;
      if (!hiddenTuck) { nrm.add(new THREE.Vector3(0, 0, 1).transformDirection(mesh.matrix)); faces++; }
      // fold lines, so the camera sees each fold arrow from the side rather than edge-on
      if (panel?.hinge && !hiddenTuck) {
        const h = panel.hinge;
        const d = new THREE.Vector3(h.b[0] - h.a[0], h.b[1] - h.a[1], 0).transformDirection(mesh.matrix);
        d.y = 0;
        if (d.dot(base0) < 0) d.negate();
        axis.add(d);
      }
    }
    m.divideScalar(this.focus.size).sub(c);
    this.pose(this.u);
    const base = new THREE.Vector3(this.VIEW_DIR.x, 0, this.VIEW_DIR.z).normalize();
    const hn = new THREE.Vector3(nrm.x, 0, nrm.z);
    // panels that close an end or a side: look at that face from a three-quarter angle, a little from above
    if (faces && hn.length() > 0.5 * faces && Math.abs(nrm.y) < hn.length() * 1.5) {
      const ax = axis.length() > 0.3 ? axis.normalize().multiplyScalar(0.75) : new THREE.Vector3();
      const dir = hn.normalize().add(ax).add(base.multiplyScalar(0.28)).normalize();
      // look under a lid that sticks out above, unless a flap must be seen through the top
      const xr = (this.cues[n - 1]?.xray.length ?? 0) > 0;
      dir.y = xr ? 0.58 : 0.24;
      return dir.normalize();
    }
    const h = new THREE.Vector3(m.x, 0, m.z);
    if (h.length() < size * 0.12) return null;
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
      const k = Math.max(0, Math.min(1, (now - this.stepAnim.t0) / this.stepAnim.dur));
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
    const box = this.withArrows(this.pose(this.u));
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
    this.faceArrows();
    if (changed) this.emit();
    this.renderer.render(this.scene, this.camera);
  }

  /** Turn the visible arrows toward the camera. */
  private faceArrows() {
    const eye = this.camera.position.clone().applyMatrix4(this.cueRoot.matrix.clone().invert());
    for (const list of this.arrows.values()) for (const a of list) if (a.group.visible) a.face(eye);
  }

  renderOnce() {
    if (!this.P) return;
    this.pose(this.u);
    this.faceArrows();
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
