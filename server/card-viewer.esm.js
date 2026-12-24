// fold-engine 3D pop-up card preview. Built from viewer/card.ts. three.js is loaded by the page's import map.

// viewer/card.ts
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// node_modules/earcut/src/earcut.js
var steiners = /* @__PURE__ */ new Set();
var splitStack = [];
var filteredOut = false;
var ringsArea = 0;
var earsArea = 0;
function earcut(data, holeIndices, dim = 2) {
  const hasHoles = holeIndices && holeIndices.length;
  const outerLen = hasHoles ? holeIndices[0] * dim : data.length;
  if (steiners.size) steiners.clear();
  ringsArea = earsArea = 0;
  let outerNode = linkedList(data, 0, outerLen, dim, true);
  const triangles = [];
  if (!outerNode || outerNode.next === outerNode.prev) return triangles;
  let minX = 0, minY = 0, invSize = 0;
  if (hasHoles) outerNode = eliminateHoles(data, holeIndices, outerNode, dim);
  if (data.length > 80 * dim) {
    minX = data[0];
    minY = data[1];
    let maxX = minX;
    let maxY = minY;
    for (let i = dim; i < outerLen; i += dim) {
      const x = data[i];
      const y = data[i + 1];
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
    invSize = Math.max(maxX - minX, maxY - minY);
    invSize = invSize !== 0 ? 32767 / invSize : 0;
  }
  earcutLinked(outerNode, triangles, minX, minY, invSize);
  while (splitStack.length) earcutLinked(
    /** @type {Node} */
    splitStack.pop(),
    triangles,
    minX,
    minY,
    invSize
  );
  return triangles;
}
function linkedList(data, start, end, dim, clockwise) {
  let last2 = null;
  const sum = signedArea(data, start, end, dim);
  ringsArea += clockwise ? Math.abs(sum) : -Math.abs(sum);
  if (clockwise === sum > 0) {
    for (let i = start; i < end; i += dim) last2 = insertNode(i / dim | 0, data[i], data[i + 1], last2);
  } else {
    for (let i = end - dim; i >= start; i -= dim) last2 = insertNode(i / dim | 0, data[i], data[i + 1], last2);
  }
  if (last2 && equals(last2, last2.next)) {
    removeNode(last2);
    last2 = last2.next;
  }
  return last2;
}
function filterPoints(start, end = start) {
  const full = end === start;
  let p = start, again;
  do {
    again = false;
    if (p !== p.next && (steiners.size === 0 || !steiners.has(p)) && (equals(p, p.next) || area(p.prev, p, p.next) === 0)) {
      if (full || p === end) end = p.prev;
      filteredOut = true;
      removeNode(p);
      p = p.prev;
      again = true;
    } else if (full || p !== end) {
      p = p.next;
      again = !full;
    }
  } while (again || p !== end);
  return end;
}
function earcutLinked(ear, triangles, minX, minY, invSize) {
  if (invSize) indexCurve(ear, minX, minY, invSize);
  let stop = ear, cured = false, convex = invSize ? isConvex(ear) : false;
  let sum = 0;
  while (ear.prev !== ear.next) {
    const prev = ear.prev;
    const next = ear.next;
    const earArea = area(prev, ear, next);
    if (earArea < 0 && (convex || (invSize ? isEarHashed(ear, minX, minY, invSize) : isEar(ear)))) {
      triangles.push(prev.i, ear.i, next.i);
      sum -= earArea;
      removeNode(ear);
      ear = next;
      stop = next;
      continue;
    }
    convex = false;
    ear = next;
    if (ear === stop) {
      filteredOut = false;
      ear = filterPoints(ear);
      if (filteredOut) {
        stop = ear;
        continue;
      }
      if (!cured) {
        ear = cureLocalIntersections(ear, triangles);
        stop = ear;
        cured = true;
        continue;
      }
      splitEarcut(ear);
      break;
    }
  }
  earsArea += sum;
}
function isConvex(start) {
  let p = start;
  do {
    if (area(p.prev, p, p.next) >= 0) return false;
    p = p.next;
  } while (p !== start);
  return true;
}
function isEar(ear) {
  const a = ear.prev, b = ear, c = ear.next, ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y, x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy), x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy);
  let p = c.next;
  while (p !== a) {
    if (p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1 && !(ax === p.x && ay === p.y) && pointInTriangle(ax, ay, bx, by, cx, cy, p.x, p.y) && area(p.prev, p, p.next) >= 0) return false;
    p = p.next;
  }
  return true;
}
function isEarHashed(ear, minX, minY, invSize) {
  const a = ear.prev, b = ear, c = ear.next, ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y, x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy), x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy), minZ = zOrder(x0, y0, minX, minY, invSize), maxZ = zOrder(x1, y1, minX, minY, invSize);
  let p = ear.prevZ;
  while (p && p.z >= minZ) {
    if (p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1 && p !== c && !(ax === p.x && ay === p.y) && pointInTriangle(ax, ay, bx, by, cx, cy, p.x, p.y) && area(p.prev, p, p.next) >= 0) return false;
    p = p.prevZ;
  }
  let n = ear.nextZ;
  while (n && n.z <= maxZ) {
    if (n.x >= x0 && n.x <= x1 && n.y >= y0 && n.y <= y1 && n !== c && !(ax === n.x && ay === n.y) && pointInTriangle(ax, ay, bx, by, cx, cy, n.x, n.y) && area(n.prev, n, n.next) >= 0) return false;
    n = n.nextZ;
  }
  return true;
}
function cureLocalIntersections(start, triangles) {
  let p = start;
  let cured = false;
  do {
    const a = p.prev, b = p.next.next;
    if (intersects(a, p, p.next, b, false) && locallyInside(a, b) && locallyInside(b, a)) {
      triangles.push(a.i, p.i, b.i);
      earsArea += Math.abs(area(a, p, b));
      removeNode(p);
      removeNode(p.next);
      p = start = b;
      cured = true;
    }
    p = p.next;
  } while (p !== start);
  return cured ? filterPoints(p) : p;
}
function splitEarcut(start) {
  let a = start;
  do {
    let b = a.next.next;
    while (b !== a.prev) {
      if (a.i !== b.i && isValidDiagonal(a, b)) {
        let c = splitPolygon(a, b);
        a = filterPoints(a, a.next);
        c = filterPoints(c, c.next);
        splitStack.push(c, a);
        return;
      }
      b = b.next;
    }
    a = a.next;
  } while (a !== start);
}
var indexActive = false;
function eliminateHoles(data, holeIndices, outerNode, dim) {
  const queue = [];
  for (let i = 0, len = holeIndices.length; i < len; i++) {
    const start = holeIndices[i] * dim;
    const end = i < len - 1 ? holeIndices[i + 1] * dim : data.length;
    const list2 = (
      /** @type {Node} */
      linkedList(data, start, end, dim, false)
    );
    if (list2 === list2.next) steiners.add(list2);
    queue.push(getLeftmost(list2));
  }
  queue.sort(compareXYSlope);
  buildBlockIndex(data.length / dim, holeIndices.length);
  indexSegment(outerNode, outerNode);
  indexActive = true;
  for (let i = 0; i < queue.length; i++) {
    outerNode = eliminateHole(queue[i], outerNode);
  }
  indexActive = false;
  return filterPoints(outerNode);
}
function compareXYSlope(a, b) {
  return a.x - b.x || a.y - b.y || (a.next.y - a.y) / (a.next.x - a.x) - (b.next.y - b.y) / (b.next.x - b.x);
}
function eliminateHole(hole, outerNode) {
  const bridge = findHoleBridge(hole, outerNode);
  if (!bridge) {
    return outerNode;
  }
  const bridgeReverse = splitPolygon(bridge, hole);
  const bridge2 = bridgeReverse.next;
  indexSegment(bridge, bridge2.next);
  filterPoints(bridgeReverse.prev, bridgeReverse);
  const a = bridge.prev;
  if (area(a, bridge, hole) === 0 && (a.x - bridge.x) * (hole.x - bridge.x) + (a.y - bridge.y) * (hole.y - bridge.y) < 0) return bridge;
  return filterPoints(bridge, bridge.next);
}
var K = 16;
var blockBBox = new Float64Array(0);
var numBlocks = 0;
var blockHead = [];
var blockStop = [];
function buildBlockIndex(maxNodes, numHoles) {
  const maxBlocks = Math.ceil((maxNodes + 2 * numHoles) / K) + numHoles + 2;
  if (blockBBox.length < maxBlocks * 4) blockBBox = new Float64Array(maxBlocks * 4);
  numBlocks = 0;
}
function indexSegment(head, stop) {
  let p = head;
  do {
    const b = numBlocks++;
    blockHead[b] = p;
    let minX = p.x, minY = p.y, maxX = p.x, maxY = p.y;
    let k = 0;
    do {
      const c = p.next;
      p.z = b;
      if (c.x < minX) minX = c.x;
      if (c.x > maxX) maxX = c.x;
      if (c.y < minY) minY = c.y;
      if (c.y > maxY) maxY = c.y;
      p = c;
    } while (++k < K && p !== stop);
    blockStop[b] = p;
    const g = b * 4;
    blockBBox[g] = minX;
    blockBBox[g + 1] = minY;
    blockBBox[g + 2] = maxX;
    blockBBox[g + 3] = maxY;
  } while (p !== stop);
}
function growBlock(head, tail) {
  const g = head.z * 4;
  if (tail.x < blockBBox[g]) blockBBox[g] = tail.x;
  if (tail.y < blockBBox[g + 1]) blockBBox[g + 1] = tail.y;
  if (tail.x > blockBBox[g + 2]) blockBBox[g + 2] = tail.x;
  if (tail.y > blockBBox[g + 3]) blockBBox[g + 3] = tail.y;
}
function liveBlockStop(b) {
  let stop = blockStop[b];
  while (stop.prev.next !== stop) stop = stop.next;
  blockStop[b] = stop;
  return stop;
}
function liveBlockHead(b) {
  let head = blockHead[b];
  while (head.prev.next !== head) head = head.next;
  blockHead[b] = head;
  return head;
}
function findHoleBridge(hole, outerNode) {
  let p = outerNode;
  const hx = hole.x;
  const hy = hole.y;
  let qx = -Infinity;
  let m;
  if (equals(hole, p)) return p;
  for (let b = 0, g = 0; b < numBlocks; b++, g += 4) {
    if (hy < blockBBox[g + 1] || hy > blockBBox[g + 3] || blockBBox[g] > hx || blockBBox[g + 2] <= qx) continue;
    const stop = liveBlockStop(b);
    p = liveBlockHead(b);
    do {
      if (equals(hole, p.next)) return p.next;
      else if (hy <= p.y && hy >= p.next.y && p.next.y !== p.y) {
        const x = p.x + (hy - p.y) * (p.next.x - p.x) / (p.next.y - p.y);
        if (x <= hx && x > qx) {
          qx = x;
          m = p.x < p.next.x ? p : p.next;
          if (x === hx) return m;
        }
      }
      p = p.next;
    } while (p !== stop);
  }
  if (!m) return null;
  const mx = m.x;
  const my = m.y;
  const tminY = Math.min(hy, my);
  const tmaxY = Math.max(hy, my);
  let tanMin = Infinity;
  for (let b = 0, g = 0; b < numBlocks; b++, g += 4) {
    if (blockBBox[g + 2] < mx || blockBBox[g] > hx || blockBBox[g + 3] < tminY || blockBBox[g + 1] > tmaxY) continue;
    const stop = liveBlockStop(b);
    p = liveBlockHead(b);
    do {
      if (hx >= p.x && p.x >= mx && hx !== p.x && pointInTriangle(hy < my ? hx : qx, hy, mx, my, hy < my ? qx : hx, hy, p.x, p.y)) {
        const tan = Math.abs(hy - p.y) / (hx - p.x);
        if ((locallyInside(p, hole) || p.y === hy && p.next.y === hy && p.next.x > hx) && (tan < tanMin || tan === tanMin && (p.x > m.x || p.x === m.x && sectorContainsSector(m, p)))) {
          m = p;
          tanMin = tan;
        }
      }
      p = p.next;
    } while (p !== stop);
  }
  return m;
}
function sectorContainsSector(m, p) {
  return area(m.prev, m, p.prev) < 0 && area(p.next, m, m.next) < 0;
}
var sortArr = [];
var sortBuf = [];
var zArr = new Uint32Array(0);
var zBuf = new Uint32Array(0);
var counts = new Uint32Array(256);
function indexCurve(start, minX, minY, invSize) {
  let p = start;
  let n = 0;
  do {
    p.z = zOrder(p.x, p.y, minX, minY, invSize);
    sortArr[n++] = p;
    p = p.next;
  } while (p !== start);
  sortNodes(n);
  let prev = null;
  for (let i = 0; i < n; i++) {
    const node = sortArr[i];
    node.prevZ = prev;
    if (prev) prev.nextZ = node;
    prev = node;
  }
  prev.nextZ = null;
  sortArr.fill(
    /** @type {Node} */
    /** @type {unknown} */
    null,
    0,
    n
  );
  sortBuf.fill(
    /** @type {Node} */
    /** @type {unknown} */
    null,
    0,
    n
  );
}
function sortNodes(n) {
  if (n <= 32) {
    for (let i = 1; i < n; i++) {
      const node = sortArr[i], z = node.z;
      let j = i - 1;
      while (j >= 0 && sortArr[j].z > z) {
        sortArr[j + 1] = sortArr[j];
        j--;
      }
      sortArr[j + 1] = node;
    }
    return;
  }
  if (zArr.length < n) {
    zArr = new Uint32Array(n);
    zBuf = new Uint32Array(n);
    sortBuf = new Array(n);
  }
  for (let i = 0; i < n; i++) zArr[i] = sortArr[i].z;
  radixPass(n, sortArr, zArr, sortBuf, zBuf, 0);
  radixPass(n, sortBuf, zBuf, sortArr, zArr, 8);
  radixPass(n, sortArr, zArr, sortBuf, zBuf, 16);
  radixPass(n, sortBuf, zBuf, sortArr, zArr, 24);
}
function radixPass(n, src, srcZ, dst, dstZ, shift) {
  counts.fill(0);
  for (let i = 0; i < n; i++) counts[srcZ[i] >>> shift & 255]++;
  let sum = 0;
  for (let b = 0; b < 256; b++) {
    const c = counts[b];
    counts[b] = sum;
    sum += c;
  }
  for (let i = 0; i < n; i++) {
    const z = srcZ[i];
    const pos = counts[z >>> shift & 255]++;
    dst[pos] = src[i];
    dstZ[pos] = z;
  }
}
function zOrder(x, y, minX, minY, invSize) {
  x = (x - minX) * invSize | 0;
  y = (y - minY) * invSize | 0;
  x = (x | x << 8) & 16711935;
  x = (x | x << 4) & 252645135;
  x = (x | x << 2) & 858993459;
  x = (x | x << 1) & 1431655765;
  y = (y | y << 8) & 16711935;
  y = (y | y << 4) & 252645135;
  y = (y | y << 2) & 858993459;
  y = (y | y << 1) & 1431655765;
  return x | y << 1;
}
function getLeftmost(start) {
  let p = start, leftmost = start;
  do {
    if (p.x < leftmost.x || p.x === leftmost.x && p.y < leftmost.y) leftmost = p;
    p = p.next;
  } while (p !== start);
  return leftmost;
}
function pointInTriangle(ax, ay, bx, by, cx, cy, px, py) {
  return (cx - px) * (ay - py) >= (ax - px) * (cy - py) && (ax - px) * (by - py) >= (bx - px) * (ay - py) && (bx - px) * (cy - py) >= (cx - px) * (by - py);
}
function isValidDiagonal(a, b) {
  const zeroLength = equals(a, b) && area(a.prev, a, a.next) > 0 && area(b.prev, b, b.next) > 0;
  return a.next.i !== b.i && (zeroLength || locallyInside(a, b) && locallyInside(b, a) && // // locally visible
  (area(a.prev, a, b.prev) !== 0 || area(a, b.prev, b) !== 0)) && // no opposite-facing sectors
  !intersectsPolygon(a, b) && (zeroLength || middleInside(a, b));
}
function area(p, q, r2) {
  return (q.y - p.y) * (r2.x - q.x) - (q.x - p.x) * (r2.y - q.y);
}
function equals(p1, p2) {
  return p1.x === p2.x && p1.y === p2.y;
}
function intersects(p1, q1, p2, q2, includeBoundary = true) {
  const o1 = area(p1, q1, p2);
  const o2 = area(p1, q1, q2);
  const o3 = area(p2, q2, p1);
  const o4 = area(p2, q2, q1);
  if ((o1 > 0 && o2 < 0 || o1 < 0 && o2 > 0) && (o3 > 0 && o4 < 0 || o3 < 0 && o4 > 0)) return true;
  if (!includeBoundary) return false;
  if (o1 === 0 && onSegment(p1, p2, q1)) return true;
  if (o2 === 0 && onSegment(p1, q2, q1)) return true;
  if (o3 === 0 && onSegment(p2, p1, q2)) return true;
  if (o4 === 0 && onSegment(p2, q1, q2)) return true;
  return false;
}
function onSegment(p, q, r2) {
  return q.x <= Math.max(p.x, r2.x) && q.x >= Math.min(p.x, r2.x) && q.y <= Math.max(p.y, r2.y) && q.y >= Math.min(p.y, r2.y);
}
function intersectsPolygon(a, b) {
  const minX = Math.min(a.x, b.x);
  const maxX = Math.max(a.x, b.x);
  const minY = Math.min(a.y, b.y);
  const maxY = Math.max(a.y, b.y);
  let p = a;
  do {
    const n = p.next;
    if (p.x > maxX && n.x > maxX || p.x < minX && n.x < minX || p.y > maxY && n.y > maxY || p.y < minY && n.y < minY) {
      p = n;
      continue;
    }
    if (p.i !== a.i && n.i !== a.i && p.i !== b.i && n.i !== b.i && intersects(p, n, a, b)) return true;
    p = n;
  } while (p !== a);
  return false;
}
function locallyInside(a, b) {
  return area(a.prev, a, a.next) < 0 ? area(a, b, a.next) >= 0 && area(a, a.prev, b) >= 0 : area(a, b, a.prev) < 0 || area(a, a.next, b) < 0;
}
function middleInside(a, b) {
  let p = a;
  let inside = false;
  const px = (a.x + b.x) / 2;
  const py = (a.y + b.y) / 2;
  do {
    const n = p.next;
    if (p.y > py !== n.y > py && px < (n.x - p.x) * (py - p.y) / (n.y - p.y) + p.x)
      inside = !inside;
    p = n;
  } while (p !== a);
  return inside;
}
function splitPolygon(a, b) {
  const a2 = createNode(a.i, a.x, a.y), b2 = createNode(b.i, b.x, b.y), an = a.next, bp = b.prev;
  a.next = b;
  b.prev = a;
  a2.next = an;
  an.prev = a2;
  b2.next = a2;
  a2.prev = b2;
  bp.next = b2;
  b2.prev = bp;
  return b2;
}
function insertNode(i, x, y, last2) {
  const p = createNode(i, x, y);
  if (!last2) {
    p.prev = p;
    p.next = p;
  } else {
    p.next = last2.next;
    p.prev = last2;
    last2.next.prev = p;
    last2.next = p;
  }
  return p;
}
function removeNode(p) {
  p.next.prev = p.prev;
  p.prev.next = p.next;
  if (p.prevZ) p.prevZ.nextZ = p.nextZ;
  if (p.nextZ) p.nextZ.prevZ = p.prevZ;
  if (indexActive) growBlock(p.prev, p.next);
}
function createNode(i, x, y) {
  return (
    /** @type {Node} */
    /** @type {unknown} */
    {
      i,
      // vertex index in coordinates array
      x,
      y,
      // vertex coordinates
      prev: null,
      // previous and next vertex nodes in a polygon ring
      next: null,
      z: 0,
      // z-order curve value; doubles as owning block in the hole-bridge index during eliminateHoles
      prevZ: null,
      // previous and next nodes in z-order
      nextZ: null
    }
  );
}
function signedArea(data, start, end, dim) {
  const y0 = data[start + 1];
  let sum = 0;
  for (let i = start, j = end - dim; i < end; i += dim) {
    sum += (data[j] - data[i]) * (data[i + 1] - y0 + (data[j + 1] - y0));
    j = i;
  }
  return sum;
}

// src/geometry/vec.ts
var EPS = 1e-6;
var sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var cross3 = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0]
];
var len3 = (a) => Math.hypot(a[0], a[1], a[2]);
var norm3 = (a) => {
  const l = len3(a);
  return l < EPS ? [0, 0, 0] : [a[0] / l, a[1] / l, a[2] / l];
};
var IDENTITY = { r: [1, 0, 0, 0, 1, 0, 0, 0, 1], t: [0, 0, 0] };
function applyAffine(m, p) {
  const r2 = m.r;
  return [
    r2[0] * p[0] + r2[1] * p[1] + r2[2] * p[2] + m.t[0],
    r2[3] * p[0] + r2[4] * p[1] + r2[5] * p[2] + m.t[1],
    r2[6] * p[0] + r2[7] * p[1] + r2[8] * p[2] + m.t[2]
  ];
}
function compose(a, b) {
  const A = a.r, B = b.r;
  const r2 = [
    A[0] * B[0] + A[1] * B[3] + A[2] * B[6],
    A[0] * B[1] + A[1] * B[4] + A[2] * B[7],
    A[0] * B[2] + A[1] * B[5] + A[2] * B[8],
    A[3] * B[0] + A[4] * B[3] + A[5] * B[6],
    A[3] * B[1] + A[4] * B[4] + A[5] * B[7],
    A[3] * B[2] + A[4] * B[5] + A[5] * B[8],
    A[6] * B[0] + A[7] * B[3] + A[8] * B[6],
    A[6] * B[1] + A[7] * B[4] + A[8] * B[7],
    A[6] * B[2] + A[7] * B[5] + A[8] * B[8]
  ];
  return { r: r2, t: applyAffine(a, b.t) };
}
function rotationAbout(p, u, angle) {
  const [x, y, z] = norm3(u);
  const c = Math.cos(angle), s = Math.sin(angle), C = 1 - c;
  const r2 = [
    c + x * x * C,
    x * y * C - z * s,
    x * z * C + y * s,
    y * x * C + z * s,
    c + y * y * C,
    y * z * C - x * s,
    z * x * C - y * s,
    z * y * C + x * s,
    c + z * z * C
  ];
  const rp = applyAffine({ r: r2, t: [0, 0, 0] }, p);
  return { r: r2, t: sub3(p, rp) };
}

// src/popup/motion.ts
function cardTransforms(p, opening) {
  const data = p.card;
  if (!data) throw new Error("This pattern is not a pop-up card.");
  const theta2 = Math.max(0, Math.min(180, opening));
  const phi = (180 - theta2) * Math.PI / 180;
  const out = /* @__PURE__ */ new Map();
  const page2 = rotationAbout([0, 0, 0], [1, 0, 0], phi);
  const visit = (id, stack = /* @__PURE__ */ new Set()) => {
    const done = out.get(id);
    if (done) return done;
    if (stack.has(id)) throw new Error(`Card motion loops at ${id}`);
    stack.add(id);
    const m = data.motions[id];
    let t = IDENTITY;
    if (!m || m.kind === "base") t = IDENTITY;
    else if (m.kind === "turn") {
      const parent = m.parent ? visit(m.parent, stack) : IDENTITY;
      t = compose(parent, rotationAbout([0, m.axisY, 0], [1, 0, 0], m.k * phi));
    } else t = vfoldTransform(m, phi, page2);
    out.set(id, t);
    return t;
  };
  for (const panel of p.panels) visit(panel.id);
  return out;
}
function frame(ex, ey, ez, at, origin) {
  const r2 = [ex[0], ey[0], ez[0], ex[1], ey[1], ez[1], ex[2], ey[2], ez[2]];
  const ro = [r2[0] * origin[0] + r2[1] * origin[1], r2[3] * origin[0] + r2[4] * origin[1], r2[6] * origin[0] + r2[7] * origin[1]];
  return { r: r2, t: [at[0] - ro[0], at[1] - ro[1], at[2] - ro[2]] };
}
function ridgeDirection(alphaDeg, phi) {
  const a = alphaDeg * Math.PI / 180, s = Math.sin(a), c = Math.cos(a);
  const g1 = [c, -s, 0];
  const g2 = [c, s * Math.cos(phi), s * Math.sin(phi)];
  const r2 = cross3(g1, g2);
  if (len3(r2) < 1e-9) return [-s, -c, 0];
  return norm3(r2);
}
function vfoldTransform(m, phi, page2) {
  const a = m.angle * Math.PI / 180, s = Math.sin(a), c = Math.cos(a);
  const O = [m.at, 0, 0];
  const g1 = [c, -s, 0];
  const g2 = [c, s * Math.cos(phi), s * Math.sin(phi)];
  const r2 = ridgeDirection(m.angle, phi);
  const neg = (v) => [-v[0], -v[1], -v[2]];
  switch (m.part) {
    case "right":
      return frame(g1, r2, cross3(g1, r2), O, m.origin);
    case "left": {
      const ex = neg(g2);
      return frame(ex, r2, cross3(ex, r2), O, m.origin);
    }
    case "tab-right": {
      const w1 = [s, c, 0];
      const ey = neg(w1);
      return frame(g1, ey, cross3(g1, ey), O, m.origin);
    }
    case "tab-left": {
      const g2f = [c, s, 0], w2f = [s, -c, 0];
      const ex = neg(g2f), ey = neg(w2f);
      return compose(page2, frame(ex, ey, cross3(ex, ey), O, m.origin));
    }
  }
}

// viewer/card.ts
var DATA = window.__CARD__;
var P = DATA.pattern;
var CARD = P.card;
var T = P.material.thickness;
var DISPLAY = CARD.display;
var MIN_OPEN = 2;
function paperTexture(hex) {
  const s = 512;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d");
  g.fillStyle = hex;
  g.fillRect(0, 0, s, s);
  const img = g.getImageData(0, 0, s, s);
  let seed = 11;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rnd() - 0.5) * 9;
    img.data[i] += n;
    img.data[i + 1] += n;
    img.data[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
  g.globalAlpha = 0.05;
  for (let i = 0; i < 900; i++) {
    const x = rnd() * s, y = rnd() * s, len = 3 + rnd() * 10, a = rnd() * Math.PI;
    g.strokeStyle = rnd() < 0.5 ? "#000" : "#fff";
    g.lineWidth = 0.5;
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
var mats = /* @__PURE__ */ new Map();
function materialsFor(hex) {
  if (!mats.has(hex)) {
    const base = new THREE.Color(hex);
    const face = new THREE.MeshStandardMaterial({ color: 16777215, map: paperTexture(`#${base.getHexString()}`), roughness: 0.86, metalness: 0 });
    const back2 = new THREE.MeshStandardMaterial({ color: 16777215, map: paperTexture(`#${base.clone().multiplyScalar(0.93).getHexString()}`), roughness: 0.9, metalness: 0 });
    const edge = new THREE.MeshStandardMaterial({ color: base.clone().multiplyScalar(0.82), roughness: 0.95, metalness: 0 });
    mats.set(hex, [face, back2, edge]);
  }
  return mats.get(hex);
}
function slab(panel) {
  const rings = [panel.outline, ...panel.holes ?? []];
  const flat = [];
  const holeIdx = [];
  for (const [k, r2] of rings.entries()) {
    if (k) holeIdx.push(flat.length / 2);
    for (const q of r2) flat.push(q[0], q[1]);
  }
  const idx = earcut(flat, holeIdx);
  const pos = [], nor = [], uv = [];
  const groups = [];
  const z0 = 0, z1 = -T;
  const uvs = 1 / 140;
  let start = 0;
  const vx = (j) => [flat[2 * j], flat[2 * j + 1]];
  for (let k = 0; k < idx.length; k += 3) for (const j of [idx[k], idx[k + 1], idx[k + 2]]) {
    const [x, y] = vx(j);
    pos.push(x, y, z0);
    nor.push(0, 0, 1);
    uv.push(x * uvs, y * uvs);
  }
  groups.push([start, idx.length, 0]);
  start += idx.length;
  for (let k = 0; k < idx.length; k += 3) for (const j of [idx[k + 2], idx[k + 1], idx[k]]) {
    const [x, y] = vx(j);
    pos.push(x, y, z1);
    nor.push(0, 0, -1);
    uv.push(x * uvs, y * uvs);
  }
  groups.push([start, idx.length, 1]);
  start += idx.length;
  let n = 0;
  for (const [k, o] of rings.entries()) {
    for (let i = 0; i < o.length; i++) {
      const a = o[i], b = o[(i + 1) % o.length];
      const ex = b[0] - a[0], ey = b[1] - a[1];
      const l = Math.hypot(ex, ey) || 1;
      const s = k ? -1 : 1;
      const nx = s * ey / l, ny = -s * ex / l;
      for (const [p, z] of [[a, z0], [b, z0], [b, z1], [a, z0], [b, z1], [a, z1]]) {
        pos.push(p[0], p[1], z);
        nor.push(nx, ny, 0);
        uv.push(0, 0);
        n++;
      }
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
var host = document.getElementById("stage");
var renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(host.clientWidth, host.clientHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.95;
renderer.outputColorSpace = THREE.SRGBColorSpace;
host.appendChild(renderer.domElement);
var scene = new THREE.Scene();
var BG = new THREE.Color("#2a2825");
scene.background = BG;
var pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.42;
var camera = new THREE.PerspectiveCamera(30, host.clientWidth / host.clientHeight, 1, 2e4);
var controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI * 0.49;
scene.add(new THREE.HemisphereLight(16052716, 2762274, 0.55));
var sun = new THREE.DirectionalLight(16774374, 2.7);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.radius = 5;
sun.shadow.bias = -3e-4;
sun.shadow.normalBias = 0.4;
scene.add(sun, sun.target);
var fill = new THREE.DirectionalLight(14673911, 0.35);
scene.add(fill);
var back = new THREE.DirectionalLight(16763274, 1.5);
back.castShadow = true;
back.shadow.mapSize.set(2048, 2048);
back.shadow.radius = 3;
back.shadow.bias = -3e-4;
back.shadow.normalBias = 0.4;
scene.add(back, back.target);
var ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ color: 3420461, roughness: 0.96, metalness: 0 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);
var W = CARD.width;
var MAP = DISPLAY === 90 ? new THREE.Matrix4().set(1, 0, 0, -W / 2, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1) : new THREE.Matrix4().set(0, -1, 0, 0, 0, 0, 1, 0, -1, 0, 0, W / 2, 0, 0, 0, 1);
var root = new THREE.Group();
scene.add(root);
var meshes = /* @__PURE__ */ new Map();
var lineMat = new THREE.LineBasicMaterial({ color: 4865843, transparent: true, opacity: 0.12 });
for (const panel of P.panels) {
  const color = CARD.colors[panel.id] ?? "#f5f1e8";
  const mesh = new THREE.Mesh(slab(panel), materialsFor(color));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.matrixAutoUpdate = false;
  root.add(mesh);
  const objs = [mesh];
  for (const ring of [panel.outline, ...panel.holes ?? []]) {
    const pts = ring.map((q) => new THREE.Vector3(q[0], q[1], 0.02));
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([...pts, pts[0]]), lineMat);
    line.matrixAutoUpdate = false;
    root.add(line);
    objs.push(line);
  }
  meshes.set(panel.id, objs);
}
var toM4 = (a) => new THREE.Matrix4().set(a.r[0], a.r[1], a.r[2], a.t[0], a.r[3], a.r[4], a.r[5], a.t[1], a.r[6], a.r[7], a.r[8], a.t[2], 0, 0, 0, 1);
var tmp = new THREE.Vector3();
function pose(theta2) {
  const tr = cardTransforms(P, theta2);
  const box = new THREE.Box3();
  for (const panel of P.panels) {
    const m = new THREE.Matrix4().multiplyMatrices(MAP, toM4(tr.get(panel.id)));
    for (const o of meshes.get(panel.id)) {
      o.matrix.copy(m);
      o.matrixWorldNeedsUpdate = true;
    }
    for (const q of panel.outline) box.expandByPoint(tmp.set(q[0], q[1], 0).applyMatrix4(m));
  }
  return box;
}
var VIEW_DIR = (DISPLAY === 90 ? new THREE.Vector3(0.34, 0.58, 1) : new THREE.Vector3(0.36, 0.62, 1)).normalize();
var shownBox = pose(DISPLAY);
var fitDistance = (box) => {
  const c = box.getCenter(new THREE.Vector3());
  const f = VIEW_DIR.clone();
  const r2 = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), f).normalize();
  const up = new THREE.Vector3().crossVectors(f, r2);
  const H = host.clientHeight;
  const usable = Math.max(0.42, (H - 280) / H);
  const tanV = Math.tan(camera.fov * Math.PI / 360) * usable;
  const tanH = Math.tan(camera.fov * Math.PI / 360) * camera.aspect * 0.86;
  let d = 1;
  for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
    const v = new THREE.Vector3(x, y, z).sub(c);
    d = Math.max(d, Math.abs(v.dot(r2)) / tanH + v.dot(f), Math.abs(v.dot(up)) / tanV + v.dot(f));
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
  const cam = sun.shadow.camera;
  cam.left = cam.bottom = -size;
  cam.right = cam.top = size;
  cam.near = 1;
  cam.far = d * 4;
  cam.updateProjectionMatrix();
  fill.position.copy(c).add(new THREE.Vector3(d, 0.4 * d, 0.6 * d));
  back.position.copy(c).add(DISPLAY === 90 ? new THREE.Vector3(0.35 * d, 0.85 * d, -1.3 * d) : new THREE.Vector3(0.6 * d, 0.9 * d, -1.2 * d));
  back.target.position.copy(c);
  const bc = back.shadow.camera;
  bc.left = bc.bottom = -size;
  bc.right = bc.top = size;
  bc.near = 1;
  bc.far = d * 4;
  bc.updateProjectionMatrix();
  const camDist = camera.position.distanceTo(controls.target);
  scene.fog = new THREE.Fog(BG, camDist + size * 0.9, camDist + size * 3.2);
  ground.scale.set(size * 14, size * 14, 1);
  ground.position.set(c.x, shownBox.min.y - T - 0.05, c.z);
}
frameView();
var $ = (id) => document.getElementById(id);
var scrub = $("scrub");
scrub.min = String(MIN_OPEN);
scrub.max = String(DISPLAY);
var angleEl = $("angle");
var playBtn = $("play");
var theta = MIN_OPEN;
var playing = false;
var phase = 0;
var phaseT = 0;
var last = performance.now();
var OPEN_S = 2.6;
var HOLD_OPEN = 2.2;
var HOLD_CLOSED = 0.7;
var ease = (x) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
function setPlaying(p) {
  playing = p;
  playBtn.classList.toggle("on", p);
  playBtn.setAttribute("aria-label", p ? "Pause" : "Play");
  if (p) {
    const k = (theta - MIN_OPEN) / (DISPLAY - MIN_OPEN);
    if (k > 0.999) {
      phase = 2;
      phaseT = 0;
    } else {
      phase = 0;
      phaseT = invEase(k) * OPEN_S;
    }
  }
  last = performance.now();
}
function invEase(y) {
  let lo = 0, hi = 1;
  for (let i = 0; i < 30; i++) {
    const m = (lo + hi) / 2;
    if (ease(m) < y) lo = m;
    else hi = m;
  }
  return lo;
}
playBtn.addEventListener("click", () => setPlaying(!playing));
scrub.addEventListener("input", () => {
  setPlaying(false);
  theta = Number(scrub.value);
});
$("to-closed").addEventListener("click", () => {
  setPlaying(false);
  theta = MIN_OPEN;
});
$("to-open").addEventListener("click", () => {
  setPlaying(false);
  theta = DISPLAY;
});
window.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    setPlaying(!playing);
  }
});
function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1e3);
  last = now;
  if (playing) {
    phaseT += dt;
    if (phase === 0) {
      theta = MIN_OPEN + (DISPLAY - MIN_OPEN) * ease(Math.min(1, phaseT / OPEN_S));
      if (phaseT >= OPEN_S) {
        phase = 1;
        phaseT = 0;
      }
    } else if (phase === 1) {
      if (phaseT >= HOLD_OPEN) {
        phase = 2;
        phaseT = 0;
      }
    } else if (phase === 2) {
      theta = DISPLAY - (DISPLAY - MIN_OPEN) * ease(Math.min(1, phaseT / OPEN_S));
      if (phaseT >= OPEN_S) {
        phase = 3;
        phaseT = 0;
      }
    } else if (phaseT >= HOLD_CLOSED) {
      phase = 0;
      phaseT = 0;
    }
  }
  pose(theta);
  scrub.value = String(theta);
  scrub.style.setProperty("--p", `${(theta - MIN_OPEN) / (DISPLAY - MIN_OPEN) * 100}%`);
  angleEl.textContent = `${Math.round(theta)}\xB0`;
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
function resize() {
  renderer.setSize(host.clientWidth, host.clientHeight);
  camera.aspect = host.clientWidth / host.clientHeight;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", () => {
  resize();
  frameView();
});
var r = DATA.report;
$("checks-btn").textContent = r.ok ? `${r.checks.length} checks passed` : r.summary;
if (!r.ok) $("checks-btn").classList.add("bad");
var list = $("checks");
var item = (cls, mark, name, detail) => {
  const li = document.createElement("li");
  li.className = cls;
  li.innerHTML = `<span class="mark">${mark}</span><span class="cn"></span>${detail ? '<span class="cd"></span>' : ""}`;
  li.querySelector(".cn").textContent = name;
  if (detail) li.querySelector(".cd").textContent = detail;
  list.appendChild(li);
};
for (const c of r.checks) item(c.passed ? "pass" : "fail", c.passed ? "\u2713" : "\u2715", c.name, c.detail);
for (const i of r.issues) item(i.severity === "error" ? "fail" : "warn", i.severity === "error" ? "\u2715" : "!", i.message, i.fix);
$("checks-btn").addEventListener("click", () => document.body.classList.toggle("show-checks"));
$("dieline-btn").addEventListener("click", () => document.body.classList.toggle("show-dieline"));
$("dieline-close").addEventListener("click", () => document.body.classList.remove("show-dieline"));
$("dieline-art").innerHTML = DATA.svg.replace(/^<\?xml[^>]*>/, "").replace(/<svg([^>]*?) width="[^"]*" height="[^"]*"/, "<svg$1");
var download = (name, text, type) => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  a.click();
};
$("dl-svg").addEventListener("click", () => download(`${DATA.slug}.svg`, DATA.svg, "image/svg+xml"));
$("dl-dxf").addEventListener("click", () => download(`${DATA.slug}.dxf`, DATA.dxf, "application/dxf"));
var params = new URLSearchParams(location.search);
if (params.has("a")) theta = Math.max(MIN_OPEN, Math.min(DISPLAY, Number(params.get("a"))));
if (params.has("dieline")) document.body.classList.add("show-dieline");
if (params.has("checks")) document.body.classList.add("show-checks");
window.__setAngle = (a) => {
  setPlaying(false);
  theta = a;
};
window.__view = (x, y, z) => {
  camera.position.copy(controls.target).add(new THREE.Vector3(x, y, z).normalize().multiplyScalar(camera.position.distanceTo(controls.target)));
};
requestAnimationFrame(tick);
if (!params.has("a") && !params.has("still")) setTimeout(() => setPlaying(true), 700);
