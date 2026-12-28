#!/usr/bin/env node
// fold-engine MCP server. Built from src/ (see src/mcp.ts); includes polygon-clipping (MIT) and earcut (ISC).
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/splaytree/dist/splaytree.umd.cjs
var require_splaytree_umd = __commonJS({
  "node_modules/splaytree/dist/splaytree.umd.cjs"(exports, module) {
    /**
     * splaytree v3.2.4
     * Fast Splay tree for Node and browser
     *
     * @author Alexander Milevski <alex@milevski.co>
     * @license MIT
     * @preserve
     */
    (function(e, t) {
      typeof exports == `object` && typeof module < `u` ? module.exports = t() : typeof define == `function` && define.amd ? define([], t) : (e = typeof globalThis < `u` ? globalThis : e || self, e.SplayTree = t());
    })(exports, function() {
      var e = class {
        constructor(e2, t2) {
          this.next = null, this.key = e2, this.data = t2, this.left = null, this.right = null;
        }
      };
      function t(e2, t2) {
        return e2 > t2 ? 1 : e2 < t2 ? -1 : 0;
      }
      function n(t2, n2, r4) {
        let i2 = new e(null, null), a2 = i2, o2 = i2;
        for (; ; ) {
          let e2 = r4(t2, n2.key);
          if (e2 < 0) {
            if (n2.left === null) break;
            if (r4(t2, n2.left.key) < 0) {
              let e3 = n2.left;
              if (n2.left = e3.right, e3.right = n2, n2 = e3, n2.left === null) break;
            }
            o2.left = n2, o2 = n2, n2 = n2.left;
          } else if (e2 > 0) {
            if (n2.right === null) break;
            if (r4(t2, n2.right.key) > 0) {
              let e3 = n2.right;
              if (n2.right = e3.left, e3.left = n2, n2 = e3, n2.right === null) break;
            }
            a2.right = n2, a2 = n2, n2 = n2.right;
          } else break;
        }
        return a2.right = n2.left, o2.left = n2.right, n2.left = i2.right, n2.right = i2.left, n2;
      }
      function r(t2, r4, i2, a2) {
        let o2 = new e(t2, r4);
        if (i2 === null) return o2.left = o2.right = null, o2;
        i2 = n(t2, i2, a2);
        let s2 = a2(t2, i2.key);
        return s2 < 0 ? (o2.left = i2.left, o2.right = i2, i2.left = null) : s2 >= 0 && (o2.right = i2.right, o2.left = i2, i2.right = null), o2;
      }
      function i(e2, t2, r4) {
        let i2 = null, a2 = null;
        if (t2) {
          t2 = n(e2, t2, r4);
          let o2 = r4(t2.key, e2);
          o2 === 0 ? (i2 = t2.left, a2 = t2.right) : o2 < 0 ? (a2 = t2.right, t2.right = null, i2 = t2) : (i2 = t2.left, t2.left = null, a2 = t2);
        }
        return { left: i2, right: a2 };
      }
      function a(e2, t2, r4) {
        return t2 === null ? e2 : e2 === null ? t2 : (t2 = n(e2.key, t2, r4), t2.left = e2, t2);
      }
      function o(e2, t2, n2, r4, i2) {
        if (e2) {
          r4(`${t2}${n2 ? `\u2514\u2500\u2500 ` : `\u251C\u2500\u2500 `}${i2(e2)}
`);
          let a2 = t2 + (n2 ? `    ` : `\u2502   `);
          e2.left && o(e2.left, a2, false, r4, i2), e2.right && o(e2.right, a2, true, r4, i2);
        }
      }
      var s = class {
        constructor(e2 = t) {
          this._root = null, this._size = 0, this._comparator = e2;
        }
        insert(e2, t2) {
          return this._size++, this._root = r(e2, t2, this._root, this._comparator);
        }
        add(t2, r4) {
          let i2 = new e(t2, r4);
          this._root === null && (i2.left = i2.right = null, this._size++, this._root = i2);
          let a2 = this._comparator, o2 = n(t2, this._root, a2), s2 = a2(t2, o2.key);
          return s2 === 0 ? this._root = o2 : (s2 < 0 ? (i2.left = o2.left, i2.right = o2, o2.left = null) : s2 > 0 && (i2.right = o2.right, i2.left = o2, o2.right = null), this._size++, this._root = i2), this._root;
        }
        remove(e2) {
          this._root = this._remove(e2, this._root, this._comparator);
        }
        _remove(e2, t2, r4) {
          let i2;
          return t2 === null ? null : (t2 = n(e2, t2, r4), r4(e2, t2.key) === 0 ? (t2.left === null ? i2 = t2.right : (i2 = n(e2, t2.left, r4), i2.right = t2.right), this._size--, i2) : t2);
        }
        pop() {
          let e2 = this._root;
          if (e2) {
            for (; e2.left; ) e2 = e2.left;
            return this._root = n(e2.key, this._root, this._comparator), this._root = this._remove(e2.key, this._root, this._comparator), { key: e2.key, data: e2.data };
          }
          return null;
        }
        findStatic(e2) {
          let t2 = this._root, n2 = this._comparator;
          for (; t2; ) {
            let r4 = n2(e2, t2.key);
            if (r4 === 0) return t2;
            t2 = r4 < 0 ? t2.left : t2.right;
          }
          return null;
        }
        find(e2) {
          return this._root && (this._root = n(e2, this._root, this._comparator), this._comparator(e2, this._root.key) !== 0) ? null : this._root;
        }
        contains(e2) {
          let t2 = this._root, n2 = this._comparator;
          for (; t2; ) {
            let r4 = n2(e2, t2.key);
            if (r4 === 0) return true;
            t2 = r4 < 0 ? t2.left : t2.right;
          }
          return false;
        }
        forEach(e2, t2) {
          let n2 = this._root, r4 = [], i2 = false;
          for (; !i2; ) n2 === null ? r4.length === 0 ? i2 = true : (n2 = r4.pop(), e2.call(t2, n2), n2 = n2.right) : (r4.push(n2), n2 = n2.left);
          return this;
        }
        range(e2, t2, n2, r4) {
          let i2 = [], a2 = this._comparator, o2 = this._root, s2;
          for (; i2.length !== 0 || o2; ) if (o2) i2.push(o2), o2 = o2.left;
          else {
            if (o2 = i2.pop(), s2 = a2(o2.key, t2), s2 > 0) break;
            if (a2(o2.key, e2) >= 0 && n2.call(r4, o2)) return this;
            o2 = o2.right;
          }
          return this;
        }
        keys() {
          let e2 = [];
          return this.forEach(({ key: t2 }) => {
            e2.push(t2);
          }), e2;
        }
        values() {
          let e2 = [];
          return this.forEach(({ data: t2 }) => {
            e2.push(t2);
          }), e2;
        }
        min() {
          return this._root ? this.minNode(this._root).key : null;
        }
        max() {
          return this._root ? this.maxNode(this._root).key : null;
        }
        minNode(e2 = this._root) {
          if (e2) for (; e2.left; ) e2 = e2.left;
          return e2;
        }
        maxNode(e2 = this._root) {
          if (e2) for (; e2.right; ) e2 = e2.right;
          return e2;
        }
        at(e2) {
          let t2 = this._root, n2 = false, r4 = 0, i2 = [];
          for (; !n2; ) if (t2) i2.push(t2), t2 = t2.left;
          else if (i2.length > 0) {
            if (t2 = i2.pop(), r4 === e2) return t2;
            r4++, t2 = t2.right;
          } else n2 = true;
          return null;
        }
        next(e2) {
          let t2 = this._root, n2 = null;
          if (e2.right) {
            for (n2 = e2.right; n2.left; ) n2 = n2.left;
            return n2;
          }
          let r4 = this._comparator;
          for (; t2; ) {
            let i2 = r4(e2.key, t2.key);
            if (i2 === 0) break;
            i2 < 0 ? (n2 = t2, t2 = t2.left) : t2 = t2.right;
          }
          return n2;
        }
        prev(e2) {
          let t2 = this._root, n2 = null;
          if (e2.left !== null) {
            for (n2 = e2.left; n2.right; ) n2 = n2.right;
            return n2;
          }
          let r4 = this._comparator;
          for (; t2; ) {
            let i2 = r4(e2.key, t2.key);
            if (i2 === 0) break;
            i2 < 0 ? t2 = t2.left : (n2 = t2, t2 = t2.right);
          }
          return n2;
        }
        clear() {
          return this._root = null, this._size = 0, this;
        }
        toList() {
          return u(this._root);
        }
        load(e2, t2 = [], n2 = false) {
          let r4 = e2.length, i2 = this._comparator;
          if (n2 && p(e2, t2, 0, r4 - 1, i2), this._root === null) this._root = c(e2, t2, 0, r4), this._size = r4;
          else {
            let n3 = f2(this.toList(), l(e2, t2), i2);
            r4 = this._size + r4, this._root = d({ head: n3 }, 0, r4), this._size = r4;
          }
          return this;
        }
        isEmpty() {
          return this._root === null;
        }
        get size() {
          return this._size;
        }
        get root() {
          return this._root;
        }
        toString(e2 = (e3) => String(e3.key)) {
          let t2 = [];
          return o(this._root, ``, true, (e3) => t2.push(e3), e2), t2.join(``);
        }
        update(e2, t2, o2) {
          let s2 = this._comparator;
          this._root === null ? this._size++ : (this._root = n(e2, this._root, s2), s2(e2, this._root.key) !== 0 && this._size++);
          let { left: c2, right: l2 } = i(e2, this._root, s2);
          s2(e2, t2) < 0 ? l2 = r(t2, o2, l2, s2) : c2 = r(t2, o2, c2, s2), this._root = a(c2, l2, s2);
        }
        split(e2) {
          return i(e2, this._root, this._comparator);
        }
        *[Symbol.iterator]() {
          let e2 = this._root, t2 = [], n2 = false;
          for (; !n2; ) e2 === null ? t2.length === 0 ? n2 = true : (e2 = t2.pop(), yield e2, e2 = e2.right) : (t2.push(e2), e2 = e2.left);
        }
      };
      function c(t2, n2, r4, i2) {
        let a2 = i2 - r4;
        if (a2 > 0) {
          let o2 = r4 + Math.floor(a2 / 2), s2 = t2[o2], l2 = n2[o2], u2 = new e(s2, l2);
          return u2.left = c(t2, n2, r4, o2), u2.right = c(t2, n2, o2 + 1, i2), u2;
        }
        return null;
      }
      function l(t2, n2) {
        let r4 = new e(null, null), i2 = r4;
        for (let r5 = 0; r5 < t2.length; r5++) i2 = i2.next = new e(t2[r5], n2[r5]);
        return i2.next = null, r4.next;
      }
      function u(t2) {
        let n2 = t2, r4 = [], i2 = false, a2 = new e(null, null), o2 = a2;
        for (; !i2; ) n2 ? (r4.push(n2), n2 = n2.left) : r4.length > 0 ? (n2 = o2 = o2.next = r4.pop(), n2 = n2.right) : i2 = true;
        return o2.next = null, a2.next;
      }
      function d(e2, t2, n2) {
        let r4 = n2 - t2;
        if (r4 > 0) {
          let i2 = t2 + Math.floor(r4 / 2), a2 = d(e2, t2, i2), o2 = e2.head;
          return o2.left = a2, e2.head = e2.head.next, o2.right = d(e2, i2 + 1, n2), o2;
        }
        return null;
      }
      function f2(t2, n2, r4) {
        let i2 = new e(null, null), a2 = i2, o2 = t2, s2 = n2;
        for (; o2 !== null && s2 !== null; ) r4(o2.key, s2.key) < 0 ? (a2.next = o2, o2 = o2.next) : (a2.next = s2, s2 = s2.next), a2 = a2.next;
        return o2 === null ? s2 !== null && (a2.next = s2) : a2.next = o2, i2.next;
      }
      function p(e2, t2, n2, r4, i2) {
        if (n2 >= r4) return;
        let a2 = e2[n2 + r4 >> 1], o2 = n2 - 1, s2 = r4 + 1;
        for (; ; ) {
          do
            o2++;
          while (i2(e2[o2], a2) < 0);
          do
            s2--;
          while (i2(e2[s2], a2) > 0);
          if (o2 >= s2) break;
          let n3 = e2[o2];
          e2[o2] = e2[s2], e2[s2] = n3, n3 = t2[o2], t2[o2] = t2[s2], t2[s2] = n3;
        }
        p(e2, t2, n2, s2, i2), p(e2, t2, s2 + 1, r4, i2);
      }
      return s;
    });
  }
});

// node_modules/polygon-clipping/dist/polygon-clipping.cjs.js
var require_polygon_clipping_cjs = __commonJS({
  "node_modules/polygon-clipping/dist/polygon-clipping.cjs.js"(exports, module) {
    "use strict";
    var SplayTree = require_splaytree_umd();
    function _interopDefaultLegacy(e) {
      return e && typeof e === "object" && "default" in e ? e : { "default": e };
    }
    var SplayTree__default = /* @__PURE__ */ _interopDefaultLegacy(SplayTree);
    var isInBbox = (bbox, point) => {
      return bbox.ll.x <= point.x && point.x <= bbox.ur.x && bbox.ll.y <= point.y && point.y <= bbox.ur.y;
    };
    var getBboxOverlap = (b1, b2) => {
      if (b2.ur.x < b1.ll.x || b1.ur.x < b2.ll.x || b2.ur.y < b1.ll.y || b1.ur.y < b2.ll.y) return null;
      const lowerX = b1.ll.x < b2.ll.x ? b2.ll.x : b1.ll.x;
      const upperX = b1.ur.x < b2.ur.x ? b1.ur.x : b2.ur.x;
      const lowerY = b1.ll.y < b2.ll.y ? b2.ll.y : b1.ll.y;
      const upperY = b1.ur.y < b2.ur.y ? b1.ur.y : b2.ur.y;
      return {
        ll: {
          x: lowerX,
          y: lowerY
        },
        ur: {
          x: upperX,
          y: upperY
        }
      };
    };
    var epsilon$1 = Number.EPSILON;
    if (epsilon$1 === void 0) epsilon$1 = Math.pow(2, -52);
    var EPSILON_SQ = epsilon$1 * epsilon$1;
    var cmp = (a, b) => {
      if (-epsilon$1 < a && a < epsilon$1) {
        if (-epsilon$1 < b && b < epsilon$1) {
          return 0;
        }
      }
      const ab = a - b;
      if (ab * ab < EPSILON_SQ * a * b) {
        return 0;
      }
      return a < b ? -1 : 1;
    };
    var PtRounder = class {
      constructor() {
        this.reset();
      }
      reset() {
        this.xRounder = new CoordRounder();
        this.yRounder = new CoordRounder();
      }
      round(x, y) {
        return {
          x: this.xRounder.round(x),
          y: this.yRounder.round(y)
        };
      }
    };
    var CoordRounder = class {
      constructor() {
        this.tree = new SplayTree__default["default"]();
        this.round(0);
      }
      // Note: this can rounds input values backwards or forwards.
      //       You might ask, why not restrict this to just rounding
      //       forwards? Wouldn't that allow left endpoints to always
      //       remain left endpoints during splitting (never change to
      //       right). No - it wouldn't, because we snap intersections
      //       to endpoints (to establish independence from the segment
      //       angle for t-intersections).
      round(coord) {
        const node = this.tree.add(coord);
        const prevNode = this.tree.prev(node);
        if (prevNode !== null && cmp(node.key, prevNode.key) === 0) {
          this.tree.remove(coord);
          return prevNode.key;
        }
        const nextNode = this.tree.next(node);
        if (nextNode !== null && cmp(node.key, nextNode.key) === 0) {
          this.tree.remove(coord);
          return nextNode.key;
        }
        return coord;
      }
    };
    var rounder = new PtRounder();
    var epsilon = 11102230246251565e-32;
    var splitter = 134217729;
    var resulterrbound = (3 + 8 * epsilon) * epsilon;
    function sum(elen, e, flen, f2, h) {
      let Q, Qnew, hh, bvirt;
      let enow = e[0];
      let fnow = f2[0];
      let eindex = 0;
      let findex = 0;
      if (fnow > enow === fnow > -enow) {
        Q = enow;
        enow = e[++eindex];
      } else {
        Q = fnow;
        fnow = f2[++findex];
      }
      let hindex = 0;
      if (eindex < elen && findex < flen) {
        if (fnow > enow === fnow > -enow) {
          Qnew = enow + Q;
          hh = Q - (Qnew - enow);
          enow = e[++eindex];
        } else {
          Qnew = fnow + Q;
          hh = Q - (Qnew - fnow);
          fnow = f2[++findex];
        }
        Q = Qnew;
        if (hh !== 0) {
          h[hindex++] = hh;
        }
        while (eindex < elen && findex < flen) {
          if (fnow > enow === fnow > -enow) {
            Qnew = Q + enow;
            bvirt = Qnew - Q;
            hh = Q - (Qnew - bvirt) + (enow - bvirt);
            enow = e[++eindex];
          } else {
            Qnew = Q + fnow;
            bvirt = Qnew - Q;
            hh = Q - (Qnew - bvirt) + (fnow - bvirt);
            fnow = f2[++findex];
          }
          Q = Qnew;
          if (hh !== 0) {
            h[hindex++] = hh;
          }
        }
      }
      while (eindex < elen) {
        Qnew = Q + enow;
        bvirt = Qnew - Q;
        hh = Q - (Qnew - bvirt) + (enow - bvirt);
        enow = e[++eindex];
        Q = Qnew;
        if (hh !== 0) {
          h[hindex++] = hh;
        }
      }
      while (findex < flen) {
        Qnew = Q + fnow;
        bvirt = Qnew - Q;
        hh = Q - (Qnew - bvirt) + (fnow - bvirt);
        fnow = f2[++findex];
        Q = Qnew;
        if (hh !== 0) {
          h[hindex++] = hh;
        }
      }
      if (Q !== 0 || hindex === 0) {
        h[hindex++] = Q;
      }
      return hindex;
    }
    function estimate(elen, e) {
      let Q = e[0];
      for (let i = 1; i < elen; i++) Q += e[i];
      return Q;
    }
    function vec(n) {
      return new Float64Array(n);
    }
    var ccwerrboundA = (3 + 16 * epsilon) * epsilon;
    var ccwerrboundB = (2 + 12 * epsilon) * epsilon;
    var ccwerrboundC = (9 + 64 * epsilon) * epsilon * epsilon;
    var B = vec(4);
    var C1 = vec(8);
    var C2 = vec(12);
    var D = vec(16);
    var u = vec(4);
    function orient2dadapt(ax, ay, bx, by, cx, cy, detsum) {
      let acxtail, acytail, bcxtail, bcytail;
      let bvirt, c, ahi, alo, bhi, blo, _i, _j, _0, s1, s0, t1, t0, u3;
      const acx = ax - cx;
      const bcx = bx - cx;
      const acy = ay - cy;
      const bcy = by - cy;
      s1 = acx * bcy;
      c = splitter * acx;
      ahi = c - (c - acx);
      alo = acx - ahi;
      c = splitter * bcy;
      bhi = c - (c - bcy);
      blo = bcy - bhi;
      s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
      t1 = acy * bcx;
      c = splitter * acy;
      ahi = c - (c - acy);
      alo = acy - ahi;
      c = splitter * bcx;
      bhi = c - (c - bcx);
      blo = bcx - bhi;
      t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
      _i = s0 - t0;
      bvirt = s0 - _i;
      B[0] = s0 - (_i + bvirt) + (bvirt - t0);
      _j = s1 + _i;
      bvirt = _j - s1;
      _0 = s1 - (_j - bvirt) + (_i - bvirt);
      _i = _0 - t1;
      bvirt = _0 - _i;
      B[1] = _0 - (_i + bvirt) + (bvirt - t1);
      u3 = _j + _i;
      bvirt = u3 - _j;
      B[2] = _j - (u3 - bvirt) + (_i - bvirt);
      B[3] = u3;
      let det = estimate(4, B);
      let errbound = ccwerrboundB * detsum;
      if (det >= errbound || -det >= errbound) {
        return det;
      }
      bvirt = ax - acx;
      acxtail = ax - (acx + bvirt) + (bvirt - cx);
      bvirt = bx - bcx;
      bcxtail = bx - (bcx + bvirt) + (bvirt - cx);
      bvirt = ay - acy;
      acytail = ay - (acy + bvirt) + (bvirt - cy);
      bvirt = by - bcy;
      bcytail = by - (bcy + bvirt) + (bvirt - cy);
      if (acxtail === 0 && acytail === 0 && bcxtail === 0 && bcytail === 0) {
        return det;
      }
      errbound = ccwerrboundC * detsum + resulterrbound * Math.abs(det);
      det += acx * bcytail + bcy * acxtail - (acy * bcxtail + bcx * acytail);
      if (det >= errbound || -det >= errbound) return det;
      s1 = acxtail * bcy;
      c = splitter * acxtail;
      ahi = c - (c - acxtail);
      alo = acxtail - ahi;
      c = splitter * bcy;
      bhi = c - (c - bcy);
      blo = bcy - bhi;
      s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
      t1 = acytail * bcx;
      c = splitter * acytail;
      ahi = c - (c - acytail);
      alo = acytail - ahi;
      c = splitter * bcx;
      bhi = c - (c - bcx);
      blo = bcx - bhi;
      t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
      _i = s0 - t0;
      bvirt = s0 - _i;
      u[0] = s0 - (_i + bvirt) + (bvirt - t0);
      _j = s1 + _i;
      bvirt = _j - s1;
      _0 = s1 - (_j - bvirt) + (_i - bvirt);
      _i = _0 - t1;
      bvirt = _0 - _i;
      u[1] = _0 - (_i + bvirt) + (bvirt - t1);
      u3 = _j + _i;
      bvirt = u3 - _j;
      u[2] = _j - (u3 - bvirt) + (_i - bvirt);
      u[3] = u3;
      const C1len = sum(4, B, 4, u, C1);
      s1 = acx * bcytail;
      c = splitter * acx;
      ahi = c - (c - acx);
      alo = acx - ahi;
      c = splitter * bcytail;
      bhi = c - (c - bcytail);
      blo = bcytail - bhi;
      s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
      t1 = acy * bcxtail;
      c = splitter * acy;
      ahi = c - (c - acy);
      alo = acy - ahi;
      c = splitter * bcxtail;
      bhi = c - (c - bcxtail);
      blo = bcxtail - bhi;
      t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
      _i = s0 - t0;
      bvirt = s0 - _i;
      u[0] = s0 - (_i + bvirt) + (bvirt - t0);
      _j = s1 + _i;
      bvirt = _j - s1;
      _0 = s1 - (_j - bvirt) + (_i - bvirt);
      _i = _0 - t1;
      bvirt = _0 - _i;
      u[1] = _0 - (_i + bvirt) + (bvirt - t1);
      u3 = _j + _i;
      bvirt = u3 - _j;
      u[2] = _j - (u3 - bvirt) + (_i - bvirt);
      u[3] = u3;
      const C2len = sum(C1len, C1, 4, u, C2);
      s1 = acxtail * bcytail;
      c = splitter * acxtail;
      ahi = c - (c - acxtail);
      alo = acxtail - ahi;
      c = splitter * bcytail;
      bhi = c - (c - bcytail);
      blo = bcytail - bhi;
      s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
      t1 = acytail * bcxtail;
      c = splitter * acytail;
      ahi = c - (c - acytail);
      alo = acytail - ahi;
      c = splitter * bcxtail;
      bhi = c - (c - bcxtail);
      blo = bcxtail - bhi;
      t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
      _i = s0 - t0;
      bvirt = s0 - _i;
      u[0] = s0 - (_i + bvirt) + (bvirt - t0);
      _j = s1 + _i;
      bvirt = _j - s1;
      _0 = s1 - (_j - bvirt) + (_i - bvirt);
      _i = _0 - t1;
      bvirt = _0 - _i;
      u[1] = _0 - (_i + bvirt) + (bvirt - t1);
      u3 = _j + _i;
      bvirt = u3 - _j;
      u[2] = _j - (u3 - bvirt) + (_i - bvirt);
      u[3] = u3;
      const Dlen = sum(C2len, C2, 4, u, D);
      return D[Dlen - 1];
    }
    function orient2d(ax, ay, bx, by, cx, cy) {
      const detleft = (ay - cy) * (bx - cx);
      const detright = (ax - cx) * (by - cy);
      const det = detleft - detright;
      const detsum = Math.abs(detleft + detright);
      if (Math.abs(det) >= ccwerrboundA * detsum) return det;
      return -orient2dadapt(ax, ay, bx, by, cx, cy, detsum);
    }
    var crossProduct = (a, b) => a.x * b.y - a.y * b.x;
    var dotProduct = (a, b) => a.x * b.x + a.y * b.y;
    var compareVectorAngles = (basePt, endPt1, endPt2) => {
      const res = orient2d(basePt.x, basePt.y, endPt1.x, endPt1.y, endPt2.x, endPt2.y);
      if (res > 0) return -1;
      if (res < 0) return 1;
      return 0;
    };
    var length = (v) => Math.sqrt(dotProduct(v, v));
    var sineOfAngle = (pShared, pBase, pAngle) => {
      const vBase = {
        x: pBase.x - pShared.x,
        y: pBase.y - pShared.y
      };
      const vAngle = {
        x: pAngle.x - pShared.x,
        y: pAngle.y - pShared.y
      };
      return crossProduct(vAngle, vBase) / length(vAngle) / length(vBase);
    };
    var cosineOfAngle = (pShared, pBase, pAngle) => {
      const vBase = {
        x: pBase.x - pShared.x,
        y: pBase.y - pShared.y
      };
      const vAngle = {
        x: pAngle.x - pShared.x,
        y: pAngle.y - pShared.y
      };
      return dotProduct(vAngle, vBase) / length(vAngle) / length(vBase);
    };
    var horizontalIntersection = (pt, v, y) => {
      if (v.y === 0) return null;
      return {
        x: pt.x + v.x / v.y * (y - pt.y),
        y
      };
    };
    var verticalIntersection = (pt, v, x) => {
      if (v.x === 0) return null;
      return {
        x,
        y: pt.y + v.y / v.x * (x - pt.x)
      };
    };
    var intersection$1 = (pt1, v1, pt2, v2) => {
      if (v1.x === 0) return verticalIntersection(pt2, v2, pt1.x);
      if (v2.x === 0) return verticalIntersection(pt1, v1, pt2.x);
      if (v1.y === 0) return horizontalIntersection(pt2, v2, pt1.y);
      if (v2.y === 0) return horizontalIntersection(pt1, v1, pt2.y);
      const kross = crossProduct(v1, v2);
      if (kross == 0) return null;
      const ve = {
        x: pt2.x - pt1.x,
        y: pt2.y - pt1.y
      };
      const d1 = crossProduct(ve, v1) / kross;
      const d2 = crossProduct(ve, v2) / kross;
      const x1 = pt1.x + d2 * v1.x, x2 = pt2.x + d1 * v2.x;
      const y1 = pt1.y + d2 * v1.y, y2 = pt2.y + d1 * v2.y;
      const x = (x1 + x2) / 2;
      const y = (y1 + y2) / 2;
      return {
        x,
        y
      };
    };
    var SweepEvent = class _SweepEvent {
      // for ordering sweep events in the sweep event queue
      static compare(a, b) {
        const ptCmp = _SweepEvent.comparePoints(a.point, b.point);
        if (ptCmp !== 0) return ptCmp;
        if (a.point !== b.point) a.link(b);
        if (a.isLeft !== b.isLeft) return a.isLeft ? 1 : -1;
        return Segment.compare(a.segment, b.segment);
      }
      // for ordering points in sweep line order
      static comparePoints(aPt, bPt) {
        if (aPt.x < bPt.x) return -1;
        if (aPt.x > bPt.x) return 1;
        if (aPt.y < bPt.y) return -1;
        if (aPt.y > bPt.y) return 1;
        return 0;
      }
      // Warning: 'point' input will be modified and re-used (for performance)
      constructor(point, isLeft) {
        if (point.events === void 0) point.events = [this];
        else point.events.push(this);
        this.point = point;
        this.isLeft = isLeft;
      }
      link(other) {
        if (other.point === this.point) {
          throw new Error("Tried to link already linked events");
        }
        const otherEvents = other.point.events;
        for (let i = 0, iMax = otherEvents.length; i < iMax; i++) {
          const evt = otherEvents[i];
          this.point.events.push(evt);
          evt.point = this.point;
        }
        this.checkForConsuming();
      }
      /* Do a pass over our linked events and check to see if any pair
       * of segments match, and should be consumed. */
      checkForConsuming() {
        const numEvents = this.point.events.length;
        for (let i = 0; i < numEvents; i++) {
          const evt1 = this.point.events[i];
          if (evt1.segment.consumedBy !== void 0) continue;
          for (let j = i + 1; j < numEvents; j++) {
            const evt2 = this.point.events[j];
            if (evt2.consumedBy !== void 0) continue;
            if (evt1.otherSE.point.events !== evt2.otherSE.point.events) continue;
            evt1.segment.consume(evt2.segment);
          }
        }
      }
      getAvailableLinkedEvents() {
        const events = [];
        for (let i = 0, iMax = this.point.events.length; i < iMax; i++) {
          const evt = this.point.events[i];
          if (evt !== this && !evt.segment.ringOut && evt.segment.isInResult()) {
            events.push(evt);
          }
        }
        return events;
      }
      /**
       * Returns a comparator function for sorting linked events that will
       * favor the event that will give us the smallest left-side angle.
       * All ring construction starts as low as possible heading to the right,
       * so by always turning left as sharp as possible we'll get polygons
       * without uncessary loops & holes.
       *
       * The comparator function has a compute cache such that it avoids
       * re-computing already-computed values.
       */
      getLeftmostComparator(baseEvent) {
        const cache = /* @__PURE__ */ new Map();
        const fillCache = (linkedEvent) => {
          const nextEvent = linkedEvent.otherSE;
          cache.set(linkedEvent, {
            sine: sineOfAngle(this.point, baseEvent.point, nextEvent.point),
            cosine: cosineOfAngle(this.point, baseEvent.point, nextEvent.point)
          });
        };
        return (a, b) => {
          if (!cache.has(a)) fillCache(a);
          if (!cache.has(b)) fillCache(b);
          const {
            sine: asine,
            cosine: acosine
          } = cache.get(a);
          const {
            sine: bsine,
            cosine: bcosine
          } = cache.get(b);
          if (asine >= 0 && bsine >= 0) {
            if (acosine < bcosine) return 1;
            if (acosine > bcosine) return -1;
            return 0;
          }
          if (asine < 0 && bsine < 0) {
            if (acosine < bcosine) return -1;
            if (acosine > bcosine) return 1;
            return 0;
          }
          if (bsine < asine) return -1;
          if (bsine > asine) return 1;
          return 0;
        };
      }
    };
    var segmentId = 0;
    var Segment = class _Segment {
      /* This compare() function is for ordering segments in the sweep
       * line tree, and does so according to the following criteria:
       *
       * Consider the vertical line that lies an infinestimal step to the
       * right of the right-more of the two left endpoints of the input
       * segments. Imagine slowly moving a point up from negative infinity
       * in the increasing y direction. Which of the two segments will that
       * point intersect first? That segment comes 'before' the other one.
       *
       * If neither segment would be intersected by such a line, (if one
       * or more of the segments are vertical) then the line to be considered
       * is directly on the right-more of the two left inputs.
       */
      static compare(a, b) {
        const alx = a.leftSE.point.x;
        const blx = b.leftSE.point.x;
        const arx = a.rightSE.point.x;
        const brx = b.rightSE.point.x;
        if (brx < alx) return 1;
        if (arx < blx) return -1;
        const aly = a.leftSE.point.y;
        const bly = b.leftSE.point.y;
        const ary = a.rightSE.point.y;
        const bry = b.rightSE.point.y;
        if (alx < blx) {
          if (bly < aly && bly < ary) return 1;
          if (bly > aly && bly > ary) return -1;
          const aCmpBLeft = a.comparePoint(b.leftSE.point);
          if (aCmpBLeft < 0) return 1;
          if (aCmpBLeft > 0) return -1;
          const bCmpARight = b.comparePoint(a.rightSE.point);
          if (bCmpARight !== 0) return bCmpARight;
          return -1;
        }
        if (alx > blx) {
          if (aly < bly && aly < bry) return -1;
          if (aly > bly && aly > bry) return 1;
          const bCmpALeft = b.comparePoint(a.leftSE.point);
          if (bCmpALeft !== 0) return bCmpALeft;
          const aCmpBRight = a.comparePoint(b.rightSE.point);
          if (aCmpBRight < 0) return 1;
          if (aCmpBRight > 0) return -1;
          return 1;
        }
        if (aly < bly) return -1;
        if (aly > bly) return 1;
        if (arx < brx) {
          const bCmpARight = b.comparePoint(a.rightSE.point);
          if (bCmpARight !== 0) return bCmpARight;
        }
        if (arx > brx) {
          const aCmpBRight = a.comparePoint(b.rightSE.point);
          if (aCmpBRight < 0) return 1;
          if (aCmpBRight > 0) return -1;
        }
        if (arx !== brx) {
          const ay = ary - aly;
          const ax = arx - alx;
          const by = bry - bly;
          const bx = brx - blx;
          if (ay > ax && by < bx) return 1;
          if (ay < ax && by > bx) return -1;
        }
        if (arx > brx) return 1;
        if (arx < brx) return -1;
        if (ary < bry) return -1;
        if (ary > bry) return 1;
        if (a.id < b.id) return -1;
        if (a.id > b.id) return 1;
        return 0;
      }
      /* Warning: a reference to ringWindings input will be stored,
       *  and possibly will be later modified */
      constructor(leftSE, rightSE, rings, windings) {
        this.id = ++segmentId;
        this.leftSE = leftSE;
        leftSE.segment = this;
        leftSE.otherSE = rightSE;
        this.rightSE = rightSE;
        rightSE.segment = this;
        rightSE.otherSE = leftSE;
        this.rings = rings;
        this.windings = windings;
      }
      static fromRing(pt1, pt2, ring) {
        let leftPt, rightPt, winding;
        const cmpPts = SweepEvent.comparePoints(pt1, pt2);
        if (cmpPts < 0) {
          leftPt = pt1;
          rightPt = pt2;
          winding = 1;
        } else if (cmpPts > 0) {
          leftPt = pt2;
          rightPt = pt1;
          winding = -1;
        } else throw new Error(`Tried to create degenerate segment at [${pt1.x}, ${pt1.y}]`);
        const leftSE = new SweepEvent(leftPt, true);
        const rightSE = new SweepEvent(rightPt, false);
        return new _Segment(leftSE, rightSE, [ring], [winding]);
      }
      /* When a segment is split, the rightSE is replaced with a new sweep event */
      replaceRightSE(newRightSE) {
        this.rightSE = newRightSE;
        this.rightSE.segment = this;
        this.rightSE.otherSE = this.leftSE;
        this.leftSE.otherSE = this.rightSE;
      }
      bbox() {
        const y1 = this.leftSE.point.y;
        const y2 = this.rightSE.point.y;
        return {
          ll: {
            x: this.leftSE.point.x,
            y: y1 < y2 ? y1 : y2
          },
          ur: {
            x: this.rightSE.point.x,
            y: y1 > y2 ? y1 : y2
          }
        };
      }
      /* A vector from the left point to the right */
      vector() {
        return {
          x: this.rightSE.point.x - this.leftSE.point.x,
          y: this.rightSE.point.y - this.leftSE.point.y
        };
      }
      isAnEndpoint(pt) {
        return pt.x === this.leftSE.point.x && pt.y === this.leftSE.point.y || pt.x === this.rightSE.point.x && pt.y === this.rightSE.point.y;
      }
      /* Compare this segment with a point.
       *
       * A point P is considered to be colinear to a segment if there
       * exists a distance D such that if we travel along the segment
       * from one * endpoint towards the other a distance D, we find
       * ourselves at point P.
       *
       * Return value indicates:
       *
       *   1: point lies above the segment (to the left of vertical)
       *   0: point is colinear to segment
       *  -1: point lies below the segment (to the right of vertical)
       */
      comparePoint(point) {
        if (this.isAnEndpoint(point)) return 0;
        const lPt = this.leftSE.point;
        const rPt = this.rightSE.point;
        const v = this.vector();
        if (lPt.x === rPt.x) {
          if (point.x === lPt.x) return 0;
          return point.x < lPt.x ? 1 : -1;
        }
        const yDist = (point.y - lPt.y) / v.y;
        const xFromYDist = lPt.x + yDist * v.x;
        if (point.x === xFromYDist) return 0;
        const xDist = (point.x - lPt.x) / v.x;
        const yFromXDist = lPt.y + xDist * v.y;
        if (point.y === yFromXDist) return 0;
        return point.y < yFromXDist ? -1 : 1;
      }
      /**
       * Given another segment, returns the first non-trivial intersection
       * between the two segments (in terms of sweep line ordering), if it exists.
       *
       * A 'non-trivial' intersection is one that will cause one or both of the
       * segments to be split(). As such, 'trivial' vs. 'non-trivial' intersection:
       *
       *   * endpoint of segA with endpoint of segB --> trivial
       *   * endpoint of segA with point along segB --> non-trivial
       *   * endpoint of segB with point along segA --> non-trivial
       *   * point along segA with point along segB --> non-trivial
       *
       * If no non-trivial intersection exists, return null
       * Else, return null.
       */
      getIntersection(other) {
        const tBbox = this.bbox();
        const oBbox = other.bbox();
        const bboxOverlap = getBboxOverlap(tBbox, oBbox);
        if (bboxOverlap === null) return null;
        const tlp = this.leftSE.point;
        const trp = this.rightSE.point;
        const olp = other.leftSE.point;
        const orp = other.rightSE.point;
        const touchesOtherLSE = isInBbox(tBbox, olp) && this.comparePoint(olp) === 0;
        const touchesThisLSE = isInBbox(oBbox, tlp) && other.comparePoint(tlp) === 0;
        const touchesOtherRSE = isInBbox(tBbox, orp) && this.comparePoint(orp) === 0;
        const touchesThisRSE = isInBbox(oBbox, trp) && other.comparePoint(trp) === 0;
        if (touchesThisLSE && touchesOtherLSE) {
          if (touchesThisRSE && !touchesOtherRSE) return trp;
          if (!touchesThisRSE && touchesOtherRSE) return orp;
          return null;
        }
        if (touchesThisLSE) {
          if (touchesOtherRSE) {
            if (tlp.x === orp.x && tlp.y === orp.y) return null;
          }
          return tlp;
        }
        if (touchesOtherLSE) {
          if (touchesThisRSE) {
            if (trp.x === olp.x && trp.y === olp.y) return null;
          }
          return olp;
        }
        if (touchesThisRSE && touchesOtherRSE) return null;
        if (touchesThisRSE) return trp;
        if (touchesOtherRSE) return orp;
        const pt = intersection$1(tlp, this.vector(), olp, other.vector());
        if (pt === null) return null;
        if (!isInBbox(bboxOverlap, pt)) return null;
        return rounder.round(pt.x, pt.y);
      }
      /**
       * Split the given segment into multiple segments on the given points.
       *  * Each existing segment will retain its leftSE and a new rightSE will be
       *    generated for it.
       *  * A new segment will be generated which will adopt the original segment's
       *    rightSE, and a new leftSE will be generated for it.
       *  * If there are more than two points given to split on, new segments
       *    in the middle will be generated with new leftSE and rightSE's.
       *  * An array of the newly generated SweepEvents will be returned.
       *
       * Warning: input array of points is modified
       */
      split(point) {
        const newEvents = [];
        const alreadyLinked = point.events !== void 0;
        const newLeftSE = new SweepEvent(point, true);
        const newRightSE = new SweepEvent(point, false);
        const oldRightSE = this.rightSE;
        this.replaceRightSE(newRightSE);
        newEvents.push(newRightSE);
        newEvents.push(newLeftSE);
        const newSeg = new _Segment(newLeftSE, oldRightSE, this.rings.slice(), this.windings.slice());
        if (SweepEvent.comparePoints(newSeg.leftSE.point, newSeg.rightSE.point) > 0) {
          newSeg.swapEvents();
        }
        if (SweepEvent.comparePoints(this.leftSE.point, this.rightSE.point) > 0) {
          this.swapEvents();
        }
        if (alreadyLinked) {
          newLeftSE.checkForConsuming();
          newRightSE.checkForConsuming();
        }
        return newEvents;
      }
      /* Swap which event is left and right */
      swapEvents() {
        const tmpEvt = this.rightSE;
        this.rightSE = this.leftSE;
        this.leftSE = tmpEvt;
        this.leftSE.isLeft = true;
        this.rightSE.isLeft = false;
        for (let i = 0, iMax = this.windings.length; i < iMax; i++) {
          this.windings[i] *= -1;
        }
      }
      /* Consume another segment. We take their rings under our wing
       * and mark them as consumed. Use for perfectly overlapping segments */
      consume(other) {
        let consumer = this;
        let consumee = other;
        while (consumer.consumedBy) consumer = consumer.consumedBy;
        while (consumee.consumedBy) consumee = consumee.consumedBy;
        const cmp2 = _Segment.compare(consumer, consumee);
        if (cmp2 === 0) return;
        if (cmp2 > 0) {
          const tmp = consumer;
          consumer = consumee;
          consumee = tmp;
        }
        if (consumer.prev === consumee) {
          const tmp = consumer;
          consumer = consumee;
          consumee = tmp;
        }
        for (let i = 0, iMax = consumee.rings.length; i < iMax; i++) {
          const ring = consumee.rings[i];
          const winding = consumee.windings[i];
          const index2 = consumer.rings.indexOf(ring);
          if (index2 === -1) {
            consumer.rings.push(ring);
            consumer.windings.push(winding);
          } else consumer.windings[index2] += winding;
        }
        consumee.rings = null;
        consumee.windings = null;
        consumee.consumedBy = consumer;
        consumee.leftSE.consumedBy = consumer.leftSE;
        consumee.rightSE.consumedBy = consumer.rightSE;
      }
      /* The first segment previous segment chain that is in the result */
      prevInResult() {
        if (this._prevInResult !== void 0) return this._prevInResult;
        if (!this.prev) this._prevInResult = null;
        else if (this.prev.isInResult()) this._prevInResult = this.prev;
        else this._prevInResult = this.prev.prevInResult();
        return this._prevInResult;
      }
      beforeState() {
        if (this._beforeState !== void 0) return this._beforeState;
        if (!this.prev) this._beforeState = {
          rings: [],
          windings: [],
          multiPolys: []
        };
        else {
          const seg = this.prev.consumedBy || this.prev;
          this._beforeState = seg.afterState();
        }
        return this._beforeState;
      }
      afterState() {
        if (this._afterState !== void 0) return this._afterState;
        const beforeState = this.beforeState();
        this._afterState = {
          rings: beforeState.rings.slice(0),
          windings: beforeState.windings.slice(0),
          multiPolys: []
        };
        const ringsAfter = this._afterState.rings;
        const windingsAfter = this._afterState.windings;
        const mpsAfter = this._afterState.multiPolys;
        for (let i = 0, iMax = this.rings.length; i < iMax; i++) {
          const ring = this.rings[i];
          const winding = this.windings[i];
          const index2 = ringsAfter.indexOf(ring);
          if (index2 === -1) {
            ringsAfter.push(ring);
            windingsAfter.push(winding);
          } else windingsAfter[index2] += winding;
        }
        const polysAfter = [];
        const polysExclude = [];
        for (let i = 0, iMax = ringsAfter.length; i < iMax; i++) {
          if (windingsAfter[i] === 0) continue;
          const ring = ringsAfter[i];
          const poly = ring.poly;
          if (polysExclude.indexOf(poly) !== -1) continue;
          if (ring.isExterior) polysAfter.push(poly);
          else {
            if (polysExclude.indexOf(poly) === -1) polysExclude.push(poly);
            const index2 = polysAfter.indexOf(ring.poly);
            if (index2 !== -1) polysAfter.splice(index2, 1);
          }
        }
        for (let i = 0, iMax = polysAfter.length; i < iMax; i++) {
          const mp = polysAfter[i].multiPoly;
          if (mpsAfter.indexOf(mp) === -1) mpsAfter.push(mp);
        }
        return this._afterState;
      }
      /* Is this segment part of the final result? */
      isInResult() {
        if (this.consumedBy) return false;
        if (this._isInResult !== void 0) return this._isInResult;
        const mpsBefore = this.beforeState().multiPolys;
        const mpsAfter = this.afterState().multiPolys;
        switch (operation.type) {
          case "union": {
            const noBefores = mpsBefore.length === 0;
            const noAfters = mpsAfter.length === 0;
            this._isInResult = noBefores !== noAfters;
            break;
          }
          case "intersection": {
            let least;
            let most;
            if (mpsBefore.length < mpsAfter.length) {
              least = mpsBefore.length;
              most = mpsAfter.length;
            } else {
              least = mpsAfter.length;
              most = mpsBefore.length;
            }
            this._isInResult = most === operation.numMultiPolys && least < most;
            break;
          }
          case "xor": {
            const diff = Math.abs(mpsBefore.length - mpsAfter.length);
            this._isInResult = diff % 2 === 1;
            break;
          }
          case "difference": {
            const isJustSubject = (mps) => mps.length === 1 && mps[0].isSubject;
            this._isInResult = isJustSubject(mpsBefore) !== isJustSubject(mpsAfter);
            break;
          }
          default:
            throw new Error(`Unrecognized operation type found ${operation.type}`);
        }
        return this._isInResult;
      }
    };
    var RingIn = class {
      constructor(geomRing, poly, isExterior) {
        if (!Array.isArray(geomRing) || geomRing.length === 0) {
          throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
        }
        this.poly = poly;
        this.isExterior = isExterior;
        this.segments = [];
        if (typeof geomRing[0][0] !== "number" || typeof geomRing[0][1] !== "number") {
          throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
        }
        const firstPoint = rounder.round(geomRing[0][0], geomRing[0][1]);
        this.bbox = {
          ll: {
            x: firstPoint.x,
            y: firstPoint.y
          },
          ur: {
            x: firstPoint.x,
            y: firstPoint.y
          }
        };
        let prevPoint = firstPoint;
        for (let i = 1, iMax = geomRing.length; i < iMax; i++) {
          if (typeof geomRing[i][0] !== "number" || typeof geomRing[i][1] !== "number") {
            throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
          }
          let point = rounder.round(geomRing[i][0], geomRing[i][1]);
          if (point.x === prevPoint.x && point.y === prevPoint.y) continue;
          this.segments.push(Segment.fromRing(prevPoint, point, this));
          if (point.x < this.bbox.ll.x) this.bbox.ll.x = point.x;
          if (point.y < this.bbox.ll.y) this.bbox.ll.y = point.y;
          if (point.x > this.bbox.ur.x) this.bbox.ur.x = point.x;
          if (point.y > this.bbox.ur.y) this.bbox.ur.y = point.y;
          prevPoint = point;
        }
        if (firstPoint.x !== prevPoint.x || firstPoint.y !== prevPoint.y) {
          this.segments.push(Segment.fromRing(prevPoint, firstPoint, this));
        }
      }
      getSweepEvents() {
        const sweepEvents = [];
        for (let i = 0, iMax = this.segments.length; i < iMax; i++) {
          const segment = this.segments[i];
          sweepEvents.push(segment.leftSE);
          sweepEvents.push(segment.rightSE);
        }
        return sweepEvents;
      }
    };
    var PolyIn = class {
      constructor(geomPoly, multiPoly) {
        if (!Array.isArray(geomPoly)) {
          throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
        }
        this.exteriorRing = new RingIn(geomPoly[0], this, true);
        this.bbox = {
          ll: {
            x: this.exteriorRing.bbox.ll.x,
            y: this.exteriorRing.bbox.ll.y
          },
          ur: {
            x: this.exteriorRing.bbox.ur.x,
            y: this.exteriorRing.bbox.ur.y
          }
        };
        this.interiorRings = [];
        for (let i = 1, iMax = geomPoly.length; i < iMax; i++) {
          const ring = new RingIn(geomPoly[i], this, false);
          if (ring.bbox.ll.x < this.bbox.ll.x) this.bbox.ll.x = ring.bbox.ll.x;
          if (ring.bbox.ll.y < this.bbox.ll.y) this.bbox.ll.y = ring.bbox.ll.y;
          if (ring.bbox.ur.x > this.bbox.ur.x) this.bbox.ur.x = ring.bbox.ur.x;
          if (ring.bbox.ur.y > this.bbox.ur.y) this.bbox.ur.y = ring.bbox.ur.y;
          this.interiorRings.push(ring);
        }
        this.multiPoly = multiPoly;
      }
      getSweepEvents() {
        const sweepEvents = this.exteriorRing.getSweepEvents();
        for (let i = 0, iMax = this.interiorRings.length; i < iMax; i++) {
          const ringSweepEvents = this.interiorRings[i].getSweepEvents();
          for (let j = 0, jMax = ringSweepEvents.length; j < jMax; j++) {
            sweepEvents.push(ringSweepEvents[j]);
          }
        }
        return sweepEvents;
      }
    };
    var MultiPolyIn = class {
      constructor(geom, isSubject) {
        if (!Array.isArray(geom)) {
          throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
        }
        try {
          if (typeof geom[0][0][0] === "number") geom = [geom];
        } catch (ex) {
        }
        this.polys = [];
        this.bbox = {
          ll: {
            x: Number.POSITIVE_INFINITY,
            y: Number.POSITIVE_INFINITY
          },
          ur: {
            x: Number.NEGATIVE_INFINITY,
            y: Number.NEGATIVE_INFINITY
          }
        };
        for (let i = 0, iMax = geom.length; i < iMax; i++) {
          const poly = new PolyIn(geom[i], this);
          if (poly.bbox.ll.x < this.bbox.ll.x) this.bbox.ll.x = poly.bbox.ll.x;
          if (poly.bbox.ll.y < this.bbox.ll.y) this.bbox.ll.y = poly.bbox.ll.y;
          if (poly.bbox.ur.x > this.bbox.ur.x) this.bbox.ur.x = poly.bbox.ur.x;
          if (poly.bbox.ur.y > this.bbox.ur.y) this.bbox.ur.y = poly.bbox.ur.y;
          this.polys.push(poly);
        }
        this.isSubject = isSubject;
      }
      getSweepEvents() {
        const sweepEvents = [];
        for (let i = 0, iMax = this.polys.length; i < iMax; i++) {
          const polySweepEvents = this.polys[i].getSweepEvents();
          for (let j = 0, jMax = polySweepEvents.length; j < jMax; j++) {
            sweepEvents.push(polySweepEvents[j]);
          }
        }
        return sweepEvents;
      }
    };
    var RingOut = class _RingOut {
      /* Given the segments from the sweep line pass, compute & return a series
       * of closed rings from all the segments marked to be part of the result */
      static factory(allSegments) {
        const ringsOut = [];
        for (let i = 0, iMax = allSegments.length; i < iMax; i++) {
          const segment = allSegments[i];
          if (!segment.isInResult() || segment.ringOut) continue;
          let prevEvent = null;
          let event = segment.leftSE;
          let nextEvent = segment.rightSE;
          const events = [event];
          const startingPoint = event.point;
          const intersectionLEs = [];
          while (true) {
            prevEvent = event;
            event = nextEvent;
            events.push(event);
            if (event.point === startingPoint) break;
            while (true) {
              const availableLEs = event.getAvailableLinkedEvents();
              if (availableLEs.length === 0) {
                const firstPt = events[0].point;
                const lastPt = events[events.length - 1].point;
                throw new Error(`Unable to complete output ring starting at [${firstPt.x}, ${firstPt.y}]. Last matching segment found ends at [${lastPt.x}, ${lastPt.y}].`);
              }
              if (availableLEs.length === 1) {
                nextEvent = availableLEs[0].otherSE;
                break;
              }
              let indexLE = null;
              for (let j = 0, jMax = intersectionLEs.length; j < jMax; j++) {
                if (intersectionLEs[j].point === event.point) {
                  indexLE = j;
                  break;
                }
              }
              if (indexLE !== null) {
                const intersectionLE = intersectionLEs.splice(indexLE)[0];
                const ringEvents = events.splice(intersectionLE.index);
                ringEvents.unshift(ringEvents[0].otherSE);
                ringsOut.push(new _RingOut(ringEvents.reverse()));
                continue;
              }
              intersectionLEs.push({
                index: events.length,
                point: event.point
              });
              const comparator = event.getLeftmostComparator(prevEvent);
              nextEvent = availableLEs.sort(comparator)[0].otherSE;
              break;
            }
          }
          ringsOut.push(new _RingOut(events));
        }
        return ringsOut;
      }
      constructor(events) {
        this.events = events;
        for (let i = 0, iMax = events.length; i < iMax; i++) {
          events[i].segment.ringOut = this;
        }
        this.poly = null;
      }
      getGeom() {
        let prevPt = this.events[0].point;
        const points = [prevPt];
        for (let i = 1, iMax = this.events.length - 1; i < iMax; i++) {
          const pt2 = this.events[i].point;
          const nextPt2 = this.events[i + 1].point;
          if (compareVectorAngles(pt2, prevPt, nextPt2) === 0) continue;
          points.push(pt2);
          prevPt = pt2;
        }
        if (points.length === 1) return null;
        const pt = points[0];
        const nextPt = points[1];
        if (compareVectorAngles(pt, prevPt, nextPt) === 0) points.shift();
        points.push(points[0]);
        const step = this.isExteriorRing() ? 1 : -1;
        const iStart = this.isExteriorRing() ? 0 : points.length - 1;
        const iEnd = this.isExteriorRing() ? points.length : -1;
        const orderedPoints = [];
        for (let i = iStart; i != iEnd; i += step) orderedPoints.push([points[i].x, points[i].y]);
        return orderedPoints;
      }
      isExteriorRing() {
        if (this._isExteriorRing === void 0) {
          const enclosing = this.enclosingRing();
          this._isExteriorRing = enclosing ? !enclosing.isExteriorRing() : true;
        }
        return this._isExteriorRing;
      }
      enclosingRing() {
        if (this._enclosingRing === void 0) {
          this._enclosingRing = this._calcEnclosingRing();
        }
        return this._enclosingRing;
      }
      /* Returns the ring that encloses this one, if any */
      _calcEnclosingRing() {
        let leftMostEvt = this.events[0];
        for (let i = 1, iMax = this.events.length; i < iMax; i++) {
          const evt = this.events[i];
          if (SweepEvent.compare(leftMostEvt, evt) > 0) leftMostEvt = evt;
        }
        let prevSeg = leftMostEvt.segment.prevInResult();
        let prevPrevSeg = prevSeg ? prevSeg.prevInResult() : null;
        while (true) {
          if (!prevSeg) return null;
          if (!prevPrevSeg) return prevSeg.ringOut;
          if (prevPrevSeg.ringOut !== prevSeg.ringOut) {
            if (prevPrevSeg.ringOut.enclosingRing() !== prevSeg.ringOut) {
              return prevSeg.ringOut;
            } else return prevSeg.ringOut.enclosingRing();
          }
          prevSeg = prevPrevSeg.prevInResult();
          prevPrevSeg = prevSeg ? prevSeg.prevInResult() : null;
        }
      }
    };
    var PolyOut = class {
      constructor(exteriorRing) {
        this.exteriorRing = exteriorRing;
        exteriorRing.poly = this;
        this.interiorRings = [];
      }
      addInterior(ring) {
        this.interiorRings.push(ring);
        ring.poly = this;
      }
      getGeom() {
        const geom = [this.exteriorRing.getGeom()];
        if (geom[0] === null) return null;
        for (let i = 0, iMax = this.interiorRings.length; i < iMax; i++) {
          const ringGeom = this.interiorRings[i].getGeom();
          if (ringGeom === null) continue;
          geom.push(ringGeom);
        }
        return geom;
      }
    };
    var MultiPolyOut = class {
      constructor(rings) {
        this.rings = rings;
        this.polys = this._composePolys(rings);
      }
      getGeom() {
        const geom = [];
        for (let i = 0, iMax = this.polys.length; i < iMax; i++) {
          const polyGeom = this.polys[i].getGeom();
          if (polyGeom === null) continue;
          geom.push(polyGeom);
        }
        return geom;
      }
      _composePolys(rings) {
        const polys = [];
        for (let i = 0, iMax = rings.length; i < iMax; i++) {
          const ring = rings[i];
          if (ring.poly) continue;
          if (ring.isExteriorRing()) polys.push(new PolyOut(ring));
          else {
            const enclosingRing = ring.enclosingRing();
            if (!enclosingRing.poly) polys.push(new PolyOut(enclosingRing));
            enclosingRing.poly.addInterior(ring);
          }
        }
        return polys;
      }
    };
    var SweepLine = class {
      constructor(queue) {
        let comparator = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Segment.compare;
        this.queue = queue;
        this.tree = new SplayTree__default["default"](comparator);
        this.segments = [];
      }
      process(event) {
        const segment = event.segment;
        const newEvents = [];
        if (event.consumedBy) {
          if (event.isLeft) this.queue.remove(event.otherSE);
          else this.tree.remove(segment);
          return newEvents;
        }
        const node = event.isLeft ? this.tree.add(segment) : this.tree.find(segment);
        if (!node) throw new Error(`Unable to find segment #${segment.id} [${segment.leftSE.point.x}, ${segment.leftSE.point.y}] -> [${segment.rightSE.point.x}, ${segment.rightSE.point.y}] in SweepLine tree.`);
        let prevNode = node;
        let nextNode = node;
        let prevSeg = void 0;
        let nextSeg = void 0;
        while (prevSeg === void 0) {
          prevNode = this.tree.prev(prevNode);
          if (prevNode === null) prevSeg = null;
          else if (prevNode.key.consumedBy === void 0) prevSeg = prevNode.key;
        }
        while (nextSeg === void 0) {
          nextNode = this.tree.next(nextNode);
          if (nextNode === null) nextSeg = null;
          else if (nextNode.key.consumedBy === void 0) nextSeg = nextNode.key;
        }
        if (event.isLeft) {
          let prevMySplitter = null;
          if (prevSeg) {
            const prevInter = prevSeg.getIntersection(segment);
            if (prevInter !== null) {
              if (!segment.isAnEndpoint(prevInter)) prevMySplitter = prevInter;
              if (!prevSeg.isAnEndpoint(prevInter)) {
                const newEventsFromSplit = this._splitSafely(prevSeg, prevInter);
                for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                  newEvents.push(newEventsFromSplit[i]);
                }
              }
            }
          }
          let nextMySplitter = null;
          if (nextSeg) {
            const nextInter = nextSeg.getIntersection(segment);
            if (nextInter !== null) {
              if (!segment.isAnEndpoint(nextInter)) nextMySplitter = nextInter;
              if (!nextSeg.isAnEndpoint(nextInter)) {
                const newEventsFromSplit = this._splitSafely(nextSeg, nextInter);
                for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                  newEvents.push(newEventsFromSplit[i]);
                }
              }
            }
          }
          if (prevMySplitter !== null || nextMySplitter !== null) {
            let mySplitter = null;
            if (prevMySplitter === null) mySplitter = nextMySplitter;
            else if (nextMySplitter === null) mySplitter = prevMySplitter;
            else {
              const cmpSplitters = SweepEvent.comparePoints(prevMySplitter, nextMySplitter);
              mySplitter = cmpSplitters <= 0 ? prevMySplitter : nextMySplitter;
            }
            this.queue.remove(segment.rightSE);
            newEvents.push(segment.rightSE);
            const newEventsFromSplit = segment.split(mySplitter);
            for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
              newEvents.push(newEventsFromSplit[i]);
            }
          }
          if (newEvents.length > 0) {
            this.tree.remove(segment);
            newEvents.push(event);
          } else {
            this.segments.push(segment);
            segment.prev = prevSeg;
          }
        } else {
          if (prevSeg && nextSeg) {
            const inter = prevSeg.getIntersection(nextSeg);
            if (inter !== null) {
              if (!prevSeg.isAnEndpoint(inter)) {
                const newEventsFromSplit = this._splitSafely(prevSeg, inter);
                for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                  newEvents.push(newEventsFromSplit[i]);
                }
              }
              if (!nextSeg.isAnEndpoint(inter)) {
                const newEventsFromSplit = this._splitSafely(nextSeg, inter);
                for (let i = 0, iMax = newEventsFromSplit.length; i < iMax; i++) {
                  newEvents.push(newEventsFromSplit[i]);
                }
              }
            }
          }
          this.tree.remove(segment);
        }
        return newEvents;
      }
      /* Safely split a segment that is currently in the datastructures
       * IE - a segment other than the one that is currently being processed. */
      _splitSafely(seg, pt) {
        this.tree.remove(seg);
        const rightSE = seg.rightSE;
        this.queue.remove(rightSE);
        const newEvents = seg.split(pt);
        newEvents.push(rightSE);
        if (seg.consumedBy === void 0) this.tree.add(seg);
        return newEvents;
      }
    };
    var POLYGON_CLIPPING_MAX_QUEUE_SIZE = typeof process !== "undefined" && process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE || 1e6;
    var POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS = typeof process !== "undefined" && process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS || 1e6;
    var Operation = class {
      run(type, geom, moreGeoms) {
        operation.type = type;
        rounder.reset();
        const multipolys = [new MultiPolyIn(geom, true)];
        for (let i = 0, iMax = moreGeoms.length; i < iMax; i++) {
          multipolys.push(new MultiPolyIn(moreGeoms[i], false));
        }
        operation.numMultiPolys = multipolys.length;
        if (operation.type === "difference") {
          const subject = multipolys[0];
          let i = 1;
          while (i < multipolys.length) {
            if (getBboxOverlap(multipolys[i].bbox, subject.bbox) !== null) i++;
            else multipolys.splice(i, 1);
          }
        }
        if (operation.type === "intersection") {
          for (let i = 0, iMax = multipolys.length; i < iMax; i++) {
            const mpA = multipolys[i];
            for (let j = i + 1, jMax = multipolys.length; j < jMax; j++) {
              if (getBboxOverlap(mpA.bbox, multipolys[j].bbox) === null) return [];
            }
          }
        }
        const queue = new SplayTree__default["default"](SweepEvent.compare);
        for (let i = 0, iMax = multipolys.length; i < iMax; i++) {
          const sweepEvents = multipolys[i].getSweepEvents();
          for (let j = 0, jMax = sweepEvents.length; j < jMax; j++) {
            queue.insert(sweepEvents[j]);
            if (queue.size > POLYGON_CLIPPING_MAX_QUEUE_SIZE) {
              throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).");
            }
          }
        }
        const sweepLine = new SweepLine(queue);
        let prevQueueSize = queue.size;
        let node = queue.pop();
        while (node) {
          const evt = node.key;
          if (queue.size === prevQueueSize) {
            const seg = evt.segment;
            throw new Error(`Unable to pop() ${evt.isLeft ? "left" : "right"} SweepEvent [${evt.point.x}, ${evt.point.y}] from segment #${seg.id} [${seg.leftSE.point.x}, ${seg.leftSE.point.y}] -> [${seg.rightSE.point.x}, ${seg.rightSE.point.y}] from queue.`);
          }
          if (queue.size > POLYGON_CLIPPING_MAX_QUEUE_SIZE) {
            throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");
          }
          if (sweepLine.segments.length > POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS) {
            throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");
          }
          const newEvents = sweepLine.process(evt);
          for (let i = 0, iMax = newEvents.length; i < iMax; i++) {
            const evt2 = newEvents[i];
            if (evt2.consumedBy === void 0) queue.insert(evt2);
          }
          prevQueueSize = queue.size;
          node = queue.pop();
        }
        rounder.reset();
        const ringsOut = RingOut.factory(sweepLine.segments);
        const result = new MultiPolyOut(ringsOut);
        return result.getGeom();
      }
    };
    var operation = new Operation();
    var union2 = function(geom) {
      for (var _len = arguments.length, moreGeoms = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
        moreGeoms[_key - 1] = arguments[_key];
      }
      return operation.run("union", geom, moreGeoms);
    };
    var intersection2 = function(geom) {
      for (var _len2 = arguments.length, moreGeoms = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
        moreGeoms[_key2 - 1] = arguments[_key2];
      }
      return operation.run("intersection", geom, moreGeoms);
    };
    var xor = function(geom) {
      for (var _len3 = arguments.length, moreGeoms = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
        moreGeoms[_key3 - 1] = arguments[_key3];
      }
      return operation.run("xor", geom, moreGeoms);
    };
    var difference = function(subjectGeom) {
      for (var _len4 = arguments.length, clippingGeoms = new Array(_len4 > 1 ? _len4 - 1 : 0), _key4 = 1; _key4 < _len4; _key4++) {
        clippingGeoms[_key4 - 1] = arguments[_key4];
      }
      return operation.run("difference", subjectGeom, clippingGeoms);
    };
    var index = {
      union: union2,
      intersection: intersection2,
      xor,
      difference
    };
    module.exports = index;
  }
});

// src/mcp.ts
import { resolve as resolve4 } from "node:path";
import { createInterface } from "node:readline";

// src/mcp/protocol.ts
var VERSION = "0.1.0";
var PROTOCOLS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
var text = (t, structured) => ({ content: [{ type: "text", text: t }], ...structured ? { structuredContent: structured } : {} });
var fail = (t) => ({ content: [{ type: "text", text: t }], isError: true });
var INSTRUCTIONS = "Packaging engine: call list_box_templates, then make_box with inside sizes in mm. Only call a pattern ready when the result says it folds correctly.";
function handle(msg, tools2) {
  const reply = (result) => ({ jsonrpc: "2.0", id: msg.id, result });
  const error = (code, message) => ({ jsonrpc: "2.0", id: msg.id ?? null, error: { code, message } });
  const isRequest = msg && msg.id !== void 0 && msg.id !== null;
  if (!msg || typeof msg !== "object" || msg.jsonrpc !== "2.0") return error(-32600, "Invalid request");
  switch (msg.method) {
    case "initialize": {
      const asked = msg.params?.protocolVersion;
      return reply({
        protocolVersion: PROTOCOLS.includes(asked) ? asked : PROTOCOLS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "fold-engine", title: "Fold Engine", version: VERSION },
        instructions: INSTRUCTIONS
      });
    }
    case "ping":
      return reply({});
    case "tools/list":
      return reply({ tools: tools2.map(({ run, ...t }) => t) });
    case "tools/call": {
      const tool = tools2.find((t) => t.name === msg.params?.name);
      if (!tool) return error(-32602, `Unknown tool: ${msg.params?.name}`);
      try {
        return reply(tool.run(msg.params?.arguments ?? {}));
      } catch (e) {
        return reply(fail(e.message));
      }
    }
    default:
      if (!isRequest) return null;
      return error(-32601, `Method not found: ${msg.method}`);
  }
}

// src/mcp/tools.ts
import { resolve as resolve3 } from "node:path";

// src/geometry/vec.ts
var EPS = 1e-6;
var sub2 = (a, b) => [a[0] - b[0], a[1] - b[1]];
var add2 = (a, b) => [a[0] + b[0], a[1] + b[1]];
var scale2 = (a, s) => [a[0] * s, a[1] * s];
var dot2 = (a, b) => a[0] * b[0] + a[1] * b[1];
var cross2 = (a, b) => a[0] * b[1] - a[1] * b[0];
var len2 = (a) => Math.hypot(a[0], a[1]);
var dist2 = (a, b) => len2(sub2(a, b));
var norm2 = (a) => {
  const l = len2(a);
  return l < EPS ? [0, 0] : [a[0] / l, a[1] / l];
};
var sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
var scale3 = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
var dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var cross3 = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0]
];
var len3 = (a) => Math.hypot(a[0], a[1], a[2]);
var dist3 = (a, b) => len3(sub3(a, b));
var norm3 = (a) => {
  const l = len3(a);
  return l < EPS ? [0, 0, 0] : [a[0] / l, a[1] / l, a[2] / l];
};
var IDENTITY = { r: [1, 0, 0, 0, 1, 0, 0, 0, 1], t: [0, 0, 0] };
function applyAffine(m, p) {
  const r = m.r;
  return [
    r[0] * p[0] + r[1] * p[1] + r[2] * p[2] + m.t[0],
    r[3] * p[0] + r[4] * p[1] + r[5] * p[2] + m.t[1],
    r[6] * p[0] + r[7] * p[1] + r[8] * p[2] + m.t[2]
  ];
}
function applyRot(m, v) {
  const r = m.r;
  return [
    r[0] * v[0] + r[1] * v[1] + r[2] * v[2],
    r[3] * v[0] + r[4] * v[1] + r[5] * v[2],
    r[6] * v[0] + r[7] * v[1] + r[8] * v[2]
  ];
}
function compose(a, b) {
  const A = a.r, B = b.r;
  const r = [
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
  return { r, t: applyAffine(a, b.t) };
}
function rotationAbout(p, u, angle) {
  const [x, y, z] = norm3(u);
  const c = Math.cos(angle), s = Math.sin(angle), C = 1 - c;
  const r = [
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
  const rp = applyAffine({ r, t: [0, 0, 0] }, p);
  return { r, t: sub3(p, rp) };
}
function translation(t) {
  return { r: [1, 0, 0, 0, 1, 0, 0, 0, 1], t };
}
var to3 = (p, z = 0) => [p[0], p[1], z];

// src/geometry/polygon.ts
var import_polygon_clipping = __toESM(require_polygon_clipping_cjs(), 1);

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
  let last = null;
  const sum = signedArea(data, start, end, dim);
  ringsArea += clockwise ? Math.abs(sum) : -Math.abs(sum);
  if (clockwise === sum > 0) {
    for (let i = start; i < end; i += dim) last = insertNode(i / dim | 0, data[i], data[i + 1], last);
  } else {
    for (let i = end - dim; i >= start; i -= dim) last = insertNode(i / dim | 0, data[i], data[i + 1], last);
  }
  if (last && equals(last, last.next)) {
    removeNode(last);
    last = last.next;
  }
  return last;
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
function area(p, q, r) {
  return (q.y - p.y) * (r.x - q.x) - (q.x - p.x) * (r.y - q.y);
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
function onSegment(p, q, r) {
  return q.x <= Math.max(p.x, r.x) && q.x >= Math.min(p.x, r.x) && q.y <= Math.max(p.y, r.y) && q.y >= Math.min(p.y, r.y);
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
  let inside2 = false;
  const px = (a.x + b.x) / 2;
  const py = (a.y + b.y) / 2;
  do {
    const n = p.next;
    if (p.y > py !== n.y > py && px < (n.x - p.x) * (py - p.y) / (n.y - p.y) + p.x)
      inside2 = !inside2;
    p = n;
  } while (p !== a);
  return inside2;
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
function insertNode(i, x, y, last) {
  const p = createNode(i, x, y);
  if (!last) {
    p.prev = p;
    p.next = p;
  } else {
    p.next = last.next;
    p.prev = last;
    last.next.prev = p;
    last.next = p;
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

// src/geometry/polygon.ts
function signedArea2(poly) {
  let a = 0;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    a += p[0] * q[1] - q[0] * p[1];
  }
  return a / 2;
}
var area2 = (poly) => Math.abs(signedArea2(poly));
function ensureCCW(poly) {
  return signedArea2(poly) < 0 ? [...poly].reverse() : poly;
}
function centroid(poly) {
  let cx = 0, cy = 0, a = 0;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    const f2 = p[0] * q[1] - q[0] * p[1];
    cx += (p[0] + q[0]) * f2;
    cy += (p[1] + q[1]) * f2;
    a += f2;
  }
  if (Math.abs(a) < EPS) {
    const s = poly.reduce((acc, p) => add2(acc, p), [0, 0]);
    return scale2(s, 1 / poly.length);
  }
  return [cx / (3 * a), cy / (3 * a)];
}
function bbox2(points) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const [x, y] of points) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  return { minX, minY, maxX, maxY, w: maxX - minX, h: maxY - minY };
}
function distPointSegment(p, a, b) {
  const ab = sub2(b, a);
  const l2 = dot2(ab, ab);
  if (l2 < EPS) return dist2(p, a);
  const t = Math.max(0, Math.min(1, dot2(sub2(p, a), ab) / l2));
  return dist2(p, add2(a, scale2(ab, t)));
}
function segmentOnBoundary(poly, a, b, tol = 1e-3) {
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    if (distPointSegment(a, p, q) < tol && distPointSegment(b, p, q) < tol) return true;
  }
  return false;
}
function isConvex2(poly) {
  let sign = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], c = poly[(i + 2) % poly.length];
    const z = cross2(sub2(b, a), sub2(c, b));
    if (Math.abs(z) < 1e-9) continue;
    if (sign === 0) sign = Math.sign(z);
    else if (Math.sign(z) !== sign) return false;
  }
  return true;
}
function isSimple(poly) {
  const n = poly.length;
  for (let i = 0; i < n; i++) {
    const a = poly[i], b = poly[(i + 1) % n];
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue;
      const c = poly[j], d = poly[(j + 1) % n];
      if (segmentsCross(a, b, c, d)) return false;
    }
  }
  return true;
}
function segmentsCross(a, b, c, d) {
  const d1 = cross2(sub2(b, a), sub2(c, a));
  const d2 = cross2(sub2(b, a), sub2(d, a));
  const d3 = cross2(sub2(d, c), sub2(a, c));
  const d4 = cross2(sub2(d, c), sub2(b, c));
  return d1 * d2 < -1e-9 && d3 * d4 < -1e-9;
}
function inset(poly, d) {
  const p = ensureCCW(removeDuplicates(poly));
  if (!isConvex2(p)) {
    const c = centroid(p);
    const r = Math.max(...p.map((q) => dist2(q, c)));
    const s = Math.max(0, 1 - d / Math.max(r, EPS));
    return p.map((q) => add2(c, scale2(sub2(q, c), s)));
  }
  const n = p.length;
  const lines = [];
  for (let i = 0; i < n; i++) {
    const a = p[i], b = p[(i + 1) % n];
    const u = norm2(sub2(b, a));
    const inward = [-u[1], u[0]];
    lines.push({ o: add2(a, scale2(inward, d)), u });
  }
  const out = [];
  for (let i = 0; i < n; i++) {
    const L1 = lines[(i - 1 + n) % n], L2 = lines[i];
    const den = cross2(L1.u, L2.u);
    if (Math.abs(den) < 1e-9) {
      out.push(L2.o);
      continue;
    }
    const t = cross2(sub2(L2.o, L1.o), L2.u) / den;
    out.push(add2(L1.o, scale2(L1.u, t)));
  }
  return signedArea2(out) > 0 ? out : [];
}
function removeDuplicates(poly, tol = 1e-7) {
  const out = [];
  for (const p of poly) {
    if (out.length && dist2(out[out.length - 1], p) < tol) continue;
    out.push(p);
  }
  if (out.length > 1 && dist2(out[0], out[out.length - 1]) < tol) out.pop();
  return out;
}
var snap = (v) => Math.round(v * 1e5) / 1e5;
var toGeom = (poly) => {
  const r = poly.map((p) => [snap(p[0]), snap(p[1])]);
  return [[[...r, r[0]]]];
};
function multiArea(mp) {
  let a = 0;
  for (const polyg of mp) {
    polyg.forEach((ring, i) => {
      const r = ring.slice(0, -1);
      a += (i === 0 ? 1 : -1) * area2(r);
    });
  }
  return a;
}
function intersectionArea(a, b) {
  try {
    return multiArea(import_polygon_clipping.default.intersection(toGeom(a), toGeom(b)));
  } catch {
    return 0;
  }
}
function intersection(a, b) {
  try {
    return import_polygon_clipping.default.intersection(toGeom(a), toGeom(b)).map((pg) => pg[0].slice(0, -1));
  } catch {
    return [];
  }
}
function differenceArea(a, b) {
  try {
    return multiArea(import_polygon_clipping.default.difference(toGeom(a), toGeom(b)));
  } catch {
    return area2(a);
  }
}
function unionArea(polys) {
  if (!polys.length) return 0;
  try {
    const [first, ...rest] = polys.map(toGeom);
    return multiArea(import_polygon_clipping.default.union(first, ...rest));
  } catch {
    return polys.reduce((s, p) => s + area2(p), 0);
  }
}
function triangulate(poly) {
  return earcut(poly.flat());
}

// src/pattern.ts
var PATTERN_FORMAT = "fold-engine/pattern@1";

// src/templates/build.ts
var rect = (x0, y0, x1, y1) => [
  [x0, y0],
  [x1, y0],
  [x1, y1],
  [x0, y1]
];
function fillet(poly, corners, r, segments = 6) {
  if (r <= 0) return poly;
  const n = poly.length;
  const out = [];
  for (let i = 0; i < n; i++) {
    const V = poly[i];
    if (!corners.includes(i)) {
      out.push(V);
      continue;
    }
    const P2 = poly[(i - 1 + n) % n], N = poly[(i + 1) % n];
    const d1 = norm2(sub2(P2, V)), d2 = norm2(sub2(N, V));
    const cosA = Math.max(-1, Math.min(1, dot2(d1, d2)));
    const ang = Math.acos(cosA);
    if (ang < 1e-3 || Math.abs(ang - Math.PI) < 1e-3) {
      out.push(V);
      continue;
    }
    const half = ang / 2;
    let td = r / Math.tan(half);
    const maxTd = 0.49 * Math.min(dist2(P2, V), dist2(N, V));
    let rr = r;
    if (td > maxTd) {
      td = maxTd;
      rr = td * Math.tan(half);
    }
    const bis = norm2(add2(d1, d2));
    const C = add2(V, scale2(bis, rr / Math.sin(half)));
    const T1 = add2(V, scale2(d1, td)), T2 = add2(V, scale2(d2, td));
    const a0 = Math.atan2(T1[1] - C[1], T1[0] - C[0]);
    let a1 = Math.atan2(T2[1] - C[1], T2[0] - C[0]);
    let da = a1 - a0;
    while (da > Math.PI) da -= 2 * Math.PI;
    while (da < -Math.PI) da += 2 * Math.PI;
    out.push(T1);
    for (let k = 1; k < segments; k++) {
      const a = a0 + da * k / segments;
      out.push([C[0] + rr * Math.cos(a), C[1] + rr * Math.sin(a)]);
    }
    out.push(T2);
  }
  return removeDuplicates(out);
}
function flap(A, B, n, depth, o = {}) {
  const u = norm2(sub2(B, A));
  const nn = norm2(n);
  const a = add2(A, scale2(u, o.insetA ?? 0));
  const b = sub2(B, scale2(u, o.insetB ?? 0));
  const tb = add2(sub2(b, scale2(u, o.taperB ?? 0)), scale2(nn, depth));
  const ta = add2(add2(a, scale2(u, o.taperA ?? 0)), scale2(nn, depth));
  let poly = [a, b, tb, ta];
  if (o.radius) poly = fillet(poly, [2, 3], o.radius);
  return { outline: poly, hinge: { a, b } };
}
function regularOnEdge(A, B, n, sides) {
  const u = norm2(sub2(B, A));
  const nn = norm2(n);
  const s = dist2(A, B);
  const apo = s / (2 * Math.tan(Math.PI / sides));
  const mid = scale2(add2(A, B), 0.5);
  const C = add2(mid, scale2(nn, apo));
  const R = s / (2 * Math.sin(Math.PI / sides));
  const pts = [];
  for (let j = 0; j < sides; j++) {
    const phi = -Math.PI / 2 - Math.PI / sides + j * 2 * Math.PI / sides;
    const lx = R * Math.cos(phi), ly = R * Math.sin(phi);
    pts.push(add2(C, add2(scale2(u, lx), scale2(nn, ly))));
  }
  return { outline: pts, center: C, apothem: apo };
}
var PatternBuilder = class {
  panels = [];
  seams = [];
  glue = [];
  pieces = [];
  steps = [];
  expect = {};
  notes = [];
  add(p) {
    const panel = { ...p, outline: ensureCCW(removeDuplicates(p.outline)) };
    if (this.panels.some((x) => x.id === panel.id)) throw new Error(`Duplicate panel id ${panel.id}`);
    this.panels.push(panel);
    return panel;
  }
  get(id) {
    const p = this.panels.find((x) => x.id === id);
    if (!p) throw new Error(`No panel ${id}`);
    return p;
  }
  step(label) {
    const n = this.steps.length + 1;
    this.steps.push({ n, label });
    return n;
  }
  finish(name, template, params, material, view) {
    return {
      format: PATTERN_FORMAT,
      name,
      template,
      params,
      units: "mm",
      material,
      panels: this.panels,
      seams: this.seams,
      glue: this.glue,
      pieces: this.pieces,
      steps: this.steps,
      expect: this.expect,
      view,
      notes: this.notes.length ? this.notes : void 0
    };
  }
};
function tube(s) {
  const { b, piece, prefix, height: h, y0 } = s;
  const xs = [];
  let x = s.x0;
  for (const w of s.widths) {
    xs.push(x);
    x += w;
  }
  const ids = s.widths.map((_, i) => `${prefix}${i}`);
  const n = s.widths.length;
  const mk = (i, parent) => {
    const x0 = xs[i], x1 = xs[i] + s.widths[i];
    let hinge;
    if (parent !== void 0) {
      const hx = parent < i ? x0 : x1;
      hinge = { a: [hx, y0], b: [hx, y0 + h] };
    }
    b.add({
      id: ids[i],
      label: s.labels[i],
      role: "wall",
      piece,
      outline: rect(x0, y0, x1, y0 + h),
      parent: parent !== void 0 ? ids[parent] : void 0,
      hinge,
      angle: parent !== void 0 ? s.angle : void 0,
      step: parent !== void 0 ? s.stepWalls : void 0
    });
  };
  mk(s.root);
  for (let i = s.root - 1; i >= 0; i--) mk(i, i + 1);
  for (let i = s.root + 1; i < n; i++) mk(i, i - 1);
  const g = flap([xs[0], y0 + h], [xs[0], y0], [-1, 0], s.glueWidth, { taperA: s.glueTaper, taperB: s.glueTaper });
  b.add({
    id: `${prefix}glue`,
    label: "Glue flap",
    role: "glue",
    piece,
    outline: g.outline,
    parent: ids[0],
    hinge: g.hinge,
    angle: s.angle,
    step: s.stepGlue,
    layer: 1
  });
  b.glue.push({ flap: `${prefix}glue`, target: ids[n - 1] });
  const xr = xs[n - 1] + s.widths[n - 1];
  b.seams.push({
    label: "Closing corner",
    a: { panel: ids[n - 1], a: [xr, y0], b: [xr, y0 + h] },
    b: { panel: ids[0], a: [xs[0], y0], b: [xs[0], y0 + h] }
  });
  return { xs, ids, right: xr };
}
function tray(s) {
  const { b, piece, prefix: p, x0, y0, a, bb, t } = s;
  const L = s.labels ?? {};
  const base = `${p}base`;
  b.add({ id: base, label: L.base ?? "Base", role: "base", piece, outline: rect(x0, y0, x0 + a, y0 + bb) });
  b.add({
    id: `${p}front`,
    label: L.front ?? "Front",
    role: "wall",
    piece,
    outline: rect(x0, y0 - s.hFront, x0 + a, y0),
    parent: base,
    hinge: { a: [x0, y0], b: [x0 + a, y0] },
    angle: 90,
    step: s.stepWalls
  });
  let back = rect(x0, y0 + bb, x0 + a, y0 + bb + s.hBack);
  if (s.backRadius) back = fillet(back, [2, 3], s.backRadius);
  b.add({
    id: `${p}back`,
    label: L.back ?? "Back",
    role: "wall",
    piece,
    outline: back,
    parent: base,
    hinge: { a: [x0, y0 + bb], b: [x0 + a, y0 + bb] },
    angle: 90,
    step: s.stepWalls
  });
  const hl = s.hSide, hf = s.slopedSides ? s.hFront : hl, hbk = hl;
  const left = [[x0, y0], [x0, y0 + bb], [x0 - hbk, y0 + bb], [x0 - hf, y0]];
  const right = [[x0 + a, y0], [x0 + a + hf, y0], [x0 + a + hbk, y0 + bb], [x0 + a, y0 + bb]];
  for (const [side, outline, sx] of [["left", left, -1], ["right", right, 1]]) {
    const id = `${p}${side}`;
    b.add({
      id,
      label: (side === "left" ? L.left : L.right) ?? (side === "left" ? "Left side" : "Right side"),
      role: "wall",
      piece,
      outline,
      parent: base,
      hinge: { a: [x0 + (sx > 0 ? a : 0), y0], b: [x0 + (sx > 0 ? a : 0), y0 + bb] },
      angle: 90,
      step: s.stepWalls
    });
    const ex = x0 + (sx > 0 ? a : 0);
    const g = Math.min(s.glueWidth, a * 0.45);
    const taper = Math.min(g * 0.5, 4);
    const clear = t * 1.5;
    const fA = [ex, y0], fB = [ex + sx * hf, y0];
    const ff = flap(fA, fB, [0, -1], g, { insetB: clear, taperB: taper, taperA: 0 });
    b.add({
      id: `${id}-glueF`,
      label: "Corner glue flap",
      role: "glue",
      piece,
      outline: ff.outline,
      parent: id,
      hinge: ff.hinge,
      angle: 90,
      step: s.stepFlaps,
      layer: 1
    });
    b.glue.push({ flap: `${id}-glueF`, target: `${p}front` });
    const bA = [ex, y0 + bb], bB = [ex + sx * hbk, y0 + bb];
    const fb = flap(bA, bB, [0, 1], g, { insetB: clear, taperB: taper, taperA: 0 });
    b.add({
      id: `${id}-glueB`,
      label: "Corner glue flap",
      role: "glue",
      piece,
      outline: fb.outline,
      parent: id,
      hinge: fb.hinge,
      angle: 90,
      step: s.stepFlaps,
      layer: 1
    });
    b.glue.push({ flap: `${id}-glueB`, target: `${p}back` });
  }
  return { base, cx: x0 + a / 2, cy: y0 + bb / 2 };
}

// src/templates/types.ts
var COMMON_PARAMS = [
  { name: "thickness", type: "number", unit: "mm", default: 0.4, min: 0.1, max: 3, description: "Board thickness (caliper). Paper 0.1, cardstock 0.3, folding carton 0.4-0.6, E-flute 1.5." },
  { name: "finish", type: "enum", default: "kraft", options: ["kraft", "white", "black"], description: "Board colour, used by the 3D preview." }
];
function resolveParams(t, input = {}) {
  const specs = [...t.params, ...COMMON_PARAMS];
  const values = {};
  const errors = [];
  const known = new Set(specs.map((s) => s.name));
  for (const k of Object.keys(input)) {
    if (!known.has(k)) errors.push(`Unknown parameter "${k}" for ${t.id}. Known: ${[...known].join(", ")}.`);
  }
  for (const s of specs) {
    const raw = input[s.name];
    if (raw === void 0 || raw === null || raw === "") {
      values[s.name] = s.default;
      continue;
    }
    if (s.type === "enum") {
      const v2 = String(raw);
      if (!s.options.includes(v2)) errors.push(`${s.name} must be one of ${s.options.join(", ")} (got "${v2}").`);
      values[s.name] = v2;
      continue;
    }
    const v = Number(raw);
    if (!Number.isFinite(v)) {
      errors.push(`${s.name} must be a number (got "${raw}").`);
      continue;
    }
    if (s.type === "integer" && !Number.isInteger(v)) errors.push(`${s.name} must be a whole number (got ${v}).`);
    if (s.min !== void 0 && v < s.min) errors.push(`${s.name} = ${v}${s.unit ?? ""} is below the minimum ${s.min}${s.unit ?? ""}.`);
    if (s.max !== void 0 && v > s.max) errors.push(`${s.name} = ${v}${s.unit ?? ""} is above the maximum ${s.max}${s.unit ?? ""}.`);
    values[s.name] = v;
  }
  return { values, errors };
}
var num = (p, k) => Number(p[k]);
var auto = (p, k, fallback) => Number(p[k]) > 0 ? Number(p[k]) : fallback;
var r1 = (x) => Math.round(x * 10) / 10;

// src/templates/tuck.ts
var dims = [
  { name: "length", type: "number", unit: "mm", default: 60, min: 10, max: 600, description: "Inside length: width of the front panel." },
  { name: "width", type: "number", unit: "mm", default: 40, min: 10, max: 600, description: "Inside width: depth from front to back." },
  { name: "height", type: "number", unit: "mm", default: 100, min: 10, max: 800, description: "Inside height." },
  { name: "tuck", type: "number", unit: "mm", default: 0, min: 0, max: 200, description: "Tuck flap depth. 0 = auto (about a third of the width, 8 to 25 mm)." },
  { name: "glue", type: "number", unit: "mm", default: 0, min: 0, max: 60, description: "Glue flap width. 0 = auto (12 to 15 mm)." },
  { name: "dust", type: "number", unit: "mm", default: 0, min: 0, max: 300, description: "Dust flap depth. 0 = auto (about 40% of the length)." }
];
function build(kind, p, m) {
  const t = m.thickness;
  const L = num(p, "length"), W = num(p, "width"), H = num(p, "height");
  const a = L + t, bw = W + t, h = H + t;
  const tuckRoom = kind === "straight" ? (h - 2) / 2 : h - 2;
  const tk = auto(p, "tuck", Math.min(tuckRoom * 0.9, Math.max(8, Math.min(25, bw * 0.35))));
  const g = auto(p, "glue", Math.min(bw * 0.85, Math.max(10, Math.min(15, Math.min(a, bw) * 0.3))));
  const dd = auto(p, "dust", Math.min(a * 0.4, bw * 1.2, 60));
  const B = new PatternBuilder();
  const piece = "box";
  const sGlue = B.step("Fold the glue flap in");
  const sWalls = B.step("Fold the walls and glue the tube");
  const sDustBot = B.step("Fold the bottom dust flaps in");
  const sTuckBot = B.step("Bend the bottom tuck flap");
  const sLidBot = B.step("Close the bottom");
  const sDustTop = B.step("Fold the top dust flaps in");
  const sTuckTop = B.step("Bend the top tuck flap");
  const sLidTop = B.step("Close the top");
  const sStand = B.step("Stand it up");
  const tb = tube({
    b: B,
    piece,
    prefix: "w",
    x0: 0,
    y0: 0,
    widths: [a, bw, a, bw],
    labels: ["Front", "Left side", "Back", "Right side"],
    height: h,
    root: 2,
    angle: 90,
    glueWidth: g,
    glueTaper: Math.min(g * 0.5, 5),
    stepGlue: sGlue,
    stepWalls: sWalls
  });
  const [xF, xL, xB, xR] = tb.xs;
  const front = "w0", back = "w2", sideL = "w1", sideR = "w3";
  const lidRadius = Math.min(tk * 0.45, 6);
  const clear = t * 1.5;
  B.add({
    id: "lidTop",
    label: "Top lid",
    role: "lid",
    piece,
    outline: rect(xB, h, xB + a, h + bw),
    parent: back,
    hinge: { a: [xB, h], b: [xB + a, h] },
    angle: 90,
    step: sLidTop
  });
  const tt = flap([xB, h + bw], [xB + a, h + bw], [0, 1], tk, { insetA: clear, insetB: clear, taperA: 1, taperB: 1, radius: lidRadius });
  B.add({ id: "tuckTop", label: "Top tuck flap", role: "tuck", piece, outline: tt.outline, parent: "lidTop", hinge: tt.hinge, angle: 90, step: sTuckTop, layer: 1 });
  const xBot = kind === "reverse" ? xF : xB;
  const botParent = kind === "reverse" ? front : back;
  B.add({
    id: "lidBot",
    label: "Bottom lid",
    role: "lid",
    piece,
    outline: rect(xBot, -bw, xBot + a, 0),
    parent: botParent,
    hinge: { a: [xBot, 0], b: [xBot + a, 0] },
    angle: 90,
    step: sLidBot
  });
  const bt = flap([xBot, -bw], [xBot + a, -bw], [0, -1], tk, { insetA: clear, insetB: clear, taperA: 1, taperB: 1, radius: lidRadius });
  B.add({ id: "tuckBot", label: "Bottom tuck flap", role: "tuck", piece, outline: bt.outline, parent: "lidBot", hinge: bt.hinge, angle: 90, step: sTuckBot, layer: 1 });
  const taper = Math.min(dd * 0.45, bw * 0.3);
  const dust = (id, side, x0, top, frontAtStart, tuckAlongFront) => {
    const y = top ? h : 0;
    const n = top ? [0, 1] : [0, -1];
    const A = [x0, y], Bp = [x0 + bw, y];
    const tuckEndIsA = frontAtStart === tuckAlongFront;
    const f2 = flap(A, Bp, n, dd, {
      insetA: tuckEndIsA ? clear : t * 0.5,
      insetB: tuckEndIsA ? t * 0.5 : clear,
      taperA: tuckEndIsA ? taper : taper * 0.35,
      taperB: tuckEndIsA ? taper * 0.35 : taper,
      radius: Math.min(dd * 0.25, 4)
    });
    B.add({
      id,
      label: `${top ? "Top" : "Bottom"} dust flap (${side})`,
      role: "dust",
      piece,
      outline: f2.outline,
      parent: side === "left" ? sideL : sideR,
      hinge: f2.hinge,
      angle: 90,
      step: top ? sDustTop : sDustBot,
      layer: 1
    });
  };
  const botTuckAlongFront = kind === "straight";
  dust("dustTopL", "left", xL, true, true, true);
  dust("dustTopR", "right", xR, true, false, true);
  dust("dustBotL", "left", xL, false, true, botTuckAlongFront);
  dust("dustBotR", "right", xR, false, false, botTuckAlongFront);
  B.pieces.push({
    id: piece,
    label: "Box",
    root: back,
    poseStep: sStand,
    pose: { axis: [1, 0, 0], pivot: [xB + a / 2, 0, 0], angle: -90, translate: [0, 0, 0] }
  });
  B.expect[piece] = { bbox: [a, bw, h], faces: 6 };
  B.notes.push(`Inside ${r1(L)} \xD7 ${r1(W)} \xD7 ${r1(H)} mm (panels add ${t} mm for the board). Tuck ${r1(tk)} mm, glue flap ${r1(g)} mm, dust flaps ${r1(dd)} mm.`);
  const name = kind === "reverse" ? "Reverse tuck end box" : "Straight tuck end box";
  return B.finish(`${name} ${r1(L)}\xD7${r1(W)}\xD7${r1(H)} mm`, kind === "reverse" ? "reverse-tuck-end" : "straight-tuck-end", { ...p }, m, { front, caption: `Inside ${r1(L)} \xD7 ${r1(W)} \xD7 ${r1(H)} mm` });
}
var reverseTuckEnd = {
  id: "reverse-tuck-end",
  name: "Reverse tuck end box",
  summary: "The classic retail carton: a glued tube with a tuck lid at each end, top lid hinged on the back and bottom lid on the front.",
  useFor: "Cosmetics, candles, tea, small electronics, soap: any light product in a rectangular carton. The most common folding carton.",
  params: [...dims],
  build: (p, m) => build("reverse", p, m)
};
var straightTuckEnd = {
  id: "straight-tuck-end",
  name: "Straight tuck end box",
  summary: "Like the reverse tuck end, but both lids are hinged on the back panel so they open the same way.",
  useFor: "Cartons with a window or print on the front that must not be cut by a lid fold, and boxes opened from the front at both ends.",
  params: [...dims],
  build: (p, m) => build("straight", p, m)
};

// src/templates/trays.ts
var openTray = {
  id: "tray",
  name: "Open tray",
  summary: "A base with four walls, corners held by glue flaps on the inside. No lid.",
  useFor: "Trays, desk organisers, sorting boxes, plant pot trays, inserts that go inside another box.",
  params: [
    { name: "length", type: "number", unit: "mm", default: 160, min: 10, max: 800, description: "Inside length (front width)." },
    { name: "width", type: "number", unit: "mm", default: 110, min: 10, max: 800, description: "Inside width (front to back)." },
    { name: "height", type: "number", unit: "mm", default: 40, min: 5, max: 400, description: "Inside height of the walls." },
    { name: "glue", type: "number", unit: "mm", default: 0, min: 0, max: 80, description: "Corner flap width. 0 = auto." }
  ],
  build(p, m) {
    const t = m.thickness;
    const L = num(p, "length"), W = num(p, "width"), H = num(p, "height");
    const a = L + t, bb = W + t, h = H + t;
    const g = auto(p, "glue", Math.max(10, Math.min(20, h * 0.6, a * 0.3, bb * 0.3)));
    const B = new PatternBuilder();
    const sF = B.step("Fold the corner flaps");
    const sW = B.step("Raise the walls and glue the corners");
    tray({ b: B, piece: "tray", prefix: "", x0: 0, y0: 0, a, bb, hFront: h, hBack: h, hSide: h, t, glueWidth: g, stepFlaps: sF, stepWalls: sW });
    B.pieces.push({ id: "tray", label: "Tray", root: "base" });
    B.expect.tray = { bbox: [a, bb, h], faces: 5 };
    B.notes.push(`Inside ${r1(L)} \xD7 ${r1(W)} \xD7 ${r1(H)} mm. Corner flaps ${r1(g)} mm.`);
    return B.finish(`Open tray ${r1(L)}\xD7${r1(W)}\xD7${r1(H)} mm`, "tray", { ...p }, m, { front: "front", caption: `Inside ${r1(L)} \xD7 ${r1(W)} \xD7 ${r1(H)} mm` });
  }
};
var telescope = {
  id: "telescope",
  name: "Box with lid (telescope)",
  summary: "Two trays: a base and a slightly larger lid that slides over it. Two pieces of board.",
  useFor: "Gift boxes, shoe boxes, jewellery, puzzles, keepsakes: anything that should open by lifting a lid.",
  params: [
    { name: "length", type: "number", unit: "mm", default: 120, min: 10, max: 800, description: "Inside length of the base." },
    { name: "width", type: "number", unit: "mm", default: 120, min: 10, max: 800, description: "Inside width of the base." },
    { name: "height", type: "number", unit: "mm", default: 60, min: 5, max: 400, description: "Inside height of the base." },
    { name: "lidDepth", type: "number", unit: "mm", default: 0, min: 0, max: 400, description: "Lid wall height. 0 = auto (about 40% of the height). Equal to height for a full-depth lid." },
    { name: "clearance", type: "number", unit: "mm", default: 0.5, min: 0, max: 5, description: "Play between the base and the lid on each side." }
  ],
  build(p, m) {
    const t = m.thickness;
    const L = num(p, "length"), W = num(p, "width"), H = num(p, "height"), c = num(p, "clearance");
    const a = L + t, bb = W + t, h = H + t;
    const hl = auto(p, "lidDepth", Math.max(12, h * 0.4));
    const al = a + 2 * t + 2 * c, bl = bb + 2 * t + 2 * c;
    const B = new PatternBuilder();
    const gB = Math.max(10, Math.min(20, h * 0.6, a * 0.3, bb * 0.3));
    const gL = Math.max(8, Math.min(20, hl * 0.6, al * 0.3, bl * 0.3));
    const s1 = B.step("Fold the base corner flaps");
    const s2 = B.step("Raise the base walls");
    const s3 = B.step("Fold the lid corner flaps");
    const s4 = B.step("Raise the lid walls");
    const s5 = B.step("Put the lid on");
    const base = tray({ b: B, piece: "base", prefix: "b-", x0: 0, y0: 0, a, bb, hFront: h, hBack: h, hSide: h, t, glueWidth: gB, stepFlaps: s1, stepWalls: s2, labels: { base: "Base bottom" } });
    const gap = 8;
    const lx = a + h + gap + hl + gL;
    const lid = tray({ b: B, piece: "lid", prefix: "l-", x0: lx, y0: (bb - bl) / 2, a: al, bb: bl, hFront: hl, hBack: hl, hSide: hl, t, glueWidth: gL, stepFlaps: s3, stepWalls: s4, labels: { base: "Lid top", front: "Lid front", back: "Lid back", left: "Lid left", right: "Lid right" } });
    B.pieces.push({ id: "base", label: "Base", root: "b-base" });
    B.pieces.push({
      id: "lid",
      label: "Lid",
      root: "l-base",
      poseStep: s5,
      pose: { axis: [1, 0, 0], pivot: [lid.cx, lid.cy, 0], angle: 180, translate: [base.cx - lid.cx, base.cy - lid.cy, -(h + t)], lift: 30, approach: [0, 0, -(hl + 25)] }
    });
    B.expect.base = { bbox: [a, bb, h], faces: 5 };
    B.expect.lid = { bbox: [al, bl, hl], faces: 5 };
    B.notes.push(`Base inside ${r1(L)} \xD7 ${r1(W)} \xD7 ${r1(H)} mm. Lid inside ${r1(al - t)} \xD7 ${r1(bl - t)} \xD7 ${r1(hl - t)} mm with ${c} mm play.`);
    return B.finish(`Box with lid ${r1(L)}\xD7${r1(W)}\xD7${r1(H)} mm`, "telescope", { ...p }, m, { front: "b-front", caption: `Inside ${r1(L)} \xD7 ${r1(W)} \xD7 ${r1(H)} mm` });
  }
};
var drawer = {
  id: "drawer",
  name: "Drawer box (matchbox)",
  summary: "A tray that slides inside a glued sleeve. Two pieces of board.",
  useFor: "Matchbox-style packaging, card decks, jewellery, chocolates, small kits, premium unboxing.",
  params: [
    { name: "length", type: "number", unit: "mm", default: 110, min: 15, max: 600, description: "Inside length of the tray (the sliding direction)." },
    { name: "width", type: "number", unit: "mm", default: 70, min: 10, max: 600, description: "Inside width of the tray." },
    { name: "height", type: "number", unit: "mm", default: 30, min: 5, max: 300, description: "Inside height of the tray." },
    { name: "clearance", type: "number", unit: "mm", default: 0.6, min: 0, max: 5, description: "Play between the tray and the sleeve on each side." },
    { name: "open", type: "number", unit: "%", default: 40, min: 0, max: 90, description: "How far the drawer is pulled out in the preview." }
  ],
  build(p, m) {
    const t = m.thickness;
    const L = num(p, "length"), W = num(p, "width"), H = num(p, "height"), c = num(p, "clearance");
    const a = W + t, bb = L + t, h = H + t;
    const B = new PatternBuilder();
    const gT = Math.max(10, Math.min(18, h * 0.6, a * 0.3));
    const s1 = B.step("Fold the tray corner flaps");
    const s2 = B.step("Raise the tray walls");
    const s3 = B.step("Fold the sleeve glue flap");
    const s4 = B.step("Fold the sleeve and glue it");
    const s5 = B.step("Slide the tray in");
    const tr = tray({ b: B, piece: "tray", prefix: "t-", x0: 0, y0: 0, a, bb, hFront: h, hBack: h, hSide: h, t, glueWidth: gT, stepFlaps: s1, stepWalls: s2, labels: { base: "Tray bottom", front: "Tray front", back: "Tray back", left: "Tray left", right: "Tray right" } });
    const ws = a + 2 * t + 2 * c, hs = h + 2 * t + 2 * c, ls = bb;
    const gS = Math.min(hs * 0.85, Math.max(10, Math.min(15, ws * 0.3)));
    const sx = a + h + 10 + gS + 8;
    const sl = tube({
      b: B,
      piece: "sleeve",
      prefix: "s",
      x0: sx,
      y0: 0,
      widths: [ws, hs, ws, hs],
      labels: ["Sleeve top", "Sleeve side", "Sleeve bottom", "Sleeve side"],
      height: ls,
      root: 2,
      angle: 90,
      glueWidth: gS,
      glueTaper: Math.min(gS * 0.5, 5),
      stepGlue: s3,
      stepWalls: s4
    });
    const scx = sl.xs[2] + ws / 2;
    const open = num(p, "open") / 100 * bb;
    B.pieces.push({ id: "tray", label: "Tray", root: "t-base" });
    B.pieces.push({
      id: "sleeve",
      label: "Sleeve",
      root: "s2",
      poseStep: s5,
      pose: { axis: [0, 0, 1], pivot: [scx, ls / 2, 0], angle: 0, translate: [tr.cx - scx, open, t + c], lift: hs + 20, approach: [0, bb + 15 - open, 0] }
    });
    B.expect.tray = { bbox: [a, bb, h], faces: 5 };
    B.expect.sleeve = { bbox: [ws, hs, ls], faces: 4 };
    B.notes.push(`Tray inside ${r1(W)} \xD7 ${r1(L)} \xD7 ${r1(H)} mm. Sleeve inside ${r1(ws - t)} \xD7 ${r1(hs - t)} mm, ${c} mm play.`);
    return B.finish(`Drawer box ${r1(L)}\xD7${r1(W)}\xD7${r1(H)} mm`, "drawer", { ...p }, m, { front: "t-front", caption: `Drawer inside ${r1(L)} \xD7 ${r1(W)} \xD7 ${r1(H)} mm` });
  }
};
var display = {
  id: "display",
  name: "Counter display",
  summary: "An open tray with a low front, sloped sides and a tall back with a rounded header for a logo.",
  useFor: "Point-of-sale displays, product stands on a counter, card or flyer holders, shelf-ready trays.",
  params: [
    { name: "length", type: "number", unit: "mm", default: 160, min: 30, max: 800, description: "Inside length (front width)." },
    { name: "width", type: "number", unit: "mm", default: 90, min: 20, max: 800, description: "Inside depth, front to back." },
    { name: "front", type: "number", unit: "mm", default: 40, min: 5, max: 400, description: "Front wall height." },
    { name: "back", type: "number", unit: "mm", default: 90, min: 10, max: 600, description: "Back wall height where the sides meet it." },
    { name: "header", type: "number", unit: "mm", default: 60, min: 0, max: 600, description: "Extra height of the back panel above the sides (the header for a logo)." }
  ],
  build(p, m) {
    const t = m.thickness;
    const L = num(p, "length"), W = num(p, "width"), hf = num(p, "front") + t, hb = num(p, "back") + t, hh = num(p, "header");
    const a = L + t, bb = W + t;
    const B = new PatternBuilder();
    const g = Math.max(10, Math.min(20, hf * 0.6, a * 0.25, bb * 0.3));
    const sF = B.step("Fold the corner flaps");
    const sW = B.step("Raise the walls and glue the corners");
    tray({ b: B, piece: "display", prefix: "", x0: 0, y0: 0, a, bb, hFront: hf, hBack: hb + hh, hSide: hb, slopedSides: true, t, glueWidth: g, stepFlaps: sF, stepWalls: sW, backRadius: hh > 0 ? Math.min(hh * 0.5, a * 0.15, 30) : 0, labels: { back: "Back and header" } });
    B.pieces.push({ id: "display", label: "Display", root: "base" });
    B.expect.display = { bbox: [a, bb, Math.max(hf, hb + hh)] };
    B.notes.push(`Inside ${r1(L)} \xD7 ${r1(W)} mm, front ${r1(hf - t)} mm, back ${r1(hb - t)} mm, header ${r1(hh)} mm.`);
    return B.finish(`Counter display ${r1(L)}\xD7${r1(W)} mm`, "display", { ...p }, m, { front: "front", caption: `Inside ${r1(L)} \xD7 ${r1(W)} mm, front ${r1(hf - t)} mm, back ${r1(hb - t)} mm` });
  }
};

// src/templates/prism.ts
var prism = {
  id: "prism",
  name: "Prism box (hexagon, octagon...)",
  summary: "A tube with 3 to 12 sides closed by a polygon lid with a tuck flap at each end.",
  useFor: "Hexagonal gift boxes, candle and tea tins replacements, eye-catching retail packaging, triangle boxes for chocolate bars.",
  params: [
    { name: "sides", type: "integer", default: 6, min: 3, max: 12, description: "Number of sides." },
    { name: "diameter", type: "number", unit: "mm", default: 70, min: 10, max: 600, description: "Inside width measured across two flat sides (for an odd number of sides: twice the inside apothem)." },
    { name: "height", type: "number", unit: "mm", default: 90, min: 10, max: 800, description: "Inside height." },
    { name: "tuck", type: "number", unit: "mm", default: 0, min: 0, max: 200, description: "Tuck flap depth. 0 = auto." }
  ],
  build(p, m) {
    const t = m.thickness;
    const n = num(p, "sides"), D = num(p, "diameter"), H = num(p, "height");
    const apo = (D + t) / 2;
    const s = 2 * apo * Math.tan(Math.PI / n);
    const h = H + t;
    const tk = auto(p, "tuck", Math.min((h - 2) / 2 * 0.9, Math.max(8, Math.min(25, s * 0.45, h * 0.3))));
    const g = Math.min(s * 0.85, Math.max(8, Math.min(15, s * 0.35)));
    const B = new PatternBuilder();
    const sGlue = B.step("Fold the glue flap in");
    const sWalls = B.step("Fold the walls and glue the tube");
    const sTuckBot = B.step("Bend the bottom tuck flap");
    const sLidBot = B.step("Close the bottom");
    const sTuckTop = B.step("Bend the top tuck flap");
    const sLidTop = B.step("Close the top");
    const sStand = B.step("Stand it up");
    const root = Math.floor(n / 2);
    const tb = tube({
      b: B,
      piece: "box",
      prefix: "w",
      x0: 0,
      y0: 0,
      widths: Array(n).fill(s),
      labels: Array.from({ length: n }, (_, i) => `Side ${i + 1}`),
      height: h,
      root,
      angle: 360 / n,
      glueWidth: g,
      glueTaper: Math.min(g * 0.5, 4, s * 0.2),
      stepGlue: sGlue,
      stepWalls: sWalls
    });
    const xr = tb.xs[root];
    const clear = Math.min(t * 1.5, s * 0.2);
    const lid = (id, top) => {
      const y = top ? h : 0;
      const A = [xr, y], Bp = [xr + s, y];
      const nn = top ? [0, 1] : [0, -1];
      const poly = regularOnEdge(A, Bp, nn, n);
      B.add({
        id,
        label: top ? "Top lid" : "Bottom lid",
        role: "lid",
        piece: "box",
        outline: poly.outline,
        parent: `w${root}`,
        hinge: { a: A, b: Bp },
        angle: 90,
        step: top ? sLidTop : sLidBot
      });
      const j = Math.floor(n / 2);
      const P2 = poly.outline[j], Q = poly.outline[(j + 1) % n];
      const mid = scale2(add2(P2, Q), 0.5);
      const out = norm2(sub2(mid, poly.center));
      const f2 = flap(P2, Q, out, tk, { insetA: clear, insetB: clear, taperA: Math.min(2, s * 0.05), taperB: Math.min(2, s * 0.05), radius: Math.min(tk * 0.4, 5) });
      B.add({
        id: `${id}-tuck`,
        label: top ? "Top tuck flap" : "Bottom tuck flap",
        role: "tuck",
        piece: "box",
        outline: f2.outline,
        parent: id,
        hinge: f2.hinge,
        angle: 90,
        step: top ? sTuckTop : sTuckBot,
        layer: 2
        // slides in over the glue flap when they meet
      });
    };
    lid("lidTop", true);
    lid("lidBot", false);
    B.pieces.push({
      id: "box",
      label: "Box",
      root: `w${root}`,
      poseStep: sStand,
      pose: { axis: [1, 0, 0], pivot: [xr + s / 2, 0, 0], angle: -90, translate: [0, 0, 0] }
    });
    B.notes.push(`${n} sides of ${r1(s)} mm, inside ${r1(D)} mm across flats, ${r1(H)} mm high. Tuck ${r1(tk)} mm.`);
    return B.finish(`${n}-sided prism box ${r1(D)}\xD7${r1(H)} mm`, "prism", { ...p }, m, { front: `w${root}`, caption: `${n} sides \xB7 ${r1(D)} mm across \xB7 ${r1(H)} mm high` });
  }
};

// src/templates/index.ts
var TEMPLATES = [reverseTuckEnd, straightTuckEnd, openTray, telescope, drawer, prism, display];
function getTemplate(id) {
  const t = TEMPLATES.find((x) => x.id === id);
  if (!t) throw new Error(`Unknown template "${id}". Available: ${TEMPLATES.map((x) => x.id).join(", ")}.`);
  return t;
}
var ParamError = class extends Error {
  constructor(errors) {
    super(errors.join(" "));
    this.errors = errors;
  }
  errors;
};
function buildFromTemplate(id, input = {}) {
  const t = getTemplate(id);
  const { values, errors } = resolveParams(t, input);
  if (errors.length) throw new ParamError(errors);
  const material = {
    name: "board",
    thickness: Number(values.thickness),
    finish: values.finish
  };
  return t.build(values, material);
}
function describeTemplates() {
  return TEMPLATES.map((t) => ({
    id: t.id,
    name: t.name,
    summary: t.summary,
    useFor: t.useFor,
    params: [...t.params, ...COMMON_PARAMS]
  }));
}

// src/fold.ts
var FOLDED = { fold: () => 1, pose: () => 0 };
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
  const pose = piece.pose;
  if (!pose || s <= 0) return IDENTITY;
  const tr = pose.translate;
  if (pose.approach) {
    const k = 0.6;
    const a = [tr[0] + pose.approach[0], tr[1] + pose.approach[1], tr[2] + pose.approach[2]];
    if (s < k) {
      const q2 = smooth(s / k);
      const rot3 = rotationAbout(pose.pivot, pose.axis, q2 * pose.angle * Math.PI / 180);
      const lift3 = (pose.lift ?? 0) * Math.sin(Math.PI * q2);
      return compose(translation([a[0] * q2, a[1] * q2, a[2] * q2 - lift3]), rot3);
    }
    const q = smooth((s - k) / (1 - k));
    const rot2 = rotationAbout(pose.pivot, pose.axis, pose.angle * Math.PI / 180);
    return compose(translation([a[0] + (tr[0] - a[0]) * q, a[1] + (tr[1] - a[1]) * q, a[2] + (tr[2] - a[2]) * q]), rot2);
  }
  const rot = rotationAbout(pose.pivot, pose.axis, s * pose.angle * Math.PI / 180);
  const lift2 = (pose.lift ?? 0) * Math.sin(Math.PI * s);
  return compose(translation([tr[0] * s, tr[1] * s, tr[2] * s - lift2]), rot);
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
    const pose = piece ? posePiece(piece, clamp01(state.pose(piece))) : IDENTITY;
    out.set(panel.id, compose(pose, local.get(panel.id)));
  }
  return out;
}
function printedNormal(t) {
  return applyRot(t, [0, 0, 1]);
}
var clamp01 = (x) => x < 0 ? 0 : x > 1 ? 1 : x;
function stepState(p, u, ease = (x) => x) {
  const prog = (step) => ease(clamp01(u - ((step ?? 1) - 1)));
  return {
    fold: (panel) => prog(panel.step),
    pose: (piece) => piece.pose ? prog(piece.poseStep ?? p.steps.length) : 0
  };
}

// src/lines.ts
var TOL = 1e-3;
function collinearOverlap(seg, other) {
  const d = sub2(seg.b, seg.a);
  const L2 = dot2(d, d);
  if (L2 < 1e-12) return null;
  const L = Math.sqrt(L2);
  const off1 = Math.abs(cross2(d, sub2(other.a, seg.a))) / L;
  const off2 = Math.abs(cross2(d, sub2(other.b, seg.a))) / L;
  if (off1 > TOL || off2 > TOL) return null;
  let t0 = dot2(sub2(other.a, seg.a), d) / L2;
  let t1 = dot2(sub2(other.b, seg.a), d) / L2;
  if (t0 > t1) [t0, t1] = [t1, t0];
  const lo = Math.max(0, t0), hi = Math.min(1, t1);
  return hi - lo > TOL / L ? [lo, hi] : null;
}
function subtract(seg, covers) {
  let intervals = [[0, 1]];
  for (const c of covers) {
    const ov = collinearOverlap(seg, c);
    if (!ov) continue;
    const next = [];
    for (const [s, e] of intervals) {
      if (ov[1] <= s || ov[0] >= e) {
        next.push([s, e]);
        continue;
      }
      if (ov[0] > s) next.push([s, ov[0]]);
      if (ov[1] < e) next.push([ov[1], e]);
    }
    intervals = next;
    if (!intervals.length) break;
  }
  const d = sub2(seg.b, seg.a);
  return intervals.filter(([s, e]) => (e - s) * Math.hypot(d[0], d[1]) > 0.01).map(([s, e]) => ({ a: add2(seg.a, scale2(d, s)), b: add2(seg.a, scale2(d, e)) }));
}
function creases(p) {
  const out = [];
  for (const x of p.panels) {
    if (!x.hinge || !x.parent) continue;
    for (const s of x.hinge.segments ?? [x.hinge]) out.push({ a: s.a, b: s.b, panel: x.id, angle: x.angle ?? 0 });
  }
  for (const l of p.links ?? []) out.push({ a: l.a, b: l.b, panel: l.panel, angle: l.angle });
  return out;
}
function cutSegments(p, piece) {
  const panels = p.panels.filter((x) => !piece || x.piece === piece);
  const ids = new Set(panels.map((x) => x.id));
  const hinges = creases(p).filter((c) => ids.has(c.panel));
  const out = [];
  for (const panel of panels) {
    for (const o of [panel.outline, ...panel.holes ?? []]) {
      for (let i = 0; i < o.length; i++) {
        const seg = { a: o[i], b: o[(i + 1) % o.length] };
        for (const s of subtract(seg, hinges)) out.push(...subtract(s, out));
      }
    }
  }
  return out;
}
var key = (p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`;
function chain(segs) {
  const unused = new Set(segs.map((_, i) => i));
  const byPoint = /* @__PURE__ */ new Map();
  segs.forEach((s, i) => {
    for (const p of [s.a, s.b]) {
      const k = key(p);
      if (!byPoint.has(k)) byPoint.set(k, []);
      byPoint.get(k).push(i);
    }
  });
  const lines = [];
  while (unused.size) {
    const first = unused.values().next().value;
    unused.delete(first);
    const line = [segs[first].a, segs[first].b];
    for (const dir of [1, -1]) {
      for (; ; ) {
        const end = dir === 1 ? line[line.length - 1] : line[0];
        const next = (byPoint.get(key(end)) ?? []).find((i) => unused.has(i));
        if (next === void 0) break;
        unused.delete(next);
        const s = segs[next];
        const other = dist2(s.a, end) < 0.02 ? s.b : s.a;
        if (dir === 1) line.push(other);
        else line.unshift(other);
      }
    }
    lines.push(line);
  }
  return lines;
}
function totalLength(segs) {
  return segs.reduce((s, x) => s + dist2(x.a, x.b), 0);
}

// src/closure.ts
var TUCK_MIN = 8;
function basis(n) {
  const ref = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  const u = norm3(cross3(n, ref));
  return [u, cross3(n, u)];
}
var proj = (pts, o, u, v) => pts.map((q) => {
  const d = sub3(q, o);
  return [dot3(d, u), dot3(d, v)];
});
var lift = (c, o, u, v) => add3(o, add3(scale3(u, c[0]), scale3(v, c[1])));
function unapply(m, q) {
  const d = sub3(q, m.t), r = m.r;
  return [r[0] * d[0] + r[3] * d[1] + r[6] * d[2], r[1] * d[0] + r[4] * d[1] + r[7] * d[2], r[2] * d[0] + r[5] * d[1] + r[8] * d[2]];
}
function extent(polys, dir) {
  let lo = Infinity, hi = -Infinity;
  for (const poly of polys) for (const q of poly) {
    const s = q[0] * dir[0] + q[1] * dir[1];
    lo = Math.min(lo, s);
    hi = Math.max(hi, s);
  }
  return hi > lo ? hi - lo : 0;
}
function hingeDepth(panel) {
  if (!panel.hinge) return 0;
  const { a, b } = panel.hinge;
  const ux = b[0] - a[0], uy = b[1] - a[1], l = Math.hypot(ux, uy) || 1;
  return Math.max(...panel.outline.map((q) => Math.abs((ux * (q[1] - a[1]) - uy * (q[0] - a[0])) / l)));
}
function checkClosure(p, T, tol) {
  const issues = [];
  const t = p.material.thickness;
  const byId = new Map(p.panels.map((x) => [x.id, x]));
  const label = (id) => byId.get(id)?.label ?? id;
  const children = /* @__PURE__ */ new Map();
  for (const x of p.panels) if (x.parent) children.set(x.parent, [...children.get(x.parent) ?? [], x.id]);
  const subtree = (id) => {
    const out = /* @__PURE__ */ new Set([id]);
    const stack = [id];
    while (stack.length) for (const c of children.get(stack.pop()) ?? []) if (!out.has(c)) {
      out.add(c);
      stack.push(c);
    }
    return out;
  };
  const geo = new Map(p.panels.map((x) => {
    const m = T.get(x.id);
    return [x.id, { panel: x, m, pts: x.outline.map((q) => applyAffine(m, to3(q))), normal: printedNormal(m) }];
  }));
  const glued = new Set(p.glue.flatMap((g) => [`${g.flap}|${g.target}`, `${g.target}|${g.flap}`]));
  const contacts = [];
  const list2 = [...geo.values()];
  for (let i = 0; i < list2.length; i++) {
    for (let j = 0; j < list2.length; j++) {
      if (i === j) continue;
      const X = list2[i], D = list2[j];
      if ((X.panel.layer ?? 0) === (D.panel.layer ?? 0)) continue;
      if (glued.has(`${X.panel.id}|${D.panel.id}`)) continue;
      if (len3(cross3(X.normal, D.normal)) > 1e-3) continue;
      if (Math.abs(dot3(sub3(X.pts[0], D.pts[0]), D.normal)) > 0.1) continue;
      const [u, v] = basis(D.normal);
      const o = D.pts[0];
      const polys = intersection(proj(X.pts, o, u, v), proj(D.pts, o, u, v)).filter((q) => area2(q) > 0.05);
      const a = polys.reduce((s, q) => s + area2(q), 0);
      if (a < 1) continue;
      contacts.push({ x: X.panel.id, d: D.panel.id, polys, area: a, o, u, v });
    }
  }
  const holds = /* @__PURE__ */ new Map();
  const deps = /* @__PURE__ */ new Map();
  for (const P2 of p.panels) {
    if (!P2.parent) {
      holds.set(P2.id, { panel: P2.id, held: true, how: "root" });
      continue;
    }
    const ang = Math.abs(P2.angle ?? 0);
    if (ang < 1) {
      holds.set(P2.id, { panel: P2.id, held: true, how: "flat" });
      continue;
    }
    const S = subtree(P2.id);
    const g = p.glue.find((x) => S.has(x.flap) !== S.has(x.target));
    if (g) {
      holds.set(P2.id, { panel: P2.id, held: true, how: "glue", via: S.has(g.flap) ? g.flap : g.target, by: S.has(g.flap) ? g.target : g.flap });
      continue;
    }
    const mine = contacts.filter((c) => S.has(c.x) && !S.has(c.d));
    if (!mine.length) continue;
    const delta = Math.min(2, ang / 2);
    const opened = transforms(p, { fold: (x) => x.id === P2.id ? 1 - delta / ang : 1, pose: () => 1 });
    const blocking = [];
    for (const c of mine) {
      const X = geo.get(c.x), D = geo.get(c.d);
      let best = -Infinity;
      for (const poly of c.polys) for (const pt of [...poly, centroid(poly)]) {
        const q = lift(pt, c.o, c.u, c.v);
        const mv = sub3(applyAffine(opened.get(c.x), unapply(X.m, q)), q);
        const s = dot3(mv, D.normal);
        const toward = (X.panel.layer ?? 0) > (D.panel.layer ?? 0) ? s : -s;
        const l = len3(mv);
        if (l > 1e-6) best = Math.max(best, toward > 1e-3 && toward > 0.01 * l ? toward : -1);
      }
      if (best > 0) blocking.push({ d: c.d, via: c.x, c });
    }
    if (blocking.length) deps.set(P2.id, blocking);
  }
  const isHeld = (id) => holds.get(id)?.held === true;
  const settle = () => {
    let changed = true;
    while (changed) {
      changed = false;
      for (const [id, ds] of deps) {
        if (isHeld(id)) continue;
        const ok = ds.filter((x) => isHeld(x.d)).sort((a, b) => b.c.area - a.c.area)[0];
        if (ok) {
          holds.set(id, { panel: id, held: true, how: ok.via === id ? "under" : "tuck", by: ok.d, via: ok.via });
          changed = true;
        }
      }
    }
  };
  settle();
  const loose = p.panels.filter((x) => !isHeld(x.id));
  const looseSet = new Set(loose.map((x) => x.id));
  const ancestorLoose = (x) => {
    let q = x.parent;
    while (q) {
      if (looseSet.has(q)) return true;
      q = byId.get(q)?.parent;
    }
    return false;
  };
  for (const P2 of loose) {
    holds.set(P2.id, { panel: P2.id, held: false });
    if (ancestorLoose(P2)) continue;
    if (deps.get(P2.id)?.some((x) => looseSet.has(x.d))) continue;
    const S = subtree(P2.id);
    const tuck = [...S].map((id) => byId.get(id)).find((x) => x.role === "tuck");
    const name = P2.label;
    if ((P2.role === "lid" || P2.role === "base") && tuck) {
      issues.push({
        severity: "error",
        code: "TUCK_NOT_ENGAGED",
        panels: [P2.id, tuck.id],
        message: `${tuck.label} does not slide inside a wall once closed, so nothing holds ${name} shut.`,
        fix: `Put the tuck flap on the edge of ${name} opposite its fold, folded 90\xB0 so it goes down along the inside of a wall, one layer further in than that wall (layer 1, or 2 over glued flaps).`
      });
    } else if (P2.role === "lid") {
      issues.push({
        severity: "error",
        code: "LID_NOT_HELD",
        panels: [P2.id],
        message: `Nothing holds ${name} shut: board springs back, so it will open on its own.`,
        fix: `Add a tuck flap on its free edge that slides inside a wall (${tuckSize(P2)} mm deep, a little narrower than the edge), glue it shut with a flap, or close it under another panel.`
      });
    } else if (P2.role === "base") {
      issues.push({
        severity: "error",
        code: "BASE_NOT_HELD",
        panels: [P2.id],
        message: `Nothing holds ${name} shut: it will drop open under the weight of what is inside.`,
        fix: "Glue it with a flap (glued crash-lock bottoms hold this way, the strongest), or give it a tuck flap that slides inside a wall and dust flaps under it, for light contents."
      });
    } else if (P2.role === "wall" || P2.role === "header") {
      issues.push({
        severity: "error",
        code: "WALL_NOT_HELD",
        panels: [P2.id],
        message: `${name} is not attached to the rest of the box once folded: nothing stops it falling open.`,
        fix: `Glue it: add a glue flap on ${P2.parent ? "the wall next to it" : "a neighbour"} that sticks to it (glueTo), or one on ${name} that sticks to its neighbour.`
      });
    } else {
      issues.push({
        severity: "warning",
        code: "FLAP_NOT_HELD",
        panels: [P2.id],
        message: `${name} is not held once folded: it will spring back${P2.role === "dust" ? " and push the lid up" : ""}.`,
        fix: P2.role === "glue" ? `Say which panel it is glued to (glueTo).` : P2.role === "dust" ? "Close a lid over it, or glue it." : "Glue it, tuck it under another panel, or leave it out."
      });
    }
  }
  for (const h of holds.values()) {
    if (h.how !== "tuck" || !h.via || !h.by) continue;
    const P2 = byId.get(h.panel), X = byId.get(h.via);
    if (P2.role !== "lid" && P2.role !== "base") continue;
    const c = deps.get(h.panel).find((x) => x.via === h.via && x.d === h.by).c;
    const G = geo.get(X.id);
    if (!X.hinge) continue;
    const ha = applyAffine(G.m, to3(X.hinge.a)), hb = applyAffine(G.m, to3(X.hinge.b));
    const h3 = norm3(sub3(hb, ha));
    const along = [dot3(h3, c.u), dot3(h3, c.v)];
    const n = geo.get(h.by).normal;
    const d3 = norm3(cross3(n, h3));
    const across = [dot3(d3, c.u), dot3(d3, c.v)];
    const depth = extent(c.polys, across);
    h.depth = Math.round(depth * 10) / 10;
    const wall = byId.get(h.by);
    const wallWidth = extent([proj(geo.get(h.by).pts, c.o, c.u, c.v)], along);
    const width = extent(c.polys, along);
    const shortAlready = X.role === "tuck" && hingeDepth(X) < 7;
    if (depth < TUCK_MIN - 0.05 && !shortAlready) {
      issues.push({
        severity: "warning",
        code: "TUCK_SHALLOW",
        panels: [X.id],
        value: depth,
        message: `${X.label} goes only ${depth.toFixed(1)} mm into ${wall.label}, too little to keep ${P2.label} shut when the box is handled.`,
        fix: `Make it ${tuckSize(P2)} mm deep.`
      });
    }
    if (wallWidth > 0 && width < 0.6 * wallWidth) {
      issues.push({
        severity: "warning",
        code: "TUCK_NARROW",
        panels: [X.id],
        value: width,
        message: `${X.label} covers only ${Math.round(100 * width / wallWidth)}% of the width of ${wall.label}: ${P2.label} will twist and its corners lift.`,
        fix: `Make it nearly as wide as the edge it hangs from, leaving ${Math.max(0.5, Math.round(t * 15) / 10)} mm at each end.`
      });
    }
  }
  const caps = [];
  for (const piece of p.pieces) {
    const root = byId.get(piece.root);
    if (!piece.pose || !root || root.role !== "base") continue;
    const axis = geo.get(root.id).normal;
    const walls = p.panels.filter((x) => x.piece === piece.id && x.role === "wall");
    const others2 = p.panels.filter((x) => x.piece !== piece.id && x.role === "wall");
    let best = Infinity, gap = 0, found = 0, baseH = 0;
    for (const w of walls) {
      const W = geo.get(w.id);
      const [u, v] = basis(W.normal);
      const ax = [dot3(axis, u), dot3(axis, v)];
      let wallBest = 0, wallGap = 0;
      for (const o of others2) {
        const O = geo.get(o.id);
        if (len3(cross3(W.normal, O.normal)) > 1e-3) continue;
        const dist = Math.abs(dot3(sub3(O.pts[0], W.pts[0]), W.normal));
        if (dist < 0.05 || dist > t + 10 + tol) continue;
        const polys = intersection(proj(W.pts, W.pts[0], u, v), proj(O.pts, W.pts[0], u, v)).filter((q) => area2(q) > 0.05);
        if (!polys.length) continue;
        const dpt = extent(polys, ax);
        if (dpt > wallBest) {
          wallBest = dpt;
          wallGap = dist - t;
          baseH = Math.max(baseH, extent([proj(O.pts, W.pts[0], u, v)], ax));
        }
      }
      if (wallBest > 0) {
        found++;
        if (wallBest < best) {
          best = wallBest;
          gap = wallGap;
        } else gap = Math.max(gap, wallGap);
      }
    }
    if (!walls.length) continue;
    if (!found) {
      issues.push({
        severity: "error",
        code: "LID_NOT_ON_BASE",
        panels: walls.map((x) => x.id),
        message: `${piece.label} does not fit over the walls of the base once put on.`,
        fix: "Make the lid one board thickness plus a little play (0.3 to 1 mm) bigger than the base on each side."
      });
      continue;
    }
    const need = Math.min(baseH, Math.max(10, 0.2 * baseH));
    if (best < need - 0.05) {
      issues.push({
        severity: "warning",
        code: "LID_SHALLOW",
        panels: walls.map((x) => x.id),
        value: best,
        message: `${piece.label} goes only ${best.toFixed(1)} mm over the base: it will slide off when the box is tilted.`,
        fix: `Make the lid walls at least ${Math.ceil(need)} mm deep.`
      });
    }
    if (gap > 2) {
      issues.push({
        severity: "warning",
        code: "LID_LOOSE",
        panels: walls.map((x) => x.id),
        value: gap,
        message: `${piece.label} has ${gap.toFixed(1)} mm of play on each side: it will rattle and fall off easily.`,
        fix: "Leave 0.3 to 1 mm of play between the lid and the base."
      });
    }
    caps.push(`${piece.label} goes ${Math.round(best)} mm over the base`);
  }
  const all = [...holds.values()];
  const closures = all.filter((h) => {
    const x = byId.get(h.panel);
    return h.held && (x.role === "lid" || x.role === "base") && h.how !== "root";
  });
  const parts = closures.map((h) => {
    const x = byId.get(h.panel);
    if (h.how === "tuck") return `${x.label}: ${label(h.via).toLowerCase()} ${(h.depth ?? 0) >= 10 ? Math.round(h.depth ?? 0) : h.depth} mm inside ${label(h.by)}`;
    if (h.how === "glue") return `${x.label}: glued`;
    return `${x.label}: under ${label(h.by)}`;
  });
  parts.push(...caps);
  const others = all.filter((h) => h.held && h.how !== "root" && h.how !== "flat" && !closures.includes(h)).length;
  const looseFlaps = all.filter((h) => !h.held).length;
  const detail = [
    ...parts,
    others ? `${others} other fold${others === 1 ? "" : "s"} held by glue or by the panel over ${others === 1 ? "it" : "them"}` : "",
    looseFlaps ? `${looseFlaps} loose flap${looseFlaps === 1 ? "" : "s"}` : ""
  ].filter(Boolean).join("; ") || "nothing to hold";
  return { issues, holds: all, detail };
}
function tuckSize(lid) {
  return Math.round(Math.max(10, Math.min(25, hingeDepth(lid) / 3)));
}

// src/validate.ts
var SHEETS = {
  A4: [210, 297],
  A3: [297, 420],
  A2: [420, 594],
  letter: [215.9, 279.4],
  tabloid: [279.4, 431.8],
  "cricut-12x12": [304.8, 304.8],
  "cricut-12x24": [304.8, 609.6],
  "silhouette-12x12": [304.8, 304.8]
};
function basis2(n) {
  const ref = Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
  const u = norm3(cross3(n, ref));
  return [u, cross3(n, u)];
}
function project(pts, o, u, v) {
  return pts.map((p) => {
    const d = sub3(p, o);
    return [dot3(d, u), dot3(d, v)];
  });
}
function distPointSegment3(p, a, b) {
  const ab = sub3(b, a);
  const l2 = dot3(ab, ab);
  if (l2 < 1e-12) return dist3(p, a);
  const t = Math.max(0, Math.min(1, dot3(sub3(p, a), ab) / l2));
  return dist3(p, add3(a, scale3(ab, t)));
}
function segHitsTri(p, q, a, b, c) {
  const d = sub3(q, p);
  const e1 = sub3(b, a), e2 = sub3(c, a);
  const h = cross3(d, e2);
  const det = dot3(e1, h);
  if (Math.abs(det) < 1e-9) return false;
  const f2 = 1 / det;
  const s = sub3(p, a);
  const uu = f2 * dot3(s, h);
  if (uu < 1e-6 || uu > 1 - 1e-6) return false;
  const qq = cross3(s, e1);
  const vv = f2 * dot3(d, qq);
  if (vv < 1e-6 || uu + vv > 1 - 1e-6) return false;
  const t = f2 * dot3(e2, qq);
  return t > 1e-6 && t < 1 - 1e-6;
}
function trisIntersect(A, B) {
  for (let i = 0; i < 3; i++) if (segHitsTri(A[i], A[(i + 1) % 3], B[0], B[1], B[2])) return true;
  for (let i = 0; i < 3; i++) if (segHitsTri(B[i], B[(i + 1) % 3], A[0], A[1], A[2])) return true;
  return false;
}
function hingeDepth2(panel) {
  if (!panel.hinge) return Infinity;
  const { a, b } = panel.hinge;
  const u = norm2(sub2(b, a));
  return Math.max(...panel.outline.map((p) => Math.abs(cross2(u, sub2(p, a)))));
}
function minWidth(poly) {
  let best = Infinity;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    if (dist2(a, b) < 1) continue;
    const u = norm2(sub2(b, a));
    const w = Math.max(...poly.map((p) => Math.abs(cross2(u, sub2(p, a)))));
    best = Math.min(best, w);
  }
  return best;
}
function validate(p, opts = {}) {
  const tol = opts.tolerance ?? Math.max(0.3, p.material.thickness * 0.75);
  const issues = [];
  const checks = [];
  const add = (i) => issues.push(i);
  const check = (name2, before, detail) => {
    const errs = issues.slice(before).filter((x) => x.severity === "error").length;
    checks.push({ name: name2, passed: errs === 0, detail: errs ? `${errs} problem${errs > 1 ? "s" : ""}` : detail() });
  };
  const byId = new Map(p.panels.map((x) => [x.id, x]));
  const name = (id) => byId.get(id)?.label ?? id;
  const t = p.material.thickness;
  let n0 = issues.length;
  const ids = /* @__PURE__ */ new Set();
  for (const panel of p.panels) {
    if (ids.has(panel.id)) add({ severity: "error", code: "DUPLICATE_ID", message: `Two panels are called "${panel.id}".`, panels: [panel.id] });
    ids.add(panel.id);
    if (panel.outline.length < 3 || area2(panel.outline) < 1) add({ severity: "error", code: "PANEL_DEGENERATE", message: `${panel.label} has no area.`, panels: [panel.id] });
    else if (!isSimple(panel.outline)) add({ severity: "error", code: "PANEL_SELF_INTERSECTS", message: `${panel.label}'s outline crosses itself.`, panels: [panel.id], fix: "List the outline points in order around the panel." });
    if (panel.parent && !panel.hinge) add({ severity: "error", code: "HINGE_MISSING", message: `${panel.label} folds from ${name(panel.parent)} but has no fold line.`, panels: [panel.id] });
    if (panel.angle !== void 0 && Math.abs(panel.angle) > 180) add({ severity: "error", code: "ANGLE_RANGE", message: `${panel.label} folds by ${panel.angle}\xB0; a fold is between -180\xB0 and 180\xB0.`, panels: [panel.id] });
    if (panel.parent && byId.get(panel.parent) && byId.get(panel.parent).piece !== panel.piece) add({ severity: "error", code: "PIECE_MISMATCH", message: `${panel.label} folds from a panel of another piece.`, panels: [panel.id, panel.parent] });
  }
  for (const piece of p.pieces) {
    const roots = p.panels.filter((x) => x.piece === piece.id && !x.parent);
    if (roots.length !== 1) add({ severity: "error", code: "PIECE_ROOTS", message: `Piece "${piece.label}" has ${roots.length} panels that fold from nothing; it needs exactly one (its root). Separate parts of the same board must be joined by a fold.`, panels: roots.map((x) => x.id) });
    else if (roots[0].id !== piece.root) add({ severity: "warning", code: "PIECE_ROOT_NAME", message: `Piece "${piece.label}" says its root is "${piece.root}" but the panel without a parent is "${roots[0].id}".` });
  }
  for (const panel of p.panels) if (!p.pieces.some((x) => x.id === panel.piece)) add({ severity: "error", code: "UNKNOWN_PIECE", message: `${panel.label} belongs to unknown piece "${panel.piece}".`, panels: [panel.id] });
  try {
    topoOrder(p);
  } catch (e) {
    add({ severity: "error", code: "FOLD_TREE", message: e.message });
  }
  check("Pattern structure", n0, () => `${p.panels.length} panels in ${p.pieces.length} piece${p.pieces.length > 1 ? "s" : ""}`);
  if (issues.some((x) => x.severity === "error")) return finish();
  n0 = issues.length;
  for (const panel of p.panels) {
    if (!panel.hinge || !panel.parent) continue;
    const parent = byId.get(panel.parent);
    const { a, b } = panel.hinge;
    if (dist2(a, b) < 1) add({ severity: "error", code: "HINGE_SHORT", message: `The fold between ${panel.label} and ${parent.label} is shorter than 1 mm.`, panels: [panel.id] });
    if (!segmentOnBoundary(panel.outline, a, b, 0.01)) add({ severity: "error", code: "HINGE_NOT_ON_PANEL", message: `The fold line of ${panel.label} is not along one of its edges.`, panels: [panel.id], fix: "Make the hinge segment one edge of the panel outline." });
    if (!segmentOnBoundary(parent.outline, a, b, 0.01)) add({ severity: "error", code: "HINGE_NOT_ON_PARENT", message: `${panel.label} folds along a line that is not an edge of ${parent.label}.`, panels: [panel.id, parent.id], fix: "The two panels must touch along the fold line." });
  }
  check("Fold lines on panel edges", n0, () => `${p.panels.filter((x) => x.parent).length} folds`);
  n0 = issues.length;
  const flatBoxes = p.panels.map((x) => bbox2(x.outline));
  for (let i = 0; i < p.panels.length; i++) {
    for (let j = i + 1; j < p.panels.length; j++) {
      const A = flatBoxes[i], B = flatBoxes[j];
      if (A.maxX <= B.minX || B.maxX <= A.minX || A.maxY <= B.minY || B.maxY <= A.minY) continue;
      const ov = intersectionArea(p.panels[i].outline, p.panels[j].outline);
      if (ov > 0.5) add({ severity: "error", code: "FLAT_OVERLAP", message: `${p.panels[i].label} and ${p.panels[j].label} overlap by ${ov.toFixed(1)} mm\xB2 on the flat sheet, so they cannot be cut from one board.`, panels: [p.panels[i].id, p.panels[j].id], value: ov, fix: "Shrink or taper one of them, or move the flap to another edge." });
    }
  }
  check("No overlap on the flat sheet", n0, () => "every panel has its own board");
  const all = p.panels.flatMap((x) => x.outline);
  const sb = bbox2(all);
  const sheetW = sb.w, sheetH = sb.h;
  if (opts.sheet) {
    const s = Array.isArray(opts.sheet) ? opts.sheet : SHEETS[opts.sheet];
    if (!s) add({ severity: "warning", code: "UNKNOWN_SHEET", message: `Unknown sheet "${opts.sheet}". Known: ${Object.keys(SHEETS).join(", ")}.` });
    else {
      n0 = issues.length;
      const m = 5;
      const fits = (w, h) => w + 2 * m <= s[0] && h + 2 * m <= s[1] || w + 2 * m <= s[1] && h + 2 * m <= s[0];
      if (!fits(sheetW, sheetH)) {
        const piecesFit = p.pieces.every((pc) => {
          const bb = bbox2(p.panels.filter((x) => x.piece === pc.id).flatMap((x) => x.outline));
          return fits(bb.w, bb.h);
        });
        add({
          severity: piecesFit && p.pieces.length > 1 ? "warning" : "error",
          code: "SHEET_TOO_SMALL",
          message: `The layout is ${sheetW.toFixed(0)} \xD7 ${sheetH.toFixed(0)} mm and does not fit on ${Array.isArray(opts.sheet) ? "the sheet" : opts.sheet} (${s[0]} \xD7 ${s[1]} mm) with a 5 mm margin.` + (piecesFit && p.pieces.length > 1 ? " Each piece fits on its own sheet." : ""),
          value: Math.max(sheetW, sheetH),
          fix: piecesFit && p.pieces.length > 1 ? "Cut each piece on its own sheet." : "Use a bigger sheet or make the box smaller."
        });
      }
      check(`Fits the ${Array.isArray(opts.sheet) ? "sheet" : opts.sheet} sheet`, n0, () => `${sheetW.toFixed(0)} \xD7 ${sheetH.toFixed(0)} mm`);
    }
  }
  for (const panel of p.panels) {
    const d = hingeDepth2(panel);
    if (panel.role === "glue" && d < 8) add({ severity: "warning", code: "GLUE_FLAP_NARROW", message: `${panel.label} is only ${d.toFixed(1)} mm wide; glue flaps under 8 mm tend to peel.`, panels: [panel.id], value: d });
    if (panel.role === "tuck" && d < 7) add({ severity: "warning", code: "TUCK_SHORT", message: `${panel.label} is only ${d.toFixed(1)} mm deep and may not hold the lid shut.`, panels: [panel.id], value: d });
    const w = minWidth(panel.outline);
    if (w < Math.max(3, 4 * t)) add({ severity: "warning", code: "FEATURE_TOO_SMALL", message: `${panel.label} is only ${w.toFixed(1)} mm across, too thin to cut and fold cleanly in ${t} mm board.`, panels: [panel.id], value: w });
  }
  let T, L;
  try {
    T = transforms(p, ASSEMBLED);
    L = transforms(p, FOLDED);
  } catch (e) {
    add({ severity: "error", code: "FOLD_FAILED", message: e.message });
    return finish();
  }
  const mk = (panel, m) => {
    const pts = panel.outline.map((q) => applyAffine(m, to3(q)));
    const normal = printedNormal(m);
    const idx = triangulate(panel.outline);
    const tris = [];
    for (let k = 0; k < idx.length; k += 3) tris.push([pts[idx[k]], pts[idx[k + 1]], pts[idx[k + 2]]]);
    const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    for (const q of pts) for (let c = 0; c < 3; c++) {
      min[c] = Math.min(min[c], q[c]);
      max[c] = Math.max(max[c], q[c]);
    }
    return { panel, pts, normal, tris, min, max };
  };
  const F = new Map(p.panels.map((x) => [x.id, mk(x, T.get(x.id))]));
  const FL = new Map(p.panels.map((x) => [x.id, mk(x, L.get(x.id))]));
  const edgeOf = (id, a, b, M = T) => [applyAffine(M.get(id), to3(a)), applyAffine(M.get(id), to3(b))];
  n0 = issues.length;
  for (const s of p.seams) {
    if (!byId.has(s.a.panel) || !byId.has(s.b.panel)) {
      add({ severity: "error", code: "SEAM_UNKNOWN_PANEL", message: `Seam "${s.label}" refers to an unknown panel.` });
      continue;
    }
    const [a1, a2] = edgeOf(s.a.panel, s.a.a, s.a.b);
    const [b1, b2] = edgeOf(s.b.panel, s.b.a, s.b.b);
    const gap = Math.min(Math.max(dist3(a1, b1), dist3(a2, b2)), Math.max(dist3(a1, b2), dist3(a2, b1)));
    if (gap > tol) add({ severity: "error", code: "SEAM_GAP", message: `${s.label}: ${name(s.a.panel)} and ${name(s.b.panel)} miss each other by ${gap.toFixed(1)} mm once folded.`, panels: [s.a.panel, s.b.panel], value: gap, fix: "Check panel widths and fold angles: around a tube the fold angles must add up to 360\xB0." });
  }
  check("Edges meet once folded", n0, () => `${p.seams.length} seam${p.seams.length === 1 ? "" : "s"} closed`);
  n0 = issues.length;
  let glueArea = 0;
  const gluePairs = /* @__PURE__ */ new Set();
  for (const g of p.glue) {
    gluePairs.add(`${g.flap}|${g.target}`);
    gluePairs.add(`${g.target}|${g.flap}`);
    const A = F.get(g.flap), B = F.get(g.target);
    if (!A || !B) {
      add({ severity: "error", code: "GLUE_UNKNOWN_PANEL", message: `A glue joint refers to an unknown panel (${g.flap} \u2192 ${g.target}).` });
      continue;
    }
    const par = len3(cross3(A.normal, B.normal));
    const off = Math.max(...A.pts.map((q) => Math.abs(dot3(sub3(q, B.pts[0]), B.normal))));
    if (par > 0.02 || off > tol) {
      add({ severity: "error", code: "GLUE_NOT_FLAT", message: `${A.panel.label} does not lie flat against ${B.panel.label} once folded (${off.toFixed(1)} mm off).`, panels: [g.flap, g.target], value: off, fix: "Check which panel the flap is glued to and the fold angles on the way." });
      continue;
    }
    const [u, v] = basis2(B.normal);
    const pa = project(A.pts, B.pts[0], u, v), pb = project(B.pts, B.pts[0], u, v);
    const outside = differenceArea(pa, pb), total = area2(pa);
    const ov = total - outside;
    glueArea += ov;
    if (outside > Math.max(1, total * 0.03)) add({ severity: "error", code: "GLUE_OVERHANG", message: `${(100 * outside / total).toFixed(0)}% of ${A.panel.label} sticks out past ${B.panel.label}.`, panels: [g.flap, g.target], value: outside, fix: "Make the flap narrower or shorter, or taper its ends." });
  }
  check("Glue flaps land on their panel", n0, () => `${p.glue.length} joint${p.glue.length === 1 ? "" : "s"}, ${(glueArea / 100).toFixed(1)} cm\xB2 of glue`);
  n0 = issues.length;
  const walls = p.panels.filter((x) => x.role === "wall");
  for (const lid of p.panels.filter((x) => x.role === "lid")) {
    const f2 = F.get(lid.id);
    for (let i = 0; i < lid.outline.length; i++) {
      const a = lid.outline[i], b = lid.outline[(i + 1) % lid.outline.length];
      if (lid.hinge && distPointSegment(a, lid.hinge.a, lid.hinge.b) < 0.01 && distPointSegment(b, lid.hinge.a, lid.hinge.b) < 0.01) continue;
      const [A, B] = edgeOf(lid.id, a, b);
      let best = Infinity;
      for (const w of walls.filter((x) => x.piece === lid.piece)) {
        const wp = F.get(w.id).pts;
        for (let k = 0; k < wp.length; k++) {
          const P2 = wp[k], Q = wp[(k + 1) % wp.length];
          best = Math.min(best, Math.max(distPointSegment3(A, P2, Q), distPointSegment3(B, P2, Q)));
        }
      }
      if (best > tol) add({ severity: "error", code: "LID_GAP", message: `An edge of ${lid.label} is ${best.toFixed(1)} mm away from the top of the walls once closed.`, panels: [lid.id], value: best, fix: "The lid must have the same size and shape as the opening of the walls." });
    }
  }
  check("Lids fit the opening", n0, () => {
    const n = p.panels.filter((x) => x.role === "lid").length;
    return `${n} lid${n === 1 ? "" : "s"} checked`;
  });
  n0 = issues.length;
  const shrink = Math.min(0.2, t * 0.5);
  const insetTris = /* @__PURE__ */ new Map();
  const trisFor = (f2) => {
    if (!insetTris.has(f2.panel.id)) {
      const ins = inset(f2.panel.outline, shrink);
      const m = T.get(f2.panel.id);
      const pts = ins.map((q) => applyAffine(m, to3(q)));
      const idx = ins.length >= 3 ? triangulate(ins) : [];
      const tris = [];
      for (let k = 0; k < idx.length; k += 3) tris.push([pts[idx[k]], pts[idx[k + 1]], pts[idx[k + 2]]]);
      insetTris.set(f2.panel.id, tris);
    }
    return insetTris.get(f2.panel.id);
  };
  let stacked = 0;
  const list2 = [...F.values()];
  for (let i = 0; i < list2.length; i++) {
    for (let j = i + 1; j < list2.length; j++) {
      const A = list2[i], B = list2[j];
      if (A.panel.parent === B.panel.id || B.panel.parent === A.panel.id) continue;
      let sep = false;
      for (let c = 0; c < 3; c++) if (A.max[c] < B.min[c] - 0.01 || B.max[c] < A.min[c] - 0.01) sep = true;
      if (sep) continue;
      const parallel = len3(cross3(A.normal, B.normal)) < 1e-3;
      if (parallel) {
        const off = Math.abs(dot3(sub3(B.pts[0], A.pts[0]), A.normal));
        if (off > 0.05) continue;
        const [u, v] = basis2(A.normal);
        const ov = intersectionArea(project(A.pts, A.pts[0], u, v), project(B.pts, A.pts[0], u, v));
        if (ov < 1) continue;
        if (gluePairs.has(`${A.panel.id}|${B.panel.id}`)) continue;
        if ((A.panel.layer ?? 0) === (B.panel.layer ?? 0)) {
          add({ severity: "error", code: "OVERLAP_SAME_LAYER", message: `${A.panel.label} and ${B.panel.label} end up in the same place (${ov.toFixed(0)} mm\xB2 overlap) without one going under the other.`, panels: [A.panel.id, B.panel.id], value: ov, fix: (() => {
            const later = (B.panel.step ?? 0) >= (A.panel.step ?? 0) ? B.panel : A.panel;
            return `Make them shorter so they do not overlap, or put ${later.label} (it folds in last) further inside: layer ${(later.layer ?? 0) + 1}.`;
          })() });
        } else stacked++;
        continue;
      }
      let hit = false;
      for (const ta of trisFor(A)) {
        for (const tb of trisFor(B)) if (trisIntersect(ta, tb)) {
          hit = true;
          break;
        }
        if (hit) break;
      }
      if (hit) add({ severity: "error", code: "COLLISION", message: `${A.panel.label} goes through ${B.panel.label} once folded.`, panels: [A.panel.id, B.panel.id], fix: collisionHint(A.panel, B.panel) });
    }
  }
  check("Nothing goes through anything", n0, () => `${stacked} stacked pair${stacked === 1 ? "" : "s"} in the right order`);
  if (p.kind !== "card") {
    n0 = issues.length;
    const closure = checkClosure(p, T, tol);
    issues.push(...closure.issues);
    check("Stays shut once closed", n0, () => closure.detail);
  }
  n0 = issues.length;
  const pieceMeasures = [];
  for (const piece of p.pieces) {
    const inPiece = [...FL.values()].filter((x) => x.panel.piece === piece.id);
    const structural = inPiece.filter((x) => STRUCTURAL.has(x.panel.role));
    const fs = structural.length ? structural : inPiece;
    const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    for (const f2 of fs) for (let c = 0; c < 3; c++) {
      min[c] = Math.min(min[c], f2.min[c]);
      max[c] = Math.max(max[c], f2.max[c]);
    }
    for (const f2 of inPiece) {
      if (STRUCTURAL.has(f2.panel.role)) continue;
      let out = 0;
      for (const q of f2.pts) for (let c = 0; c < 3; c++) out = Math.max(out, min[c] - q[c], q[c] - max[c]);
      if (out > tol) {
        const what = f2.panel.role === "tuck" ? "TUCK_TOO_LONG" : f2.panel.role === "glue" ? "GLUE_FLAP_TOO_BIG" : "FLAP_STICKS_OUT";
        add({ severity: "error", code: what, message: `${f2.panel.label} sticks ${out.toFixed(1)} mm out of the box once folded.`, panels: [f2.panel.id], value: out, fix: `Make it at least ${Math.ceil(out + 1)} mm shorter.` });
      }
    }
    const size = [0, 1, 2].map((c) => max[c] - min[c]);
    let closed = 0;
    for (let c = 0; c < 3; c++) {
      for (const side of [min[c], max[c]]) {
        const onFace = fs.filter((f2) => f2.pts.every((q) => Math.abs(q[c] - side) < 0.05));
        if (!onFace.length) continue;
        const dims2 = [0, 1, 2].filter((k) => k !== c);
        const polys = onFace.map((f2) => f2.pts.map((q) => [q[dims2[0]], q[dims2[1]]]));
        const faceArea = size[dims2[0]] * size[dims2[1]];
        if (faceArea > 0 && unionArea(polys) >= faceArea * 0.97) closed++;
      }
    }
    const ord = (x) => x.map((v) => Math.round(v * 10) / 10);
    pieceMeasures.push({ piece: piece.id, label: piece.label, size: ord(size), outside: ord(size.map((v) => v + t)), inside: ord(size.map((v) => v - t)), facesClosed: closed });
    const exp = p.expect?.[piece.id];
    if (exp?.bbox) {
      const got = [...size].sort((a, b) => a - b), want = [...exp.bbox].sort((a, b) => a - b);
      const worst = Math.max(...got.map((g, k) => Math.abs(g - want[k])));
      if (worst > Math.max(tol, 5e-3 * want[2])) add({ severity: "error", code: "SIZE_MISMATCH", message: `${piece.label} folds to ${got.map((x) => x.toFixed(1)).join(" \xD7 ")} mm instead of ${want.map((x) => x.toFixed(1)).join(" \xD7 ")} mm.`, value: worst });
    }
    if (exp?.faces !== void 0 && closed < exp.faces) add({ severity: "error", code: "NOT_CLOSED", message: `${piece.label} has ${closed} closed side${closed === 1 ? "" : "s"} out of the ${exp.faces} it should have: there is a gap.`, value: closed, fix: "A lid or wall is smaller than the side it should cover." });
  }
  check("Folded size and closed sides", n0, () => pieceMeasures.map((m) => {
    const e = p.expect?.[m.piece];
    const what = e?.bbox || e?.faces !== void 0 ? "" : " (no size or closed sides given, so only measured)";
    return `${m.label}: ${m.inside.join(" \xD7 ")} mm inside${e?.faces !== void 0 ? `, ${m.facesClosed} closed sides` : ""}${what}`;
  }).join("; "));
  return finish();
  function finish() {
    const cut = cutSegments(p);
    const errors = issues.filter((x) => x.severity === "error").length;
    const warnings = issues.filter((x) => x.severity === "warning").length;
    const ok = errors === 0;
    const allPts = p.panels.flatMap((x) => x.outline);
    const bb = allPts.length ? bbox2(allPts) : { w: 0, h: 0 };
    return {
      ok,
      summary: ok ? `Folds correctly: ${checks.length} checks passed${warnings ? `, ${warnings} warning${warnings > 1 ? "s" : ""}` : ""}.` : `${errors} problem${errors > 1 ? "s" : ""} found${warnings ? ` and ${warnings} warning${warnings > 1 ? "s" : ""}` : ""}. Fix them and check again.`,
      checks,
      issues,
      measurements: {
        sheet: { width: round(bb.w), height: round(bb.h) },
        boardArea: round(p.panels.reduce((s, x) => s + area2(x.outline), 0)),
        cutLength: round(totalLength(cut)),
        creaseLength: round(totalLength(creases(p))),
        glueArea: round(glueAreaSafe()),
        panels: p.panels.length,
        pieces: pieceMeasuresSafe()
      }
    };
  }
  function glueAreaSafe() {
    try {
      return glueArea;
    } catch {
      return 0;
    }
  }
  function pieceMeasuresSafe() {
    try {
      return pieceMeasures;
    } catch {
      return [];
    }
  }
}
var round = (x) => Math.round(x * 10) / 10;
var STRUCTURAL = /* @__PURE__ */ new Set(["wall", "base", "lid", "header"]);
function collisionHint(a, b) {
  const roles = [a.role, b.role];
  if (roles.includes("tuck")) return "The tuck flap is probably too long for the box height: make it shorter.";
  if (roles.includes("dust")) return "Dust flaps are probably too deep or too wide: make them smaller or taper their ends.";
  if (roles.includes("glue")) return "Taper the glue flap ends so they clear the neighbouring flaps.";
  return "Check the fold angles and panel sizes.";
}

// src/files.ts
import { mkdirSync, writeFileSync, readFileSync as readFileSync2 } from "node:fs";
import { join as join2, resolve } from "node:path";

// src/export/svg.ts
var STYLES = {
  print: { cut: "#111111", crease: "#2563eb", reverse: "#dc2626", width: 0.3, dash: "3 2", rdash: "5 1.5 1 1.5" },
  cricut: { cut: "#000000", crease: "#2563eb", reverse: "#2563eb", width: 0.25, dash: "", rdash: "" },
  laser: { cut: "#ff0000", crease: "#0000ff", reverse: "#0000ff", width: 0.01, dash: "", rdash: "" }
};
var f = (x) => (Math.round(x * 1e3) / 1e3).toString();
var esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function toSvg(p, opts = {}) {
  const profile = opts.profile ?? "print";
  const st = STYLES[profile];
  const m = opts.margin ?? 10;
  const pts = p.panels.flatMap((x) => x.outline);
  const bb = bbox2(pts);
  const legend = profile === "print" ? 16 : 0;
  const W = bb.w + 2 * m, H = bb.h + 2 * m + legend;
  const X = (x) => x - bb.minX + m;
  const Y = (y) => bb.maxY - y + m;
  const pt = (q) => `${f(X(q[0]))},${f(Y(q[1]))}`;
  const path = (line) => {
    const closed = line.length > 2 && Math.hypot(line[0][0] - line[line.length - 1][0], line[0][1] - line[line.length - 1][1]) < 0.02;
    const body = (closed ? line.slice(0, -1) : line).map((q, i) => `${i ? "L" : "M"}${pt(q)}`).join("");
    return body + (closed ? "Z" : "");
  };
  const out = [];
  out.push(`<?xml version="1.0" encoding="UTF-8"?>`);
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="${f(W)}mm" height="${f(H)}mm" viewBox="0 0 ${f(W)} ${f(H)}">`);
  out.push(`<title>${esc(p.name)}</title>`);
  out.push(`<desc>Made with fold-engine. Units: millimetres. ${p.kind === "card" ? "Card" : "Board"} ${p.material.thickness} mm. Cut on the solid lines, fold on the dashed lines.</desc>`);
  if (profile === "print") {
    out.push(`<defs><pattern id="glue" width="2.5" height="2.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="2.5" stroke="#9ca3af" stroke-width="0.35"/></pattern></defs>`);
    out.push(`<g id="glue-areas" inkscape:groupmode="layer" inkscape:label="Glue">`);
    for (const panel of p.panels.filter((x) => x.role === "glue")) out.push(`<path d="${path([...panel.outline, panel.outline[0]])}" fill="url(#glue)" stroke="none"/>`);
    out.push(`</g>`);
  }
  const pieces = p.pieces.map((x) => x.id);
  out.push(`<g id="cut" inkscape:groupmode="layer" inkscape:label="Cut" fill="none" stroke="${st.cut}" stroke-width="${st.width}" stroke-linejoin="round" stroke-linecap="round">`);
  for (const piece of pieces) for (const line of chain(cutSegments(p, piece))) out.push(`<path d="${path(line)}"/>`);
  out.push(`</g>`);
  const cr = creases(p);
  const card = p.kind === "card";
  const main = card ? cr.filter((x) => x.angle < 0) : cr.filter((x) => x.angle >= 0);
  const rev = card ? cr.filter((x) => x.angle >= 0) : cr.filter((x) => x.angle < 0);
  out.push(`<g id="crease" inkscape:groupmode="layer" inkscape:label="${card ? "Valley fold (score)" : "Fold (score)"}" fill="none" stroke="${st.crease}" stroke-width="${st.width}"${st.dash ? ` stroke-dasharray="${st.dash}"` : ""}>`);
  for (const c of main) out.push(`<path d="M${pt(c.a)}L${pt(c.b)}"/>`);
  out.push(`</g>`);
  if (rev.length) {
    out.push(`<g id="crease-reverse" inkscape:groupmode="layer" inkscape:label="${card ? "Mountain fold (score)" : "Reverse fold"}" fill="none" stroke="${st.reverse}" stroke-width="${st.width}"${st.rdash ? ` stroke-dasharray="${st.rdash}"` : ""}>`);
    for (const c of rev) out.push(`<path d="M${pt(c.a)}L${pt(c.b)}"/>`);
    out.push(`</g>`);
  }
  if (card && profile === "print") {
    out.push(`<g id="glue-marks" inkscape:groupmode="layer" inkscape:label="Glue tab positions" fill="none" stroke="#9ca3af" stroke-width="0.25" stroke-dasharray="1 1">`);
    for (const m2 of p.marks ?? []) out.push(`<path d="${path([...m2.outline, m2.outline[0]])}"/>`);
    out.push(`</g>`);
    out.push(`<g id="labels" inkscape:groupmode="layer" inkscape:label="Labels" font-family="Helvetica, Arial, sans-serif" fill="#6b7280" text-anchor="middle">`);
    for (const piece of p.pieces.filter((x) => x.id !== "card")) {
      const pts2 = p.panels.filter((x) => x.piece === piece.id).flatMap((x) => x.outline);
      if (!pts2.length) continue;
      const b = bbox2(pts2);
      out.push(`<text x="${f(X(b.minX + b.w / 2))}" y="${f(Y(b.minY) + 4.5)}" font-size="2.8">${esc(piece.label)} \xB7 glue the tabs on the marks</text>`);
    }
    for (const panel of p.panels.filter((x) => x.role === "glue")) {
      const c = centroid(panel.outline);
      out.push(`<text x="${f(X(c[0]))}" y="${f(Y(c[1]) + 0.8)}" font-size="2.2">glue</text>`);
    }
    const ly = H - legend + 6;
    out.push(`<text x="${f(m)}" y="${f(ly)}" font-size="3.2" text-anchor="start" fill="#111111">${esc(p.name)}</text>`);
    out.push(`<g font-size="2.6" text-anchor="start">`);
    out.push(`<line x1="${f(m)}" y1="${f(ly + 5)}" x2="${f(m + 8)}" y2="${f(ly + 5)}" stroke="${st.cut}" stroke-width="0.3"/><text x="${f(m + 10)}" y="${f(ly + 5.9)}">cut</text>`);
    out.push(`<line x1="${f(m + 20)}" y1="${f(ly + 5)}" x2="${f(m + 28)}" y2="${f(ly + 5)}" stroke="${st.crease}" stroke-width="0.3" stroke-dasharray="${st.dash}"/><text x="${f(m + 30)}" y="${f(ly + 5.9)}">valley fold</text>`);
    out.push(`<line x1="${f(m + 52)}" y1="${f(ly + 5)}" x2="${f(m + 60)}" y2="${f(ly + 5)}" stroke="${st.reverse}" stroke-width="0.3" stroke-dasharray="${st.rdash}"/><text x="${f(m + 62)}" y="${f(ly + 5.9)}">mountain fold (seen from the printed side)</text>`);
    out.push(`<text x="${f(m + 126)}" y="${f(ly + 5.9)}">${bb.w.toFixed(0)} \xD7 ${bb.h.toFixed(0)} mm \xB7 ${p.material.thickness} mm card</text>`);
    out.push(`</g></g>`);
  }
  if (profile === "print" && !card) {
    out.push(`<g id="labels" inkscape:groupmode="layer" inkscape:label="Labels" font-family="Helvetica, Arial, sans-serif" fill="#6b7280" text-anchor="middle">`);
    for (const panel of p.panels) {
      const a = area2(panel.outline);
      if (a < 250) continue;
      const c = centroid(panel.outline);
      const size = Math.max(2, Math.min(4, Math.sqrt(a) / 9));
      const label = panel.role === "glue" ? "glue" : panel.label;
      out.push(`<text x="${f(X(c[0]))}" y="${f(Y(c[1]) + size * 0.35)}" font-size="${f(size)}">${esc(label)}</text>`);
    }
    const ly = H - legend + 6;
    out.push(`<text x="${f(m)}" y="${f(ly)}" font-size="3.2" text-anchor="start" fill="#111111">${esc(p.name)}</text>`);
    out.push(`<g font-size="2.6" text-anchor="start">`);
    out.push(`<line x1="${f(m)}" y1="${f(ly + 5)}" x2="${f(m + 8)}" y2="${f(ly + 5)}" stroke="${st.cut}" stroke-width="0.3"/><text x="${f(m + 10)}" y="${f(ly + 5.9)}">cut</text>`);
    out.push(`<line x1="${f(m + 22)}" y1="${f(ly + 5)}" x2="${f(m + 30)}" y2="${f(ly + 5)}" stroke="${st.crease}" stroke-width="0.3" stroke-dasharray="${st.dash}"/><text x="${f(m + 32)}" y="${f(ly + 5.9)}">fold away from you (printed side up)</text>`);
    out.push(`<rect x="${f(m + 92)}" y="${f(ly + 3.5)}" width="8" height="3" fill="url(#glue)"/><text x="${f(m + 102)}" y="${f(ly + 5.9)}">glue</text>`);
    out.push(`<text x="${f(m + 116)}" y="${f(ly + 5.9)}">${bb.w.toFixed(0)} \xD7 ${bb.h.toFixed(0)} mm \xB7 board ${p.material.thickness} mm</text>`);
    out.push(`</g></g>`);
  }
  out.push(`</svg>`);
  return out.join("\n");
}

// src/export/dxf.ts
function toDxf(p) {
  const o = [];
  const g = (code, v) => o.push(code, typeof v === "number" ? (Math.round(v * 1e4) / 1e4).toString() : v);
  g(0, "SECTION");
  g(2, "HEADER");
  g(9, "$ACADVER");
  g(1, "AC1009");
  g(9, "$INSUNITS");
  g(70, 4);
  g(0, "ENDSEC");
  g(0, "SECTION");
  g(2, "TABLES");
  g(0, "TABLE");
  g(2, "LAYER");
  g(70, 3);
  for (const [name, color] of [["CUT", 1], ["CREASE", 5], ["REVERSE_CREASE", 3]]) {
    g(0, "LAYER");
    g(2, name);
    g(70, 0);
    g(62, color);
    g(6, "CONTINUOUS");
  }
  g(0, "ENDTAB");
  g(0, "ENDSEC");
  g(0, "SECTION");
  g(2, "ENTITIES");
  const line = (layer, a, b) => {
    g(0, "LINE");
    g(8, layer);
    g(10, a[0]);
    g(20, a[1]);
    g(30, 0);
    g(11, b[0]);
    g(21, b[1]);
    g(31, 0);
  };
  for (const s of cutSegments(p)) line("CUT", s.a, s.b);
  for (const c of creases(p)) line(c.angle < 0 ? "REVERSE_CREASE" : "CREASE", c.a, c.b);
  g(0, "ENDSEC");
  g(0, "EOF");
  return o.join("\n") + "\n";
}

// src/export/preview.ts
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
var here = dirname(fileURLToPath(import.meta.url));
var THREE_VERSION = "0.188.0";
function viewerTags(viewerModule, name = "viewer") {
  if (viewerModule) return moduleTags(viewerModule);
  for (const p of [join(here, `${name}.js`), join(here, `../${name}.js`), join(here, `../../dist/${name}.js`)]) {
    if (existsSync(p)) return `<script>${readFileSync(p, "utf8").replace(/<\/script/gi, "<\\/script")}</script>`;
  }
  for (const p of [join(here, `${name}.esm.js`), join(here, `../server/${name}.esm.js`), join(here, `../../server/${name}.esm.js`)]) {
    if (existsSync(p)) return moduleTags(readFileSync(p, "utf8"));
  }
  throw new Error("The 3D viewer is missing. Run `npm run build` first.");
}
function moduleTags(code) {
  const cdn = `https://cdn.jsdelivr.net/npm/three@${THREE_VERSION}`;
  const map = { imports: { three: `${cdn}/build/three.module.js`, "three/examples/jsm/": `${cdn}/examples/jsm/` } };
  return `<script type="importmap">${JSON.stringify(map)}</script>
<script type="module">${code.replace(/<\/script/gi, "<\\/script")}</script>`;
}
var esc2 = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
var safeJson = (v) => JSON.stringify(v).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
function slugify(s) {
  return s.replace(/×/g, "x").toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_]+/g, "-").replace(/-+/g, "-").slice(0, 60) || "pattern";
}
function toPreviewHtml(p, report, opts = {}) {
  const piece = report.measurements.pieces[0];
  const inside2 = p.view?.caption ?? (piece ? `Inside ${piece.inside.map((v) => Math.round(v)).join(" \xD7 ")} mm` : "");
  const sub = [inside2, `${p.material.thickness} mm ${p.material.finish} board`, `${p.panels.length} panels`, p.pieces.length > 1 ? `${p.pieces.length} pieces` : ""].filter(Boolean).join("  \xB7  ");
  const payload = { pattern: p, report, svg: toSvg(p, { profile: "print" }), dxf: toDxf(p), slug: slugify(p.name) };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc2(p.name)}</title>
<style>
:root { --ink: #1c1a17; --muted: #7a736a; --line: rgba(28,26,23,.10); --card: rgba(255,253,250,.82); --ok: #2f7d4f; --bad: #b4322a; --warn: #a86a12; }
* { box-sizing: border-box; }
html, body { margin: 0; height: 100%; overflow: hidden; }
body { font-family: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: var(--ink);
  background: radial-gradient(120% 90% at 50% 30%, #fbf9f5 0%, #f1ece4 55%, #e7e0d5 100%); -webkit-font-smoothing: antialiased; font-feature-settings: "tnum" 1, "cv11" 1; }
#stage { position: fixed; inset: 0; }
#stage canvas { display: block; outline: none; }
header { position: fixed; top: 32px; left: 40px; pointer-events: none; max-width: 52vw; }
.eyebrow { font-size: 11px; letter-spacing: .16em; text-transform: uppercase; color: var(--muted); font-weight: 600; }
h1 { margin: 10px 0 8px; font-size: 30px; line-height: 1.1; letter-spacing: -.025em; font-weight: 650; }
.sub { font-size: 13.5px; color: var(--muted); white-space: pre; }
.top-right { position: fixed; top: 30px; right: 36px; display: flex; gap: 10px; align-items: flex-start; }
button { font: inherit; color: inherit; cursor: pointer; }
.pill { display: inline-flex; align-items: center; gap: 9px; height: 36px; padding: 0 16px; border-radius: 999px; border: 1px solid var(--line);
  background: var(--card); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); font-size: 13px; font-weight: 550; box-shadow: 0 1px 2px rgba(0,0,0,.04); }
.pill:hover { background: #fff; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--ok); box-shadow: 0 0 0 3px rgba(47,125,79,.15); }
#badge.bad .dot { background: var(--bad); box-shadow: 0 0 0 3px rgba(180,50,42,.15); }
#checks-pop { position: fixed; top: 76px; right: 36px; width: 380px; max-height: 60vh; overflow: auto; padding: 8px 6px; border-radius: 16px; border: 1px solid var(--line);
  background: rgba(255,253,250,.94); backdrop-filter: blur(16px); box-shadow: 0 18px 50px -20px rgba(40,30,20,.35); opacity: 0; transform: translateY(-6px); pointer-events: none; transition: .18s ease; }
body.show-checks #checks-pop { opacity: 1; transform: none; pointer-events: auto; }
#checks { list-style: none; margin: 0; padding: 0; }
#checks li { display: grid; grid-template-columns: 22px 1fr; gap: 2px 6px; padding: 8px 12px; font-size: 13px; border-radius: 10px; }
#checks li .mark { grid-row: span 2; font-size: 12px; line-height: 19px; color: var(--ok); font-weight: 700; }
#checks li.fail .mark { color: var(--bad); } #checks li.warn .mark { color: var(--warn); }
#checks li .cn { font-weight: 550; } #checks li .cd { color: var(--muted); font-size: 12px; }
.dock { position: fixed; left: 50%; bottom: 30px; transform: translateX(-50%); width: min(720px, calc(100vw - 48px)); display: grid; grid-template-columns: 44px 1fr auto; gap: 18px; align-items: center;
  padding: 14px 16px 14px 14px; border-radius: 22px; border: 1px solid var(--line); background: var(--card); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-shadow: 0 20px 60px -28px rgba(40,30,20,.45); }
#play { width: 44px; height: 44px; border-radius: 50%; border: 0; background: var(--ink); color: #fff; display: grid; place-items: center; transition: transform .12s; }
#play:active { transform: scale(.95); }
#play svg { width: 16px; height: 16px; } #play .i-pause { display: none; } #play.on .i-play { display: none; } #play.on .i-pause { display: block; }
.meta { display: flex; align-items: baseline; gap: 10px; margin: 0 0 9px; min-width: 0; }
#step-count { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); font-weight: 650; flex: none; }
#step-label { font-size: 14.5px; font-weight: 550; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.track { position: relative; height: 18px; }
#ticks span { position: absolute; top: 7px; width: 1px; height: 4px; background: rgba(28,26,23,.22); }
#scrub { -webkit-appearance: none; appearance: none; position: absolute; inset: 0; width: 100%; margin: 0; background: transparent; --p: 0%; }
#scrub::-webkit-slider-runnable-track { height: 4px; border-radius: 4px; background: linear-gradient(90deg, var(--ink) var(--p), rgba(28,26,23,.12) var(--p)); }
#scrub::-moz-range-track { height: 4px; border-radius: 4px; background: rgba(28,26,23,.12); }
#scrub::-moz-range-progress { height: 4px; border-radius: 4px; background: var(--ink); }
#scrub::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; margin-top: -6px; border-radius: 50%; background: #fff; border: 1.5px solid var(--ink); box-shadow: 0 1px 4px rgba(0,0,0,.18); }
#scrub::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: #fff; border: 1.5px solid var(--ink); }
.seg { display: flex; gap: 4px; padding: 3px; border-radius: 12px; background: rgba(28,26,23,.06); }
.seg button { border: 0; background: transparent; padding: 7px 11px; border-radius: 9px; font-size: 12.5px; font-weight: 550; color: var(--muted); }
.seg button:hover { background: #fff; color: var(--ink); }
#dieline { position: fixed; top: 0; right: 0; bottom: 0; width: min(640px, 92vw); background: #fffdfa; border-left: 1px solid var(--line); box-shadow: -30px 0 80px -40px rgba(40,30,20,.4);
  transform: translateX(102%); transition: transform .28s cubic-bezier(.2,.8,.2,1); display: flex; flex-direction: column; }
body.show-dieline #dieline { transform: none; }
.dl-head { display: flex; align-items: center; justify-content: space-between; padding: 26px 28px 12px; }
.dl-head h2 { margin: 0; font-size: 18px; letter-spacing: -.01em; font-weight: 650; }
.dl-head p { margin: 4px 0 0; color: var(--muted); font-size: 12.5px; }
#dieline-close { border: 0; background: rgba(28,26,23,.06); width: 32px; height: 32px; border-radius: 50%; font-size: 16px; }
#dieline-art { flex: 1; min-height: 0; padding: 8px 28px; display: flex; align-items: center; justify-content: center; overflow: auto; }
#dieline-art svg { width: 100%; height: auto; max-height: 100%; }
.dl-foot { display: flex; gap: 10px; padding: 16px 28px 28px; border-top: 1px solid var(--line); }
.dl-foot button { flex: 1; height: 42px; border-radius: 12px; border: 1px solid var(--line); background: #fff; font-weight: 600; font-size: 13.5px; }
.dl-foot button.primary { background: var(--ink); color: #fff; border-color: var(--ink); }
.hint { position: fixed; left: 40px; bottom: 40px; font-size: 12px; color: var(--muted); }
.hint .steps-only, body.mode-steps .hint .play-only { display: none; } body.mode-steps .hint .steps-only { display: inline; }
.mode { background: var(--card); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border: 1px solid var(--line); border-radius: 999px; padding: 3px; height: 36px; }
.mode button { border-radius: 999px; padding: 0 13px; height: 28px; }
.mode button.on { background: var(--ink); color: #fff; }
.mode button.on:hover { background: var(--ink); color: #fff; }
body.mode-steps .dock { display: none; }
#guide { display: none; position: fixed; left: 50%; bottom: 30px; transform: translateX(-50%); width: min(560px, calc(100vw - 32px)); padding: 18px 20px 16px; border-radius: 22px;
  border: 1px solid var(--line); background: var(--card); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-shadow: 0 20px 60px -28px rgba(40,30,20,.45); }
body.mode-steps #guide { display: block; }
.g-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
#g-count { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); font-weight: 650; }
#g-replay { border: 0; background: transparent; color: var(--muted); font-size: 12.5px; font-weight: 550; padding: 4px 2px; }
#g-replay:hover { color: var(--ink); }
#g-title { margin: 8px 0 6px; font-size: 19px; line-height: 1.25; letter-spacing: -.015em; font-weight: 650; }
#g-actions { margin: 0; padding: 0; list-style: none; font-size: 14px; line-height: 1.5; color: #3d3833; min-height: 42px; }
#g-actions li + li { margin-top: 3px; } #g-actions:empty { min-height: 0; }
.g-foot { display: flex; align-items: center; gap: 14px; margin-top: 14px; }
#g-dots { flex: 1; display: flex; gap: 4px; min-width: 0; }
#g-dots button { flex: 1; height: 18px; border: 0; padding: 0; background: transparent; position: relative; min-width: 6px; }
#g-dots button::after { content: ""; position: absolute; left: 0; right: 0; top: 7px; height: 4px; border-radius: 4px; background: rgba(28,26,23,.12); transition: background .2s; }
#g-dots button.done::after { background: rgba(28,26,23,.55); }
#g-dots button.now::after { background: #1a94cf; }
.g-nav { display: flex; gap: 8px; flex: none; }
.g-nav button { height: 38px; border-radius: 12px; border: 1px solid var(--line); background: #fff; font-weight: 600; font-size: 13.5px; padding: 0 16px; }
.g-nav button:disabled { opacity: .4; cursor: default; }
#g-next { background: var(--ink); color: #fff; border-color: var(--ink); min-width: 84px; }
@media (max-width: 700px) { header { left: 20px; top: 20px; max-width: 70vw; } h1 { font-size: 22px; } .top-right { right: 16px; top: 18px; } .hint { display: none; } .sub { white-space: normal; }
  #guide { bottom: 12px; padding: 14px 16px 12px; border-radius: 18px; } #g-title { font-size: 17px; } #g-actions { font-size: 13.5px; } }
@media (max-width: 560px) { .top-right { left: 16px; right: 16px; top: 112px; gap: 6px; justify-content: space-between; }
  .pill, .mode button { font-size: 12.5px; white-space: nowrap; } .pill { padding: 0 12px; } .mode button { padding: 0 10px; }
  #badge-text { display: none; } #badge::after { content: "Checks"; } }
</style>
</head>
<body>
<div id="stage"></div>
<header>
  <div class="eyebrow">Fold engine \xB7 ${esc2(p.template ?? "custom pattern")}</div>
  <h1>${esc2(p.name)}</h1>
  <div class="sub">${esc2(sub)}</div>
</header>
<div class="top-right">
  <div class="seg mode" role="group" aria-label="View"><button id="mode-play" class="on" aria-pressed="true">Animation</button><button id="mode-steps" aria-pressed="false">Step by step</button></div>
  <button id="badge" class="pill"><span class="dot"></span><span id="badge-text"></span></button>
  <button id="dieline-btn" class="pill">Dieline</button>
</div>
<div id="checks-pop"><ul id="checks"></ul></div>
<div class="dock">
  <button id="play" aria-label="Play"><svg class="i-play" viewBox="0 0 16 16"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor"/></svg><svg class="i-pause" viewBox="0 0 16 16"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor"/></svg></button>
  <div><div class="meta"><span id="step-count"></span><span id="step-label"></span></div><div class="track"><div id="ticks"></div><input id="scrub" type="range" min="0" step="0.001" value="0"></div></div>
  <div class="seg"><button id="to-flat">Flat</button><button id="to-folded">Folded</button></div>
</div>
<div id="guide" aria-live="polite">
  <div class="g-top"><span id="g-count"></span><button id="g-replay">Replay step</button></div>
  <div id="g-title"></div>
  <ul id="g-actions"></ul>
  <div class="g-foot"><div id="g-dots"></div><div class="g-nav"><button id="g-prev">Back</button><button id="g-next">Next</button></div></div>
</div>
<div class="hint"><span class="play-only">Drag to orbit \xB7 scroll to zoom \xB7 space to play</span><span class="steps-only">Drag to orbit \xB7 \u2190 \u2192 to change step</span></div>
<aside id="dieline">
  <div class="dl-head"><div><h2>Dieline</h2><p>${esc2(`${report.measurements.sheet.width} \xD7 ${report.measurements.sheet.height} mm \xB7 cut ${Math.round(report.measurements.cutLength)} mm \xB7 fold ${Math.round(report.measurements.creaseLength)} mm`)}</p></div><button id="dieline-close" aria-label="Close">\u2715</button></div>
  <div id="dieline-art"></div>
  <div class="dl-foot"><button id="dl-svg" class="primary">Download SVG</button><button id="dl-dxf">Download DXF</button></div>
</aside>
<script>window.__FOLD__ = ${safeJson(payload)};</script>
${viewerTags(opts.viewerModule)}
</body>
</html>`;
}

// src/files.ts
var ALL_FORMATS = ["svg", "cricut", "laser", "dxf", "json", "preview"];
function writePattern(p, report, outDir, formats = ["svg", "dxf", "json", "preview"], baseName) {
  const dir = resolve(outDir);
  mkdirSync(dir, { recursive: true });
  const base = baseName ? slugify(baseName) : slugify(p.name);
  const files = {};
  const put = (key2, name, data) => {
    const f2 = join2(dir, name);
    writeFileSync(f2, data);
    files[key2] = f2;
  };
  for (const fmt2 of formats) {
    if (fmt2 === "svg") put("svg", `${base}.svg`, toSvg(p, { profile: "print" }));
    else if (fmt2 === "cricut" || fmt2 === "laser") put(fmt2, `${base}.${fmt2}.svg`, toSvg(p, { profile: fmt2 }));
    else if (fmt2 === "dxf") put("dxf", `${base}.dxf`, toDxf(p));
    else if (fmt2 === "json") put("json", `${base}.json`, JSON.stringify(p, null, 2));
    else if (fmt2 === "preview") put("preview", `${base}.preview.html`, toPreviewHtml(p, report));
  }
  return files;
}
function loadPattern(path) {
  const p = JSON.parse(readFileSync2(path, "utf8"));
  return asPattern(p);
}
function asPattern(x) {
  if (!x || typeof x !== "object") throw new Error("A pattern must be a JSON object.");
  if (!Array.isArray(x.panels) || !x.panels.length) throw new Error("A pattern needs a non-empty `panels` array.");
  const p = {
    format: PATTERN_FORMAT,
    name: String(x.name ?? "Custom pattern"),
    template: x.template,
    params: x.params,
    units: "mm",
    material: { name: x.material?.name ?? "board", thickness: Number(x.material?.thickness ?? 0.4), finish: x.material?.finish ?? "kraft" },
    panels: x.panels.map((q, i) => {
      if (!Array.isArray(q.outline)) throw new Error(`Panel ${q.id ?? i} needs an \`outline\` array of [x, y] points.`);
      return { role: "wall", piece: "main", label: q.id ?? `Panel ${i + 1}`, ...q };
    }),
    seams: x.seams ?? [],
    glue: x.glue ?? [],
    pieces: x.pieces ?? [],
    steps: x.steps ?? [],
    expect: x.expect,
    view: x.view
  };
  if (!p.pieces.length) {
    const ids = [...new Set(p.panels.map((q) => q.piece))];
    p.pieces = ids.map((id) => ({ id, label: id, root: p.panels.find((q) => q.piece === id && !q.parent)?.id ?? "" }));
  }
  if (!p.steps.length) {
    const max = Math.max(1, ...p.panels.map((q) => q.step ?? 1));
    p.steps = Array.from({ length: max }, (_, i) => ({ n: i + 1, label: `Step ${i + 1}` }));
    p.panels.forEach((q) => {
      if (q.parent && !q.step) q.step = 1;
    });
  }
  return p;
}

// src/cues.ts
var SAMPLES = 28;
function invPoint(t, p) {
  const d = sub3(p, t.t), r = t.r;
  return [r[0] * d[0] + r[3] * d[1] + r[6] * d[2], r[1] * d[0] + r[4] * d[1] + r[7] * d[2], r[2] * d[0] + r[5] * d[1] + r[8] * d[2]];
}
function inside(poly, q) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if (a[1] > q[1] !== b[1] > q[1] && q[0] < (b[0] - a[0]) * (q[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}
var same = (a, b) => a.r.every((x, i) => Math.abs(x - b.r[i]) < 1e-6) && a.t.every((x, i) => Math.abs(x - b.t[i]) < 1e-4);
function guidePoint(panel, lift2, T) {
  if (!panel.hinge) return null;
  const { a, b } = panel.hinge;
  const ax = sub2(b, a);
  const L = len2(ax);
  if (L < 1e-6) return null;
  const c = centroid(panel.outline);
  const side = Math.sign(cross2(ax, sub2(c, a))) || 1;
  const n = [-ax[1] / L * side, ax[0] / L * side];
  let reach = 0;
  for (const q of panel.outline) reach = Math.max(reach, (q[0] - a[0]) * n[0] + (q[1] - a[1]) * n[1]);
  if (reach < 1e-3) return null;
  const u = [ax[0] / L, ax[1] / L];
  let lo = Infinity, hi = -Infinity;
  for (const q of panel.outline) {
    const t = (q[0] - a[0]) * u[0] + (q[1] - a[1]) * u[1];
    lo = Math.min(lo, t);
    hi = Math.max(hi, t);
  }
  const along = (lo + hi) / 2, out = reach * 0.72;
  const z = -(panel.layer ?? 0) * T * 1.02 + Math.max(lift2, reach * 0.07);
  return { at: [a[0] + u[0] * along + n[0] * out, a[1] + u[1] * along + n[1] * out, z], reach };
}
function stepCues(p) {
  const T = p.material.thickness;
  const byId = new Map(p.panels.map((x) => [x.id, x]));
  const centers = new Map(p.panels.map((x) => [x.id, centroid(x.outline)]));
  const mid = (x) => -((x.layer ?? 0) * T * 1.02) - T / 2;
  return p.steps.map((st) => {
    const n = st.n;
    const before = transforms(p, stepState(p, n - 1));
    const after = transforms(p, stepState(p, n));
    const moved = new Set(p.panels.filter((x) => !same(before.get(x.id), after.get(x.id))).map((x) => x.id));
    const arrows = [];
    const folding = p.panels.filter((x) => x.parent && (x.step ?? 1) === n && x.angle);
    for (const x of folding) {
      const parent = byId.get(x.parent);
      if (parent && parent.parent && (parent.step ?? 1) === n && parent.angle) continue;
      const tip = guidePoint(x, 2.5, T);
      if (!tip) continue;
      const path = [];
      for (let i = 0; i <= SAMPLES; i++) {
        const t = transforms(p, stepState(p, n - 1 + i / SAMPLES)).get(x.id);
        path.push(applyAffine(t, tip.at));
      }
      arrows.push({ panel: x.id, path, reach: tip.reach, kind: "fold" });
    }
    for (const piece of p.pieces) {
      if (!piece.pose?.approach || (piece.poseStep ?? p.steps.length) !== n) continue;
      const root = byId.get(piece.root);
      if (!root) continue;
      const c = to3(centers.get(root.id));
      const path = [];
      for (let i = 0; i <= SAMPLES; i++) {
        const u = n - 1 + 0.6 + 0.4 * i / SAMPLES;
        path.push(applyAffine(transforms(p, stepState(p, u)).get(root.id), c));
      }
      const ax = piece.pose.approach;
      arrows.push({ panel: root.id, path, reach: Math.hypot(ax[0], ax[1], ax[2]), kind: "slide" });
    }
    const tucks = [], covers = [];
    const ghost = /* @__PURE__ */ new Set();
    const xray = /* @__PURE__ */ new Set();
    if (moved.size && moved.size < p.panels.length) {
      const midPoint = (x) => applyAffine(after.get(x.id), [...centers.get(x.id), mid(x)]);
      const normal = (x) => applyRot(after.get(x.id), [0, 0, 1]);
      const pts = p.panels.map(midPoint);
      const lo = [0, 1, 2].map((k) => Math.min(...pts.map((q) => q[k]))), hi = [0, 1, 2].map((k) => Math.max(...pts.map((q) => q[k])));
      const C = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2];
      for (const xid of moved) {
        const X = byId.get(xid);
        const nX = normal(X), cX = midPoint(X);
        const cx = centers.get(xid);
        const samples = [cx, ...X.outline.map((q) => [cx[0] + (q[0] - cx[0]) * 0.6, cx[1] + (q[1] - cx[1]) * 0.6])];
        for (const Y of p.panels) {
          if (moved.has(Y.id)) continue;
          const nY = normal(Y);
          if (Math.abs(dot3(nX, nY)) < 0.985) continue;
          const cY = midPoint(Y);
          const gap = dot3(sub3(cX, cY), nY);
          if (Math.abs(gap) > 3 * T + 0.8) continue;
          const tY = after.get(Y.id), tX = after.get(xid);
          let hits = 0;
          for (const s of samples) {
            const w = applyAffine(tX, [s[0], s[1], mid(X)]);
            const q = invPoint(tY, w);
            if (inside(Y.outline, [q[0], q[1]])) hits++;
          }
          if (hits / samples.length < 0.3) continue;
          const toCenter = dot3(sub3(C, cY), nY);
          const xInside = Math.sign(gap) === Math.sign(toCenter) || Math.abs(gap) < 1e-6;
          const otherPiece = X.piece !== Y.piece;
          if (xInside) {
            tucks.push({ panel: xid, into: Y.id });
            if (X.role === "tuck") xray.add(xid);
            if (otherPiece) {
              for (const z of p.panels) if (z.piece === Y.piece) ghost.add(z.id);
            }
          } else {
            covers.push({ panel: xid, over: Y.id });
            if (otherPiece) {
              for (const z of p.panels) if (z.piece === X.piece) ghost.add(z.id);
            }
          }
        }
      }
    }
    return { n, arrows, tucks, covers, ghost: [...ghost], xray: [...xray] };
  });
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
  const base = (l) => l.replace(/\s*\([^)]*\)$/, "");
  const byBase = /* @__PURE__ */ new Map();
  for (const l of labels) byBase.set(base(l), (byBase.get(base(l)) ?? 0) + 1);
  labels = labels.map((l) => l !== base(l) && byBase.get(base(l)) > 1 ? base(l) : l);
  const counts2 = /* @__PURE__ */ new Map();
  for (const l of labels) counts2.set(l, (counts2.get(l) ?? 0) + 1);
  return list([...counts2].map(([l, c]) => {
    if (c === 1) return nameInSentence(l);
    const base2 = nameInSentence(l).replace(/^the /, "");
    const m = /^(.*?)(\s*\(.*\))?$/.exec(base2);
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
  const chain2 = (id) => {
    const out = [];
    let cur = byId.get(id);
    while (cur) {
      out.push(cur);
      cur = cur.parent ? byId.get(cur.parent) : void 0;
    }
    return out;
  };
  const meetStep = (a, b) => {
    const ca = chain2(a), cb = chain2(b);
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
    const flap2 = byId.get(g.flap), target = byId.get(g.target);
    if (!flap2 || !target) continue;
    const s = Math.max(1, meetStep(g.flap, g.target));
    const side = (flap2.layer ?? 0) > (target.layer ?? 0) ? "the inside of " : (flap2.layer ?? 0) < (target.layer ?? 0) ? "the outside of " : "";
    const k = `${flap2.label}|${side}`;
    const m = glueAt.get(s) ?? /* @__PURE__ */ new Map();
    const e = m.get(k) ?? { flaps: [], targets: [] };
    e.flaps.push(flap2.label);
    if (!e.targets.includes(target.label)) e.targets.push(target.label);
    m.set(k, e);
    glueAt.set(s, m);
  }
  const glueLines = (n) => [...glueAt.get(n)?.entries() ?? []].map(([k, e]) => {
    const side = k.split("|")[1];
    return `Glue ${groupNames(e.flaps)} to ${side}${list(e.targets.map(nameInSentence))}.`;
  });
  const cues = stepCues(p);
  const nameOf = (id) => byId.get(id)?.label ?? id;
  return p.steps.map((st) => {
    const cue = cues[st.n - 1];
    const moving = p.panels.filter((x) => x.parent && (x.step ?? 1) === st.n);
    const overOf = (x) => {
      const ids = cue.covers.filter((c) => c.panel === x.id && byId.get(c.over)?.piece === x.piece).map((c) => c.over);
      return ids.length ? `, over ${groupNames(ids.map(nameOf))}` : "";
    };
    const groups = /* @__PURE__ */ new Map();
    for (const x of moving) {
      const k = foldPhrase(x.angle ?? 0) + overOf(x);
      groups.set(k, [...groups.get(k) ?? [], x]);
    }
    const actions = [];
    for (const [phrase, xs] of groups) actions.push(`Fold ${groupNames(xs.map((x) => x.label))} ${phrase}.`);
    const tucked = cue.tucks.filter((t) => byId.get(t.panel)?.role === "tuck" && byId.get(t.panel)?.piece === byId.get(t.into)?.piece);
    const intoGroups = /* @__PURE__ */ new Map();
    for (const t of tucked) intoGroups.set(t.into, [...intoGroups.get(t.into) ?? [], t.panel]);
    for (const [into, flaps] of intoGroups) {
      const wall = nameInSentence(nameOf(into));
      actions.push(`Slide ${groupNames([...new Set(flaps)].map(nameOf))} inside ${wall}, so ${wall} stays on the outside.`);
    }
    actions.push(...glueLines(st.n));
    const pieces = p.pieces.filter((x) => x.pose && (x.poseStep ?? p.steps.length) === st.n);
    const pieceLabel = (id) => nameInSentence(pieceById.get(id)?.label ?? id);
    for (const piece of pieces) {
      const over = new Set(cue.covers.filter((c) => byId.get(c.panel)?.piece === piece.id && byId.get(c.over)?.piece !== piece.id).map((c) => byId.get(c.over).piece));
      const into = new Set(cue.tucks.filter((c) => byId.get(c.panel)?.piece === piece.id && byId.get(c.into)?.piece !== piece.id).map((c) => byId.get(c.into).piece));
      for (const o of over) actions.push(`Slide ${pieceLabel(piece.id)} over ${pieceLabel(o)}.`);
      for (const o of into) if (!over.has(o)) actions.push(`Slide ${pieceLabel(piece.id)} inside ${pieceLabel(o)}.`);
    }
    return { n: st.n, title: st.label, actions, moving: moving.map((x) => x.id), pieces: pieces.map((x) => x.id), tucked: [...new Set(tucked.map((t) => t.panel))] };
  });
}
function stepGuideText(p) {
  const g = stepGuide(p);
  const L = [`0. ${FLAT_INSTRUCTION}`];
  for (const s of g) L.push(`${s.n}. ${s.title}${s.actions.length ? `: ${s.actions.join(" ")}` : "."}`);
  return L.join("\n");
}

// src/summary.ts
function reportText(p, r, files = {}, extra = []) {
  const L = [];
  L.push(`${p.name}`);
  L.push(r.ok ? `RESULT: folds correctly. ${r.summary}` : `RESULT: NOT READY. ${r.summary}`);
  L.push("");
  L.push("Checks:");
  for (const c of r.checks) L.push(`  ${c.passed ? "\u2713" : "\u2717"} ${c.name}: ${c.detail}`);
  if (r.issues.length) {
    L.push("");
    L.push("Issues:");
    for (const i of r.issues) {
      L.push(`  [${i.severity.toUpperCase()} ${i.code}] ${i.message}${i.panels?.length ? ` (panels: ${i.panels.join(", ")})` : ""}`);
      if (i.fix) L.push(`      fix: ${i.fix}`);
    }
  }
  const m = r.measurements;
  L.push("");
  L.push("Measurements:");
  for (const pc of m.pieces) {
    const faces = p.expect?.[pc.piece]?.faces !== void 0 ? `, ${pc.facesClosed} closed sides` : "";
    L.push(`  ${pc.label}: inside ${pc.inside.join(" \xD7 ")} mm, outside ${pc.outside.join(" \xD7 ")} mm (bounding box)${faces}`);
  }
  L.push(`  Flat layout ${m.sheet.width} \xD7 ${m.sheet.height} mm, board ${(m.boardArea / 100).toFixed(0)} cm\xB2, cut ${(m.cutLength / 10).toFixed(0)} cm, fold ${(m.creaseLength / 10).toFixed(0)} cm, glue ${(m.glueArea / 100).toFixed(1)} cm\xB2`);
  if (p.notes?.length) {
    L.push("");
    for (const n of p.notes) L.push(`Note: ${n}`);
  }
  if (extra.length) {
    L.push("");
    L.push(...extra);
  }
  if (p.steps.length) {
    L.push("");
    L.push("Assembly, step by step (give these to the person folding it; the 3D preview also has a step-by-step mode):");
    L.push(stepGuideText(p));
  }
  const fk = Object.entries(files);
  if (fk.length) {
    L.push("");
    L.push("Files:");
    const what = { svg: "printable dieline", cricut: "Cricut / Silhouette cut file", laser: "laser cut file (red cut, blue score)", dxf: "DXF for laser / CAD", json: "pattern (edit and re-check)", preview: "3D fold preview, open in a browser" };
    for (const [k, v] of fk) L.push(`  ${v}  (${what[k] ?? k})`);
  }
  return L.join("\n");
}

// src/net.ts
var ROLES = ["wall", "base", "lid", "tuck", "dust", "glue", "flap", "header"];
var DIRS = [["top", [0, 1]], ["bottom", [0, -1]], ["left", [-1, 0]], ["right", [1, 0]]];
function directionNames(poly) {
  const m = /* @__PURE__ */ new Map();
  const normals = poly.map((a, k) => {
    const b = poly[(k + 1) % poly.length];
    const d = norm2(sub2(b, a));
    return [d[1], -d[0]];
  });
  for (const [name, v] of DIRS) {
    const hits = normals.map((n, k) => [dot2(n, v), k]).filter(([c]) => c > 0.866);
    if (hits.length === 1) m.set(name, hits[0][1]);
  }
  return m;
}
function edgeNames(b) {
  const back = new Map([...b.alias].map(([n, k]) => [k, n]));
  return b.base.map((_, k) => back.has(k) ? `${back.get(k)} (e${k})` : `e${k}`);
}
var r3 = (x) => Math.round(x * 1e3) / 1e3;
var fmt = (x) => String(Math.round(x * 10) / 10);
var isNum = (x) => typeof x === "number" && Number.isFinite(x);
function compileNet(input) {
  const errors = [];
  const warnings = [];
  const edges = {};
  const built = /* @__PURE__ */ new Map();
  const nameEdge = (panel, a, b) => {
    const bt = built.get(panel);
    if (!bt) return panel;
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const names = edgeNames(bt);
    let best = 0, bestD = Infinity;
    bt.base.forEach((p, k) => {
      const q = bt.base[(k + 1) % bt.base.length];
      const d = distPointSeg(mid, p, q);
      if (d < bestD) {
        bestD = d;
        best = k;
      }
    });
    const n = names[best];
    return `${panel}.${n.includes(" ") ? n.split(" ")[0] : n}`;
  };
  const fail2 = () => ({ errors, warnings, edges, nameEdge });
  if (!input || typeof input !== "object") {
    errors.push("The net must be a JSON object with `name` and `panels`.");
    return fail2();
  }
  const net = input;
  if (!Array.isArray(net.panels) || !net.panels.length) {
    errors.push("The net needs a non-empty `panels` array.");
    return fail2();
  }
  const thickness = net.thickness ?? 0.4;
  if (!isNum(thickness) || thickness <= 0 || thickness > 5) errors.push("`thickness` must be a board thickness in mm, between 0.1 and 5.");
  const finish = net.finish ?? "kraft";
  if (!["kraft", "white", "black"].includes(finish)) errors.push('`finish` must be "kraft", "white" or "black".');
  const where = (np, i) => `panels[${i}]${np?.id ? ` ("${np.id}")` : ""}`;
  const byId = /* @__PURE__ */ new Map();
  net.panels.forEach((np, i) => {
    if (!np || typeof np !== "object") {
      errors.push(`panels[${i}] must be an object.`);
      return;
    }
    if (typeof np.id !== "string" || !np.id.trim()) {
      errors.push(`panels[${i}] needs an \`id\` (a short name like "front").`);
      return;
    }
    if (/[.\s]/.test(np.id)) errors.push(`${where(np, i)}: ids cannot contain dots or spaces (dots separate panel and edge in seams, e.g. "front.left").`);
    if (byId.has(np.id)) errors.push(`${where(np, i)}: another panel is already called "${np.id}".`);
    byId.set(np.id, { np, i });
    if (np.role !== void 0 && !ROLES.includes(np.role)) errors.push(`${where(np, i)}: role must be one of ${ROLES.join(", ")}.`);
    if (np.on === np.id) errors.push(`${where(np, i)}: a panel cannot fold from itself.`);
    for (const k of ["at", "width", "height", "inset", "insetStart", "insetEnd", "taper", "taperStart", "taperEnd", "round", "fold", "layer"]) {
      if (np[k] !== void 0 && !isNum(np[k])) errors.push(`${where(np, i)}: \`${k}\` must be a number.`);
    }
    if (isNum(np.fold) && Math.abs(np.fold) > 180) errors.push(`${where(np, i)}: fold is ${np.fold}\xB0; a fold is between -180\xB0 and 180\xB0.`);
    if (np.on === void 0 && (np.fold !== void 0 || np.edge !== void 0)) warnings.push(`${where(np, i)} has no \`on\`, so it is the first panel of its piece and lies flat: its \`edge\` and \`fold\` are ignored.`);
  });
  if (errors.length) return fail2();
  const visiting = /* @__PURE__ */ new Set();
  const build3 = (id) => {
    if (built.has(id)) return built.get(id);
    const { np, i } = byId.get(id);
    if (visiting.has(id)) {
      errors.push(`${where(np, i)}: the "on" chain loops back to itself.`);
      return void 0;
    }
    visiting.add(id);
    let res;
    if (np.on === void 0) res = buildRoot(np, i);
    else if (!byId.has(np.on)) errors.push(`${where(np, i)}: folds from unknown panel "${np.on}". Panels: ${[...byId.keys()].join(", ")}.`);
    else {
      const parent = build3(np.on);
      if (parent) res = buildChild(np, i, parent);
    }
    visiting.delete(id);
    if (res) {
      built.set(id, res);
      edges[id] = edgeNames(res);
    }
    return res;
  };
  const shapeFrom = (np, i, at, w, isRoot) => {
    if (np.points) {
      if (!Array.isArray(np.points) || np.points.length < 3 || !np.points.every((q) => Array.isArray(q) && q.length === 2 && isNum(q[0]) && isNum(q[1]))) {
        errors.push(`${where(np, i)}: \`points\` must be a list of at least 3 [x, y] points in mm.`);
        return void 0;
      }
      let pts = np.points.map((q) => [q[0], q[1]]);
      if (!isRoot) {
        const n = pts.length;
        const k = pts.findIndex((q) => Math.hypot(q[0], q[1]) < 0.01);
        if (k < 0) {
          errors.push(`${where(np, i)}: \`points\` must include [0, 0], the start of the fold line.`);
          return void 0;
        }
        const next = pts[(k + 1) % n], prev = pts[(k - 1 + n) % n];
        const onAxis = (q) => Math.abs(q[1]) < 0.01 && q[0] > 0;
        if (!onAxis(next) && !onAxis(prev)) {
          errors.push(`${where(np, i)}: in \`points\`, the fold line runs from [0, 0] to [width, 0], so a neighbour of [0, 0] must be [width, 0]. The panel grows toward +y.`);
          return void 0;
        }
        if (!onAxis(next)) pts = pts.reverse();
        const k2 = pts.findIndex((q) => Math.hypot(q[0], q[1]) < 0.01);
        pts = [...pts.slice(k2), ...pts.slice(0, k2)];
        const pw = pts[1][0];
        if (np.width !== void 0 && Math.abs(pw - w) > 0.05) warnings.push(`${where(np, i)}: \`width\` is ${fmt(w)} mm but \`points\` gives a fold line of ${fmt(pw)} mm; using the points.`);
        if (pts.some((q) => q[1] < -0.01)) {
          errors.push(`${where(np, i)}: some points have y < 0, so the panel would reach back over its parent. Points grow toward +y, away from the fold.`);
          return void 0;
        }
        pts = pts.map((q) => [q[0] + at, q[1]]);
      }
      if (!isSimple(pts)) {
        errors.push(`${where(np, i)}: the outline in \`points\` crosses itself. List the points in order around the panel.`);
        return void 0;
      }
      return pts;
    }
    if (np.sides !== void 0) {
      if (!Number.isInteger(np.sides) || np.sides < 3 || np.sides > 24) {
        errors.push(`${where(np, i)}: \`sides\` must be a whole number from 3 to 24.`);
        return void 0;
      }
      const n = np.sides;
      const R = w / (2 * Math.sin(Math.PI / n));
      const apo = w / (2 * Math.tan(Math.PI / n));
      const C = [at + w / 2, apo];
      const out = [];
      for (let j = 0; j < n; j++) {
        const phi = -Math.PI / 2 - Math.PI / n + j * 2 * Math.PI / n;
        out.push([C[0] + R * Math.cos(phi), C[1] + R * Math.sin(phi)]);
      }
      return out;
    }
    if (!isNum(np.height) || np.height <= 0) {
      errors.push(`${where(np, i)}: give its \`height\` (mm, away from the fold line), or a shape with \`sides\` or \`points\`.`);
      return void 0;
    }
    const h = np.height;
    const ts = np.taperStart ?? np.taper ?? 0, te = np.taperEnd ?? np.taper ?? 0;
    if (ts + te >= w - 0.5) {
      errors.push(`${where(np, i)}: the tapers (${fmt(ts)} + ${fmt(te)} mm) leave no far edge on a ${fmt(w)} mm wide panel. Use smaller tapers, or \`points\` for a triangle.`);
      return void 0;
    }
    return [[at, 0], [at + w, 0], [at + w - te, h], [at + ts, h]];
  };
  const rounded = (np, i, base, far) => {
    if (!np.round) return base;
    if (base.length !== 4 || np.points || np.sides) {
      warnings.push(`${where(np, i)}: \`round\` only works on 4-sided panels; ignored.`);
      return base;
    }
    return fillet(base, far, np.round);
  };
  function buildRoot(np, i) {
    const w = np.width;
    if (!np.points && (!isNum(w) || w <= 0)) {
      errors.push(`${where(np, i)} is a first panel: give its \`width\` and \`height\` in mm (or \`points\`).`);
      return void 0;
    }
    let base = shapeFrom(np, i, 0, w ?? 0, true);
    if (!base) return void 0;
    if (signedArea2(base) < 0) base = [...base].reverse();
    base = base.map((q) => [r3(q[0]), r3(q[1])]);
    return { net: np, index: i, outline: rounded(np, i, base, [2, 3]), base, alias: directionNames(base) };
  }
  function buildChild(np, i, parent) {
    const pname = parent.net.id;
    const edgeName = np.edge;
    const list2 = edgeNames(parent).join(", ");
    if (typeof edgeName !== "string") {
      errors.push(`${where(np, i)}: say which \`edge\` of "${pname}" it folds along: ${list2}.`);
      return void 0;
    }
    const seg = edgeSegment(parent, edgeName);
    if (!seg) {
      errors.push(`${where(np, i)}: "${pname}" has no edge "${edgeName}". Its edges are ${list2}.`);
      return void 0;
    }
    const [P2, Q] = seg;
    const d = sub2(Q, P2);
    const n = norm2([d[1], -d[0]]);
    const startAtP = Math.abs(P2[0] - Q[0]) > 0.01 ? P2[0] < Q[0] : P2[1] < Q[1];
    const S = startAtP ? P2 : Q, E = startAtP ? Q : P2;
    const u = norm2(sub2(E, S));
    const L = dist2(S, E);
    const at = np.at ?? np.insetStart ?? np.inset ?? 0;
    const w = np.width ?? L - at - (np.insetEnd ?? np.inset ?? 0);
    if (at < -0.01) {
      errors.push(`${where(np, i)}: \`at\` cannot be negative.`);
      return void 0;
    }
    if (w <= 0.5) {
      errors.push(`${where(np, i)}: no room left on edge ${pname}.${edgeName} (${fmt(L)} mm long) after the insets.`);
      return void 0;
    }
    if (at + w > L + 0.05) {
      errors.push(`${where(np, i)}: it is ${fmt(w)} mm wide starting ${fmt(at)} mm along ${pname}.${edgeName}, but that edge is only ${fmt(L)} mm long. A fold line cannot be longer than the edge it sits on.`);
      return void 0;
    }
    const local = shapeFrom(np, i, at, w, false);
    if (!local) return void 0;
    const toWorld = (q) => {
      const v = add2(S, add2(scale2(u, q[0]), scale2(n, q[1])));
      return [r3(v[0]), r3(v[1])];
    };
    let base = local.map(toWorld);
    if (signedArea2(base) < 0) base = [base[1], base[0], ...base.slice(2).reverse()];
    return { net: np, index: i, outline: rounded(np, i, base, [2, 3]), base, alias: directionNames(base) };
  }
  for (const id of byId.keys()) build3(id);
  if (errors.length) return fail2();
  const roots = [...built.values()].filter((b) => b.net.on === void 0);
  const pieceOf = (b) => {
    let cur = b;
    while (cur.net.on !== void 0) cur = built.get(cur.net.on);
    return cur.net.piece ?? "main";
  };
  const pieceIds = [...new Set(roots.map((r) => r.net.piece ?? "main"))];
  for (const pid of pieceIds) {
    const rs = roots.filter((r) => (r.net.piece ?? "main") === pid);
    if (rs.length > 1) errors.push(`Piece "${pid}" has ${rs.length} panels with no \`on\` (${rs.map((r) => r.net.id).join(", ")}). Each piece of board starts from exactly one panel; give the others an \`on\`, or a different \`piece\`.`);
  }
  for (const pc of net.pieces ?? []) if (!pieceIds.includes(pc.id)) errors.push(`pieces: "${pc.id}" has no first panel. Set \`piece: "${pc.id}"\` on the panel it starts from.`);
  if (errors.length) return fail2();
  let cursor = 0;
  for (const pid of pieceIds) {
    const members = [...built.values()].filter((b) => pieceOf(b) === pid);
    const xs = members.flatMap((b) => b.outline.map((q) => q[0]));
    const ys = members.flatMap((b) => b.outline.map((q) => q[1]));
    const dx = cursor - Math.min(...xs), dy = -Math.min(...ys);
    for (const b of members) {
      b.outline = b.outline.map((q) => [r3(q[0] + dx), r3(q[1] + dy)]);
      b.base = b.base.map((q) => [r3(q[0] + dx), r3(q[1] + dy)]);
    }
    cursor += Math.max(...xs) - Math.min(...xs) + 10;
  }
  const stepOf = /* @__PURE__ */ new Map();
  const steps = [];
  const children = [...built.values()].filter((b) => b.net.on !== void 0);
  if (net.steps?.length) {
    net.steps.forEach((s, k) => {
      if (!s || typeof s.say !== "string" || !Array.isArray(s.folds)) {
        errors.push(`steps[${k}] needs \`say\` (a sentence) and \`folds\` (panel ids).`);
        return;
      }
      steps.push({ n: steps.length + 1, label: s.say.trim() || `Step ${k + 1}` });
      for (const id of s.folds) {
        const b = built.get(id);
        if (!b) {
          errors.push(`steps[${k}] folds unknown panel "${id}".`);
          continue;
        }
        if (b.net.on === void 0) {
          warnings.push(`steps[${k}]: "${id}" is a first panel and does not fold; left out.`);
          continue;
        }
        if (stepOf.has(id)) warnings.push(`steps[${k}]: "${id}" already folds in step ${stepOf.get(id)}; kept there.`);
        else stepOf.set(id, steps.length);
      }
    });
    const missing = children.filter((b) => !stepOf.has(b.net.id));
    if (missing.length) {
      steps.push({ n: steps.length + 1, label: "Fold the remaining panels" });
      for (const b of missing) stepOf.set(b.net.id, steps.length);
      warnings.push(`No step folds ${missing.map((b) => b.net.id).join(", ")}; they were put in a last step. List every folding panel in \`steps\` so the step-by-step guide reads well.`);
    }
  } else if (children.length) {
    const depth = (b) => b.net.on === void 0 ? 0 : 1 + depth(built.get(b.net.on));
    const glue2 = children.filter((b) => b.net.glueTo);
    if (glue2.length) {
      steps.push({ n: 1, label: glue2.length > 1 ? "Fold the glue flaps" : "Fold the glue flap" });
      for (const b of glue2) stepOf.set(b.net.id, 1);
    }
    const rest = children.filter((b) => !stepOf.has(b.net.id));
    const levels = [...new Set(rest.map(depth))].sort((a, b) => a - b);
    for (const lv of levels) {
      const these = rest.filter((b) => depth(b) === lv);
      steps.push({ n: steps.length + 1, label: `Fold ${listNames(these.map((b) => labelOf(b.net)))}` });
      for (const b of these) stepOf.set(b.net.id, steps.length);
    }
    warnings.push("No `steps` given, so the assembly order was guessed (glue flaps first, then outward from the first panel). Add `steps` with one short sentence each for a clear step-by-step guide.");
  }
  if (errors.length) return fail2();
  const order = /* @__PURE__ */ new Map();
  (net.steps ?? []).forEach((s) => (s?.folds ?? []).forEach((id, k) => {
    if (!order.has(id)) order.set(id, k);
  }));
  const rank = (b) => [b.net.on === void 0 ? 0 : stepOf.get(b.net.id) ?? 999, order.get(b.net.id) ?? b.index, b.index];
  const panels = [...built.values()].sort((a, b) => {
    const ra = rank(a), rb = rank(b);
    return ra[0] - rb[0] || ra[1] - rb[1] || ra[2] - rb[2];
  }).map((b) => {
    const np = b.net;
    const role = np.role ?? (np.glueTo ? "glue" : "wall");
    const panel = { id: np.id, label: labelOf(np), role, piece: pieceOf(b), outline: b.outline };
    if (np.on !== void 0) {
      panel.parent = np.on;
      panel.hinge = { a: b.base[0], b: b.base[1] };
      panel.angle = np.fold ?? 90;
      panel.step = stepOf.get(np.id) ?? 1;
    }
    const layer = np.layer ?? (role === "glue" ? 1 : void 0);
    if (layer !== void 0) panel.layer = layer;
    return panel;
  });
  const glue = [];
  for (const b of built.values()) {
    const g = b.net.glueTo;
    if (g === void 0) continue;
    if (!built.has(g)) errors.push(`${where(b.net, b.index)}: glued to unknown panel "${g}".`);
    else if (g === b.net.id) errors.push(`${where(b.net, b.index)}: a flap cannot be glued to itself.`);
    else glue.push({ flap: b.net.id, target: g });
  }
  const seams = [];
  (net.seams ?? []).forEach((s, k) => {
    const pair = Array.isArray(s) ? { a: s[0], b: s[1], label: void 0 } : s;
    const refs = [pair?.a, pair?.b].map((ref) => {
      if (typeof ref !== "string" || !ref.includes(".")) {
        errors.push(`seams[${k}]: write each edge as "panel.edge", e.g. "back.right".`);
        return void 0;
      }
      const [pid, ename] = ref.split(".");
      const b = built.get(pid);
      if (!b) {
        errors.push(`seams[${k}]: unknown panel "${pid}".`);
        return void 0;
      }
      const seg = edgeSegment(b, ename);
      if (!seg) {
        errors.push(`seams[${k}]: "${pid}" has no edge "${ename}". Its edges are ${edgeNames(b).join(", ")}.`);
        return void 0;
      }
      return { panel: pid, a: seg[0], b: seg[1] };
    });
    if (refs[0] && refs[1]) seams.push({ label: pair.label ?? `${pair.a} meets ${pair.b}`, a: refs[0], b: refs[1] });
  });
  if (errors.length) return fail2();
  const pieceMeta = new Map((net.pieces ?? []).map((p) => [p.id, p]));
  const pieces = pieceIds.map((id) => ({
    id,
    label: pieceMeta.get(id)?.label ?? (pieceIds.length === 1 ? net.name : id),
    root: roots.find((r) => (r.net.piece ?? "main") === id).net.id
  }));
  const expect = {};
  for (const id of pieceIds) {
    const m = pieceMeta.get(id);
    const size = m?.size ?? (pieceIds.length === 1 ? net.size : void 0);
    const faces = m?.closedSides ?? (pieceIds.length === 1 ? net.closedSides : void 0);
    if (size !== void 0 && !(Array.isArray(size) && size.length === 3 && size.every(isNum))) errors.push(`size must be three numbers in mm, e.g. [60, 40, 100].`);
    const e = {};
    if (size) e.bbox = size;
    if (faces !== void 0) e.faces = faces;
    if (size || faces !== void 0) expect[id] = e;
  }
  if (errors.length) return fail2();
  if (net.front !== void 0 && !built.has(net.front)) warnings.push(`front: unknown panel "${net.front}"; ignored.`);
  const pattern = {
    format: PATTERN_FORMAT,
    name: String(net.name ?? "Custom box"),
    template: "free",
    units: "mm",
    material: { name: "board", thickness, finish },
    panels,
    seams,
    glue,
    pieces,
    steps,
    expect: Object.keys(expect).length ? expect : void 0,
    view: net.front && built.has(net.front) ? { front: net.front } : void 0,
    notes: net.notes?.length ? net.notes.map(String) : void 0
  };
  return { pattern, errors, warnings, edges, nameEdge };
}
function distPointSeg(p, a, b) {
  const ab = sub2(b, a), l2 = dot2(ab, ab);
  const t = l2 < 1e-12 ? 0 : Math.max(0, Math.min(1, dot2(sub2(p, a), ab) / l2));
  return dist2(p, add2(a, scale2(ab, t)));
}
function edgeSegment(b, name) {
  let k = b.alias.get(name) ?? -1;
  if (k < 0 && /^e\d+$/.test(name)) k = Number(name.slice(1));
  if (k < 0 || k >= b.base.length) return void 0;
  const A = b.base[k], B = b.base[(k + 1) % b.base.length];
  if (b.outline === b.base) return [A, B];
  const d = sub2(B, A), L = Math.hypot(d[0], d[1]);
  let best, bestLen = 0;
  const o = b.outline;
  for (let i = 0; i < o.length; i++) {
    const p = o[i], q = o[(i + 1) % o.length];
    const off = (x) => Math.abs(cross2(d, sub2(x, A))) / L;
    if (off(p) > 0.01 || off(q) > 0.01) continue;
    if (dot2(sub2(q, p), d) <= 0) continue;
    const len = dist2(p, q);
    if (len > bestLen) {
      bestLen = len;
      best = [p, q];
    }
  }
  return best;
}
var labelOf = (np) => np.label ?? np.id.replace(/[-_]+/g, " ").replace(/^./, (c) => c.toUpperCase());
function listNames(xs) {
  if (xs.length <= 1) return xs.join("");
  return `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
}

// src/edges.ts
var STRUCTURAL2 = /* @__PURE__ */ new Set(["wall", "base", "lid", "header"]);
function cutEdges(p, panel) {
  const thickness = p.material.thickness;
  const hinges = p.panels.filter((x) => x.hinge && (x.id === panel.id || x.parent === panel.id)).map((x) => x.hinge);
  const out = [];
  const o = panel.outline;
  for (let i = 0; i < o.length; i++) {
    const a = o[i], b = o[(i + 1) % o.length];
    const d = sub2(b, a), L2 = dot2(d, d);
    if (L2 < 1e-6) continue;
    const L = Math.sqrt(L2);
    let parts = [[0, 1]];
    for (const h of hinges) {
      if (Math.abs(cross2(d, sub2(h.a, a))) / L > 0.01 || Math.abs(cross2(d, sub2(h.b, a))) / L > 0.01) continue;
      let t0 = dot2(sub2(h.a, a), d) / L2, t1 = dot2(sub2(h.b, a), d) / L2;
      if (t0 > t1) [t0, t1] = [t1, t0];
      parts = parts.flatMap(([s, e]) => t1 <= s || t0 >= e ? [[s, e]] : [...t0 > s ? [[s, t0]] : [], ...t1 < e ? [[t1, e]] : []]);
    }
    for (const [s, e] of parts) if ((e - s) * L > 3 + 2 * thickness) out.push([[a[0] + d[0] * s, a[1] + d[1] * s], [a[0] + d[0] * e, a[1] + d[1] * e]]);
  }
  return out;
}
var distToLine = (p, a, u) => len3(cross3(sub3(p, a), u));
function edgeReport(p, name = (id) => id) {
  const T = transforms(p, ASSEMBLED);
  const t = p.material.thickness;
  const meetTol = Math.max(0.6, 1.6 * t);
  const edges = [];
  for (const panel of p.panels) {
    if (!STRUCTURAL2.has(panel.role)) continue;
    const m = T.get(panel.id);
    for (const [a, b] of cutEdges(p, panel)) edges.push({ panel, a, b, A: applyAffine(m, to3(a)), B: applyAffine(m, to3(b)) });
  }
  const nCut = edges.length;
  for (const panel of p.panels) {
    if (!panel.hinge || !panel.parent) continue;
    const parent = p.panels.find((x) => x.id === panel.parent);
    if (!STRUCTURAL2.has(panel.role) && !(parent && STRUCTURAL2.has(parent.role))) continue;
    const m = T.get(panel.id);
    edges.push({ panel: parent ?? panel, a: panel.hinge.a, b: panel.hinge.b, A: applyAffine(m, to3(panel.hinge.a)), B: applyAffine(m, to3(panel.hinge.b)) });
  }
  const meeting = [];
  const issues = [];
  const met = /* @__PURE__ */ new Set();
  const near = [];
  for (let i = 0; i < edges.length; i++) {
    for (let j = i + 1; j < edges.length; j++) {
      const E = edges[i], G = edges[j];
      if (i >= nCut && j >= nCut) continue;
      if (E.panel.id === G.panel.id || E.panel.piece !== G.panel.piece) continue;
      const dE = sub3(E.B, E.A), LE = len3(dE);
      const dG = sub3(G.B, G.A), LG = len3(dG);
      if (LE < 1e-6 || LG < 1e-6) continue;
      const u = scale3(dE, 1 / LE);
      if (len3(cross3(u, scale3(dG, 1 / LG))) > 0.06) continue;
      let s0 = dot3(sub3(G.A, E.A), u), s1 = dot3(sub3(G.B, E.A), u);
      if (s0 > s1) [s0, s1] = [s1, s0];
      const ov = Math.min(LE, s1) - Math.max(0, s0);
      if (ov < Math.max(3, 0.5 * Math.min(LE, LG))) continue;
      const gap = Math.max(distToLine(G.A, E.A, u), distToLine(G.B, E.A, u));
      if (gap <= meetTol) {
        met.add(i);
        met.add(j);
        if (j < nCut) meeting.push([name(E.panel.id, E.a, E.b), name(G.panel.id, G.a, G.b)]);
      } else if (gap < 12) near.push({ i, j, gap });
    }
  }
  for (const { i, j, gap } of near) {
    if (j >= nCut ? met.has(i) : met.has(i) && met.has(j)) continue;
    const E = edges[i], G = edges[j];
    issues.push({
      severity: "warning",
      code: "EDGES_ALMOST_MEET",
      message: `${name(E.panel.id, E.a, E.b)} and ${name(G.panel.id, G.a, G.b)} end up side by side ${gap.toFixed(1)} mm apart once folded, so there is a gap between them.`,
      panels: [E.panel.id, G.panel.id],
      value: gap,
      fix: "If they should close against each other, change a panel size or fold angle by about that much."
    });
    met.add(i);
    met.add(j);
  }
  const open = edges.slice(0, nCut).map((e, k) => met.has(k) ? "" : name(e.panel.id, e.a, e.b)).filter(Boolean);
  return { meeting, open: [...new Set(open)], issues };
}

// src/design.ts
function designNet(input, opts = {}) {
  const net = compileNet(input);
  if (!net.pattern) {
    const name = input?.name ?? "Custom box";
    const L = [String(name), "RESULT: THE NET CANNOT BE BUILT YET. Fix these in the net and call again:", ...net.errors.map((e) => `  - ${e}`)];
    if (net.warnings.length) L.push("", "Also:", ...net.warnings.map((w) => `  - ${w}`));
    const built = Object.entries(net.edges);
    if (built.length) L.push("", "Edges of the panels built so far:", ...built.map(([id, e]) => `  ${id}: ${e.join(", ")}`));
    return { ok: false, net, text: L.join("\n") };
  }
  const p = net.pattern;
  const report = validate(p, opts);
  let edges;
  try {
    edges = edgeReport(p, net.nameEdge);
  } catch {
    edges = void 0;
  }
  for (const w of net.warnings) report.issues.push({ severity: "warning", code: "NET", message: w });
  const boxy = p.panels.every((x) => !x.parent || Math.abs(Math.abs(x.angle ?? 90) - 90) < 0.5 || Math.abs(Math.abs(x.angle ?? 90) - 180) < 0.5);
  for (const i of report.issues) if (i.code === "NOT_CLOSED") {
    i.fix = boxy ? "A lid or wall is smaller than the side it should cover. closedSides counts the sides of the folded bounding box that are fully covered, so walls of different heights or sloped walls never close one: leave closedSides out for those." : "closedSides counts fully covered sides of the folded bounding box, which only works for boxes with square corners. Leave it out for prisms, hexagons and other angled shapes (seams and lids check those).";
  }
  if (edges) report.issues.push(...edges.issues);
  const extra = [];
  if (edges?.open.length) extra.push(`Open edges once folded (nothing closes against them): ${edges.open.slice(0, 12).join(", ")}${edges.open.length > 12 ? ", ..." : ""}. Fine for an opening, a sign of a missing panel otherwise.`);
  extra.push("", "Panel edges, for the next change:", ...Object.entries(net.edges).map(([id, e]) => `  ${id}: ${e.join(", ")}`));
  return { ok: report.ok, pattern: p, report, net, edges, text: reportText(p, report, {}, extra) };
}

// src/popup/index.ts
import { mkdirSync as mkdirSync2, writeFileSync as writeFileSync2 } from "node:fs";
import { join as join3, resolve as resolve2 } from "node:path";

// src/popup/build.ts
var import_polygon_clipping3 = __toESM(require_polygon_clipping_cjs(), 1);

// src/popup/shapes.ts
var import_polygon_clipping2 = __toESM(require_polygon_clipping_cjs(), 1);
var ROOF_MARGIN = 4;
var r2 = (x) => Math.round(x * 100) / 100;
var P = (u, v) => [r2(u), r2(v)];
function roofPoints(shape, w, r, custom) {
  const m = Math.max(ROOF_MARGIN, w * 0.06);
  const L = m, R = w - m, span = R - L, c = w / 2;
  if (r <= 0.5 || span < 4) return [];
  switch (shape) {
    case "gable":
      return [P(L, 0), P(c, r), P(R, 0)];
    case "arch": {
      const pts = [P(L, 0)];
      const rx = span / 2;
      for (let i = 1; i < 20; i++) {
        const a = Math.PI - Math.PI * i / 20;
        pts.push(P(c + rx * Math.cos(a), r * Math.sin(a)));
      }
      pts.push(P(R, 0));
      return pts;
    }
    case "tiers": {
      const h = r / 3;
      const w1 = span, w2 = span * 0.68, w3 = span * 0.36;
      return [
        P(c - w1 / 2, 0),
        P(c - w1 / 2, h),
        P(c - w2 / 2, h),
        P(c - w2 / 2, 2 * h),
        P(c - w3 / 2, 2 * h),
        P(c - w3 / 2, 3 * h),
        P(c + w3 / 2, 3 * h),
        P(c + w3 / 2, 2 * h),
        P(c + w2 / 2, 2 * h),
        P(c + w2 / 2, h),
        P(c + w1 / 2, h),
        P(c + w1 / 2, 0)
      ];
    }
    case "spire": {
      const tw = Math.max(5, span * 0.42), shoulder = r * 0.42;
      return [P(c - tw / 2, 0), P(c - tw / 2, shoulder), P(c, r), P(c + tw / 2, shoulder), P(c + tw / 2, 0)];
    }
    case "crenels": {
      const base = r * 0.45;
      const n = Math.max(3, Math.round(span / 9) | 1);
      const tooth = span / n;
      const pts = [P(L, 0)];
      for (let i = 0; i < n; i++) {
        const u0 = L + i * tooth, u1 = u0 + tooth;
        const up = i % 2 === 0;
        pts.push(P(u0, up ? r : base), P(u1, up ? r : base));
      }
      pts.push(P(R, 0));
      return pts;
    }
    case "sawtooth": {
      const n = Math.max(2, Math.round(span / 14));
      const tooth = span / n;
      const pts = [P(L, 0)];
      for (let i = 0; i < n; i++) {
        const u0 = L + i * tooth;
        pts.push(P(u0, r), P(u0 + tooth, r * 0.25));
      }
      pts.push(P(R, 0));
      return pts;
    }
    case "custom":
      return (custom ?? []).map((q) => P(q[0], q[1]));
    default:
      return [];
  }
}
function autoRoof(shape, w, depth) {
  if (shape === "flat" || shape === "custom") return 0;
  const room = depth - 3;
  const want = shape === "spire" ? w * 0.9 : shape === "crenels" ? Math.min(9, w * 0.25) : shape === "sawtooth" ? w * 0.22 : shape === "tiers" ? w * 0.45 : w * 0.38;
  return r2(Math.max(0, Math.min(room, want)));
}
function rect2(u0, v0, u1, v1) {
  return [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)];
}
function archedRect(u0, v0, u1, v1) {
  const w = u1 - u0, rr = w / 2;
  const top = v1 - rr;
  if (top <= v0 + 0.5) return rect2(u0, v0, u1, v1);
  const pts = [P(u0, v0), P(u1, v0), P(u1, top)];
  for (let i = 1; i < 10; i++) {
    const a = Math.PI * i / 10;
    pts.push(P(u0 + rr + rr * Math.cos(a), top + rr * Math.sin(a)));
  }
  pts.push(P(u0, top));
  return pts;
}
function circle(cu, cv, rr, n = 18) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = 2 * Math.PI * i / n;
    pts.push(P(cu + rr * Math.cos(a), cv + rr * Math.sin(a)));
  }
  return pts;
}
function faceOpenings(w, h, opts) {
  const out = [];
  const side = Math.max(3, w * 0.14), topM = Math.max(3, h * 0.08);
  let bottom = Math.max(3, h * 0.08);
  let doorTop = 0;
  if (opts.door) {
    const dw = Math.min(Math.max(6, w * 0.24), w - 2 * side);
    const dh = Math.min(h * 0.32, 22);
    if (dw >= 4 && dh >= 6) {
      const u0 = (w - dw) / 2;
      out.push(archedRect(u0, 2, u0 + dw, 2 + dh));
      doorTop = 2 + dh;
      bottom = doorTop + Math.max(3, h * 0.06);
    }
  }
  const win = opts.windows;
  if (win && win.rows > 0 && win.cols > 0) {
    const cellW = (w - 2 * side) / win.cols;
    const cellH = (h - bottom - topM) / win.rows;
    const ww = Math.min(cellW * 0.58, cellW - 2.5), wh = Math.min(cellH * 0.62, cellH - 2.5);
    if (ww >= 2 && wh >= 2) {
      for (let i = 0; i < win.rows; i++) {
        for (let j = 0; j < win.cols; j++) {
          const cu = side + cellW * (j + 0.5), cv = bottom + cellH * (i + 0.5);
          if (win.shape === "round") out.push(circle(cu, cv, Math.min(ww, wh) / 2));
          else if (win.shape === "arched") out.push(archedRect(cu - ww / 2, cv - wh / 2, cu + ww / 2, cv + wh / 2));
          else out.push(rect2(cu - ww / 2, cv - wh / 2, cu + ww / 2, cv + wh / 2));
        }
      }
    }
  }
  return out;
}
function mirrored(base, right) {
  const top = right[right.length - 1];
  const left = right.slice(0, -1).reverse().map(([x, y]) => P(-x, y));
  return [P(-base, 0), P(base, 0), ...right.slice(0, -1), P(0, top[1]), ...left];
}
function fir(cx, half, y0, top, trunk, ground, tiers = 4) {
  const right = [P(cx + trunk / 2, 0.5), P(cx + trunk / 2, y0)];
  const span = top - y0;
  for (let i = 0; i < tiers; i++) {
    const yb = y0 + span * 0.86 * i / tiers;
    const w = half * (1 - 0.62 * i / tiers);
    right.push(P(cx + w, yb));
    if (i < tiers - 1) {
      const nextW = half * (1 - 0.62 * (i + 1) / tiers);
      right.push(P(cx + nextW * 0.42, y0 + span * 0.86 * (i + 1) / tiers));
    }
  }
  right.push(P(cx, top));
  const left = right.slice(0, -1).reverse().map(([x, y]) => P(2 * cx - x, y));
  return [...right, ...left];
}
function mound(W, g) {
  const pts = [P(-W, 0), P(W, 0)];
  for (let i = 0; i <= 16; i++) {
    const x = W - 2 * W * i / 16;
    pts.push(P(x, g * (0.35 + 0.65 * Math.sin(Math.PI * i / 16))));
  }
  return pts;
}
function union(polys) {
  const [first, ...rest] = polys.map((p) => [p]);
  const res = import_polygon_clipping2.default.union(first, ...rest);
  let best = [], bestA = -1;
  for (const poly of res) {
    const ring = poly[0].slice(0, -1);
    const a = Math.abs(signed(ring));
    if (a > bestA) {
      bestA = a;
      best = ring;
    }
  }
  return ccw(best.map(([x, y]) => P(x, y)));
}
function vShape(shape, w, h, custom) {
  const W = w / 2;
  switch (shape) {
    case "tree": {
      const g = Math.min(8, h * 0.1);
      return union([mound(W, g), fir(0, W * 0.96, g + h * 0.07, h, Math.max(5, w * 0.12), g)]);
    }
    case "forest": {
      const g = Math.min(10, h * 0.13);
      return union([
        mound(W, g),
        fir(W * 0.58, W * 0.4, g + h * 0.04, h * 0.66, Math.max(4, w * 0.07), g, 3),
        fir(-W * 0.6, W * 0.38, g + h * 0.04, h * 0.76, Math.max(4, w * 0.07), g, 3),
        fir(0, W * 0.5, g + h * 0.05, h, Math.max(5, w * 0.08), g, 4)
      ]);
    }
    case "mountains":
      return [
        P(-W, 0),
        P(W, 0),
        P(W, h * 0.3),
        P(W * 0.78, h * 0.5),
        P(W * 0.6, h * 0.42),
        P(W * 0.36, h * 0.7),
        P(W * 0.24, h * 0.64),
        P(0, h),
        P(-W * 0.16, h * 0.84),
        P(-W * 0.26, h * 0.88),
        P(-W * 0.46, h * 0.56),
        P(-W * 0.62, h * 0.64),
        P(-W * 0.82, h * 0.4),
        P(-W, h * 0.28)
      ];
    case "heart": {
      const n = 72;
      const raw = [];
      for (let i = 0; i < n; i++) {
        const t = 2 * Math.PI * i / n;
        raw.push([16 * Math.pow(Math.sin(t), 3), 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)]);
      }
      const cut = -6.5, top = 11.8;
      const clip = [];
      for (let i = 0; i < n; i++) {
        const a = raw[i], b = raw[(i + 1) % n];
        const ina = a[1] >= cut, inb = b[1] >= cut;
        if (ina) clip.push(a);
        if (ina !== inb) {
          const t = (cut - a[1]) / (b[1] - a[1]);
          clip.push([a[0] + t * (b[0] - a[0]), cut]);
        }
      }
      return ccw(clip.map(([x, y]) => P(x * W / 16, (y - cut) * h / (top - cut))));
    }
    case "house": {
      const B = W * 0.8, wall = h * 0.56;
      const roofY = (x) => wall + (h - wall) * (1 - Math.abs(x) / W);
      const c0 = W * 0.42, c1 = W * 0.64, ct = roofY(c0) + (h - wall) * 0.14;
      return [P(-B, 0), P(B, 0), P(B, wall), P(W, wall), P(c1, roofY(c1)), P(c1, ct), P(c0, ct), P(c0, roofY(c0)), P(0, h), P(-W, wall), P(-B, wall)];
    }
    case "castle": {
      const T = h * 0.74, tw = W * 0.32, wall = h * 0.46, kw = W * 0.3, c = Math.min(5, h * 0.06), K2 = h * 0.8;
      return mirrored(W, [
        P(W, T),
        P(W - tw / 3, T),
        P(W - tw / 3, T - c),
        P(W - 2 * tw / 3, T - c),
        P(W - 2 * tw / 3, T),
        P(W - tw, T),
        P(W - tw, wall),
        P(kw, wall),
        P(kw, K2),
        P(0, h)
      ]);
    }
    case "custom":
      return ccw((custom ?? []).map((q) => P(q[0], q[1])));
    case "rect":
    default:
      return [P(-W, 0), P(W, 0), P(W, h), P(-W, h)];
  }
}
function signed(poly) {
  let a = 0;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length];
    a += p[0] * q[1] - q[0] * p[1];
  }
  return a / 2;
}
function ccw(poly) {
  return signed(poly) < 0 ? [...poly].reverse() : poly;
}

// src/popup/build.ts
var CardError = class extends Error {
  constructor(errors) {
    super(errors.join(" "));
    this.errors = errors;
  }
  errors;
};
var CARD_DEFAULTS = { width: 150, depth: 105, thickness: 0.3, color: "#f5f1e8" };
var ROOFS = ["flat", "gable", "arch", "tiers", "spire", "crenels", "sawtooth", "custom"];
var V_SHAPES = ["tree", "forest", "mountains", "heart", "house", "castle", "rect", "custom"];
var V_COLORS = {
  tree: "#5d8a5e",
  forest: "#3f6b4c",
  mountains: "#7189a8",
  heart: "#cf4a52",
  house: "#c98a5b",
  castle: "#a3a7ad",
  rect: "#e0be63",
  custom: "#8b7bb5"
};
var SPINE_CLEARANCE = 1.5;
var isNum2 = (v) => typeof v === "number" && Number.isFinite(v);
var r22 = (x) => Math.round(x * 100) / 100;
function resolveCard(input) {
  const errors = [];
  const x = input ?? {};
  if (typeof x !== "object" || Array.isArray(x)) throw new CardError(["A card must be a JSON object with `card` and `elements`."]);
  const card = { ...CARD_DEFAULTS, ...x.card ?? {} };
  for (const k of ["width", "depth", "thickness"]) {
    if (!isNum2(card[k]) || card[k] <= 0) errors.push(`card.${k} must be a positive number of mm (got ${JSON.stringify(card[k])}).`);
  }
  if (isNum2(card.width) && (card.width < 60 || card.width > 600)) errors.push(`card.width = ${card.width} mm: use 60 to 600 mm.`);
  if (isNum2(card.depth) && (card.depth < 40 || card.depth > 400)) errors.push(`card.depth = ${card.depth} mm: use 40 to 400 mm.`);
  if (isNum2(card.thickness) && card.thickness > 1.2) errors.push(`card.thickness = ${card.thickness} mm is too thick to fold a pop-up; use 0.2 to 0.5 mm cardstock.`);
  if (!Array.isArray(x.elements) || !x.elements.length) errors.push("A card needs a non-empty `elements` array (steps and V-folds).");
  if (Array.isArray(x.elements) && x.elements.length > 24) errors.push(`${x.elements.length} elements is too many for one card (24 at most).`);
  const elements = [];
  (Array.isArray(x.elements) ? x.elements : []).forEach((e, i) => {
    const where = `elements[${i}]`;
    if (!e || typeof e !== "object") {
      errors.push(`${where} must be an object.`);
      return;
    }
    if (e.type === "step") {
      for (const k of ["x", "width", "depth", "height"]) if (!isNum2(e[k])) errors.push(`${where} (step) needs a number \`${k}\` in mm.`);
      for (const k of ["width", "depth", "height"]) if (isNum2(e[k]) && e[k] <= 0) errors.push(`${where}.${k} must be positive.`);
      const roof = e.roof ?? "flat";
      if (!ROOFS.includes(roof)) errors.push(`${where}.roof must be one of ${ROOFS.join(", ")} (got "${roof}").`);
      if (roof === "custom" && !validPoints(e.roofPoints)) errors.push(`${where}.roofPoints must be a list of [u, v] points for a custom roof.`);
      if (e.windows !== void 0 && (!isNum2(e.windows?.rows) || !isNum2(e.windows?.cols) || e.windows.rows < 0 || e.windows.cols < 0 || e.windows.rows > 12 || e.windows.cols > 12))
        errors.push(`${where}.windows must be {"rows": 0-12, "cols": 0-12}.`);
      const s = {
        type: "step",
        x: e.x,
        width: e.width,
        depth: e.depth,
        height: e.height,
        roof,
        roofHeight: isNum2(e.roofHeight) && e.roofHeight > 0 ? e.roofHeight : roof === "custom" ? 0 : autoRoof(roof, e.width, e.depth),
        ...e.roofPoints ? { roofPoints: e.roofPoints } : {},
        ...e.windows ? { windows: { rows: Math.round(e.windows.rows), cols: Math.round(e.windows.cols), shape: e.windows.shape ?? "square" } } : {},
        door: !!e.door,
        label: e.label ? String(e.label) : `Block ${elements.filter((q) => q.type === "step").length + 1}`,
        ...e.color ? { color: String(e.color) } : {}
      };
      elements.push(s);
    } else if (e.type === "vfold") {
      for (const k of ["at", "width", "height"]) if (!isNum2(e[k])) errors.push(`${where} (vfold) needs a number \`${k}\` in mm.`);
      for (const k of ["width", "height"]) if (isNum2(e[k]) && e[k] <= 0) errors.push(`${where}.${k} must be positive.`);
      const shape = e.shape ?? "rect";
      if (!V_SHAPES.includes(shape)) errors.push(`${where}.shape must be one of ${V_SHAPES.join(", ")} (got "${shape}").`);
      if (shape === "custom" && !validPoints(e.points)) errors.push(`${where}.points must be a list of [x, y] points for a custom shape.`);
      if (e.angle !== void 0 && !isNum2(e.angle)) errors.push(`${where}.angle must be a number of degrees.`);
      const s = {
        type: "vfold",
        at: e.at,
        angle: isNum2(e.angle) ? e.angle : 45,
        width: e.width,
        height: e.height,
        shape,
        ...e.points ? { points: e.points } : {},
        tab: isNum2(e.tab) && e.tab > 0 ? e.tab : 9,
        label: e.label ? String(e.label) : `${cap(shape)} ${elements.filter((q) => q.type === "vfold").length + 1}`,
        color: e.color ? String(e.color) : V_COLORS[shape] ?? V_COLORS.custom
      };
      elements.push(s);
    } else {
      errors.push(`${where}.type must be "step" (cut from the card, stands at 90\xB0) or "vfold" (glued piece, stands at 180\xB0); got ${JSON.stringify(e.type)}.`);
    }
  });
  if (errors.length) throw new CardError(errors);
  return { name: x.name ? String(x.name) : "Pop-up card", card, elements };
}
var cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
var validPoints = (p) => Array.isArray(p) && p.length >= 3 && p.length <= 400 && p.every((q) => Array.isArray(q) && q.length === 2 && isNum2(q[0]) && isNum2(q[1]));
function buildCard(input) {
  const spec = resolveCard(input);
  const W = spec.card.width, D = spec.card.depth, T = spec.card.thickness;
  const cardColor = spec.card.color;
  const steps = spec.elements.map((e, i) => ({ e, i })).filter((x) => x.e.type === "step");
  const vfolds = spec.elements.map((e, i) => ({ e, i })).filter((x) => x.e.type === "vfold");
  const display2 = steps.length ? 90 : 180;
  const panels = [];
  const links = [];
  const marks = [];
  const motions = {};
  const colors = {};
  const element = {};
  const glued = [];
  const P1 = display2 === 90 ? "Floor page" : "Right page", P2 = display2 === 90 ? "Back page" : "Left page";
  const sorted = [...steps].sort((a, b) => a.e.x - b.e.x);
  const p1 = [[0, -D], [W, -D], [W, 0]];
  for (const { e } of [...sorted].reverse()) p1.push([e.x + e.width, 0], [e.x + e.width, -e.depth], [e.x, -e.depth], [e.x, 0]);
  p1.push([0, 0]);
  const p2 = [[0, 0]];
  for (const { e } of sorted) p2.push([e.x, 0], [e.x, e.height], [e.x + e.width, e.height], [e.x + e.width, 0]);
  p2.push([W, 0], [W, D], [0, D]);
  const spine = [];
  let cur = 0;
  for (const { e } of sorted) {
    if (e.x > cur + 0.01) spine.push({ a: [cur, 0], b: [e.x, 0] });
    cur = Math.max(cur, e.x + e.width);
  }
  if (W > cur + 0.01) spine.push({ a: [cur, 0], b: [W, 0] });
  panels.push({ id: "page-1", label: P1, role: "base", piece: "card", outline: dedupe(p1) });
  panels.push({ id: "page-2", label: P2, role: "base", piece: "card", outline: dedupe(p2), parent: "page-1", hinge: { a: [0, 0], b: [W, 0], segments: spine }, angle: -180, step: 1 });
  motions["page-1"] = { kind: "base" };
  motions["page-2"] = { kind: "turn", axisY: 0, k: 1 };
  colors["page-1"] = colors["page-2"] = cardColor;
  element["page-1"] = element["page-2"] = -1;
  for (const { e, i } of steps) {
    const x0 = e.x, x1 = e.x + e.width, d = e.depth, h = e.height, P3 = h - d;
    const roof = roofPoints(e.roof ?? "flat", e.width, e.roofHeight ?? 0, e.roofPoints);
    const front = [[x0, -d], [x1, -d], [x1, P3]];
    for (const [u, v] of [...roof].reverse()) front.push([x0 + u, P3 + v]);
    front.push([x0, P3]);
    const top = [[x0, P3]];
    for (const [u, v] of roof) top.push([x0 + u, P3 + v]);
    top.push([x1, P3], [x1, h], [x0, h]);
    const holes = faceOpenings(e.width, h, { windows: e.windows, door: e.door }).map((o) => o.map(([u, v]) => [r22(x0 + u), r22(-d + v)]));
    const fid = `step-${i}-front`, tid = `step-${i}-top`;
    const topSegs = roof.length ? [{ a: [x0, P3], b: [x0 + roof[0][0], P3] }, { a: [x0 + roof[roof.length - 1][0], P3], b: [x1, P3] }].filter((s) => s.b[0] - s.a[0] > 0.01) : void 0;
    panels.push({ id: fid, label: `${e.label} front`, role: "wall", piece: "card", outline: dedupe(front), parent: "page-1", hinge: { a: [x0, -d], b: [x1, -d] }, angle: -90, step: 1, ...holes.length ? { holes } : {} });
    panels.push({ id: tid, label: `${e.label} top`, role: "wall", piece: "card", outline: dedupe(top), parent: fid, hinge: { a: [x0, P3], b: [x1, P3], ...topSegs ? { segments: topSegs } : {} }, angle: 90, step: 1 });
    links.push({ label: `${e.label} back fold`, panel: tid, other: "page-2", a: [x0, h], b: [x1, h], angle: -90 });
    motions[fid] = { kind: "turn", parent: void 0, axisY: -d, k: 1 };
    motions[tid] = { kind: "turn", parent: fid, axisY: P3, k: -1 };
    colors[fid] = colors[tid] = e.color ?? cardColor;
    element[fid] = element[tid] = i;
  }
  let colX = W + 18, colTop = D, colW = 0;
  for (const { e, i } of vfolds) {
    const a = (e.angle ?? 45) * Math.PI / 180, s = Math.sin(a), c = Math.cos(a), tWant = e.tab ?? 9, t = tWant;
    const sil = vShape(e.shape ?? "rect", e.width, e.height, e.points);
    const right = clipHalf(sil, 1), left = clipHalf(sil, -1);
    const W2 = e.width / 2;
    if (colTop - e.height - t < -D && colTop < D) {
      colX += colW + 14;
      colTop = D;
      colW = 0;
    }
    const origin = [r22(colX + W2), r22(colTop - e.height)];
    colTop = colTop - e.height - t - 17;
    colW = Math.max(colW, e.width);
    const at = (q) => [r22(q[0] + origin[0]), r22(q[1] + origin[1])];
    const ridgeTop = ridgeHeight(right ?? [], left ?? []);
    const baseR = baseLength(right ?? [], 1), baseL = baseLength(left ?? [], -1);
    const id = (k) => `v-${i}-${k}`;
    const piece = `v-${i}`;
    const rid = id("right"), lid = id("left");
    if (right) panels.push({ id: rid, label: `${e.label} right half`, role: "wall", piece, outline: dedupe(right.map(at)) });
    if (left) panels.push({ id: lid, label: `${e.label} left half`, role: "wall", piece, outline: dedupe(left.map(at)), parent: rid, hinge: { a: at([0, 0]), b: at([0, Math.max(ridgeTop, 0.01)]) }, angle: 120, step: 1 });
    motions[rid] = { kind: "vfold", part: "right", origin, at: e.at, angle: e.angle ?? 45 };
    motions[lid] = { kind: "vfold", part: "left", origin, at: e.at, angle: e.angle ?? 45 };
    for (const side of [1, -1]) {
      const base = side === 1 ? baseR : baseL;
      const t2 = Math.max(5, Math.min(tWant, (base - 6 - SPINE_CLEARANCE / s) / (0.7 + c / s)));
      const x0 = SPINE_CLEARANCE / s, x0b = (t2 * c + SPINE_CLEARANCE) / s;
      const xe = base, xeb = base - t2 * 0.7;
      const tab = [[x0b, -t2], [xeb, -t2], [xe, 0], [x0, 0]].map(([x, y]) => [r22(side * x), r22(y)]);
      const ok = xeb - x0b > 1 && xe - x0 > 2;
      const tid = id(side === 1 ? "tab-right" : "tab-left");
      const outline = side === 1 ? tab : [...tab].reverse();
      if (ok) {
        panels.push({
          id: tid,
          label: `${e.label} ${side === 1 ? "right" : "left"} tab`,
          role: "glue",
          piece,
          outline: outline.map(at),
          parent: side === 1 ? rid : lid,
          hinge: { a: at([side * x0, 0]), b: at([side * xe, 0]) },
          angle: 90,
          step: 1
        });
        motions[tid] = { kind: "vfold", part: side === 1 ? "tab-right" : "tab-left", origin, at: e.at, angle: e.angle ?? 45 };
        glued.push({ panel: tid, target: side === 1 ? "page-1" : "page-2" });
        const g = side === 1 ? [c, -s] : [c, s], w = side === 1 ? [s, c] : [s, -c];
        const land = tab.map(([x, y]) => [r22(e.at + Math.abs(x) * g[0] + -y * w[0]), r22(Math.abs(x) * g[1] + -y * w[1])]);
        marks.push({ outline: land, label: side === 1 ? `${e.label}` : void 0 });
        colors[tid] = e.color;
        element[tid] = i;
      }
    }
    colors[rid] = colors[lid] = e.color;
    element[rid] = element[lid] = i;
  }
  const data = { spec, width: W, depth: D, display: display2, motions, glued, colors, element };
  const name = spec.name ?? "Pop-up card";
  return {
    format: PATTERN_FORMAT,
    kind: "card",
    name,
    template: "popup-card",
    params: spec,
    units: "mm",
    material: { name: "cardstock", thickness: T, finish: "white" },
    panels,
    seams: [],
    glue: glued.map((g) => ({ flap: g.panel, target: g.target })),
    pieces: [{ id: "card", label: "Card", root: "page-1" }, ...vfolds.map(({ e, i }) => ({ id: `v-${i}`, label: e.label, root: `v-${i}-right` }))],
    steps: [{ n: 1, label: "Open the card" }],
    links,
    marks,
    card: data,
    view: { caption: `${W} \xD7 ${2 * D} mm open, ${W} \xD7 ${D} mm closed \xB7 seen at ${display2}\xB0` }
  };
}
function dedupe(poly) {
  const out = [];
  for (const p of poly) {
    const q = out[out.length - 1];
    if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-6) out.push(p);
  }
  while (out.length > 1 && Math.hypot(out[0][0] - out[out.length - 1][0], out[0][1] - out[out.length - 1][1]) < 1e-6) out.pop();
  const res = [];
  for (let i = 0; i < out.length; i++) {
    const a = out[(i - 1 + out.length) % out.length], b = out[i], c = out[(i + 1) % out.length];
    const cr = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]);
    if (Math.abs(cr) > 1e-7) res.push(b);
  }
  return res;
}
function clipHalf(sil, side) {
  const big = 1e5;
  const half = side === 1 ? [[0, -big], [big, -big], [big, big], [0, big]] : [[-big, -big], [0, -big], [0, big], [-big, big]];
  try {
    const res = import_polygon_clipping3.default.intersection([sil], [half]);
    if (res.length !== 1 || res[0].length !== 1) return null;
    const ring = res[0][0].slice(0, -1).map(([x, y]) => [r22(x), r22(y)]);
    return ring;
  } catch {
    return null;
  }
}
function ridgeHeight(right, left) {
  const on = (poly) => {
    let top = 0;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      if (Math.abs(a[0]) < 1e-6 && Math.abs(b[0]) < 1e-6) top = Math.max(top, a[1], b[1]);
    }
    return top;
  };
  return Math.min(on(right), on(left));
}
function baseLength(poly, side) {
  let best = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    if (Math.abs(a[1]) < 1e-6 && Math.abs(b[1]) < 1e-6) {
      const lo = Math.min(side * a[0], side * b[0]), hi = Math.max(side * a[0], side * b[0]);
      if (lo < 0.01) best = Math.max(best, hi);
    }
  }
  return best;
}

// src/popup/motion.ts
function cardTransforms(p, opening) {
  const data = p.card;
  if (!data) throw new Error("This pattern is not a pop-up card.");
  const theta = Math.max(0, Math.min(180, opening));
  const phi = (180 - theta) * Math.PI / 180;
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
  const r = [ex[0], ey[0], ez[0], ex[1], ey[1], ez[1], ex[2], ey[2], ez[2]];
  const ro = [r[0] * origin[0] + r[1] * origin[1], r[3] * origin[0] + r[4] * origin[1], r[6] * origin[0] + r[7] * origin[1]];
  return { r, t: [at[0] - ro[0], at[1] - ro[1], at[2] - ro[2]] };
}
function ridgeDirection(alphaDeg, phi) {
  const a = alphaDeg * Math.PI / 180, s = Math.sin(a), c = Math.cos(a);
  const g1 = [c, -s, 0];
  const g2 = [c, s * Math.cos(phi), s * Math.sin(phi)];
  const r = cross3(g1, g2);
  if (len3(r) < 1e-9) return [-s, -c, 0];
  return norm3(r);
}
function vfoldTransform(m, phi, page2) {
  const a = m.angle * Math.PI / 180, s = Math.sin(a), c = Math.cos(a);
  const O = [m.at, 0, 0];
  const g1 = [c, -s, 0];
  const g2 = [c, s * Math.cos(phi), s * Math.sin(phi)];
  const r = ridgeDirection(m.angle, phi);
  const neg = (v) => [-v[0], -v[1], -v[2]];
  switch (m.part) {
    case "right":
      return frame(g1, r, cross3(g1, r), O, m.origin);
    case "left": {
      const ex = neg(g2);
      return frame(ex, r, cross3(ex, r), O, m.origin);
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

// src/popup/check.ts
var SWEEP = Array.from({ length: 44 }, (_, i) => 4 + i * 4).concat([180]);
function segHitsTri2(p, q, a, b, c) {
  const d = sub3(q, p);
  const e1 = sub3(b, a), e2 = sub3(c, a);
  const h = cross3(d, e2);
  const det = dot3(e1, h);
  if (Math.abs(det) < 1e-9) return false;
  const f2 = 1 / det;
  const s = sub3(p, a);
  const uu = f2 * dot3(s, h);
  if (uu < 1e-6 || uu > 1 - 1e-6) return false;
  const qq = cross3(s, e1);
  const vv = f2 * dot3(d, qq);
  if (vv < 1e-6 || uu + vv > 1 - 1e-6) return false;
  const t = f2 * dot3(e2, qq);
  return t > 1e-6 && t < 1 - 1e-6;
}
var trisIntersect2 = (A, B) => {
  for (let i = 0; i < 3; i++) if (segHitsTri2(A[i], A[(i + 1) % 3], B[0], B[1], B[2])) return true;
  for (let i = 0; i < 3; i++) if (segHitsTri2(B[i], B[(i + 1) % 3], A[0], A[1], A[2])) return true;
  return false;
};
function validateCard(p, opts = {}) {
  const data = p.card;
  const W = data.width, D = data.depth, t = p.material.thickness;
  const issues = [];
  const checks = [];
  const add = (i) => issues.push(i);
  const check = (name, before, detail) => {
    const errs = issues.slice(before).filter((x) => x.severity === "error").length;
    checks.push({ name, passed: errs === 0, detail: errs ? `${errs} problem${errs > 1 ? "s" : ""}` : detail() });
  };
  const byId = new Map(p.panels.map((x) => [x.id, x]));
  const spec = data.spec;
  const els = spec.elements;
  const label = (i) => els[i]?.label ?? `element ${i + 1}`;
  let n0 = issues.length;
  const steps = els.map((e, i) => ({ e, i })).filter((x) => x.e.type === "step");
  const sorted = [...steps].sort((a, b) => a.e.x - b.e.x);
  for (const { e, i } of steps) {
    const L = label(i);
    if (e.x < 5) add({ severity: "error", code: "STEP_AT_EDGE", message: `${L} starts ${e.x.toFixed(1)} mm from the card's left edge; the paper left there is too thin to hold the card together.`, value: e.x, fix: "Keep at least 5 mm between a block and the card's edge: move it right." });
    if (e.x + e.width > W - 5) add({ severity: "error", code: "STEP_AT_EDGE", message: `${L} ends ${(W - e.x - e.width).toFixed(1)} mm from the card's right edge (the card is ${W} mm wide).`, value: W - e.x - e.width, fix: "Keep at least 5 mm between a block and the card's edge: move it left or make it narrower." });
    if (e.depth > D - 6) add({ severity: "error", code: "STEP_TOO_DEEP", message: `${L} is ${e.depth} mm deep, so its cut runs almost to the edge of the ${D} mm page.`, value: e.depth, fix: `Make it at most ${D - 6} mm deep.` });
    if (e.height > D - 6) add({ severity: "error", code: "STEP_TOO_TALL", message: `${L} is ${e.height} mm tall, so its cut runs almost to the edge of the ${D} mm page.`, value: e.height, fix: `Make it at most ${D - 6} mm tall.` });
    if (e.width < 8) add({ severity: "warning", code: "STEP_NARROW", message: `${L} is only ${e.width} mm wide and will be flimsy.`, value: e.width, fix: "Make blocks at least 8 mm wide." });
    if (e.depth < 5 || e.height < 5) add({ severity: "warning", code: "STEP_SMALL", message: `${L} is ${e.depth} mm deep and ${e.height} mm tall; under 5 mm it barely shows.`, fix: "Make depth and height at least 5 mm." });
    const r = e.roofHeight ?? 0;
    if (r > e.depth - 3) add({ severity: "error", code: "ROOF_TOO_TALL", message: `${L}'s roof is ${r} mm tall but the block is only ${e.depth} mm deep, so the roof would be cut out of the back page.`, value: r, fix: `Make the roof at most ${Math.max(0, e.depth - 3)} mm tall, or make the block deeper.` });
    const top = byId.get(`step-${i}-top`);
    const segs = top?.hinge?.segments ?? (top?.hinge ? [top.hinge] : []);
    const left = segs.length ? segs[0].b[0] - segs[0].a[0] : 0, right = segs.length > 1 ? segs[segs.length - 1].b[0] - segs[segs.length - 1].a[0] : left;
    if (top && (segs.length < (e.roof && e.roof !== "flat" ? 2 : 1) || Math.min(left, right) < ROOF_MARGIN - 0.5))
      add({ severity: "error", code: "ROOF_LEAVES_NO_FOLD", message: `${L}'s roof is so wide that the block's top is held by only ${Math.max(0, Math.min(left, right)).toFixed(1)} mm of fold on one side.`, fix: `Leave at least ${ROOF_MARGIN} mm of fold on each side of the roof.` });
  }
  for (let k = 1; k < sorted.length; k++) {
    const A = sorted[k - 1], B = sorted[k];
    const gap = B.e.x - (A.e.x + A.e.width);
    if (gap < 0) add({ severity: "error", code: "STEPS_OVERLAP", message: `${label(A.i)} and ${label(B.i)} overlap by ${(-gap).toFixed(1)} mm along the spine.`, value: -gap, fix: `Move ${label(B.i)} to x = ${(A.e.x + A.e.width + 4).toFixed(0)} mm or more.` });
    else if (gap < 3) add({ severity: "error", code: "STEPS_TOO_CLOSE", message: `Only ${gap.toFixed(1)} mm of paper between ${label(A.i)} and ${label(B.i)}: it will tear.`, value: gap, fix: "Leave at least 3 mm between blocks, or join them into one wider block." });
  }
  const vfolds = els.map((e, i) => ({ e, i })).filter((x) => x.e.type === "vfold");
  for (const { e, i } of vfolds) {
    const L = label(i);
    const a = e.angle ?? 45;
    if (a < 15 || a > 80) add({ severity: "error", code: "VFOLD_ANGLE", message: `${L} is glued at ${a}\xB0 to the spine; a V-fold needs 15\xB0 to 80\xB0.`, value: a, fix: "Use 30\xB0 to 60\xB0: smaller angles open wider and stand more upright." });
    if (e.at < 2 || e.at > W - 2) add({ severity: "error", code: "VFOLD_OFF_SPINE", message: `${L} sits at ${e.at} mm along a ${W} mm spine.`, value: e.at, fix: "Put `at` inside the card." });
    const right = byId.get(`v-${i}-right`), left = byId.get(`v-${i}-left`);
    if (!right || !left) {
      add({ severity: "error", code: "VFOLD_SHAPE_SPLIT", message: `${L}'s shape falls apart into several pieces when it is split along its centre fold.`, fix: "The shape must be one outline that crosses x = 0 from the base up." });
      continue;
    }
    const o = data.motions[right.id].origin;
    const loc = (poly) => poly.map(([x, y]) => [x - o[0], y - o[1]]);
    const rh = ridgeHeight(loc(right.outline), loc(left.outline));
    if (rh < Math.min(15, e.height * 0.4)) add({ severity: "error", code: "VFOLD_RIDGE_SHORT", message: `${L}'s centre fold is only ${rh.toFixed(1)} mm long, so it will not stand up straight.`, value: rh, fix: "The shape must be solid along its centre line from the base up." });
    for (const [side, poly] of [["right", right], ["left", left]]) {
      const base = baseLength(loc(poly.outline), side === "right" ? 1 : -1);
      const tab = byId.get(`v-${i}-tab-${side}`);
      const glue = tab ? Math.abs(tab.hinge.b[0] - tab.hinge.a[0]) : 0;
      if (!tab || glue < 10) add({ severity: "error", code: "VFOLD_TAB_SHORT", message: tab ? `${L}'s ${side} half is glued along only ${glue.toFixed(1)} mm.` : `${L}'s ${side} half is too narrow at its base (${base.toFixed(1)} mm from the centre fold) to take a glue tab.`, value: glue, fix: "Widen the bottom of the shape or the whole piece so each half has at least 15 mm of base from the centre fold." });
    }
    if ((e.tab ?? 9) < 6) add({ severity: "warning", code: "VFOLD_TAB_NARROW", message: `${L}'s glue tabs are ${e.tab} mm deep; under 6 mm they tend to peel.`, value: e.tab });
  }
  check("Paper rules", n0, () => [steps.length ? `${steps.length} block${steps.length === 1 ? "" : "s"}` : "", vfolds.length ? `${vfolds.length} V-fold${vfolds.length === 1 ? "" : "s"}` : ""].filter(Boolean).join(", ") + (steps.length ? ", at least 3 mm of paper between cuts" : ", glue tabs long enough"));
  const broken = issues.some((x) => x.code === "STEPS_OVERLAP") || steps.some(({ e }) => e.x < 0 || e.x + e.width > W || e.depth >= D || e.height >= D);
  if (broken) return finish();
  n0 = issues.length;
  for (const panel of p.panels) {
    if (panel.outline.length < 3 || area2(panel.outline) < 1) add({ severity: "error", code: "PANEL_DEGENERATE", message: `${panel.label} has no area.`, panels: [panel.id] });
    else if (!isSimple(panel.outline)) add({ severity: "error", code: "PANEL_SELF_INTERSECTS", message: `${panel.label}'s outline crosses itself.`, panels: [panel.id], fix: "For a custom shape, list the points in order around it." });
    if (panel.hinge && panel.parent) {
      const parent = byId.get(panel.parent);
      for (const s2 of panel.hinge.segments ?? [panel.hinge]) {
        if (!segmentOnBoundary(panel.outline, s2.a, s2.b, 0.02) || !segmentOnBoundary(parent.outline, s2.a, s2.b, 0.02))
          add({ severity: "error", code: "HINGE_NOT_ON_PANEL", message: `The fold between ${panel.label} and ${parent.label} does not run along both of their edges.`, panels: [panel.id, parent.id] });
      }
    }
  }
  const boxes = p.panels.map((x) => bbox2(x.outline));
  for (let i = 0; i < p.panels.length; i++) for (let j = i + 1; j < p.panels.length; j++) {
    const A = boxes[i], B = boxes[j];
    if (A.maxX <= B.minX || B.maxX <= A.minX || A.maxY <= B.minY || B.maxY <= A.minY) continue;
    const ov = intersectionArea(p.panels[i].outline, p.panels[j].outline);
    if (ov > 0.5) add({ severity: "error", code: "FLAT_OVERLAP", message: `${p.panels[i].label} and ${p.panels[j].label} overlap by ${ov.toFixed(1)} mm\xB2 on the flat sheet.`, panels: [p.panels[i].id, p.panels[j].id], value: ov, fix: "Check that every block is inside the card and that custom roofs and shapes stay inside their own area." });
  }
  for (const panel of p.panels) for (const h of panel.holes ?? []) {
    const out = differenceArea(h, inset(panel.outline, 2));
    if (out > 0.3) add({ severity: "error", code: "WINDOW_AT_EDGE", message: `A window in ${panel.label} is closer than 2 mm to its edge.`, panels: [panel.id], fix: "Use fewer windows or a bigger face." });
  }
  for (const m of p.marks ?? []) {
    const target = (m.outline[0][1] + m.outline[1][1] + m.outline[2][1]) / 3 < 0 ? byId.get("page-1") : byId.get("page-2");
    const off = differenceArea(m.outline, target.outline);
    if (off > 1) add({ severity: "error", code: "TAB_OFF_PAGE", message: `A glue tab of ${m.label ?? "a V-fold"} lands ${off.toFixed(0)} mm\xB2 off the paper (over a cut-out or past the page edge).`, value: off, fix: "Move the V-fold along the spine, away from the blocks, or make it smaller." });
  }
  check("Flat layout", n0, () => `${p.panels.length} panels, no overlap` + ((p.marks ?? []).length ? `, ${(p.marks ?? []).length} glue tabs land on the paper` : "") + (p.panels.some((x) => x.holes?.length) ? ", windows clear of the edges" : ""));
  const flat = bbox2(p.panels.filter((x) => x.piece === "card").flatMap((x) => x.outline));
  const sheetName = opts.sheet ?? "A4";
  const s = Array.isArray(sheetName) ? sheetName : SHEETS[sheetName];
  if (s) {
    n0 = issues.length;
    const fits = (w, h) => w + 10 <= s[0] && h + 10 <= s[1] || w + 10 <= s[1] && h + 10 <= s[0];
    if (!fits(flat.w, flat.h)) add({ severity: "error", code: "SHEET_TOO_SMALL", message: `The open card is ${flat.w.toFixed(0)} \xD7 ${flat.h.toFixed(0)} mm and does not fit on ${Array.isArray(sheetName) ? "the sheet" : sheetName} (${s[0]} \xD7 ${s[1]} mm) with a 5 mm margin.`, fix: "Use a bigger sheet or a smaller card." });
    const all = bbox2(p.panels.flatMap((x) => x.outline));
    if (fits(flat.w, flat.h) && !fits(all.w, all.h)) add({ severity: "info", code: "PIECES_ON_SECOND_SHEET", message: "The V-fold pieces do not fit beside the card: cut them from a second sheet." });
    check(`Fits on ${Array.isArray(sheetName) ? "the sheet" : sheetName}`, n0, () => `card ${flat.w.toFixed(0)} \xD7 ${flat.h.toFixed(0)} mm open`);
  }
  if (issues.some((x) => x.severity === "error" && ["PANEL_DEGENERATE", "PANEL_SELF_INTERSECTS", "VFOLD_SHAPE_SPLIT"].includes(x.code))) return finish();
  n0 = issues.length;
  const pose = (theta) => {
    const T = cardTransforms(p, theta);
    return { T, at: (id, q) => applyAffine(T.get(id), to3(q)) };
  };
  let worstTear = 0, worstAt = 0;
  for (const th of SWEEP) {
    const { T, at } = pose(th);
    for (const panel of p.panels) if (panel.hinge && panel.parent) for (const q of [panel.hinge.a, panel.hinge.b]) {
      const d = dist3(at(panel.id, q), at(panel.parent, q));
      if (d > worstTear) {
        worstTear = d;
        worstAt = th;
      }
    }
    for (const l of p.links ?? []) for (const q of [l.a, l.b]) {
      const d = dist3(at(l.panel, q), at(l.other, q));
      if (d > worstTear) {
        worstTear = d;
        worstAt = th;
      }
    }
    for (const g of data.glued) {
      const tg = T.get(g.target);
      const n = [tg.r[2], tg.r[5], tg.r[8]], o = tg.t;
      for (const q of byId.get(g.panel).outline) {
        const w = at(g.panel, q);
        const d = Math.abs(dot3(sub3(w, o), n));
        if (d > worstTear) {
          worstTear = d;
          worstAt = th;
        }
      }
    }
  }
  if (worstTear > 0.05) add({ severity: "error", code: "PAPER_TEARS", message: `The paper would stretch by ${worstTear.toFixed(2)} mm at ${worstAt}\xB0: the pieces cannot move together.`, value: worstTear });
  check("Moves as one piece of paper", n0, () => `every fold and glue tab holds from closed to flat (${SWEEP.length} angles)`);
  n0 = issues.length;
  const adjacent = /* @__PURE__ */ new Set();
  const pair = (a, b) => {
    adjacent.add(`${a}|${b}`);
    adjacent.add(`${b}|${a}`);
  };
  for (const panel of p.panels) if (panel.parent) pair(panel.id, panel.parent);
  for (const l of p.links ?? []) pair(l.panel, l.other);
  for (const g of data.glued) pair(g.panel, g.target);
  for (const { i } of vfolds) {
    pair(`v-${i}-right`, "page-2");
    pair(`v-${i}-left`, "page-1");
    pair(`v-${i}-tab-left`, `v-${i}-right`);
    pair(`v-${i}-tab-right`, `v-${i}-left`);
  }
  const shrink = 0.6;
  const local = new Map(p.panels.map((x) => {
    const ins = inset(x.outline, shrink);
    const idx = ins.length >= 3 ? triangulate(ins) : [];
    return [x.id, { ins, idx }];
  }));
  const reported = /* @__PURE__ */ new Set();
  for (const th of SWEEP) {
    const { T } = pose(th);
    const placed = p.panels.map((panel) => {
      const { ins, idx } = local.get(panel.id);
      const m = T.get(panel.id);
      const pts = ins.map((q) => applyAffine(m, to3(q)));
      const tris = [];
      for (let k = 0; k < idx.length; k += 3) tris.push([pts[idx[k]], pts[idx[k + 1]], pts[idx[k + 2]]]);
      const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
      for (const q of pts) for (let c = 0; c < 3; c++) {
        min[c] = Math.min(min[c], q[c]);
        max[c] = Math.max(max[c], q[c]);
      }
      return { panel, pts, tris, min, max };
    });
    for (let i = 0; i < placed.length; i++) for (let j = i + 1; j < placed.length; j++) {
      const A = placed[i], B = placed[j];
      const key2 = `${A.panel.id}|${B.panel.id}`;
      if (adjacent.has(key2) || reported.has(key2)) continue;
      let sep = false;
      for (let c = 0; c < 3; c++) if (A.max[c] < B.min[c] || B.max[c] < A.min[c]) sep = true;
      if (sep) continue;
      let hit = false;
      for (const ta of A.tris) {
        for (const tb of B.tris) if (trisIntersect2(ta, tb)) {
          hit = true;
          break;
        }
        if (hit) break;
      }
      if (hit) {
        reported.add(key2);
        add({ severity: "error", code: "COLLISION", message: `${A.panel.label} runs into ${B.panel.label} when the card is open at ${th}\xB0.`, panels: [A.panel.id, B.panel.id], value: th, fix: collisionFix(p, A.panel, B.panel) });
      }
    }
  }
  check("Nothing collides while it opens and closes", n0, () => `checked every 4\xB0 from 4\xB0 to 180\xB0`);
  n0 = issues.length;
  {
    const { at } = pose(0);
    const worst = /* @__PURE__ */ new Map();
    for (const panel of p.panels) {
      const el = data.element[panel.id];
      if (el < 0) continue;
      for (const q of panel.outline) {
        const w = at(panel.id, q);
        const out = Math.max(-w[0], w[0] - W, -D - w[1], w[1]);
        if (out > (worst.get(el) ?? 0)) worst.set(el, out);
      }
    }
    for (const [el, out] of worst) {
      if (out <= 0.3) continue;
      const e = els[el];
      const fix = e.type === "step" ? `Depth + height + roof must be at most ${D} mm on this ${D} mm page (now ${(e.depth + e.height + (e.roofHeight ?? 0)).toFixed(0)} mm): lower the block or its roof, or make it shallower.` : `Make it about ${Math.ceil(out + 2)} mm shorter, or move it ${Math.ceil(out + 2)} mm away from the edge it crosses, or glue it at a different angle.`;
      add({ severity: "error", code: "STICKS_OUT", message: `${label(el)} sticks ${out.toFixed(1)} mm out of the card when it is closed.`, value: out, fix });
    }
  }
  check("Closes flat inside the card", n0, () => `everything stays inside the ${W} \xD7 ${D} mm closed card`);
  const shown = pose(data.display);
  let hMax = 0, depthMax = 0;
  for (const panel of p.panels) {
    if (data.element[panel.id] < 0) continue;
    for (const q of panel.outline) {
      const w = shown.at(panel.id, q);
      if (data.display === 180) hMax = Math.max(hMax, w[2]);
      else {
        hMax = Math.max(hMax, w[2]);
        depthMax = Math.max(depthMax, -w[1]);
      }
    }
  }
  if (steps.length && vfolds.length) add({ severity: "info", code: "MIXED_ANGLES", message: "This card mixes blocks (they stand at 90\xB0 and lie flat at 180\xB0) with V-folds (they stand best at 180\xB0). It is shown at 90\xB0." });
  checks.push({ name: "Stands up when open", passed: true, detail: data.display === 90 ? `blocks stand up to ${hMax.toFixed(0)} mm tall and ${depthMax.toFixed(0)} mm out from the back page at 90\xB0` : `stands ${hMax.toFixed(0)} mm tall when the card is open flat` });
  return finish();
  function finish() {
    const errors = issues.filter((x) => x.severity === "error").length;
    const warnings = issues.filter((x) => x.severity === "warning").length;
    const ok = errors === 0;
    const all = bbox2(p.panels.flatMap((x) => x.outline));
    const cut = cutSegments(p);
    const glueArea = p.panels.filter((x) => x.role === "glue").reduce((s2, x) => s2 + area2(x.outline), 0);
    const rr = (x) => Math.round(x * 10) / 10;
    return {
      ok,
      summary: ok ? `Opens and closes correctly: ${checks.length} checks passed${warnings ? `, ${warnings} warning${warnings > 1 ? "s" : ""}` : ""}.` : `${errors} problem${errors > 1 ? "s" : ""} found${warnings ? ` and ${warnings} warning${warnings > 1 ? "s" : ""}` : ""}. Fix them and check again.`,
      checks,
      issues,
      measurements: {
        sheet: { width: rr(all.w), height: rr(all.h) },
        boardArea: rr(p.panels.reduce((s2, x) => s2 + area2(x.outline) - (x.holes ?? []).reduce((h2, hh) => h2 + area2(hh), 0), 0)),
        cutLength: rr(totalLength(cut)),
        creaseLength: rr(totalLength(creases(p))),
        glueArea: rr(glueArea),
        panels: p.panels.length,
        pieces: []
      }
    };
  }
}
function collisionFix(p, a, b) {
  const ea = p.card.element[a.id], eb = p.card.element[b.id];
  if (ea >= 0 && eb >= 0 && ea !== eb) return "Move one of them further along the spine, make it smaller, or give both V-folds the same angle (V-folds with the same angle move in parallel and never meet).";
  return "Make the piece smaller or move it along the spine.";
}

// src/export/card-preview.ts
function toCardPreviewHtml(p, report, opts = {}) {
  const c = p.card;
  const steps = c.spec.elements.filter((e) => e.type === "step").length, vf = c.spec.elements.length - steps;
  const what = [steps ? `${steps} cut-out block${steps > 1 ? "s" : ""}` : "", vf ? `${vf} V-fold${vf > 1 ? "s" : ""}` : ""].filter(Boolean).join(" and ");
  const sub = `${c.width} \xD7 ${c.depth} mm closed \xB7 ${what} \xB7 seen at ${c.display}\xB0`;
  const payload = { pattern: p, report, svg: toSvg(p, { profile: "print" }), dxf: toDxf(p), slug: slugify(p.name) };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc2(p.name)}</title>
<style>
:root { --ink: #f2eee6; --muted: #a49c90; --line: rgba(242,238,230,.14); --paper: #fffdfa; --pink: #22201c; --ok: #2f6f49; --bad: #e07a6e; }
* { box-sizing: border-box; }
html, body { margin: 0; height: 100%; overflow: hidden; }
body { font-family: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: var(--ink);
  background: #2a2825; -webkit-font-smoothing: antialiased; font-feature-settings: "tnum" 1; }
#stage { position: fixed; inset: 0; }
#stage canvas { display: block; outline: none; }
#vignette { position: fixed; inset: 0; pointer-events: none; background: radial-gradient(120% 95% at 50% 42%, rgba(0,0,0,0) 55%, rgba(0,0,0,.38) 100%); }
header { position: fixed; top: 34px; left: 42px; pointer-events: none; max-width: 56vw; }
.eyebrow { font-size: 11px; letter-spacing: .18em; text-transform: uppercase; color: var(--muted); font-weight: 600; }
h1 { margin: 10px 0 8px; font-size: 32px; line-height: 1.08; letter-spacing: -.028em; font-weight: 650; }
.sub { font-size: 13.5px; color: var(--muted); }
nav { position: fixed; top: 34px; right: 42px; display: flex; gap: 26px; }
button { font: inherit; color: inherit; cursor: pointer; }
nav button { border: 0; background: none; padding: 4px 0; font-size: 13.5px; font-weight: 550; color: var(--ink); border-bottom: 1px solid transparent; }
nav button:hover { border-bottom-color: var(--ink); }
#checks-btn.bad { color: var(--bad); }
#checks-pop { position: fixed; top: 74px; right: 42px; width: 400px; max-height: 62vh; overflow: auto; padding: 10px 6px; border-radius: 14px; color: #22201c;
  background: rgba(255,253,250,.97); box-shadow: 0 24px 60px -24px rgba(40,30,20,.38), 0 0 0 1px var(--line); opacity: 0; transform: translateY(-6px); pointer-events: none; transition: .18s ease; }
body.show-checks #checks-pop { opacity: 1; transform: none; pointer-events: auto; }
#checks { list-style: none; margin: 0; padding: 0; }
#checks li { display: grid; grid-template-columns: 20px 1fr; gap: 2px 6px; padding: 8px 12px; font-size: 13px; }
#checks li .mark { grid-row: span 2; font-size: 12px; line-height: 19px; color: var(--ok); font-weight: 700; }
#checks li.fail .mark { color: var(--bad); } #checks li.warn .mark { color: #9a6514; }
#checks li .cn { font-weight: 550; } #checks li .cd { color: #8a8277; font-size: 12px; }
#checks li.fail .mark { color: #a8352c; }
.dock { position: fixed; left: 50%; bottom: 32px; transform: translateX(-50%); width: min(640px, calc(100vw - 40px)); display: grid; grid-template-columns: 44px 1fr auto; gap: 18px; align-items: center;
  padding: 12px 14px; border-radius: 20px; background: rgba(48,45,41,.72); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); box-shadow: 0 22px 60px -30px rgba(0,0,0,.6), 0 0 0 1px var(--line); }
#play { width: 44px; height: 44px; border-radius: 50%; border: 0; background: var(--ink); color: #22201c; display: grid; place-items: center; }
#play svg { width: 16px; height: 16px; } #play .i-pause { display: none; } #play.on .i-play { display: none; } #play.on .i-pause { display: block; }
.meta { display: flex; justify-content: space-between; align-items: baseline; margin: 0 0 8px; font-size: 12px; color: var(--muted); letter-spacing: .02em; }
#angle { font-size: 14px; font-weight: 600; color: var(--ink); }
#scrub { -webkit-appearance: none; appearance: none; width: 100%; margin: 0; height: 18px; background: transparent; --p: 0%; }
#scrub::-webkit-slider-runnable-track { height: 4px; border-radius: 4px; background: linear-gradient(90deg, var(--ink) var(--p), rgba(242,238,230,.16) var(--p)); }
#scrub::-moz-range-track { height: 4px; border-radius: 4px; background: rgba(242,238,230,.16); }
#scrub::-moz-range-progress { height: 4px; border-radius: 4px; background: var(--ink); }
#scrub::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; margin-top: -6px; border-radius: 50%; background: #2a2825; border: 1.5px solid var(--ink); }
#scrub::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; background: #fff; border: 1.5px solid var(--ink); }
.seg { display: flex; gap: 2px; }
.seg button { border: 0; background: transparent; padding: 8px 11px; border-radius: 10px; font-size: 12.5px; font-weight: 550; color: var(--muted); }
.seg button:hover { background: rgba(242,238,230,.08); color: var(--ink); }
#dieline { position: fixed; top: 0; right: 0; bottom: 0; width: min(680px, 94vw); background: #fffdfa; color: #22201c; box-shadow: -30px 0 80px -40px rgba(40,30,20,.45);
  transform: translateX(102%); transition: transform .28s cubic-bezier(.2,.8,.2,1); display: flex; flex-direction: column; }
body.show-dieline #dieline { transform: none; }
.dl-head { display: flex; align-items: flex-start; justify-content: space-between; padding: 28px 30px 10px; }
.dl-head h2 { margin: 0; font-size: 18px; letter-spacing: -.01em; font-weight: 650; }
.dl-head p { margin: 5px 0 0; color: #8a8277; font-size: 12.5px; line-height: 1.5; max-width: 470px; }
#dieline-close { border: 0; color: #22201c; background: rgba(34,32,28,.06); width: 32px; height: 32px; border-radius: 50%; font-size: 15px; }
#dieline-art { flex: 1; min-height: 0; padding: 10px 30px; display: flex; align-items: center; justify-content: center; overflow: auto; }
#dieline-art svg { width: 100%; height: auto; max-height: 100%; }
.dl-foot { display: flex; gap: 10px; padding: 16px 30px 30px; }
.dl-foot button { flex: 1; height: 42px; border-radius: 12px; border: 0; box-shadow: 0 0 0 1px rgba(34,32,28,.14); background: #fff; color: #22201c; font-weight: 600; font-size: 13.5px; }
.dl-foot button.primary { background: #22201c; color: #fff; box-shadow: none; }
.hint { position: fixed; left: 42px; bottom: 42px; font-size: 12px; color: var(--muted); }
@media (max-width: 1320px) { .hint { display: none; } }
@media (max-width: 760px) { header { left: 20px; top: 20px; max-width: 80vw; } h1 { font-size: 23px; } nav { top: auto; bottom: 118px; right: 50%; transform: translateX(50%); } .hint { display: none; }
  #checks-pop { right: 12px; left: 12px; width: auto; top: auto; bottom: 160px; } .dock { bottom: 18px; } }
</style>
</head>
<body>
<div id="stage"></div>
<div id="vignette"></div>
<header>
  <div class="eyebrow">Fold engine \xB7 pop-up card</div>
  <h1>${esc2(p.name)}</h1>
  <div class="sub">${esc2(sub)}</div>
</header>
<nav><button id="checks-btn"></button><button id="dieline-btn">Dieline</button></nav>
<div id="checks-pop"><ul id="checks"></ul></div>
<div class="dock">
  <button id="play" aria-label="Play"><svg class="i-play" viewBox="0 0 16 16"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor"/></svg><svg class="i-pause" viewBox="0 0 16 16"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor"/></svg></button>
  <div><div class="meta"><span>Opening</span><span id="angle"></span></div><input id="scrub" type="range" step="0.1" value="2"></div>
  <div class="seg"><button id="to-closed">Closed</button><button id="to-open">Open</button></div>
</div>
<div class="hint">Drag to look around \xB7 scroll to zoom \xB7 space to play</div>
<aside id="dieline">
  <div class="dl-head"><div><h2>Dieline</h2><p>${esc2(`${report.measurements.sheet.width} \xD7 ${report.measurements.sheet.height} mm \xB7 cut ${Math.round(report.measurements.cutLength)} mm \xB7 fold ${Math.round(report.measurements.creaseLength)} mm.`)} ${vf ? "Glue each V-fold's tabs on the dotted marks, printed side down." : "Cut the solid lines, score the folds, then fold the card in half and push each block forward."}</p></div><button id="dieline-close" aria-label="Close">\u2715</button></div>
  <div id="dieline-art"></div>
  <div class="dl-foot"><button id="dl-svg" class="primary">Download SVG</button><button id="dl-dxf">Download DXF</button></div>
</aside>
<script>window.__CARD__ = ${safeJson(payload)};</script>
${viewerTags(opts.viewerModule, "card-viewer")}
</body>
</html>`;
}

// src/popup/report.ts
function cardReportText(p, r, files = {}) {
  const c = p.card;
  const L = [];
  L.push(p.name);
  L.push(r.ok ? `RESULT: opens and closes correctly. ${r.summary.replace(/^Opens and closes correctly: /, "")}` : `RESULT: NOT READY. ${r.summary}`);
  L.push("");
  L.push("Checks:");
  for (const k of r.checks) L.push(`  ${k.passed ? "\u2713" : "\u2717"} ${k.name}: ${k.detail}`);
  if (r.issues.length) {
    L.push("");
    L.push("Issues:");
    for (const i of r.issues) {
      L.push(`  [${i.severity.toUpperCase()} ${i.code}] ${i.message}`);
      if (i.fix) L.push(`      fix: ${i.fix}`);
    }
  }
  const m = r.measurements;
  L.push("");
  L.push("Measurements:");
  L.push(`  Card ${c.width} \xD7 ${c.depth} mm closed, ${c.width} \xD7 ${2 * c.depth} mm open, seen at ${c.display}\xB0`);
  L.push(`  Layout ${m.sheet.width} \xD7 ${m.sheet.height} mm, cut ${(m.cutLength / 10).toFixed(0)} cm, fold ${(m.creaseLength / 10).toFixed(0)} cm${m.glueArea ? `, glue ${(m.glueArea / 100).toFixed(1)} cm\xB2` : ""}`);
  L.push("");
  L.push(c.display === 90 ? "How to make it: cut the solid lines, score the folds, fold the card in half (printed side inside) and push each block forward along its folds." : "How to make it: cut out the card and the V-fold pieces, score the folds, fold each piece along its centre (printed side out), fold its tabs under, and glue them on the dotted marks with the card open flat.");
  const fk = Object.entries(files);
  if (fk.length) {
    L.push("");
    L.push("Files:");
    const what = { svg: "printable dieline", cricut: "Cricut / Silhouette cut file", laser: "laser cut file (red cut, blue score)", dxf: "DXF for laser / CAD", json: "card description (edit and check again)", preview: "3D preview that opens and closes the card, open in a browser" };
    for (const [k, v] of fk) L.push(`  ${v}  (${what[k] ?? k})`);
  }
  return L.join("\n");
}

// src/popup/presets.ts
var CARD_PRESETS = {
  "old-town": {
    summary: "Kirigami street cut from one sheet: five houses with spire, gables, stepped roof, saw-tooth roof and windows. Stands at 90\xB0.",
    spec: {
      name: "Old town",
      card: { width: 150, depth: 105 },
      elements: [
        { type: "step", x: 10, width: 20, depth: 24, height: 54, roof: "spire", windows: { rows: 4, cols: 2 }, label: "Church" },
        { type: "step", x: 34, width: 26, depth: 18, height: 34, roof: "gable", windows: { rows: 2, cols: 2 }, door: true, label: "Bakery" },
        { type: "step", x: 64, width: 24, depth: 28, height: 58, roof: "tiers", windows: { rows: 5, cols: 2 }, label: "Town hall" },
        { type: "step", x: 92, width: 22, depth: 20, height: 40, roof: "arch", windows: { rows: 3, cols: 2, shape: "arched" }, label: "Chapel" },
        { type: "step", x: 118, width: 22, depth: 22, height: 30, roof: "sawtooth", windows: { rows: 2, cols: 2 }, door: true, label: "Workshop" }
      ]
    }
  },
  castle: {
    summary: "Kirigami castle: a crenellated keep with an arched door between two spired towers. Stands at 90\xB0.",
    spec: {
      name: "Castle",
      card: { width: 150, depth: 105 },
      elements: [
        { type: "step", x: 22, width: 20, depth: 30, height: 56, roof: "spire", windows: { rows: 3, cols: 1, shape: "arched" }, label: "West tower" },
        { type: "step", x: 46, width: 58, depth: 22, height: 42, roof: "crenels", roofHeight: 8, windows: { rows: 1, cols: 4, shape: "arched" }, door: true, label: "Keep" },
        { type: "step", x: 108, width: 20, depth: 30, height: 56, roof: "spire", windows: { rows: 3, cols: 1, shape: "arched" }, label: "East tower" }
      ]
    }
  },
  forest: {
    summary: "Three V-folds glued across the spine: a mountain range at the back, a forest in the middle, a fir tree in front. Stands when the card is open flat (180\xB0).",
    spec: {
      name: "Into the forest",
      card: { width: 150, depth: 105, color: "#f3eee4" },
      elements: [
        { type: "vfold", at: 118, angle: 60, width: 110, height: 62, shape: "mountains", label: "Mountains" },
        { type: "vfold", at: 76, angle: 60, width: 92, height: 54, shape: "forest", label: "Forest" },
        { type: "vfold", at: 38, angle: 60, width: 52, height: 34, shape: "tree", label: "Fir tree" }
      ]
    }
  },
  love: {
    summary: "A big heart standing in the middle of the card with a small one in front of it. Stands when the card is open flat (180\xB0).",
    spec: {
      name: "With love",
      card: { width: 150, depth: 105, color: "#f7f1ea" },
      elements: [
        { type: "vfold", at: 92, angle: 70, width: 96, height: 76, shape: "heart", label: "Big heart" },
        { type: "vfold", at: 40, angle: 70, width: 56, height: 36, shape: "heart", color: "#e2838a", label: "Small heart" }
      ]
    }
  }
};

// src/popup/index.ts
function makeCard(spec, opts = {}) {
  const pattern = buildCard(spec);
  return { pattern, report: validateCard(pattern, opts) };
}
function writeCard(p, report, outDir, formats = ["svg", "dxf", "json", "preview"], baseName) {
  const dir = resolve2(outDir);
  mkdirSync2(dir, { recursive: true });
  const base = baseName ? slugify(baseName) : slugify(p.name);
  const files = {};
  const put = (key2, name, data) => {
    const f2 = join3(dir, name);
    writeFileSync2(f2, data);
    files[key2] = f2;
  };
  for (const fmt2 of formats) {
    if (fmt2 === "svg") put("svg", `${base}.svg`, toSvg(p, { profile: "print" }));
    else if (fmt2 === "cricut" || fmt2 === "laser") put(fmt2, `${base}.${fmt2}.svg`, toSvg(p, { profile: fmt2 }));
    else if (fmt2 === "dxf") put("dxf", `${base}.dxf`, toDxf(p));
    else if (fmt2 === "json") put("json", `${base}.card.json`, JSON.stringify(p.card.spec, null, 2));
    else if (fmt2 === "preview") put("preview", `${base}.preview.html`, toCardPreviewHtml(p, report));
  }
  return files;
}
var CARD_GUIDE = `A pop-up card is described as JSON: {"name", "card": {"width", "depth", "thickness", "color"}, "elements": [...]}.

Card frame (mm): the spine (centre fold) runs along x from 0 to card.width. Page 1 is on one side of it (depth card.depth), page 2 on the other. Defaults: width 150, depth 105 (A6 closed, A5 open), thickness 0.3 mm cardstock.

Two kinds of element. Use one kind per card: blocks stand at 90\xB0 and lie flat at 180\xB0, V-folds stand best at 180\xB0.

1. "step": a block cut from the card itself (kirigami, parallel fold). One sheet, no glue. The card is seen half open at 90\xB0, like a stage: page 1 is the floor, page 2 the back wall.
   Fields: x (left edge along the spine), width, depth (how far the front face stands out from the back wall), height (front face height), roof ("flat", "gable", "arch", "tiers", "spire", "crenels", "sawtooth" or "custom" with roofPoints [[u, v], ...], u from 0 to width, v up from the top, first and last v = 0), roofHeight (0 = automatic), windows {"rows", "cols", "shape": "square" | "arched" | "round"}, door (true/false), label, color.
   Rules: at least 5 mm from the card's side edges and 3 mm between blocks; roof height at most depth - 3; depth + height + roof at most card.depth so it closes inside the card.
   Skylines look best with blocks of different heights and depths side by side.

2. "vfold": a separate piece glued across the spine with two tabs. The card is seen open flat at 180\xB0, looking along the spine from x = 0. The piece leans toward x = 0 when the card closes.
   Fields: at (where the foot of its centre fold sits on the spine), angle (glue lines to spine, 15\xB0 to 80\xB0, default 45: larger angles open the V flatter and face you more), width (both halves), height, shape ("tree", "forest", "mountains", "heart", "house", "castle", "rect" or "custom" with points [[x, y], ...], x from -width/2 to width/2, y from 0 up), tab (glue tab depth, default 9), label, color.
   Rules: it must close inside the card (height \xD7 sin(angle) at most \`at\`, and the halves must stay on the pages). Give layered V-folds the same angle: they then move in parallel and never collide. Put tall ones at the back (large \`at\`) and small ones in front.

The engine builds the dieline, moves the card from closed to flat, and reports every problem with a fix: paper too thin between cuts, a part that sticks out of the closed card, parts that collide while it opens, glue tabs that miss the paper.`;

// src/mcp/tools.ts
var cardProp = { type: "object", description: 'The card: {"name", "card": {"width", "depth"}, "elements": [...]} as described by list_popup_parts. Give this or preset.' };
var presetProp = { type: "string", enum: Object.keys(CARD_PRESETS), description: "Start from an example card instead of writing one." };
var CARD_DESC = "Build a pop-up card (blocks cut from the card, or V-fold pieces glued across the spine), move it from closed to flat to check it (paper between cuts, tearing, collisions while it opens, parts sticking out of the closed card, glue tabs on the paper), and return the dieline and a 3D preview that opens and closes the card. Call list_popup_parts first. Read the result: if it says NOT READY, change the card as the fixes suggest and call again.";
var cardTools = {
  list: {
    name: "list_popup_parts",
    title: "List pop-up card parts",
    description: "How to describe a pop-up card for make_popup_card: the two kinds of element (blocks cut from the card that stand at 90\xB0, V-folds glued across the spine that stand at 180\xB0), every field with its unit, the roof and silhouette shapes, the rules, and example cards. Call this before make_popup_card.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true },
    run() {
      const ex = Object.entries(CARD_PRESETS).map(([k, v]) => `## ${k}
${v.summary}
${JSON.stringify(v.spec)}`).join("\n\n");
      return text(`${CARD_GUIDE}

Example cards (pass the name as preset, or copy and edit the JSON):

${ex}`, { presets: CARD_PRESETS });
    }
  }
};
var getCard = (a) => {
  if (a.card) return typeof a.card === "string" ? JSON.parse(a.card) : a.card;
  if (a.preset) {
    const pr = CARD_PRESETS[String(a.preset)];
    if (!pr) throw new Error(`Unknown preset "${a.preset}". Available: ${Object.keys(CARD_PRESETS).join(", ")}.`);
    return pr.spec;
  }
  throw new Error("Give `card` (a card description) or `preset`.");
};
var cardFail = (e) => fail(e instanceof CardError ? `Invalid card:
- ${e.errors.join("\n- ")}` : e.message);
var parseSheet = (s) => {
  if (typeof s !== "string" || !s) return void 0;
  const m = /^(\d+(?:\.\d+)?)\s*[x×]\s*(\d+(?:\.\d+)?)$/i.exec(s.trim());
  return m ? [Number(m[1]), Number(m[2])] : s;
};
var sheetProp = { type: "string", description: `Sheet the layout must fit: ${Object.keys(SHEETS).join(", ")}, or "WxH" in mm (e.g. "500x700").` };
var formatsProp = (dflt) => ({
  type: "array",
  items: { type: "string", enum: ALL_FORMATS },
  description: `Outputs. svg = printable dieline, cricut / laser = machine cut files, dxf = CAD / laser, json = editable pattern, preview = animated 3D fold preview. Default: ${dflt}.`
});
var patternProps = (withPath) => ({
  pattern: { type: "object", description: `A pattern object (the JSON from make_box, possibly edited).${withPath ? " Give this or path." : ""}` },
  ...withPath ? { path: { type: "string", description: "Path to a pattern .json file. Give this or pattern." } } : {}
});
var paramsProp = { type: "object", additionalProperties: { type: ["number", "string"] }, description: 'Template parameters, e.g. {"length": 60, "width": 40, "height": 100, "thickness": 0.4, "finish": "white"}. Missing ones use defaults.' };
var templateProp = { type: "string", enum: TEMPLATES.map((t) => t.id), description: "Template id from list_box_templates." };
var getFormats = (f2) => {
  if (!Array.isArray(f2)) return void 0;
  const bad = f2.filter((x) => !ALL_FORMATS.includes(x));
  if (bad.length) throw new Error(`Unknown format ${bad.join(", ")}. Use: ${ALL_FORMATS.join(", ")}.`);
  return f2;
};
var build2 = (a) => {
  try {
    return buildFromTemplate(String(a.template), a.params ?? {});
  } catch (e) {
    return fail(e instanceof ParamError ? `Invalid parameters:
- ${e.errors.join("\n- ")}` : e.message);
  }
};
var netProp = {
  type: "object",
  description: "The flat net, panel by panel. See the tool description.",
  properties: {
    name: { type: "string", description: 'What it is, e.g. "Hexagon gift box 80 mm".' },
    thickness: { type: "number", description: "Board thickness in mm (paper 0.1, cardstock 0.3, folding carton 0.4-0.6, E-flute 1.5). Default 0.4." },
    finish: { type: "string", enum: ["kraft", "white", "black"] },
    panels: {
      type: "array",
      description: "First the panel that stays flat on the table (width + height, no `on`), then every other panel with `on` and `edge`.",
      items: {
        type: "object",
        properties: {
          id: { type: "string", description: 'Short unique name, no dots or spaces, e.g. "front", "lid-tuck".' },
          label: { type: "string", description: 'Name shown to the person folding, e.g. "Top lid". Default: from the id.' },
          role: { type: "string", enum: ["wall", "base", "lid", "tuck", "dust", "glue", "flap", "header"], description: 'What it does. "lid" is checked to close the opening, "tuck"/"dust" are flaps that go inside. Default "wall" ("glue" when glueTo is set).' },
          on: { type: "string", description: "Panel it folds from. Leave out for the first panel." },
          edge: { type: "string", description: "Edge of `on` it folds along, as drawn on the flat sheet: top, bottom, left, right (y points up the sheet). Panels without such a name use e0, e1... (listed in every result)." },
          width: { type: "number", description: "Length along the fold line, mm. Default: the whole edge. First panel: its width." },
          height: { type: "number", description: "How far it reaches from the fold line, mm. First panel: its height." },
          at: { type: "number", description: "Start of the fold line, mm from the start of the edge (the end nearest the left of the sheet, or the bottom for vertical edges). Default 0." },
          inset: { type: "number", description: "Shorten the fold line at both ends, mm (clearance for flaps). Also insetStart / insetEnd." },
          insetStart: { type: "number" },
          insetEnd: { type: "number" },
          taper: { type: "number", description: "Pull the far edge in at both ends, mm (trapezoid flaps). Also taperStart / taperEnd." },
          taperStart: { type: "number" },
          taperEnd: { type: "number" },
          round: { type: "number", description: "Round the two far corners, mm (tuck flaps)." },
          sides: { type: "integer", description: "Regular polygon with this many sides, one on the fold line (hexagon lids, prism ends). `width` is the side length." },
          points: { type: "array", items: { type: "array", items: { type: "number" } }, description: "Any shape: [x, y] points in mm, x along the fold line from its start, y away from the parent. Must include [0, 0] and [width, 0]." },
          fold: { type: "number", description: "Fold angle in degrees, -180 to 180. 90 = right angle, 180 = flat against its parent, 60 for a hexagonal tube. Positive folds up off the table (printed side outside). Default 90." },
          glueTo: { type: "string", description: "Glue flaps: the panel it is glued to." },
          layer: { type: "integer", description: "Stacking where panels overlap once folded: 0 outside, 1 just inside, 2 further in. Glue flaps default to 1; tuck and dust flaps usually 1." },
          piece: { type: "string", description: "First panel of a separate piece of board only (e.g. a lid made apart)." }
        },
        required: ["id"]
      }
    },
    steps: { type: "array", description: "Assembly order, for the step-by-step guide. Every folding panel in one step.", items: { type: "object", properties: { say: { type: "string", description: 'One short instruction, e.g. "Fold the walls up and glue the tube".' }, folds: { type: "array", items: { type: "string" } } }, required: ["say", "folds"] } },
    seams: { type: "array", description: 'Free edges that must meet once folded, e.g. [["left.right", "front.left"]] for the closing corner of a tube.', items: { type: "array", items: { type: "string" } } },
    size: { type: "array", items: { type: "number" }, description: "Expected folded size between panel mid-planes, mm, any order. Checked." },
    closedSides: { type: "integer", description: "How many sides of the folded box must be fully closed: 6 closed box, 5 open tray. Checked." },
    front: { type: "string", description: "Panel to face the viewer in the 3D preview." }
  },
  required: ["name", "panels"]
};
var DESIGN_DESC = [
  "Design your own box, tray, sleeve, gift box or any folded shape when no template fits, and have the engine fold it in 3D and check it.",
  "Describe the flat net panel by panel, as you would draw it on paper: the first panel lies flat (width and height); every other panel folds `on` a panel, along one of its `edge`s (top, bottom, left, right as drawn on the sheet), reaches `height` mm from that fold and folds by `fold` degrees.",
  "The engine computes the exact outlines, folds the net and runs every check (flat overlap, glue flaps, lids, collisions, size, closed sides, edges that should meet) and lists the open edges and each panel's edge names.",
  "Read the result: if it is NOT READY or cannot be built, change the net as the messages say and call again. Most boxes need 2-4 rounds.",
  "Give `steps` with one short sentence each: they become the step-by-step assembly guide in the 3D preview and in the result.",
  'Example (open tray 80 x 60 x 30 mm): {"name": "Tray", "size": [80, 60, 30], "closedSides": 5, "panels": [{"id": "base", "width": 80, "height": 60}, {"id": "front", "on": "base", "edge": "bottom", "height": 30}, {"id": "back", "on": "base", "edge": "top", "height": 30}, {"id": "left", "on": "base", "edge": "left", "height": 30}, {"id": "right", "on": "base", "edge": "right", "height": 30}, {"id": "lf", "label": "Corner flap", "on": "left", "edge": "bottom", "height": 14, "insetEnd": 0.6, "taperEnd": 4, "glueTo": "front"}, ...], "steps": [{"say": "Fold the corner flaps in", "folds": ["lf", ...]}, {"say": "Raise the walls and glue the corners", "folds": ["front", "back", "left", "right"]}]}'
].join(" ");
var getNet = (a) => typeof a.net === "string" ? JSON.parse(a.net) : a.net;
var isResult = (x) => !!x && typeof x === "object" && "content" in x;
var listTool = {
  name: "list_box_templates",
  title: "List box templates",
  description: "List the parametric box families the fold engine can build (tuck end cartons, trays, lid boxes, drawers, prisms, displays), with when to use each and every parameter with its unit, default and range. Call this first to choose a template.",
  inputSchema: { type: "object", properties: {} },
  annotations: { readOnlyHint: true },
  run() {
    const t = describeTemplates();
    const lines = t.map((x) => [
      `## ${x.id} \u2014 ${x.name}`,
      x.summary,
      `Use for: ${x.useFor}`,
      "Parameters:",
      ...x.params.map((p) => `  - ${p.name}${p.unit ? ` (${p.unit})` : ""}: ${p.description} Default ${p.default}${p.min !== void 0 ? `, min ${p.min}` : ""}${p.max !== void 0 ? `, max ${p.max}` : ""}${p.options ? `, one of ${p.options.join(" | ")}` : ""}.`)
    ].join("\n"));
    return text(`All sizes are inside sizes in millimetres: the product must fit in them. Add a little play (1-2 mm) around the product.

${lines.join("\n\n")}

None of these fits? Design your own net with design_pattern: the engine folds and checks it the same way.`, { templates: t });
  }
};
var CHECK_DESC = "Fold a full pattern JSON (a make_box or design_pattern result you edited by hand: panels with exact outlines in mm, a parent panel, a fold line and an angle each) and report every problem with a fix. To design a new shape, design_pattern is much easier: you describe panels by size and the engine computes the outlines.";
var MAKE_DESC = "Build a box from a template and its sizes, fold it in 3D to check it (fold lines, closing edges, glue flaps, lids, collisions, size, closed sides, sheet size), and return the cut files and an animated 3D preview. Read the result: if it says NOT READY, change the parameters as the fixes suggest and call again.";
function localTools(defaultOut) {
  const getPattern = (a) => {
    if (typeof a.path === "string" && a.path) return loadPattern(resolve3(a.path));
    if (a.pattern) return asPattern(typeof a.pattern === "string" ? JSON.parse(a.pattern) : a.pattern);
    throw new Error("Give either `pattern` or `path`.");
  };
  return [
    listTool,
    {
      name: "make_box",
      title: "Make a box pattern",
      description: MAKE_DESC + " Files are written to out_dir.",
      inputSchema: { type: "object", properties: { template: templateProp, params: paramsProp, sheet: sheetProp, formats: formatsProp("svg, dxf, json, preview"), out_dir: { type: "string", description: "Folder for the files. Default: ./fold-engine-output (or $FOLD_ENGINE_OUT)." }, name: { type: "string", description: "Base name for the files." } }, required: ["template"] },
      run(a) {
        const p = build2(a);
        if (isResult(p)) return p;
        const report = validate(p, { sheet: parseSheet(a.sheet) });
        const files = writePattern(p, report, a.out_dir ? resolve3(a.out_dir) : defaultOut(), getFormats(a.formats), a.name);
        return text(reportText(p, report, files), { ok: report.ok, report, files });
      }
    },
    {
      name: "design_pattern",
      title: "Design a custom box",
      description: DESIGN_DESC + " Files are written to out_dir once it folds correctly (or when write_anyway is true).",
      inputSchema: { type: "object", properties: { net: netProp, sheet: sheetProp, formats: formatsProp("svg, dxf, json, preview"), out_dir: { type: "string", description: "Folder for the files. Default: ./fold-engine-output (or $FOLD_ENGINE_OUT)." }, write_anyway: { type: "boolean", description: "Write the files even when the check finds problems." } }, required: ["net"] },
      run(a) {
        const d = designNet(getNet(a), { sheet: parseSheet(a.sheet) });
        if (!d.pattern || !d.report) return { content: [{ type: "text", text: d.text }], structuredContent: { ok: false, errors: d.net.errors, edges: d.net.edges }, isError: false };
        const files = d.ok || a.write_anyway ? writePattern(d.pattern, d.report, a.out_dir ? resolve3(a.out_dir) : defaultOut(), getFormats(a.formats)) : {};
        const fk = Object.entries(files);
        const tail = fk.length ? `

Files:
${fk.map(([k, v]) => `  ${v}  (${k})`).join("\n")}` : d.ok ? "" : "\n\nNo files written until it folds correctly.";
        return text(d.text + tail, { ok: d.ok, report: d.report, files, edges: d.net.edges, pattern: d.pattern });
      }
    },
    {
      name: "check_pattern",
      title: "Check a pattern",
      description: CHECK_DESC,
      inputSchema: { type: "object", properties: { ...patternProps(true), sheet: sheetProp } },
      annotations: { readOnlyHint: true },
      run(a) {
        const p = getPattern(a);
        const report = validate(p, { sheet: parseSheet(a.sheet) });
        return text(reportText(p, report), { ok: report.ok, report });
      }
    },
    {
      name: "export_pattern",
      title: "Export a pattern",
      description: "Write cut files (SVG, Cricut, laser, DXF), the pattern JSON and the 3D fold preview for a pattern object or file.",
      inputSchema: { type: "object", properties: { ...patternProps(true), formats: formatsProp("all"), out_dir: { type: "string", description: "Folder for the files." }, name: { type: "string", description: "Base name for the files." }, sheet: sheetProp } },
      run(a) {
        const p = getPattern(a);
        const report = validate(p, { sheet: parseSheet(a.sheet) });
        const files = writePattern(p, report, a.out_dir ? resolve3(a.out_dir) : defaultOut(), getFormats(a.formats) ?? ALL_FORMATS, a.name);
        return text(reportText(p, report, files), { ok: report.ok, files });
      }
    },
    cardTools.list,
    {
      name: "make_popup_card",
      title: "Make a pop-up card",
      description: CARD_DESC + " Files are written to out_dir.",
      inputSchema: { type: "object", properties: { card: cardProp, preset: presetProp, sheet: sheetProp, formats: formatsProp("svg, dxf, json, preview"), out_dir: { type: "string", description: "Folder for the files. Default: ./fold-engine-output (or $FOLD_ENGINE_OUT)." }, name: { type: "string", description: "Base name for the files." } } },
      run(a) {
        let made;
        try {
          made = makeCard(getCard(a), { sheet: parseSheet(a.sheet) });
        } catch (e) {
          return cardFail(e);
        }
        const { pattern: p, report } = made;
        const files = writeCard(p, report, a.out_dir ? resolve3(a.out_dir) : defaultOut(), getFormats(a.formats), a.name);
        return text(cardReportText(p, report, files), { ok: report.ok, report, files, card: p.card.spec });
      }
    }
  ];
}

// src/mcp.ts
var tools = localTools(() => resolve4(process.env.FOLD_ENGINE_OUT ?? "fold-engine-output"));
var rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
var send = (o) => process.stdout.write(JSON.stringify(o) + "\n");
rl.on("line", (line) => {
  if (!line.trim()) return;
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
    return;
  }
  for (const m of Array.isArray(msg) ? msg : [msg]) {
    const r = handle(m, tools);
    if (r) send(r);
  }
});
