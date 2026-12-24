// fold-engine 3D fold preview. Built from viewer/main.ts. three.js is loaded by the page's import map.

// viewer/main.ts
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
var sub2 = (a, b) => [a[0] - b[0], a[1] - b[1]];
var cross2 = (a, b) => a[0] * b[1] - a[1] * b[0];
var sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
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
function rotationAbout(p, u2, angle) {
  const [x, y, z] = norm3(u2);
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
function translation(t) {
  return { r: [1, 0, 0, 0, 1, 0, 0, 0, 1], t };
}
var to3 = (p, z = 0) => [p[0], p[1], z];

// src/fold.ts
var ASSEMBLED = { fold: () => 1, pose: () => 1 };
function topoOrder(p) {
  const byId = new Map(p.panels.map((x) => [x.id, x]));
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const visit = (panel, stack) => {
    if (seen.has(panel.id)) return;
    if (stack.has(panel.id)) throw new Error(`Fold tree has a cycle at panel "${panel.id}"`);
    stack.add(panel.id);
    if (panel.parent) {
      const parent = byId.get(panel.parent);
      if (!parent) throw new Error(`Panel "${panel.id}" folds from unknown panel "${panel.parent}"`);
      visit(parent, stack);
    }
    seen.add(panel.id);
    out.push(panel);
  };
  for (const panel of p.panels) visit(panel, /* @__PURE__ */ new Set());
  return out;
}
function hingeRotation(panel, deg) {
  if (!panel.hinge || !deg) return IDENTITY;
  const { a, b } = panel.hinge;
  const c = panelCentroid(panel.outline);
  const side = cross2(sub2(b, a), sub2(c, a));
  const theta = -Math.sign(side) * deg * Math.PI / 180;
  return rotationAbout(to3(a), [b[0] - a[0], b[1] - a[1], 0], theta);
}
function panelCentroid(poly) {
  let x = 0, y = 0;
  for (const p of poly) {
    x += p[0];
    y += p[1];
  }
  return [x / poly.length, y / poly.length];
}
function posePiece(piece, s) {
  const pose2 = piece.pose;
  if (!pose2 || s <= 0) return IDENTITY;
  const tr = pose2.translate;
  if (pose2.approach) {
    const k = 0.6;
    const a = [tr[0] + pose2.approach[0], tr[1] + pose2.approach[1], tr[2] + pose2.approach[2]];
    if (s < k) {
      const q2 = smooth(s / k);
      const rot3 = rotationAbout(pose2.pivot, pose2.axis, q2 * pose2.angle * Math.PI / 180);
      const lift2 = (pose2.lift ?? 0) * Math.sin(Math.PI * q2);
      return compose(translation([a[0] * q2, a[1] * q2, a[2] * q2 - lift2]), rot3);
    }
    const q = smooth((s - k) / (1 - k));
    const rot2 = rotationAbout(pose2.pivot, pose2.axis, pose2.angle * Math.PI / 180);
    return compose(translation([a[0] + (tr[0] - a[0]) * q, a[1] + (tr[1] - a[1]) * q, a[2] + (tr[2] - a[2]) * q]), rot2);
  }
  const rot = rotationAbout(pose2.pivot, pose2.axis, s * pose2.angle * Math.PI / 180);
  const lift = (pose2.lift ?? 0) * Math.sin(Math.PI * s);
  return compose(translation([tr[0] * s, tr[1] * s, tr[2] * s - lift]), rot);
}
var smooth = (x) => x * x * (3 - 2 * x);
function transforms(p, state = ASSEMBLED) {
  const local = /* @__PURE__ */ new Map();
  for (const panel of topoOrder(p)) {
    if (!panel.parent) {
      local.set(panel.id, IDENTITY);
      continue;
    }
    const parentT = local.get(panel.parent);
    const deg = (panel.angle ?? 0) * clamp01(state.fold(panel));
    local.set(panel.id, compose(parentT, hingeRotation(panel, deg)));
  }
  const pieces = new Map(p.pieces.map((x) => [x.id, x]));
  const out = /* @__PURE__ */ new Map();
  for (const panel of p.panels) {
    const piece = pieces.get(panel.piece);
    const pose2 = piece ? posePiece(piece, clamp01(state.pose(piece))) : IDENTITY;
    out.set(panel.id, compose(pose2, local.get(panel.id)));
  }
  return out;
}
var clamp01 = (x) => x < 0 ? 0 : x > 1 ? 1 : x;
function stepState(p, u2, ease2 = (x) => x) {
  const prog = (step) => ease2(clamp01(u2 - ((step ?? 1) - 1)));
  return {
    fold: (panel) => prog(panel.step),
    pose: (piece) => piece.pose ? prog(piece.poseStep ?? p.steps.length) : 0
  };
}

// src/instructions.ts
var FLAT_INSTRUCTION = 'Cut out the pattern, crease every fold line and lay it printed side down. Each fold below goes "in", toward the unprinted side that becomes the inside, unless it says "back".';
function nameInSentence(label) {
  const l = /^[A-Z][a-z]/.test(label) ? label[0].toLowerCase() + label.slice(1) : label;
  return /^(the|a|an)\s/i.test(l) || /\d$/.test(l) ? l : `the ${l}`;
}
var plural = (w) => /(s|x|ch|sh)$/.test(w) ? `${w}es` : /[^aeiou]y$/.test(w) ? `${w.slice(0, -1)}ies` : `${w}s`;
var NUMBERS = ["", "", "two", "three", "four", "five", "six", "seven", "eight"];
function groupNames(labels) {
  const counts2 = /* @__PURE__ */ new Map();
  for (const l of labels) counts2.set(l, (counts2.get(l) ?? 0) + 1);
  return list([...counts2].map(([l, c]) => {
    if (c === 1) return nameInSentence(l);
    const base = nameInSentence(l).replace(/^the /, "");
    const m = /^(.*?)(\s*\(.*\))?$/.exec(base);
    return `the ${NUMBERS[c] ?? c} ${plural(m[1])}${m[2] ?? ""}`;
  }));
}
var list = (xs) => xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
function foldPhrase(angle) {
  const a = Math.abs(angle);
  if (angle < 0) return a >= 179 ? "all the way back, printed sides together" : Math.abs(a - 90) < 0.5 ? "back to a right angle" : `back by ${Math.round(a)}\xB0`;
  if (a >= 179) return "all the way in, flat against the panel it folds from";
  if (Math.abs(a - 90) < 0.5) return "in to a right angle";
  return `in by ${Math.round(a)}\xB0`;
}
function stepGuide(p) {
  const byId = new Map(p.panels.map((x) => [x.id, x]));
  const pieceById = new Map(p.pieces.map((x) => [x.id, x]));
  const chain = (id) => {
    const out = [];
    let cur2 = byId.get(id);
    while (cur2) {
      out.push(cur2);
      cur2 = cur2.parent ? byId.get(cur2.parent) : void 0;
    }
    return out;
  };
  const meetStep = (a, b) => {
    const ca = chain(a), cb = chain(b);
    const ids = new Set(cb.map((x) => x.id));
    const lca = ca.find((x) => ids.has(x.id));
    const upTo = (c) => lca ? c.slice(0, c.findIndex((x) => x.id === lca.id)) : c;
    let s = 0;
    for (const x of [...upTo(ca), ...upTo(cb)]) if (x.parent) s = Math.max(s, x.step ?? 1);
    if (!lca) for (const pc of [byId.get(a)?.piece, byId.get(b)?.piece]) {
      const piece = pc ? pieceById.get(pc) : void 0;
      if (piece?.pose) s = Math.max(s, piece.poseStep ?? p.steps.length);
    }
    return s;
  };
  const glueAt = /* @__PURE__ */ new Map();
  for (const g of p.glue) {
    const flap = byId.get(g.flap), target2 = byId.get(g.target);
    if (!flap || !target2) continue;
    const s = Math.max(1, meetStep(g.flap, g.target));
    const side = (flap.layer ?? 0) > (target2.layer ?? 0) ? "the inside of " : (flap.layer ?? 0) < (target2.layer ?? 0) ? "the outside of " : "";
    const k = `${flap.label}|${side}`;
    const m = glueAt.get(s) ?? /* @__PURE__ */ new Map();
    const e = m.get(k) ?? { flaps: [], targets: [] };
    e.flaps.push(flap.label);
    if (!e.targets.includes(target2.label)) e.targets.push(target2.label);
    m.set(k, e);
    glueAt.set(s, m);
  }
  const glueLines = (n) => [...glueAt.get(n)?.entries() ?? []].map(([k, e]) => {
    const side = k.split("|")[1];
    return `Glue ${groupNames(e.flaps)} to ${side}${list(e.targets.map(nameInSentence))}.`;
  });
  return p.steps.map((st) => {
    const moving = p.panels.filter((x) => x.parent && (x.step ?? 1) === st.n);
    const groups = /* @__PURE__ */ new Map();
    for (const x of moving) {
      const k = foldPhrase(x.angle ?? 0);
      groups.set(k, [...groups.get(k) ?? [], x]);
    }
    const actions = [];
    for (const [phrase, xs] of groups) actions.push(`Fold ${groupNames(xs.map((x) => x.label))} ${phrase}.`);
    actions.push(...glueLines(st.n));
    const pieces = p.pieces.filter((x) => x.pose && (x.poseStep ?? p.steps.length) === st.n);
    return { n: st.n, title: st.label, actions, moving: moving.map((x) => x.id), pieces: pieces.map((x) => x.id) };
  });
}

// viewer/main.ts
var DATA = window.__FOLD__;
var P = DATA.pattern;
var T = P.material.thickness;
var FINISHES = {
  kraft: { out: 12884074, inn: 13609856, edge: 9398853, grain: 0.1, rough: 0.92 },
  white: { out: 15987180, inn: 14999250, edge: 13617080, grain: 0.035, rough: 0.78 },
  black: { out: 2368551, inn: 13483935, edge: 3025962, grain: 0.05, rough: 0.6 }
};
var fin = FINISHES[P.material.finish] ?? FINISHES.kraft;
function fiberTexture(base, amount) {
  const s = 512;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d");
  const col = new THREE.Color(base);
  g.fillStyle = `#${col.getHexString()}`;
  g.fillRect(0, 0, s, s);
  const img = g.getImageData(0, 0, s, s);
  let seed = 7;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rnd() - 0.5) * 255 * amount * 0.55;
    img.data[i] += n;
    img.data[i + 1] += n;
    img.data[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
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
var host = document.getElementById("stage");
var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(host.clientWidth, host.clientHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.92;
renderer.outputColorSpace = THREE.SRGBColorSpace;
host.appendChild(renderer.domElement);
var scene = new THREE.Scene();
var pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.38;
var camera = new THREE.PerspectiveCamera(32, host.clientWidth / host.clientHeight, 1, 2e4);
var controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI * 0.495;
var hemi = new THREE.HemisphereLight(16775922, 13616308, 0.55);
scene.add(hemi);
var sun = new THREE.DirectionalLight(16775407, 2.6);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.radius = 6;
sun.shadow.bias = -4e-4;
sun.shadow.normalBias = 0.6;
scene.add(sun, sun.target);
var rim = new THREE.DirectionalLight(16773600, 0.6);
scene.add(rim);
var fill = new THREE.DirectionalLight(16775923, 0);
scene.add(fill, fill.target);
var ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ opacity: 0.16 }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);
var matOut = new THREE.MeshStandardMaterial({ color: 16777215, map: fiberTexture(fin.out, fin.grain), roughness: fin.rough, metalness: 0 });
var matIn = new THREE.MeshStandardMaterial({ color: 16777215, map: fiberTexture(fin.inn, fin.grain * 0.9), roughness: 0.95, metalness: 0 });
var matEdge = new THREE.MeshStandardMaterial({ color: fin.edge, roughness: 0.95, metalness: 0 });
var FOLD_BLUE = 1742031;
var hi = (m, base) => {
  const c = m.clone();
  c.emissive = new THREE.Color(base);
  c.emissiveIntensity = P.material.finish === "black" ? 0.12 : 0.16;
  return c;
};
var HI = [hi(matOut, fin.out), hi(matIn, fin.inn), matEdge];
var NORMAL = [matOut, matIn, matEdge];
function slab(panel) {
  const o = panel.outline;
  const z0 = -(panel.layer ?? 0) * (T * 1.02);
  const z1 = z0 - T;
  const idx = earcut(o.flat());
  const pos = [], nor = [], uv = [];
  const groups = [];
  const uvs = 1 / 120;
  let start = 0;
  for (let k = 0; k < idx.length; k += 3) for (const j of [idx[k], idx[k + 1], idx[k + 2]]) {
    pos.push(o[j][0], o[j][1], z0);
    nor.push(0, 0, 1);
    uv.push(o[j][0] * uvs, o[j][1] * uvs);
  }
  groups.push([start, idx.length, 0]);
  start += idx.length;
  for (let k = 0; k < idx.length; k += 3) for (const j of [idx[k + 2], idx[k + 1], idx[k]]) {
    pos.push(o[j][0], o[j][1], z1);
    nor.push(0, 0, -1);
    uv.push(o[j][0] * uvs, o[j][1] * uvs);
  }
  groups.push([start, idx.length, 1]);
  start += idx.length;
  let n = 0;
  for (let i = 0; i < o.length; i++) {
    const a = o[i], b = o[(i + 1) % o.length];
    const ex = b[0] - a[0], ey = b[1] - a[1];
    const l = Math.hypot(ex, ey) || 1;
    const nx = ey / l, ny = -ex / l;
    const quad = [[a, z0], [b, z0], [b, z1], [a, z0], [b, z1], [a, z1]];
    for (const [p, z] of quad) {
      pos.push(p[0], p[1], z);
      nor.push(nx, ny, 0);
      uv.push(0, 0);
      n++;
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
var root = new THREE.Group();
scene.add(root);
var MAP = new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1);
var meshes = /* @__PURE__ */ new Map();
var creaseLines = [];
var outlines = /* @__PURE__ */ new Map();
var edgeLineMat = new THREE.LineBasicMaterial({ color: 3811866, transparent: true, opacity: P.material.finish === "black" ? 0.5 : 0.16 });
var creaseMat = new THREE.LineBasicMaterial({ color: 5981746, transparent: true, opacity: 0.35 });
var edgeHiMat = new THREE.LineBasicMaterial({ color: FOLD_BLUE, transparent: true, opacity: 0.75 });
var highlighted = /* @__PURE__ */ new Set();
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
      new THREE.Vector3(panel.hinge.a[0], panel.hinge.a[1], z),
      new THREE.Vector3(panel.hinge.b[0], panel.hinge.b[1], z)
    ]);
    const line = new THREE.LineSegments(g, creaseMat.clone());
    line.matrixAutoUpdate = false;
    root.add(line);
    creaseLines.push({ line, panel });
  }
}
var toM4 = (a) => new THREE.Matrix4().set(a.r[0], a.r[1], a.r[2], a.t[0], a.r[3], a.r[4], a.r[5], a.t[1], a.r[6], a.r[7], a.r[8], a.t[2], 0, 0, 0, 1);
var ease = (x) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
var STEPS = P.steps.length;
var tmp = new THREE.Vector3();
function pose(u2) {
  const tr = transforms(P, stepState(P, u2, ease));
  let minY = Infinity;
  const mats = /* @__PURE__ */ new Map();
  for (const panel of P.panels) {
    const m = new THREE.Matrix4().multiplyMatrices(MAP, toM4(tr.get(panel.id)));
    mats.set(panel.id, m);
    for (const q of panel.outline) for (const z of [0, -T * (1 + (panel.layer ?? 0))]) {
      tmp.set(q[0], q[1], z).applyMatrix4(m);
      if (tmp.y < minY) minY = tmp.y;
    }
  }
  const lift = new THREE.Matrix4().makeTranslation(0, -minY, 0);
  const box = new THREE.Box3();
  for (const panel of P.panels) {
    const m = new THREE.Matrix4().multiplyMatrices(lift, mats.get(panel.id));
    const mesh = meshes.get(panel.id);
    mesh.matrix.copy(m);
    mesh.matrixWorldNeedsUpdate = true;
    const ol = outlines.get(panel.id);
    ol.matrix.copy(m);
    ol.matrixWorldNeedsUpdate = true;
    for (const q of panel.outline) box.expandByPoint(tmp.set(q[0], q[1], 0).applyMatrix4(m));
  }
  for (const { line, panel } of creaseLines) {
    const parent = panel.parent ? meshes.get(panel.parent) : null;
    line.matrix.copy(parent ? parent.matrix : meshes.get(panel.id).matrix);
    line.matrixWorldNeedsUpdate = true;
    const k = Math.min(1, u2 - ((panel.step ?? 1) - 1));
    const mat = line.material;
    if (highlighted.has(panel.id)) {
      mat.color.setHex(FOLD_BLUE);
      mat.opacity = 1;
    } else {
      mat.color.setHex(5981746);
      mat.opacity = 0.4 - 0.26 * Math.max(0, Math.min(1, k));
    }
  }
  return box;
}
var finalBox = pose(STEPS);
var flatBox = pose(0);
var frontId = P.view?.front;
function frontDir() {
  pose(STEPS);
  const m = frontId ? meshes.get(frontId).matrix : null;
  const n = new THREE.Vector3(0, 0, 1);
  if (m) n.transformDirection(m);
  n.y = 0;
  if (n.lengthSq() < 1e-6) n.set(0, 0, 1);
  return n.normalize();
}
var FRONT = frontDir();
var SIDE = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), FRONT).normalize();
var VIEW_DIR = FRONT.clone().multiplyScalar(1).add(SIDE.clone().multiplyScalar(-0.62)).add(new THREE.Vector3(0, 0.78, 0)).normalize();
var insets = { top: 150, bottom: 150 };
function measureInsets() {
  const H = host.clientHeight;
  const head = document.querySelector("header")?.getBoundingClientRect();
  const tr = document.querySelector(".top-right")?.getBoundingClientRect();
  const panel = document.getElementById(document.body.classList.contains("mode-steps") ? "guide" : "dock-el")?.getBoundingClientRect() ?? document.querySelector(".dock")?.getBoundingClientRect();
  insets.top = Math.max(head?.bottom ?? 0, tr?.bottom ?? 0) + 8;
  insets.bottom = panel && panel.height ? H - panel.top + 8 : 120;
  camera.setViewOffset(host.clientWidth, H, 0, (insets.bottom - insets.top) / 2, host.clientWidth, H);
}
var fitDistance = (box, dir = VIEW_DIR) => {
  const c = box.getCenter(new THREE.Vector3());
  const f = dir.clone().normalize();
  const r2 = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), f).normalize();
  const up = new THREE.Vector3().crossVectors(f, r2);
  const H = host.clientHeight;
  const usable = Math.max(0.35, (H - insets.top - insets.bottom - 40) / H);
  const tanV = Math.tan(camera.fov * Math.PI / 180 / 2) * usable;
  const tanH = Math.tan(camera.fov * Math.PI / 180 / 2) * camera.aspect * 0.82;
  let d = 1;
  for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
    const v = new THREE.Vector3(x, y, z).sub(c);
    d = Math.max(d, Math.abs(v.dot(r2)) / tanH + v.dot(f), Math.abs(v.dot(up)) / tanV + v.dot(f));
  }
  return d * 1.04;
};
var target = new THREE.Vector3();
var viewDir = VIEW_DIR.clone();
var desiredTarget = new THREE.Vector3();
var desiredDist = 0;
var userMoved = false;
controls.addEventListener("start", () => {
  userMoved = true;
});
function placeLights(box) {
  const c = box.getCenter(new THREE.Vector3());
  const r2 = Math.max(60, box.getSize(new THREE.Vector3()).length());
  const d = r2 * 2.2;
  sun.position.copy(c).add(FRONT.clone().multiplyScalar(0.35 * d)).add(SIDE.clone().multiplyScalar(-0.75 * d)).add(new THREE.Vector3(0, 1.25 * d, 0));
  sun.target.position.copy(c);
  const cam = sun.shadow.camera;
  cam.left = cam.bottom = -r2 * 1.2;
  cam.right = cam.top = r2 * 1.2;
  cam.near = 1;
  cam.far = d * 4;
  cam.updateProjectionMatrix();
  rim.position.copy(c).add(FRONT.clone().multiplyScalar(-d)).add(SIDE.clone().multiplyScalar(d)).add(new THREE.Vector3(0, 0.5 * d, 0));
  ground.scale.set(r2 * 12, r2 * 12, 1);
  ground.position.set(c.x, 0, c.z);
}
measureInsets();
var both = flatBox.clone().union(finalBox);
placeLights(both);
{
  const c = flatBox.getCenter(new THREE.Vector3());
  target.copy(c);
  camera.position.copy(c).add(VIEW_DIR.clone().multiplyScalar(fitDistance(flatBox) * 0.92));
  controls.target.copy(target);
}
var u = 0;
var playing = false;
var last = performance.now();
var SPEED = 1 / 1.05;
var holdUntil = 0;
var $ = (id) => document.getElementById(id);
var scrub = $("scrub");
scrub.max = String(STEPS);
var stepLabel = $("step-label");
var stepCount = $("step-count");
var playBtn = $("play");
var ticks = $("ticks");
for (let i = 1; i < STEPS; i++) {
  const s = document.createElement("span");
  s.style.left = `${i / STEPS * 100}%`;
  ticks.appendChild(s);
}
function setPlaying(p) {
  playing = p;
  playBtn.classList.toggle("on", p);
  playBtn.setAttribute("aria-label", p ? "Pause" : "Play");
  if (p && u >= STEPS - 1e-3) u = 0;
  last = performance.now();
}
playBtn.addEventListener("click", () => setPlaying(!playing));
scrub.addEventListener("input", () => {
  setPlaying(false);
  u = Number(scrub.value);
});
$("to-flat").addEventListener("click", () => {
  setPlaying(false);
  u = 0;
});
$("to-folded").addEventListener("click", () => {
  setPlaying(false);
  u = STEPS;
});
window.addEventListener("keydown", (e) => {
  if (mode === "steps") {
    if (e.code === "ArrowRight" || e.code === "Space" || e.code === "Enter") {
      e.preventDefault();
      goStep(cur + 1);
    }
    if (e.code === "ArrowLeft") {
      e.preventDefault();
      goStep(cur - 1);
    }
    return;
  }
  if (e.code === "Space") {
    e.preventDefault();
    setPlaying(!playing);
  }
  if (e.code === "ArrowRight") {
    setPlaying(false);
    u = Math.min(STEPS, Math.floor(u + 1e-6) + 1);
  }
  if (e.code === "ArrowLeft") {
    setPlaying(false);
    u = Math.max(0, Math.ceil(u - 1e-6) - 1);
  }
});
var GUIDE = stepGuide(P);
var mode = "play";
var cur = 0;
var anim = null;
var gCount = $("g-count");
var gTitle = $("g-title");
var gActions = $("g-actions");
var gDots = $("g-dots");
var gPrev = $("g-prev");
var gNext = $("g-next");
for (let i = 0; i <= STEPS; i++) {
  const b = document.createElement("button");
  b.setAttribute("aria-label", i === 0 ? "Start" : `Step ${i}`);
  b.addEventListener("click", () => goStep(i, true));
  gDots.appendChild(b);
}
function setHighlight(ids) {
  highlighted = new Set(ids);
  for (const panel of P.panels) {
    const on = highlighted.has(panel.id);
    meshes.get(panel.id).material = on ? HI : NORMAL;
    outlines.get(panel.id).material = on ? edgeHiMat : edgeLineMat;
  }
}
function renderGuide() {
  const g = cur > 0 ? GUIDE[cur - 1] : null;
  gCount.textContent = cur === 0 ? `Before you start \xB7 ${STEPS} steps` : `Step ${cur} of ${STEPS}`;
  gTitle.textContent = g ? g.title : "Cut it out";
  gActions.replaceChildren(...(g ? g.actions : [FLAT_INSTRUCTION]).map((a) => {
    const li = document.createElement("li");
    li.textContent = a;
    return li;
  }));
  [...gDots.children].forEach((d, i) => {
    d.classList.toggle("done", i < cur);
    d.classList.toggle("now", i === cur);
  });
  gPrev.disabled = cur === 0;
  gNext.disabled = cur === STEPS;
  gNext.textContent = cur === 0 ? "Start" : cur === STEPS ? "Done" : "Next";
  measureInsets();
}
function goStep(n, replay = false) {
  n = Math.max(0, Math.min(STEPS, n));
  if (n === cur && !replay) return;
  const forward = n === cur + 1 || n === cur && n > 0;
  cur = n;
  const end = n;
  if (forward && n > 0) anim = { u0: n - 1, u1: end, t0: performance.now(), dur: 1150 };
  else {
    anim = null;
    u = end;
  }
  setHighlight(n > 0 ? [...GUIDE[n - 1].moving, ...P.panels.filter((x) => GUIDE[n - 1].pieces.includes(x.piece)).map((x) => x.id)] : []);
  aimAt(n);
  userMoved = false;
  renderGuide();
}
function aimAt(n) {
  viewDir.copy(VIEW_DIR);
  if (n === 0 || !highlighted.size) return;
  const box = pose(n);
  const c = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3()).length();
  const m = new THREE.Vector3();
  let k = 0;
  for (const id of highlighted) {
    const mesh = meshes.get(id);
    mesh.geometry.computeBoundingSphere();
    m.add(mesh.geometry.boundingSphere.center.clone().applyMatrix4(mesh.matrix));
    k++;
  }
  m.divideScalar(k).sub(c);
  const h = new THREE.Vector3(m.x, 0, m.z);
  if (h.length() < size * 0.12) return;
  h.normalize();
  const base = new THREE.Vector3(VIEW_DIR.x, 0, VIEW_DIR.z).normalize();
  const dir = base.multiplyScalar(0.45).add(h.multiplyScalar(0.9)).normalize();
  dir.y = m.y > size * 0.15 ? 0.95 : 0.62;
  viewDir.copy(dir.normalize());
  pose(u);
}
function setMode(m) {
  mode = m;
  document.body.classList.toggle("mode-steps", m === "steps");
  $("mode-play").classList.toggle("on", m === "play");
  $("mode-steps").classList.toggle("on", m === "steps");
  $("mode-play").setAttribute("aria-pressed", String(m === "play"));
  $("mode-steps").setAttribute("aria-pressed", String(m === "steps"));
  setPlaying(false);
  if (m === "steps") {
    cur = Math.max(0, Math.min(STEPS, Math.round(u)));
    anim = null;
    u = cur;
    setHighlight(cur > 0 ? GUIDE[cur - 1].moving : []);
    aimAt(cur);
    renderGuide();
  } else {
    setHighlight([]);
    viewDir.copy(VIEW_DIR);
  }
  measureInsets();
}
$("mode-play").addEventListener("click", () => setMode("play"));
$("mode-steps").addEventListener("click", () => setMode("steps"));
gPrev.addEventListener("click", () => goStep(cur - 1));
gNext.addEventListener("click", () => goStep(cur + 1));
$("g-replay").addEventListener("click", () => goStep(cur, true));
function updateUi() {
  scrub.value = String(u);
  scrub.style.setProperty("--p", `${u / STEPS * 100}%`);
  const i = Math.min(STEPS, Math.max(1, Math.ceil(u - 1e-6) || 1));
  const done = u >= STEPS - 1e-3;
  stepCount.textContent = u <= 1e-3 ? "Flat" : done ? "Done" : `${i} / ${STEPS}`;
  stepLabel.textContent = u <= 1e-3 ? "Cut out, printed side down" : done ? "Assembled" : P.steps[i - 1].label;
}
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1e3);
  last = now;
  if (mode === "play" && playing && now > holdUntil) {
    u = Math.min(STEPS, u + dt * SPEED);
    if (u >= STEPS) setPlaying(false);
  }
  if (mode === "steps" && anim) {
    const k = Math.min(1, (now - anim.t0) / anim.dur);
    u = anim.u0 + (anim.u1 - anim.u0) * k;
    if (k >= 1) anim = null;
  }
  const box = pose(u);
  if (!userMoved) {
    desiredTarget = box.getCenter(new THREE.Vector3());
    desiredDist = fitDistance(box, viewDir);
    const k = 1 - Math.pow(15e-4, dt);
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
var r = DATA.report;
var badge = $("badge");
badge.classList.add(r.ok ? "ok" : "bad");
$("badge-text").textContent = r.ok ? `Folds correctly \xB7 ${r.checks.length} checks` : r.summary;
var checksEl = $("checks");
for (const c of r.checks) {
  const li = document.createElement("li");
  li.className = c.passed ? "pass" : "fail";
  li.innerHTML = `<span class="mark">${c.passed ? "\u2713" : "\u2715"}</span><span class="cn"></span><span class="cd"></span>`;
  li.querySelector(".cn").textContent = c.name;
  li.querySelector(".cd").textContent = c.detail;
  checksEl.appendChild(li);
}
for (const i of r.issues) {
  const li = document.createElement("li");
  li.className = i.severity === "error" ? "fail" : "warn";
  li.innerHTML = `<span class="mark">${i.severity === "error" ? "\u2715" : "!"}</span><span class="cn"></span>`;
  li.querySelector(".cn").textContent = i.message;
  checksEl.appendChild(li);
}
badge.addEventListener("click", () => document.body.classList.toggle("show-checks"));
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
if (params.has("u")) u = Math.max(0, Math.min(STEPS, Number(params.get("u"))));
if (params.has("dieline")) document.body.classList.add("show-dieline");
if (params.has("checks")) document.body.classList.add("show-checks");
window.__setU = (x) => {
  u = x;
  userMoved = false;
};
window.__snapCamera = () => {
  const box = pose(u);
  target.copy(box.getCenter(new THREE.Vector3()));
  controls.target.copy(target);
  camera.position.copy(target).add(viewDir.clone().multiplyScalar(fitDistance(box, viewDir)));
};
if (params.has("u")) window.__snapCamera();
window.__goStep = (n) => {
  if (mode !== "steps") setMode("steps");
  goStep(n, true);
  anim = null;
  u = n;
};
requestAnimationFrame(frame);
if (params.get("mode") === "steps") {
  setMode("steps");
  if (params.has("step")) {
    const n = Math.max(0, Math.min(STEPS, Math.round(Number(params.get("step")))));
    goStep(n, true);
    anim = null;
    u = n;
  }
} else if (!params.has("u") && !params.has("still")) setTimeout(() => setPlaying(true), 900);
