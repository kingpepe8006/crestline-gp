// Three.js library (third party, rarely edited)
var Gh = Object.defineProperty;
var Hh = (i, t, e) =>
  t in i
    ? Gh(i, t, { enumerable: !0, configurable: !0, writable: !0, value: e })
    : (i[t] = e);
var N = (i, t, e) => Hh(i, typeof t != "symbol" ? t + "" : t, e);
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) n(s);
  new MutationObserver((s) => {
    for (const r of s)
      if (r.type === "childList")
        for (const o of r.addedNodes)
          o.tagName === "LINK" && o.rel === "modulepreload" && n(o);
  }).observe(document, { childList: !0, subtree: !0 });
  function e(s) {
    const r = {};
    return (
      s.integrity && (r.integrity = s.integrity),
      s.referrerPolicy && (r.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === "use-credentials"
        ? (r.credentials = "include")
        : s.crossOrigin === "anonymous"
          ? (r.credentials = "omit")
          : (r.credentials = "same-origin"),
      r
    );
  }
  function n(s) {
    if (s.ep) return;
    s.ep = !0;
    const r = e(s);
    fetch(s.href, r);
  }
})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */ const Xa = "172",
  Vh = 0,
  ul = 1,
  Wh = 2,
  Yc = 1,
  Kc = 2,
  Gn = 3,
  ci = 0,
  un = 1,
  sn = 2,
  ai = 0,
  wi = 1,
  dl = 2,
  fl = 3,
  pl = 4,
  Xh = 5,
  Mi = 100,
  qh = 101,
  Yh = 102,
  Kh = 103,
  $h = 104,
  Zh = 200,
  Jh = 201,
  jh = 202,
  Qh = 203,
  ea = 204,
  na = 205,
  tu = 206,
  eu = 207,
  nu = 208,
  iu = 209,
  su = 210,
  ru = 211,
  ou = 212,
  au = 213,
  lu = 214,
  ia = 0,
  sa = 1,
  ra = 2,
  cs = 3,
  oa = 4,
  aa = 5,
  la = 6,
  ca = 7,
  $c = 0,
  cu = 1,
  hu = 2,
  li = 0,
  uu = 1,
  du = 2,
  fu = 3,
  Zc = 4,
  pu = 5,
  mu = 6,
  gu = 7,
  Jc = 300,
  hs = 301,
  us = 302,
  ha = 303,
  ua = 304,
  Zr = 306,
  mn = 1e3,
  Vn = 1001,
  da = 1002,
  pn = 1003,
  vu = 1004,
  nr = 1005,
  Cn = 1006,
  eo = 1007,
  yi = 1008,
  qn = 1009,
  jc = 1010,
  Qc = 1011,
  Vs = 1012,
  qa = 1013,
  Ti = 1014,
  Rn = 1015,
  js = 1016,
  Ya = 1017,
  Ka = 1018,
  ds = 1020,
  th = 35902,
  eh = 1021,
  nh = 1022,
  wn = 1023,
  ih = 1024,
  sh = 1025,
  as = 1026,
  fs = 1027,
  $a = 1028,
  Za = 1029,
  rh = 1030,
  Ja = 1031,
  ja = 1033,
  Ur = 33776,
  Fr = 33777,
  Or = 33778,
  Br = 33779,
  fa = 35840,
  pa = 35841,
  ma = 35842,
  ga = 35843,
  va = 36196,
  _a = 37492,
  xa = 37496,
  Ma = 37808,
  Sa = 37809,
  ya = 37810,
  Ea = 37811,
  wa = 37812,
  ba = 37813,
  Ta = 37814,
  Aa = 37815,
  Ca = 37816,
  Ra = 37817,
  Pa = 37818,
  La = 37819,
  Da = 37820,
  Ia = 37821,
  zr = 36492,
  Na = 36494,
  Ua = 36495,
  oh = 36283,
  Fa = 36284,
  Oa = 36285,
  Ba = 36286,
  _u = 3200,
  xu = 3201,
  ah = 0,
  Mu = 1,
  oi = "",
  Oe = "srgb",
  ps = "srgb-linear",
  Hr = "linear",
  De = "srgb",
  Fi = 7680,
  ml = 519,
  Su = 512,
  yu = 513,
  Eu = 514,
  lh = 515,
  wu = 516,
  bu = 517,
  Tu = 518,
  Au = 519,
  gl = 35044,
  vl = "300 es",
  Wn = 2e3,
  Vr = 2001;
class _s {
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    const n = this._listeners;
    (n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e));
  }
  hasEventListener(t, e) {
    if (this._listeners === void 0) return !1;
    const n = this._listeners;
    return n[t] !== void 0 && n[t].indexOf(e) !== -1;
  }
  removeEventListener(t, e) {
    if (this._listeners === void 0) return;
    const s = this._listeners[t];
    if (s !== void 0) {
      const r = s.indexOf(e);
      r !== -1 && s.splice(r, 1);
    }
  }
  dispatchEvent(t) {
    if (this._listeners === void 0) return;
    const n = this._listeners[t.type];
    if (n !== void 0) {
      t.target = this;
      const s = n.slice(0);
      for (let r = 0, o = s.length; r < o; r++) s[r].call(this, t);
      t.target = null;
    }
  }
}
const tn = [
  "00",
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "0a",
  "0b",
  "0c",
  "0d",
  "0e",
  "0f",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "1a",
  "1b",
  "1c",
  "1d",
  "1e",
  "1f",
  "20",
  "21",
  "22",
  "23",
  "24",
  "25",
  "26",
  "27",
  "28",
  "29",
  "2a",
  "2b",
  "2c",
  "2d",
  "2e",
  "2f",
  "30",
  "31",
  "32",
  "33",
  "34",
  "35",
  "36",
  "37",
  "38",
  "39",
  "3a",
  "3b",
  "3c",
  "3d",
  "3e",
  "3f",
  "40",
  "41",
  "42",
  "43",
  "44",
  "45",
  "46",
  "47",
  "48",
  "49",
  "4a",
  "4b",
  "4c",
  "4d",
  "4e",
  "4f",
  "50",
  "51",
  "52",
  "53",
  "54",
  "55",
  "56",
  "57",
  "58",
  "59",
  "5a",
  "5b",
  "5c",
  "5d",
  "5e",
  "5f",
  "60",
  "61",
  "62",
  "63",
  "64",
  "65",
  "66",
  "67",
  "68",
  "69",
  "6a",
  "6b",
  "6c",
  "6d",
  "6e",
  "6f",
  "70",
  "71",
  "72",
  "73",
  "74",
  "75",
  "76",
  "77",
  "78",
  "79",
  "7a",
  "7b",
  "7c",
  "7d",
  "7e",
  "7f",
  "80",
  "81",
  "82",
  "83",
  "84",
  "85",
  "86",
  "87",
  "88",
  "89",
  "8a",
  "8b",
  "8c",
  "8d",
  "8e",
  "8f",
  "90",
  "91",
  "92",
  "93",
  "94",
  "95",
  "96",
  "97",
  "98",
  "99",
  "9a",
  "9b",
  "9c",
  "9d",
  "9e",
  "9f",
  "a0",
  "a1",
  "a2",
  "a3",
  "a4",
  "a5",
  "a6",
  "a7",
  "a8",
  "a9",
  "aa",
  "ab",
  "ac",
  "ad",
  "ae",
  "af",
  "b0",
  "b1",
  "b2",
  "b3",
  "b4",
  "b5",
  "b6",
  "b7",
  "b8",
  "b9",
  "ba",
  "bb",
  "bc",
  "bd",
  "be",
  "bf",
  "c0",
  "c1",
  "c2",
  "c3",
  "c4",
  "c5",
  "c6",
  "c7",
  "c8",
  "c9",
  "ca",
  "cb",
  "cc",
  "cd",
  "ce",
  "cf",
  "d0",
  "d1",
  "d2",
  "d3",
  "d4",
  "d5",
  "d6",
  "d7",
  "d8",
  "d9",
  "da",
  "db",
  "dc",
  "dd",
  "de",
  "df",
  "e0",
  "e1",
  "e2",
  "e3",
  "e4",
  "e5",
  "e6",
  "e7",
  "e8",
  "e9",
  "ea",
  "eb",
  "ec",
  "ed",
  "ee",
  "ef",
  "f0",
  "f1",
  "f2",
  "f3",
  "f4",
  "f5",
  "f6",
  "f7",
  "f8",
  "f9",
  "fa",
  "fb",
  "fc",
  "fd",
  "fe",
  "ff",
];
let _l = 1234567;
const Ns = Math.PI / 180,
  Ws = 180 / Math.PI;
function Ri() {
  const i = (Math.random() * 4294967295) | 0,
    t = (Math.random() * 4294967295) | 0,
    e = (Math.random() * 4294967295) | 0,
    n = (Math.random() * 4294967295) | 0;
  return (
    tn[i & 255] +
    tn[(i >> 8) & 255] +
    tn[(i >> 16) & 255] +
    tn[(i >> 24) & 255] +
    "-" +
    tn[t & 255] +
    tn[(t >> 8) & 255] +
    "-" +
    tn[((t >> 16) & 15) | 64] +
    tn[(t >> 24) & 255] +
    "-" +
    tn[(e & 63) | 128] +
    tn[(e >> 8) & 255] +
    "-" +
    tn[(e >> 16) & 255] +
    tn[(e >> 24) & 255] +
    tn[n & 255] +
    tn[(n >> 8) & 255] +
    tn[(n >> 16) & 255] +
    tn[(n >> 24) & 255]
  ).toLowerCase();
}
function de(i, t, e) {
  return Math.max(t, Math.min(e, i));
}
function Qa(i, t) {
  return ((i % t) + t) % t;
}
function Cu(i, t, e, n, s) {
  return n + ((i - t) * (s - n)) / (e - t);
}
function Ru(i, t, e) {
  return i !== t ? (e - i) / (t - i) : 0;
}
function Us(i, t, e) {
  return (1 - e) * i + e * t;
}
function Pu(i, t, e, n) {
  return Us(i, t, 1 - Math.exp(-e * n));
}
function Lu(i, t = 1) {
  return t - Math.abs(Qa(i, t * 2) - t);
}
function Du(i, t, e) {
  return i <= t
    ? 0
    : i >= e
      ? 1
      : ((i = (i - t) / (e - t)), i * i * (3 - 2 * i));
}
function Iu(i, t, e) {
  return i <= t
    ? 0
    : i >= e
      ? 1
      : ((i = (i - t) / (e - t)), i * i * i * (i * (i * 6 - 15) + 10));
}
function Nu(i, t) {
  return i + Math.floor(Math.random() * (t - i + 1));
}
function Uu(i, t) {
  return i + Math.random() * (t - i);
}
function Fu(i) {
  return i * (0.5 - Math.random());
}
function Ou(i) {
  i !== void 0 && (_l = i);
  let t = (_l += 1831565813);
  return (
    (t = Math.imul(t ^ (t >>> 15), t | 1)),
    (t ^= t + Math.imul(t ^ (t >>> 7), t | 61)),
    ((t ^ (t >>> 14)) >>> 0) / 4294967296
  );
}
function Bu(i) {
  return i * Ns;
}
function zu(i) {
  return i * Ws;
}
function ku(i) {
  return (i & (i - 1)) === 0 && i !== 0;
}
function Gu(i) {
  return Math.pow(2, Math.ceil(Math.log(i) / Math.LN2));
}
function Hu(i) {
  return Math.pow(2, Math.floor(Math.log(i) / Math.LN2));
}
function Vu(i, t, e, n, s) {
  const r = Math.cos,
    o = Math.sin,
    a = r(e / 2),
    l = o(e / 2),
    c = r((t + n) / 2),
    h = o((t + n) / 2),
    u = r((t - n) / 2),
    d = o((t - n) / 2),
    p = r((n - t) / 2),
    g = o((n - t) / 2);
  switch (s) {
    case "XYX":
      i.set(a * h, l * u, l * d, a * c);
      break;
    case "YZY":
      i.set(l * d, a * h, l * u, a * c);
      break;
    case "ZXZ":
      i.set(l * u, l * d, a * h, a * c);
      break;
    case "XZX":
      i.set(a * h, l * g, l * p, a * c);
      break;
    case "YXY":
      i.set(l * p, a * h, l * g, a * c);
      break;
    case "ZYZ":
      i.set(l * g, l * p, a * h, a * c);
      break;
    default:
      console.warn(
        "THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " +
          s,
      );
  }
}
function is(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return i / 4294967295;
    case Uint16Array:
      return i / 65535;
    case Uint8Array:
      return i / 255;
    case Int32Array:
      return Math.max(i / 2147483647, -1);
    case Int16Array:
      return Math.max(i / 32767, -1);
    case Int8Array:
      return Math.max(i / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function an(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return Math.round(i * 4294967295);
    case Uint16Array:
      return Math.round(i * 65535);
    case Uint8Array:
      return Math.round(i * 255);
    case Int32Array:
      return Math.round(i * 2147483647);
    case Int16Array:
      return Math.round(i * 32767);
    case Int8Array:
      return Math.round(i * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
const _e = {
  DEG2RAD: Ns,
  RAD2DEG: Ws,
  generateUUID: Ri,
  clamp: de,
  euclideanModulo: Qa,
  mapLinear: Cu,
  inverseLerp: Ru,
  lerp: Us,
  damp: Pu,
  pingpong: Lu,
  smoothstep: Du,
  smootherstep: Iu,
  randInt: Nu,
  randFloat: Uu,
  randFloatSpread: Fu,
  seededRandom: Ou,
  degToRad: Bu,
  radToDeg: zu,
  isPowerOfTwo: ku,
  ceilPowerOfTwo: Gu,
  floorPowerOfTwo: Hu,
  setQuaternionFromProperEuler: Vu,
  normalize: an,
  denormalize: is,
};
class At {
  constructor(t = 0, e = 0) {
    ((At.prototype.isVector2 = !0), (this.x = t), (this.y = e));
  }
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  set(t, e) {
    return ((this.x = t), (this.y = e), this);
  }
  setScalar(t) {
    return ((this.x = t), (this.y = t), this);
  }
  setX(t) {
    return ((this.x = t), this);
  }
  setY(t) {
    return ((this.y = t), this);
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(t) {
    return ((this.x = t.x), (this.y = t.y), this);
  }
  add(t) {
    return ((this.x += t.x), (this.y += t.y), this);
  }
  addScalar(t) {
    return ((this.x += t), (this.y += t), this);
  }
  addVectors(t, e) {
    return ((this.x = t.x + e.x), (this.y = t.y + e.y), this);
  }
  addScaledVector(t, e) {
    return ((this.x += t.x * e), (this.y += t.y * e), this);
  }
  sub(t) {
    return ((this.x -= t.x), (this.y -= t.y), this);
  }
  subScalar(t) {
    return ((this.x -= t), (this.y -= t), this);
  }
  subVectors(t, e) {
    return ((this.x = t.x - e.x), (this.y = t.y - e.y), this);
  }
  multiply(t) {
    return ((this.x *= t.x), (this.y *= t.y), this);
  }
  multiplyScalar(t) {
    return ((this.x *= t), (this.y *= t), this);
  }
  divide(t) {
    return ((this.x /= t.x), (this.y /= t.y), this);
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  applyMatrix3(t) {
    const e = this.x,
      n = this.y,
      s = t.elements;
    return (
      (this.x = s[0] * e + s[3] * n + s[6]),
      (this.y = s[1] * e + s[4] * n + s[7]),
      this
    );
  }
  min(t) {
    return (
      (this.x = Math.min(this.x, t.x)),
      (this.y = Math.min(this.y, t.y)),
      this
    );
  }
  max(t) {
    return (
      (this.x = Math.max(this.x, t.x)),
      (this.y = Math.max(this.y, t.y)),
      this
    );
  }
  clamp(t, e) {
    return (
      (this.x = de(this.x, t.x, e.x)),
      (this.y = de(this.y, t.y, e.y)),
      this
    );
  }
  clampScalar(t, e) {
    return ((this.x = de(this.x, t, e)), (this.y = de(this.y, t, e)), this);
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(de(n, t, e));
  }
  floor() {
    return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), this);
  }
  ceil() {
    return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), this);
  }
  round() {
    return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), this);
  }
  roundToZero() {
    return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), this);
  }
  negate() {
    return ((this.x = -this.x), (this.y = -this.y), this);
  }
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(de(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x,
      n = this.y - t.y;
    return e * e + n * n;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return (
      (this.x += (t.x - this.x) * e),
      (this.y += (t.y - this.y) * e),
      this
    );
  }
  lerpVectors(t, e, n) {
    return (
      (this.x = t.x + (e.x - t.x) * n),
      (this.y = t.y + (e.y - t.y) * n),
      this
    );
  }
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  fromArray(t, e = 0) {
    return ((this.x = t[e]), (this.y = t[e + 1]), this);
  }
  toArray(t = [], e = 0) {
    return ((t[e] = this.x), (t[e + 1] = this.y), t);
  }
  fromBufferAttribute(t, e) {
    return ((this.x = t.getX(e)), (this.y = t.getY(e)), this);
  }
  rotateAround(t, e) {
    const n = Math.cos(e),
      s = Math.sin(e),
      r = this.x - t.x,
      o = this.y - t.y;
    return (
      (this.x = r * n - o * s + t.x),
      (this.y = r * s + o * n + t.y),
      this
    );
  }
  random() {
    return ((this.x = Math.random()), (this.y = Math.random()), this);
  }
  *[Symbol.iterator]() {
    (yield this.x, yield this.y);
  }
}
class le {
  constructor(t, e, n, s, r, o, a, l, c) {
    ((le.prototype.isMatrix3 = !0),
      (this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]),
      t !== void 0 && this.set(t, e, n, s, r, o, a, l, c));
  }
  set(t, e, n, s, r, o, a, l, c) {
    const h = this.elements;
    return (
      (h[0] = t),
      (h[1] = s),
      (h[2] = a),
      (h[3] = e),
      (h[4] = r),
      (h[5] = l),
      (h[6] = n),
      (h[7] = o),
      (h[8] = c),
      this
    );
  }
  identity() {
    return (this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this);
  }
  copy(t) {
    const e = this.elements,
      n = t.elements;
    return (
      (e[0] = n[0]),
      (e[1] = n[1]),
      (e[2] = n[2]),
      (e[3] = n[3]),
      (e[4] = n[4]),
      (e[5] = n[5]),
      (e[6] = n[6]),
      (e[7] = n[7]),
      (e[8] = n[8]),
      this
    );
  }
  extractBasis(t, e, n) {
    return (
      t.setFromMatrix3Column(this, 0),
      e.setFromMatrix3Column(this, 1),
      n.setFromMatrix3Column(this, 2),
      this
    );
  }
  setFromMatrix4(t) {
    const e = t.elements;
    return (
      this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]),
      this
    );
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements,
      s = e.elements,
      r = this.elements,
      o = n[0],
      a = n[3],
      l = n[6],
      c = n[1],
      h = n[4],
      u = n[7],
      d = n[2],
      p = n[5],
      g = n[8],
      v = s[0],
      m = s[3],
      f = s[6],
      x = s[1],
      M = s[4],
      _ = s[7],
      C = s[2],
      P = s[5],
      R = s[8];
    return (
      (r[0] = o * v + a * x + l * C),
      (r[3] = o * m + a * M + l * P),
      (r[6] = o * f + a * _ + l * R),
      (r[1] = c * v + h * x + u * C),
      (r[4] = c * m + h * M + u * P),
      (r[7] = c * f + h * _ + u * R),
      (r[2] = d * v + p * x + g * C),
      (r[5] = d * m + p * M + g * P),
      (r[8] = d * f + p * _ + g * R),
      this
    );
  }
  multiplyScalar(t) {
    const e = this.elements;
    return (
      (e[0] *= t),
      (e[3] *= t),
      (e[6] *= t),
      (e[1] *= t),
      (e[4] *= t),
      (e[7] *= t),
      (e[2] *= t),
      (e[5] *= t),
      (e[8] *= t),
      this
    );
  }
  determinant() {
    const t = this.elements,
      e = t[0],
      n = t[1],
      s = t[2],
      r = t[3],
      o = t[4],
      a = t[5],
      l = t[6],
      c = t[7],
      h = t[8];
    return (
      e * o * h - e * a * c - n * r * h + n * a * l + s * r * c - s * o * l
    );
  }
  invert() {
    const t = this.elements,
      e = t[0],
      n = t[1],
      s = t[2],
      r = t[3],
      o = t[4],
      a = t[5],
      l = t[6],
      c = t[7],
      h = t[8],
      u = h * o - a * c,
      d = a * l - h * r,
      p = c * r - o * l,
      g = e * u + n * d + s * p;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const v = 1 / g;
    return (
      (t[0] = u * v),
      (t[1] = (s * c - h * n) * v),
      (t[2] = (a * n - s * o) * v),
      (t[3] = d * v),
      (t[4] = (h * e - s * l) * v),
      (t[5] = (s * r - a * e) * v),
      (t[6] = p * v),
      (t[7] = (n * l - c * e) * v),
      (t[8] = (o * e - n * r) * v),
      this
    );
  }
  transpose() {
    let t;
    const e = this.elements;
    return (
      (t = e[1]),
      (e[1] = e[3]),
      (e[3] = t),
      (t = e[2]),
      (e[2] = e[6]),
      (e[6] = t),
      (t = e[5]),
      (e[5] = e[7]),
      (e[7] = t),
      this
    );
  }
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  transposeIntoArray(t) {
    const e = this.elements;
    return (
      (t[0] = e[0]),
      (t[1] = e[3]),
      (t[2] = e[6]),
      (t[3] = e[1]),
      (t[4] = e[4]),
      (t[5] = e[7]),
      (t[6] = e[2]),
      (t[7] = e[5]),
      (t[8] = e[8]),
      this
    );
  }
  setUvTransform(t, e, n, s, r, o, a) {
    const l = Math.cos(r),
      c = Math.sin(r);
    return (
      this.set(
        n * l,
        n * c,
        -n * (l * o + c * a) + o + t,
        -s * c,
        s * l,
        -s * (-c * o + l * a) + a + e,
        0,
        0,
        1,
      ),
      this
    );
  }
  scale(t, e) {
    return (this.premultiply(no.makeScale(t, e)), this);
  }
  rotate(t) {
    return (this.premultiply(no.makeRotation(-t)), this);
  }
  translate(t, e) {
    return (this.premultiply(no.makeTranslation(t, e)), this);
  }
  makeTranslation(t, e) {
    return (
      t.isVector2
        ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1)
        : this.set(1, 0, t, 0, 1, e, 0, 0, 1),
      this
    );
  }
  makeRotation(t) {
    const e = Math.cos(t),
      n = Math.sin(t);
    return (this.set(e, -n, 0, n, e, 0, 0, 0, 1), this);
  }
  makeScale(t, e) {
    return (this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this);
  }
  equals(t) {
    const e = this.elements,
      n = t.elements;
    for (let s = 0; s < 9; s++) if (e[s] !== n[s]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 9; n++) this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.elements;
    return (
      (t[e] = n[0]),
      (t[e + 1] = n[1]),
      (t[e + 2] = n[2]),
      (t[e + 3] = n[3]),
      (t[e + 4] = n[4]),
      (t[e + 5] = n[5]),
      (t[e + 6] = n[6]),
      (t[e + 7] = n[7]),
      (t[e + 8] = n[8]),
      t
    );
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const no = new le();
function ch(i) {
  for (let t = i.length - 1; t >= 0; --t) if (i[t] >= 65535) return !0;
  return !1;
}
function Xs(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function Wu() {
  const i = Xs("canvas");
  return ((i.style.display = "block"), i);
}
const xl = {};
function ss(i) {
  i in xl || ((xl[i] = !0), console.warn(i));
}
function Xu(i, t, e) {
  return new Promise(function (n, s) {
    function r() {
      switch (i.clientWaitSync(t, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          s();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          n();
      }
    }
    setTimeout(r, e);
  });
}
function qu(i) {
  const t = i.elements;
  ((t[2] = 0.5 * t[2] + 0.5 * t[3]),
    (t[6] = 0.5 * t[6] + 0.5 * t[7]),
    (t[10] = 0.5 * t[10] + 0.5 * t[11]),
    (t[14] = 0.5 * t[14] + 0.5 * t[15]));
}
function Yu(i) {
  const t = i.elements;
  t[11] === -1
    ? ((t[10] = -t[10] - 1), (t[14] = -t[14]))
    : ((t[10] = -t[10]), (t[14] = -t[14] + 1));
}
const Ml = new le().set(
    0.4123908,
    0.3575843,
    0.1804808,
    0.212639,
    0.7151687,
    0.0721923,
    0.0193308,
    0.1191948,
    0.9505322,
  ),
  Sl = new le().set(
    3.2409699,
    -1.5373832,
    -0.4986108,
    -0.9692436,
    1.8759675,
    0.0415551,
    0.0556301,
    -0.203977,
    1.0569715,
  );
function Ku() {
  const i = {
      enabled: !0,
      workingColorSpace: ps,
      spaces: {},
      convert: function (s, r, o) {
        return (
          this.enabled === !1 ||
            r === o ||
            !r ||
            !o ||
            (this.spaces[r].transfer === De &&
              ((s.r = Xn(s.r)), (s.g = Xn(s.g)), (s.b = Xn(s.b))),
            this.spaces[r].primaries !== this.spaces[o].primaries &&
              (s.applyMatrix3(this.spaces[r].toXYZ),
              s.applyMatrix3(this.spaces[o].fromXYZ)),
            this.spaces[o].transfer === De &&
              ((s.r = ls(s.r)), (s.g = ls(s.g)), (s.b = ls(s.b)))),
          s
        );
      },
      fromWorkingColorSpace: function (s, r) {
        return this.convert(s, this.workingColorSpace, r);
      },
      toWorkingColorSpace: function (s, r) {
        return this.convert(s, r, this.workingColorSpace);
      },
      getPrimaries: function (s) {
        return this.spaces[s].primaries;
      },
      getTransfer: function (s) {
        return s === oi ? Hr : this.spaces[s].transfer;
      },
      getLuminanceCoefficients: function (s, r = this.workingColorSpace) {
        return s.fromArray(this.spaces[r].luminanceCoefficients);
      },
      define: function (s) {
        Object.assign(this.spaces, s);
      },
      _getMatrix: function (s, r, o) {
        return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ);
      },
      _getDrawingBufferColorSpace: function (s) {
        return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
      },
      _getUnpackColorSpace: function (s = this.workingColorSpace) {
        return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
      },
    },
    t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
    e = [0.2126, 0.7152, 0.0722],
    n = [0.3127, 0.329];
  return (
    i.define({
      [ps]: {
        primaries: t,
        whitePoint: n,
        transfer: Hr,
        toXYZ: Ml,
        fromXYZ: Sl,
        luminanceCoefficients: e,
        workingColorSpaceConfig: { unpackColorSpace: Oe },
        outputColorSpaceConfig: { drawingBufferColorSpace: Oe },
      },
      [Oe]: {
        primaries: t,
        whitePoint: n,
        transfer: De,
        toXYZ: Ml,
        fromXYZ: Sl,
        luminanceCoefficients: e,
        outputColorSpaceConfig: { drawingBufferColorSpace: Oe },
      },
    }),
    i
  );
}
const Se = Ku();
function Xn(i) {
  return i < 0.04045
    ? i * 0.0773993808
    : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function ls(i) {
  return i < 0.0031308 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
let Oi;
class $u {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
    let e;
    if (t instanceof HTMLCanvasElement) e = t;
    else {
      (Oi === void 0 && (Oi = Xs("canvas")),
        (Oi.width = t.width),
        (Oi.height = t.height));
      const n = Oi.getContext("2d");
      (t instanceof ImageData
        ? n.putImageData(t, 0, 0)
        : n.drawImage(t, 0, 0, t.width, t.height),
        (e = Oi));
    }
    return e.width > 2048 || e.height > 2048
      ? (console.warn(
          "THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",
          t,
        ),
        e.toDataURL("image/jpeg", 0.6))
      : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (
      (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement) ||
      (typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement) ||
      (typeof ImageBitmap < "u" && t instanceof ImageBitmap)
    ) {
      const e = Xs("canvas");
      ((e.width = t.width), (e.height = t.height));
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const s = n.getImageData(0, 0, t.width, t.height),
        r = s.data;
      for (let o = 0; o < r.length; o++) r[o] = Xn(r[o] / 255) * 255;
      return (n.putImageData(s, 0, 0), e);
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray
          ? (e[n] = Math.floor(Xn(e[n] / 255) * 255))
          : (e[n] = Xn(e[n]));
      return { data: e, width: t.width, height: t.height };
    } else
      return (
        console.warn(
          "THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.",
        ),
        t
      );
  }
}
let Zu = 0;
class hh {
  constructor(t = null) {
    ((this.isSource = !0),
      Object.defineProperty(this, "id", { value: Zu++ }),
      (this.uuid = Ri()),
      (this.data = t),
      (this.dataReady = !0),
      (this.version = 0));
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
    const n = { uuid: this.uuid, url: "" },
      s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let o = 0, a = s.length; o < a; o++)
          s[o].isDataTexture ? r.push(io(s[o].image)) : r.push(io(s[o]));
      } else r = io(s);
      n.url = r;
    }
    return (e || (t.images[this.uuid] = n), n);
  }
}
function io(i) {
  return (typeof HTMLImageElement < "u" && i instanceof HTMLImageElement) ||
    (typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement) ||
    (typeof ImageBitmap < "u" && i instanceof ImageBitmap)
    ? $u.getDataURL(i)
    : i.data
      ? {
          data: Array.from(i.data),
          width: i.width,
          height: i.height,
          type: i.data.constructor.name,
        }
      : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let Ju = 0;
class Qe extends _s {
  constructor(
    t = Qe.DEFAULT_IMAGE,
    e = Qe.DEFAULT_MAPPING,
    n = Vn,
    s = Vn,
    r = Cn,
    o = yi,
    a = wn,
    l = qn,
    c = Qe.DEFAULT_ANISOTROPY,
    h = oi,
  ) {
    (super(),
      (this.isTexture = !0),
      Object.defineProperty(this, "id", { value: Ju++ }),
      (this.uuid = Ri()),
      (this.name = ""),
      (this.source = new hh(t)),
      (this.mipmaps = []),
      (this.mapping = e),
      (this.channel = 0),
      (this.wrapS = n),
      (this.wrapT = s),
      (this.magFilter = r),
      (this.minFilter = o),
      (this.anisotropy = c),
      (this.format = a),
      (this.internalFormat = null),
      (this.type = l),
      (this.offset = new At(0, 0)),
      (this.repeat = new At(1, 1)),
      (this.center = new At(0, 0)),
      (this.rotation = 0),
      (this.matrixAutoUpdate = !0),
      (this.matrix = new le()),
      (this.generateMipmaps = !0),
      (this.premultiplyAlpha = !1),
      (this.flipY = !0),
      (this.unpackAlignment = 4),
      (this.colorSpace = h),
      (this.userData = {}),
      (this.version = 0),
      (this.onUpdate = null),
      (this.renderTarget = null),
      (this.isRenderTargetTexture = !1),
      (this.pmremVersion = 0));
  }
  get image() {
    return this.source.data;
  }
  set image(t = null) {
    this.source.data = t;
  }
  updateMatrix() {
    this.matrix.setUvTransform(
      this.offset.x,
      this.offset.y,
      this.repeat.x,
      this.repeat.y,
      this.rotation,
      this.center.x,
      this.center.y,
    );
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return (
      (this.name = t.name),
      (this.source = t.source),
      (this.mipmaps = t.mipmaps.slice(0)),
      (this.mapping = t.mapping),
      (this.channel = t.channel),
      (this.wrapS = t.wrapS),
      (this.wrapT = t.wrapT),
      (this.magFilter = t.magFilter),
      (this.minFilter = t.minFilter),
      (this.anisotropy = t.anisotropy),
      (this.format = t.format),
      (this.internalFormat = t.internalFormat),
      (this.type = t.type),
      this.offset.copy(t.offset),
      this.repeat.copy(t.repeat),
      this.center.copy(t.center),
      (this.rotation = t.rotation),
      (this.matrixAutoUpdate = t.matrixAutoUpdate),
      this.matrix.copy(t.matrix),
      (this.generateMipmaps = t.generateMipmaps),
      (this.premultiplyAlpha = t.premultiplyAlpha),
      (this.flipY = t.flipY),
      (this.unpackAlignment = t.unpackAlignment),
      (this.colorSpace = t.colorSpace),
      (this.renderTarget = t.renderTarget),
      (this.isRenderTargetTexture = t.isRenderTargetTexture),
      (this.userData = JSON.parse(JSON.stringify(t.userData))),
      (this.needsUpdate = !0),
      this
    );
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
    const n = {
      metadata: { version: 4.6, type: "Texture", generator: "Texture.toJSON" },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(t).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment,
    };
    return (
      Object.keys(this.userData).length > 0 && (n.userData = this.userData),
      e || (t.textures[this.uuid] = n),
      n
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(t) {
    if (this.mapping !== Jc) return t;
    if ((t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1))
      switch (this.wrapS) {
        case mn:
          t.x = t.x - Math.floor(t.x);
          break;
        case Vn:
          t.x = t.x < 0 ? 0 : 1;
          break;
        case da:
          Math.abs(Math.floor(t.x) % 2) === 1
            ? (t.x = Math.ceil(t.x) - t.x)
            : (t.x = t.x - Math.floor(t.x));
          break;
      }
    if (t.y < 0 || t.y > 1)
      switch (this.wrapT) {
        case mn:
          t.y = t.y - Math.floor(t.y);
          break;
        case Vn:
          t.y = t.y < 0 ? 0 : 1;
          break;
        case da:
          Math.abs(Math.floor(t.y) % 2) === 1
            ? (t.y = Math.ceil(t.y) - t.y)
            : (t.y = t.y - Math.floor(t.y));
          break;
      }
    return (this.flipY && (t.y = 1 - t.y), t);
  }
  set needsUpdate(t) {
    t === !0 && (this.version++, (this.source.needsUpdate = !0));
  }
  set needsPMREMUpdate(t) {
    t === !0 && this.pmremVersion++;
  }
}
Qe.DEFAULT_IMAGE = null;
Qe.DEFAULT_MAPPING = Jc;
Qe.DEFAULT_ANISOTROPY = 1;
class ke {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    ((ke.prototype.isVector4 = !0),
      (this.x = t),
      (this.y = e),
      (this.z = n),
      (this.w = s));
  }
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  set(t, e, n, s) {
    return ((this.x = t), (this.y = e), (this.z = n), (this.w = s), this);
  }
  setScalar(t) {
    return ((this.x = t), (this.y = t), (this.z = t), (this.w = t), this);
  }
  setX(t) {
    return ((this.x = t), this);
  }
  setY(t) {
    return ((this.y = t), this);
  }
  setZ(t) {
    return ((this.z = t), this);
  }
  setW(t) {
    return ((this.w = t), this);
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(t) {
    return (
      (this.x = t.x),
      (this.y = t.y),
      (this.z = t.z),
      (this.w = t.w !== void 0 ? t.w : 1),
      this
    );
  }
  add(t) {
    return (
      (this.x += t.x),
      (this.y += t.y),
      (this.z += t.z),
      (this.w += t.w),
      this
    );
  }
  addScalar(t) {
    return ((this.x += t), (this.y += t), (this.z += t), (this.w += t), this);
  }
  addVectors(t, e) {
    return (
      (this.x = t.x + e.x),
      (this.y = t.y + e.y),
      (this.z = t.z + e.z),
      (this.w = t.w + e.w),
      this
    );
  }
  addScaledVector(t, e) {
    return (
      (this.x += t.x * e),
      (this.y += t.y * e),
      (this.z += t.z * e),
      (this.w += t.w * e),
      this
    );
  }
  sub(t) {
    return (
      (this.x -= t.x),
      (this.y -= t.y),
      (this.z -= t.z),
      (this.w -= t.w),
      this
    );
  }
  subScalar(t) {
    return ((this.x -= t), (this.y -= t), (this.z -= t), (this.w -= t), this);
  }
  subVectors(t, e) {
    return (
      (this.x = t.x - e.x),
      (this.y = t.y - e.y),
      (this.z = t.z - e.z),
      (this.w = t.w - e.w),
      this
    );
  }
  multiply(t) {
    return (
      (this.x *= t.x),
      (this.y *= t.y),
      (this.z *= t.z),
      (this.w *= t.w),
      this
    );
  }
  multiplyScalar(t) {
    return ((this.x *= t), (this.y *= t), (this.z *= t), (this.w *= t), this);
  }
  applyMatrix4(t) {
    const e = this.x,
      n = this.y,
      s = this.z,
      r = this.w,
      o = t.elements;
    return (
      (this.x = o[0] * e + o[4] * n + o[8] * s + o[12] * r),
      (this.y = o[1] * e + o[5] * n + o[9] * s + o[13] * r),
      (this.z = o[2] * e + o[6] * n + o[10] * s + o[14] * r),
      (this.w = o[3] * e + o[7] * n + o[11] * s + o[15] * r),
      this
    );
  }
  divide(t) {
    return (
      (this.x /= t.x),
      (this.y /= t.y),
      (this.z /= t.z),
      (this.w /= t.w),
      this
    );
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    const e = Math.sqrt(1 - t.w * t.w);
    return (
      e < 1e-4
        ? ((this.x = 1), (this.y = 0), (this.z = 0))
        : ((this.x = t.x / e), (this.y = t.y / e), (this.z = t.z / e)),
      this
    );
  }
  setAxisAngleFromRotationMatrix(t) {
    let e, n, s, r;
    const l = t.elements,
      c = l[0],
      h = l[4],
      u = l[8],
      d = l[1],
      p = l[5],
      g = l[9],
      v = l[2],
      m = l[6],
      f = l[10];
    if (
      Math.abs(h - d) < 0.01 &&
      Math.abs(u - v) < 0.01 &&
      Math.abs(g - m) < 0.01
    ) {
      if (
        Math.abs(h + d) < 0.1 &&
        Math.abs(u + v) < 0.1 &&
        Math.abs(g + m) < 0.1 &&
        Math.abs(c + p + f - 3) < 0.1
      )
        return (this.set(1, 0, 0, 0), this);
      e = Math.PI;
      const M = (c + 1) / 2,
        _ = (p + 1) / 2,
        C = (f + 1) / 2,
        P = (h + d) / 4,
        R = (u + v) / 4,
        D = (g + m) / 4;
      return (
        M > _ && M > C
          ? M < 0.01
            ? ((n = 0), (s = 0.707106781), (r = 0.707106781))
            : ((n = Math.sqrt(M)), (s = P / n), (r = R / n))
          : _ > C
            ? _ < 0.01
              ? ((n = 0.707106781), (s = 0), (r = 0.707106781))
              : ((s = Math.sqrt(_)), (n = P / s), (r = D / s))
            : C < 0.01
              ? ((n = 0.707106781), (s = 0.707106781), (r = 0))
              : ((r = Math.sqrt(C)), (n = R / r), (s = D / r)),
        this.set(n, s, r, e),
        this
      );
    }
    let x = Math.sqrt(
      (m - g) * (m - g) + (u - v) * (u - v) + (d - h) * (d - h),
    );
    return (
      Math.abs(x) < 0.001 && (x = 1),
      (this.x = (m - g) / x),
      (this.y = (u - v) / x),
      (this.z = (d - h) / x),
      (this.w = Math.acos((c + p + f - 1) / 2)),
      this
    );
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return (
      (this.x = e[12]),
      (this.y = e[13]),
      (this.z = e[14]),
      (this.w = e[15]),
      this
    );
  }
  min(t) {
    return (
      (this.x = Math.min(this.x, t.x)),
      (this.y = Math.min(this.y, t.y)),
      (this.z = Math.min(this.z, t.z)),
      (this.w = Math.min(this.w, t.w)),
      this
    );
  }
  max(t) {
    return (
      (this.x = Math.max(this.x, t.x)),
      (this.y = Math.max(this.y, t.y)),
      (this.z = Math.max(this.z, t.z)),
      (this.w = Math.max(this.w, t.w)),
      this
    );
  }
  clamp(t, e) {
    return (
      (this.x = de(this.x, t.x, e.x)),
      (this.y = de(this.y, t.y, e.y)),
      (this.z = de(this.z, t.z, e.z)),
      (this.w = de(this.w, t.w, e.w)),
      this
    );
  }
  clampScalar(t, e) {
    return (
      (this.x = de(this.x, t, e)),
      (this.y = de(this.y, t, e)),
      (this.z = de(this.z, t, e)),
      (this.w = de(this.w, t, e)),
      this
    );
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(de(n, t, e));
  }
  floor() {
    return (
      (this.x = Math.floor(this.x)),
      (this.y = Math.floor(this.y)),
      (this.z = Math.floor(this.z)),
      (this.w = Math.floor(this.w)),
      this
    );
  }
  ceil() {
    return (
      (this.x = Math.ceil(this.x)),
      (this.y = Math.ceil(this.y)),
      (this.z = Math.ceil(this.z)),
      (this.w = Math.ceil(this.w)),
      this
    );
  }
  round() {
    return (
      (this.x = Math.round(this.x)),
      (this.y = Math.round(this.y)),
      (this.z = Math.round(this.z)),
      (this.w = Math.round(this.w)),
      this
    );
  }
  roundToZero() {
    return (
      (this.x = Math.trunc(this.x)),
      (this.y = Math.trunc(this.y)),
      (this.z = Math.trunc(this.z)),
      (this.w = Math.trunc(this.w)),
      this
    );
  }
  negate() {
    return (
      (this.x = -this.x),
      (this.y = -this.y),
      (this.z = -this.z),
      (this.w = -this.w),
      this
    );
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
  }
  lengthSq() {
    return (
      this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w
    );
  }
  length() {
    return Math.sqrt(
      this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w,
    );
  }
  manhattanLength() {
    return (
      Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w)
    );
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return (
      (this.x += (t.x - this.x) * e),
      (this.y += (t.y - this.y) * e),
      (this.z += (t.z - this.z) * e),
      (this.w += (t.w - this.w) * e),
      this
    );
  }
  lerpVectors(t, e, n) {
    return (
      (this.x = t.x + (e.x - t.x) * n),
      (this.y = t.y + (e.y - t.y) * n),
      (this.z = t.z + (e.z - t.z) * n),
      (this.w = t.w + (e.w - t.w) * n),
      this
    );
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  fromArray(t, e = 0) {
    return (
      (this.x = t[e]),
      (this.y = t[e + 1]),
      (this.z = t[e + 2]),
      (this.w = t[e + 3]),
      this
    );
  }
  toArray(t = [], e = 0) {
    return (
      (t[e] = this.x),
      (t[e + 1] = this.y),
      (t[e + 2] = this.z),
      (t[e + 3] = this.w),
      t
    );
  }
  fromBufferAttribute(t, e) {
    return (
      (this.x = t.getX(e)),
      (this.y = t.getY(e)),
      (this.z = t.getZ(e)),
      (this.w = t.getW(e)),
      this
    );
  }
  random() {
    return (
      (this.x = Math.random()),
      (this.y = Math.random()),
      (this.z = Math.random()),
      (this.w = Math.random()),
      this
    );
  }
  *[Symbol.iterator]() {
    (yield this.x, yield this.y, yield this.z, yield this.w);
  }
}
class ju extends _s {
  constructor(t = 1, e = 1, n = {}) {
    (super(),
      (this.isRenderTarget = !0),
      (this.width = t),
      (this.height = e),
      (this.depth = 1),
      (this.scissor = new ke(0, 0, t, e)),
      (this.scissorTest = !1),
      (this.viewport = new ke(0, 0, t, e)));
    const s = { width: t, height: e, depth: 1 };
    n = Object.assign(
      {
        generateMipmaps: !1,
        internalFormat: null,
        minFilter: Cn,
        depthBuffer: !0,
        stencilBuffer: !1,
        resolveDepthBuffer: !0,
        resolveStencilBuffer: !0,
        depthTexture: null,
        samples: 0,
        count: 1,
      },
      n,
    );
    const r = new Qe(
      s,
      n.mapping,
      n.wrapS,
      n.wrapT,
      n.magFilter,
      n.minFilter,
      n.format,
      n.type,
      n.anisotropy,
      n.colorSpace,
    );
    ((r.flipY = !1),
      (r.generateMipmaps = n.generateMipmaps),
      (r.internalFormat = n.internalFormat),
      (this.textures = []));
    const o = n.count;
    for (let a = 0; a < o; a++)
      ((this.textures[a] = r.clone()),
        (this.textures[a].isRenderTargetTexture = !0),
        (this.textures[a].renderTarget = this));
    ((this.depthBuffer = n.depthBuffer),
      (this.stencilBuffer = n.stencilBuffer),
      (this.resolveDepthBuffer = n.resolveDepthBuffer),
      (this.resolveStencilBuffer = n.resolveStencilBuffer),
      (this._depthTexture = null),
      (this.depthTexture = n.depthTexture),
      (this.samples = n.samples));
  }
  get texture() {
    return this.textures[0];
  }
  set texture(t) {
    this.textures[0] = t;
  }
  set depthTexture(t) {
    (this._depthTexture !== null && (this._depthTexture.renderTarget = null),
      t !== null && (t.renderTarget = this),
      (this._depthTexture = t));
  }
  get depthTexture() {
    return this._depthTexture;
  }
  setSize(t, e, n = 1) {
    if (this.width !== t || this.height !== e || this.depth !== n) {
      ((this.width = t), (this.height = e), (this.depth = n));
      for (let s = 0, r = this.textures.length; s < r; s++)
        ((this.textures[s].image.width = t),
          (this.textures[s].image.height = e),
          (this.textures[s].image.depth = n));
      this.dispose();
    }
    (this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e));
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    ((this.width = t.width),
      (this.height = t.height),
      (this.depth = t.depth),
      this.scissor.copy(t.scissor),
      (this.scissorTest = t.scissorTest),
      this.viewport.copy(t.viewport),
      (this.textures.length = 0));
    for (let n = 0, s = t.textures.length; n < s; n++)
      ((this.textures[n] = t.textures[n].clone()),
        (this.textures[n].isRenderTargetTexture = !0),
        (this.textures[n].renderTarget = this));
    const e = Object.assign({}, t.texture.image);
    return (
      (this.texture.source = new hh(e)),
      (this.depthBuffer = t.depthBuffer),
      (this.stencilBuffer = t.stencilBuffer),
      (this.resolveDepthBuffer = t.resolveDepthBuffer),
      (this.resolveStencilBuffer = t.resolveStencilBuffer),
      t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()),
      (this.samples = t.samples),
      this
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class Ai extends ju {
  constructor(t = 1, e = 1, n = {}) {
    (super(t, e, n), (this.isWebGLRenderTarget = !0));
  }
}
class uh extends Qe {
  constructor(t = null, e = 1, n = 1, s = 1) {
    (super(null),
      (this.isDataArrayTexture = !0),
      (this.image = { data: t, width: e, height: n, depth: s }),
      (this.magFilter = pn),
      (this.minFilter = pn),
      (this.wrapR = Vn),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1),
      (this.layerUpdates = new Set()));
  }
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class Qu extends Qe {
  constructor(t = null, e = 1, n = 1, s = 1) {
    (super(null),
      (this.isData3DTexture = !0),
      (this.image = { data: t, width: e, height: n, depth: s }),
      (this.magFilter = pn),
      (this.minFilter = pn),
      (this.wrapR = Vn),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1));
  }
}
class xs {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    ((this.isQuaternion = !0),
      (this._x = t),
      (this._y = e),
      (this._z = n),
      (this._w = s));
  }
  static slerpFlat(t, e, n, s, r, o, a) {
    let l = n[s + 0],
      c = n[s + 1],
      h = n[s + 2],
      u = n[s + 3];
    const d = r[o + 0],
      p = r[o + 1],
      g = r[o + 2],
      v = r[o + 3];
    if (a === 0) {
      ((t[e + 0] = l), (t[e + 1] = c), (t[e + 2] = h), (t[e + 3] = u));
      return;
    }
    if (a === 1) {
      ((t[e + 0] = d), (t[e + 1] = p), (t[e + 2] = g), (t[e + 3] = v));
      return;
    }
    if (u !== v || l !== d || c !== p || h !== g) {
      let m = 1 - a;
      const f = l * d + c * p + h * g + u * v,
        x = f >= 0 ? 1 : -1,
        M = 1 - f * f;
      if (M > Number.EPSILON) {
        const C = Math.sqrt(M),
          P = Math.atan2(C, f * x);
        ((m = Math.sin(m * P) / C), (a = Math.sin(a * P) / C));
      }
      const _ = a * x;
      if (
        ((l = l * m + d * _),
        (c = c * m + p * _),
        (h = h * m + g * _),
        (u = u * m + v * _),
        m === 1 - a)
      ) {
        const C = 1 / Math.sqrt(l * l + c * c + h * h + u * u);
        ((l *= C), (c *= C), (h *= C), (u *= C));
      }
    }
    ((t[e] = l), (t[e + 1] = c), (t[e + 2] = h), (t[e + 3] = u));
  }
  static multiplyQuaternionsFlat(t, e, n, s, r, o) {
    const a = n[s],
      l = n[s + 1],
      c = n[s + 2],
      h = n[s + 3],
      u = r[o],
      d = r[o + 1],
      p = r[o + 2],
      g = r[o + 3];
    return (
      (t[e] = a * g + h * u + l * p - c * d),
      (t[e + 1] = l * g + h * d + c * u - a * p),
      (t[e + 2] = c * g + h * p + a * d - l * u),
      (t[e + 3] = h * g - a * u - l * d - c * p),
      t
    );
  }
  get x() {
    return this._x;
  }
  set x(t) {
    ((this._x = t), this._onChangeCallback());
  }
  get y() {
    return this._y;
  }
  set y(t) {
    ((this._y = t), this._onChangeCallback());
  }
  get z() {
    return this._z;
  }
  set z(t) {
    ((this._z = t), this._onChangeCallback());
  }
  get w() {
    return this._w;
  }
  set w(t) {
    ((this._w = t), this._onChangeCallback());
  }
  set(t, e, n, s) {
    return (
      (this._x = t),
      (this._y = e),
      (this._z = n),
      (this._w = s),
      this._onChangeCallback(),
      this
    );
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return (
      (this._x = t.x),
      (this._y = t.y),
      (this._z = t.z),
      (this._w = t.w),
      this._onChangeCallback(),
      this
    );
  }
  setFromEuler(t, e = !0) {
    const n = t._x,
      s = t._y,
      r = t._z,
      o = t._order,
      a = Math.cos,
      l = Math.sin,
      c = a(n / 2),
      h = a(s / 2),
      u = a(r / 2),
      d = l(n / 2),
      p = l(s / 2),
      g = l(r / 2);
    switch (o) {
      case "XYZ":
        ((this._x = d * h * u + c * p * g),
          (this._y = c * p * u - d * h * g),
          (this._z = c * h * g + d * p * u),
          (this._w = c * h * u - d * p * g));
        break;
      case "YXZ":
        ((this._x = d * h * u + c * p * g),
          (this._y = c * p * u - d * h * g),
          (this._z = c * h * g - d * p * u),
          (this._w = c * h * u + d * p * g));
        break;
      case "ZXY":
        ((this._x = d * h * u - c * p * g),
          (this._y = c * p * u + d * h * g),
          (this._z = c * h * g + d * p * u),
          (this._w = c * h * u - d * p * g));
        break;
      case "ZYX":
        ((this._x = d * h * u - c * p * g),
          (this._y = c * p * u + d * h * g),
          (this._z = c * h * g - d * p * u),
          (this._w = c * h * u + d * p * g));
        break;
      case "YZX":
        ((this._x = d * h * u + c * p * g),
          (this._y = c * p * u + d * h * g),
          (this._z = c * h * g - d * p * u),
          (this._w = c * h * u - d * p * g));
        break;
      case "XZY":
        ((this._x = d * h * u - c * p * g),
          (this._y = c * p * u - d * h * g),
          (this._z = c * h * g + d * p * u),
          (this._w = c * h * u + d * p * g));
        break;
      default:
        console.warn(
          "THREE.Quaternion: .setFromEuler() encountered an unknown order: " +
            o,
        );
    }
    return (e === !0 && this._onChangeCallback(), this);
  }
  setFromAxisAngle(t, e) {
    const n = e / 2,
      s = Math.sin(n);
    return (
      (this._x = t.x * s),
      (this._y = t.y * s),
      (this._z = t.z * s),
      (this._w = Math.cos(n)),
      this._onChangeCallback(),
      this
    );
  }
  setFromRotationMatrix(t) {
    const e = t.elements,
      n = e[0],
      s = e[4],
      r = e[8],
      o = e[1],
      a = e[5],
      l = e[9],
      c = e[2],
      h = e[6],
      u = e[10],
      d = n + a + u;
    if (d > 0) {
      const p = 0.5 / Math.sqrt(d + 1);
      ((this._w = 0.25 / p),
        (this._x = (h - l) * p),
        (this._y = (r - c) * p),
        (this._z = (o - s) * p));
    } else if (n > a && n > u) {
      const p = 2 * Math.sqrt(1 + n - a - u);
      ((this._w = (h - l) / p),
        (this._x = 0.25 * p),
        (this._y = (s + o) / p),
        (this._z = (r + c) / p));
    } else if (a > u) {
      const p = 2 * Math.sqrt(1 + a - n - u);
      ((this._w = (r - c) / p),
        (this._x = (s + o) / p),
        (this._y = 0.25 * p),
        (this._z = (l + h) / p));
    } else {
      const p = 2 * Math.sqrt(1 + u - n - a);
      ((this._w = (o - s) / p),
        (this._x = (r + c) / p),
        (this._y = (l + h) / p),
        (this._z = 0.25 * p));
    }
    return (this._onChangeCallback(), this);
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return (
      n < Number.EPSILON
        ? ((n = 0),
          Math.abs(t.x) > Math.abs(t.z)
            ? ((this._x = -t.y), (this._y = t.x), (this._z = 0), (this._w = n))
            : ((this._x = 0), (this._y = -t.z), (this._z = t.y), (this._w = n)))
        : ((this._x = t.y * e.z - t.z * e.y),
          (this._y = t.z * e.x - t.x * e.z),
          (this._z = t.x * e.y - t.y * e.x),
          (this._w = n)),
      this.normalize()
    );
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(de(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    const n = this.angleTo(t);
    if (n === 0) return this;
    const s = Math.min(1, e / n);
    return (this.slerp(t, s), this);
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return (
      (this._x *= -1),
      (this._y *= -1),
      (this._z *= -1),
      this._onChangeCallback(),
      this
    );
  }
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  lengthSq() {
    return (
      this._x * this._x +
      this._y * this._y +
      this._z * this._z +
      this._w * this._w
    );
  }
  length() {
    return Math.sqrt(
      this._x * this._x +
        this._y * this._y +
        this._z * this._z +
        this._w * this._w,
    );
  }
  normalize() {
    let t = this.length();
    return (
      t === 0
        ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
        : ((t = 1 / t),
          (this._x = this._x * t),
          (this._y = this._y * t),
          (this._z = this._z * t),
          (this._w = this._w * t)),
      this._onChangeCallback(),
      this
    );
  }
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  multiplyQuaternions(t, e) {
    const n = t._x,
      s = t._y,
      r = t._z,
      o = t._w,
      a = e._x,
      l = e._y,
      c = e._z,
      h = e._w;
    return (
      (this._x = n * h + o * a + s * c - r * l),
      (this._y = s * h + o * l + r * a - n * c),
      (this._z = r * h + o * c + n * l - s * a),
      (this._w = o * h - n * a - s * l - r * c),
      this._onChangeCallback(),
      this
    );
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    const n = this._x,
      s = this._y,
      r = this._z,
      o = this._w;
    let a = o * t._w + n * t._x + s * t._y + r * t._z;
    if (
      (a < 0
        ? ((this._w = -t._w),
          (this._x = -t._x),
          (this._y = -t._y),
          (this._z = -t._z),
          (a = -a))
        : this.copy(t),
      a >= 1)
    )
      return ((this._w = o), (this._x = n), (this._y = s), (this._z = r), this);
    const l = 1 - a * a;
    if (l <= Number.EPSILON) {
      const p = 1 - e;
      return (
        (this._w = p * o + e * this._w),
        (this._x = p * n + e * this._x),
        (this._y = p * s + e * this._y),
        (this._z = p * r + e * this._z),
        this.normalize(),
        this
      );
    }
    const c = Math.sqrt(l),
      h = Math.atan2(c, a),
      u = Math.sin((1 - e) * h) / c,
      d = Math.sin(e * h) / c;
    return (
      (this._w = o * u + this._w * d),
      (this._x = n * u + this._x * d),
      (this._y = s * u + this._y * d),
      (this._z = r * u + this._z * d),
      this._onChangeCallback(),
      this
    );
  }
  slerpQuaternions(t, e, n) {
    return this.copy(t).slerp(e, n);
  }
  random() {
    const t = 2 * Math.PI * Math.random(),
      e = 2 * Math.PI * Math.random(),
      n = Math.random(),
      s = Math.sqrt(1 - n),
      r = Math.sqrt(n);
    return this.set(
      s * Math.sin(t),
      s * Math.cos(t),
      r * Math.sin(e),
      r * Math.cos(e),
    );
  }
  equals(t) {
    return (
      t._x === this._x &&
      t._y === this._y &&
      t._z === this._z &&
      t._w === this._w
    );
  }
  fromArray(t, e = 0) {
    return (
      (this._x = t[e]),
      (this._y = t[e + 1]),
      (this._z = t[e + 2]),
      (this._w = t[e + 3]),
      this._onChangeCallback(),
      this
    );
  }
  toArray(t = [], e = 0) {
    return (
      (t[e] = this._x),
      (t[e + 1] = this._y),
      (t[e + 2] = this._z),
      (t[e + 3] = this._w),
      t
    );
  }
  fromBufferAttribute(t, e) {
    return (
      (this._x = t.getX(e)),
      (this._y = t.getY(e)),
      (this._z = t.getZ(e)),
      (this._w = t.getW(e)),
      this._onChangeCallback(),
      this
    );
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return ((this._onChangeCallback = t), this);
  }
  _onChangeCallback() {}
  *[Symbol.iterator]() {
    (yield this._x, yield this._y, yield this._z, yield this._w);
  }
}
class L {
  constructor(t = 0, e = 0, n = 0) {
    ((L.prototype.isVector3 = !0), (this.x = t), (this.y = e), (this.z = n));
  }
  set(t, e, n) {
    return (
      n === void 0 && (n = this.z),
      (this.x = t),
      (this.y = e),
      (this.z = n),
      this
    );
  }
  setScalar(t) {
    return ((this.x = t), (this.y = t), (this.z = t), this);
  }
  setX(t) {
    return ((this.x = t), this);
  }
  setY(t) {
    return ((this.y = t), this);
  }
  setZ(t) {
    return ((this.z = t), this);
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(t) {
    return ((this.x = t.x), (this.y = t.y), (this.z = t.z), this);
  }
  add(t) {
    return ((this.x += t.x), (this.y += t.y), (this.z += t.z), this);
  }
  addScalar(t) {
    return ((this.x += t), (this.y += t), (this.z += t), this);
  }
  addVectors(t, e) {
    return (
      (this.x = t.x + e.x),
      (this.y = t.y + e.y),
      (this.z = t.z + e.z),
      this
    );
  }
  addScaledVector(t, e) {
    return (
      (this.x += t.x * e),
      (this.y += t.y * e),
      (this.z += t.z * e),
      this
    );
  }
  sub(t) {
    return ((this.x -= t.x), (this.y -= t.y), (this.z -= t.z), this);
  }
  subScalar(t) {
    return ((this.x -= t), (this.y -= t), (this.z -= t), this);
  }
  subVectors(t, e) {
    return (
      (this.x = t.x - e.x),
      (this.y = t.y - e.y),
      (this.z = t.z - e.z),
      this
    );
  }
  multiply(t) {
    return ((this.x *= t.x), (this.y *= t.y), (this.z *= t.z), this);
  }
  multiplyScalar(t) {
    return ((this.x *= t), (this.y *= t), (this.z *= t), this);
  }
  multiplyVectors(t, e) {
    return (
      (this.x = t.x * e.x),
      (this.y = t.y * e.y),
      (this.z = t.z * e.z),
      this
    );
  }
  applyEuler(t) {
    return this.applyQuaternion(yl.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(yl.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    const e = this.x,
      n = this.y,
      s = this.z,
      r = t.elements;
    return (
      (this.x = r[0] * e + r[3] * n + r[6] * s),
      (this.y = r[1] * e + r[4] * n + r[7] * s),
      (this.z = r[2] * e + r[5] * n + r[8] * s),
      this
    );
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    const e = this.x,
      n = this.y,
      s = this.z,
      r = t.elements,
      o = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
    return (
      (this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * o),
      (this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * o),
      (this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * o),
      this
    );
  }
  applyQuaternion(t) {
    const e = this.x,
      n = this.y,
      s = this.z,
      r = t.x,
      o = t.y,
      a = t.z,
      l = t.w,
      c = 2 * (o * s - a * n),
      h = 2 * (a * e - r * s),
      u = 2 * (r * n - o * e);
    return (
      (this.x = e + l * c + o * u - a * h),
      (this.y = n + l * h + a * c - r * u),
      (this.z = s + l * u + r * h - o * c),
      this
    );
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(
      t.projectionMatrix,
    );
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(
      t.matrixWorld,
    );
  }
  transformDirection(t) {
    const e = this.x,
      n = this.y,
      s = this.z,
      r = t.elements;
    return (
      (this.x = r[0] * e + r[4] * n + r[8] * s),
      (this.y = r[1] * e + r[5] * n + r[9] * s),
      (this.z = r[2] * e + r[6] * n + r[10] * s),
      this.normalize()
    );
  }
  divide(t) {
    return ((this.x /= t.x), (this.y /= t.y), (this.z /= t.z), this);
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  min(t) {
    return (
      (this.x = Math.min(this.x, t.x)),
      (this.y = Math.min(this.y, t.y)),
      (this.z = Math.min(this.z, t.z)),
      this
    );
  }
  max(t) {
    return (
      (this.x = Math.max(this.x, t.x)),
      (this.y = Math.max(this.y, t.y)),
      (this.z = Math.max(this.z, t.z)),
      this
    );
  }
  clamp(t, e) {
    return (
      (this.x = de(this.x, t.x, e.x)),
      (this.y = de(this.y, t.y, e.y)),
      (this.z = de(this.z, t.z, e.z)),
      this
    );
  }
  clampScalar(t, e) {
    return (
      (this.x = de(this.x, t, e)),
      (this.y = de(this.y, t, e)),
      (this.z = de(this.z, t, e)),
      this
    );
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(de(n, t, e));
  }
  floor() {
    return (
      (this.x = Math.floor(this.x)),
      (this.y = Math.floor(this.y)),
      (this.z = Math.floor(this.z)),
      this
    );
  }
  ceil() {
    return (
      (this.x = Math.ceil(this.x)),
      (this.y = Math.ceil(this.y)),
      (this.z = Math.ceil(this.z)),
      this
    );
  }
  round() {
    return (
      (this.x = Math.round(this.x)),
      (this.y = Math.round(this.y)),
      (this.z = Math.round(this.z)),
      this
    );
  }
  roundToZero() {
    return (
      (this.x = Math.trunc(this.x)),
      (this.y = Math.trunc(this.y)),
      (this.z = Math.trunc(this.z)),
      this
    );
  }
  negate() {
    return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), this);
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return (
      (this.x += (t.x - this.x) * e),
      (this.y += (t.y - this.y) * e),
      (this.z += (t.z - this.z) * e),
      this
    );
  }
  lerpVectors(t, e, n) {
    return (
      (this.x = t.x + (e.x - t.x) * n),
      (this.y = t.y + (e.y - t.y) * n),
      (this.z = t.z + (e.z - t.z) * n),
      this
    );
  }
  cross(t) {
    return this.crossVectors(this, t);
  }
  crossVectors(t, e) {
    const n = t.x,
      s = t.y,
      r = t.z,
      o = e.x,
      a = e.y,
      l = e.z;
    return (
      (this.x = s * l - r * a),
      (this.y = r * o - n * l),
      (this.z = n * a - s * o),
      this
    );
  }
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return (so.copy(this).projectOnVector(t), this.sub(so));
  }
  reflect(t) {
    return this.sub(so.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(de(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x,
      n = this.y - t.y,
      s = this.z - t.z;
    return e * e + n * n + s * s;
  }
  manhattanDistanceTo(t) {
    return (
      Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z)
    );
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, n) {
    const s = Math.sin(e) * t;
    return (
      (this.x = s * Math.sin(n)),
      (this.y = Math.cos(e) * t),
      (this.z = s * Math.cos(n)),
      this
    );
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  setFromCylindricalCoords(t, e, n) {
    return (
      (this.x = t * Math.sin(e)),
      (this.y = n),
      (this.z = t * Math.cos(e)),
      this
    );
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return ((this.x = e[12]), (this.y = e[13]), (this.z = e[14]), this);
  }
  setFromMatrixScale(t) {
    const e = this.setFromMatrixColumn(t, 0).length(),
      n = this.setFromMatrixColumn(t, 1).length(),
      s = this.setFromMatrixColumn(t, 2).length();
    return ((this.x = e), (this.y = n), (this.z = s), this);
  }
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  setFromEuler(t) {
    return ((this.x = t._x), (this.y = t._y), (this.z = t._z), this);
  }
  setFromColor(t) {
    return ((this.x = t.r), (this.y = t.g), (this.z = t.b), this);
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  fromArray(t, e = 0) {
    return ((this.x = t[e]), (this.y = t[e + 1]), (this.z = t[e + 2]), this);
  }
  toArray(t = [], e = 0) {
    return ((t[e] = this.x), (t[e + 1] = this.y), (t[e + 2] = this.z), t);
  }
  fromBufferAttribute(t, e) {
    return (
      (this.x = t.getX(e)),
      (this.y = t.getY(e)),
      (this.z = t.getZ(e)),
      this
    );
  }
  random() {
    return (
      (this.x = Math.random()),
      (this.y = Math.random()),
      (this.z = Math.random()),
      this
    );
  }
  randomDirection() {
    const t = Math.random() * Math.PI * 2,
      e = Math.random() * 2 - 1,
      n = Math.sqrt(1 - e * e);
    return (
      (this.x = n * Math.cos(t)),
      (this.y = e),
      (this.z = n * Math.sin(t)),
      this
    );
  }
  *[Symbol.iterator]() {
    (yield this.x, yield this.y, yield this.z);
  }
}
const so = new L(),
  yl = new xs();
class Pi {
  constructor(
    t = new L(1 / 0, 1 / 0, 1 / 0),
    e = new L(-1 / 0, -1 / 0, -1 / 0),
  ) {
    ((this.isBox3 = !0), (this.min = t), (this.max = e));
  }
  set(t, e) {
    return (this.min.copy(t), this.max.copy(e), this);
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3)
      this.expandByPoint(Mn.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++)
      this.expandByPoint(Mn.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++) this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = Mn.copy(e).multiplyScalar(0.5);
    return (this.min.copy(t).sub(n), this.max.copy(t).add(n), this);
  }
  setFromObject(t, e = !1) {
    return (this.makeEmpty(), this.expandByObject(t, e));
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return (this.min.copy(t.min), this.max.copy(t.max), this);
  }
  makeEmpty() {
    return (
      (this.min.x = this.min.y = this.min.z = 1 / 0),
      (this.max.x = this.max.y = this.max.z = -1 / 0),
      this
    );
  }
  isEmpty() {
    return (
      this.max.x < this.min.x ||
      this.max.y < this.min.y ||
      this.max.z < this.min.z
    );
  }
  getCenter(t) {
    return this.isEmpty()
      ? t.set(0, 0, 0)
      : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return (this.min.min(t), this.max.max(t), this);
  }
  expandByVector(t) {
    return (this.min.sub(t), this.max.add(t), this);
  }
  expandByScalar(t) {
    return (this.min.addScalar(-t), this.max.addScalar(t), this);
  }
  expandByObject(t, e = !1) {
    t.updateWorldMatrix(!1, !1);
    const n = t.geometry;
    if (n !== void 0) {
      const r = n.getAttribute("position");
      if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0)
        for (let o = 0, a = r.count; o < a; o++)
          (t.isMesh === !0
            ? t.getVertexPosition(o, Mn)
            : Mn.fromBufferAttribute(r, o),
            Mn.applyMatrix4(t.matrixWorld),
            this.expandByPoint(Mn));
      else
        (t.boundingBox !== void 0
          ? (t.boundingBox === null && t.computeBoundingBox(),
            ir.copy(t.boundingBox))
          : (n.boundingBox === null && n.computeBoundingBox(),
            ir.copy(n.boundingBox)),
          ir.applyMatrix4(t.matrixWorld),
          this.union(ir));
    }
    const s = t.children;
    for (let r = 0, o = s.length; r < o; r++) this.expandByObject(s[r], e);
    return this;
  }
  containsPoint(t) {
    return (
      t.x >= this.min.x &&
      t.x <= this.max.x &&
      t.y >= this.min.y &&
      t.y <= this.max.y &&
      t.z >= this.min.z &&
      t.z <= this.max.z
    );
  }
  containsBox(t) {
    return (
      this.min.x <= t.min.x &&
      t.max.x <= this.max.x &&
      this.min.y <= t.min.y &&
      t.max.y <= this.max.y &&
      this.min.z <= t.min.z &&
      t.max.z <= this.max.z
    );
  }
  getParameter(t, e) {
    return e.set(
      (t.x - this.min.x) / (this.max.x - this.min.x),
      (t.y - this.min.y) / (this.max.y - this.min.y),
      (t.z - this.min.z) / (this.max.z - this.min.z),
    );
  }
  intersectsBox(t) {
    return (
      t.max.x >= this.min.x &&
      t.min.x <= this.max.x &&
      t.max.y >= this.min.y &&
      t.min.y <= this.max.y &&
      t.max.z >= this.min.z &&
      t.min.z <= this.max.z
    );
  }
  intersectsSphere(t) {
    return (
      this.clampPoint(t.center, Mn),
      Mn.distanceToSquared(t.center) <= t.radius * t.radius
    );
  }
  intersectsPlane(t) {
    let e, n;
    return (
      t.normal.x > 0
        ? ((e = t.normal.x * this.min.x), (n = t.normal.x * this.max.x))
        : ((e = t.normal.x * this.max.x), (n = t.normal.x * this.min.x)),
      t.normal.y > 0
        ? ((e += t.normal.y * this.min.y), (n += t.normal.y * this.max.y))
        : ((e += t.normal.y * this.max.y), (n += t.normal.y * this.min.y)),
      t.normal.z > 0
        ? ((e += t.normal.z * this.min.z), (n += t.normal.z * this.max.z))
        : ((e += t.normal.z * this.max.z), (n += t.normal.z * this.min.z)),
      e <= -t.constant && n >= -t.constant
    );
  }
  intersectsTriangle(t) {
    if (this.isEmpty()) return !1;
    (this.getCenter(bs),
      sr.subVectors(this.max, bs),
      Bi.subVectors(t.a, bs),
      zi.subVectors(t.b, bs),
      ki.subVectors(t.c, bs),
      Kn.subVectors(zi, Bi),
      $n.subVectors(ki, zi),
      di.subVectors(Bi, ki));
    let e = [
      0,
      -Kn.z,
      Kn.y,
      0,
      -$n.z,
      $n.y,
      0,
      -di.z,
      di.y,
      Kn.z,
      0,
      -Kn.x,
      $n.z,
      0,
      -$n.x,
      di.z,
      0,
      -di.x,
      -Kn.y,
      Kn.x,
      0,
      -$n.y,
      $n.x,
      0,
      -di.y,
      di.x,
      0,
    ];
    return !ro(e, Bi, zi, ki, sr) ||
      ((e = [1, 0, 0, 0, 1, 0, 0, 0, 1]), !ro(e, Bi, zi, ki, sr))
      ? !1
      : (rr.crossVectors(Kn, $n),
        (e = [rr.x, rr.y, rr.z]),
        ro(e, Bi, zi, ki, sr));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, Mn).distanceTo(t);
  }
  getBoundingSphere(t) {
    return (
      this.isEmpty()
        ? t.makeEmpty()
        : (this.getCenter(t.center),
          (t.radius = this.getSize(Mn).length() * 0.5)),
      t
    );
  }
  intersect(t) {
    return (
      this.min.max(t.min),
      this.max.min(t.max),
      this.isEmpty() && this.makeEmpty(),
      this
    );
  }
  union(t) {
    return (this.min.min(t.min), this.max.max(t.max), this);
  }
  applyMatrix4(t) {
    return this.isEmpty()
      ? this
      : (In[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t),
        In[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t),
        In[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t),
        In[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t),
        In[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t),
        In[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t),
        In[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t),
        In[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t),
        this.setFromPoints(In),
        this);
  }
  translate(t) {
    return (this.min.add(t), this.max.add(t), this);
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const In = [
    new L(),
    new L(),
    new L(),
    new L(),
    new L(),
    new L(),
    new L(),
    new L(),
  ],
  Mn = new L(),
  ir = new Pi(),
  Bi = new L(),
  zi = new L(),
  ki = new L(),
  Kn = new L(),
  $n = new L(),
  di = new L(),
  bs = new L(),
  sr = new L(),
  rr = new L(),
  fi = new L();
function ro(i, t, e, n, s) {
  for (let r = 0, o = i.length - 3; r <= o; r += 3) {
    fi.fromArray(i, r);
    const a =
        s.x * Math.abs(fi.x) + s.y * Math.abs(fi.y) + s.z * Math.abs(fi.z),
      l = t.dot(fi),
      c = e.dot(fi),
      h = n.dot(fi);
    if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > a) return !1;
  }
  return !0;
}
const td = new Pi(),
  Ts = new L(),
  oo = new L();
class Li {
  constructor(t = new L(), e = -1) {
    ((this.isSphere = !0), (this.center = t), (this.radius = e));
  }
  set(t, e) {
    return (this.center.copy(t), (this.radius = e), this);
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : td.setFromPoints(t).getCenter(n);
    let s = 0;
    for (let r = 0, o = t.length; r < o; r++)
      s = Math.max(s, n.distanceToSquared(t[r]));
    return ((this.radius = Math.sqrt(s)), this);
  }
  copy(t) {
    return (this.center.copy(t.center), (this.radius = t.radius), this);
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return (this.center.set(0, 0, 0), (this.radius = -1), this);
  }
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(t) {
    const e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(t, e) {
    const n = this.center.distanceToSquared(t);
    return (
      e.copy(t),
      n > this.radius * this.radius &&
        (e.sub(this.center).normalize(),
        e.multiplyScalar(this.radius).add(this.center)),
      e
    );
  }
  getBoundingBox(t) {
    return this.isEmpty()
      ? (t.makeEmpty(), t)
      : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  applyMatrix4(t) {
    return (
      this.center.applyMatrix4(t),
      (this.radius = this.radius * t.getMaxScaleOnAxis()),
      this
    );
  }
  translate(t) {
    return (this.center.add(t), this);
  }
  expandByPoint(t) {
    if (this.isEmpty()) return (this.center.copy(t), (this.radius = 0), this);
    Ts.subVectors(t, this.center);
    const e = Ts.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e),
        s = (n - this.radius) * 0.5;
      (this.center.addScaledVector(Ts, s / n), (this.radius += s));
    }
    return this;
  }
  union(t) {
    return t.isEmpty()
      ? this
      : this.isEmpty()
        ? (this.copy(t), this)
        : (this.center.equals(t.center) === !0
            ? (this.radius = Math.max(this.radius, t.radius))
            : (oo.subVectors(t.center, this.center).setLength(t.radius),
              this.expandByPoint(Ts.copy(t.center).add(oo)),
              this.expandByPoint(Ts.copy(t.center).sub(oo))),
          this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Nn = new L(),
  ao = new L(),
  or = new L(),
  Zn = new L(),
  lo = new L(),
  ar = new L(),
  co = new L();
class tl {
  constructor(t = new L(), e = new L(0, 0, -1)) {
    ((this.origin = t), (this.direction = e));
  }
  set(t, e) {
    return (this.origin.copy(t), this.direction.copy(e), this);
  }
  copy(t) {
    return (this.origin.copy(t.origin), this.direction.copy(t.direction), this);
  }
  at(t, e) {
    return e.copy(this.origin).addScaledVector(this.direction, t);
  }
  lookAt(t) {
    return (this.direction.copy(t).sub(this.origin).normalize(), this);
  }
  recast(t) {
    return (this.origin.copy(this.at(t, Nn)), this);
  }
  closestPointToPoint(t, e) {
    e.subVectors(t, this.origin);
    const n = e.dot(this.direction);
    return n < 0
      ? e.copy(this.origin)
      : e.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  distanceSqToPoint(t) {
    const e = Nn.subVectors(t, this.origin).dot(this.direction);
    return e < 0
      ? this.origin.distanceToSquared(t)
      : (Nn.copy(this.origin).addScaledVector(this.direction, e),
        Nn.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, s) {
    (ao.copy(t).add(e).multiplyScalar(0.5),
      or.copy(e).sub(t).normalize(),
      Zn.copy(this.origin).sub(ao));
    const r = t.distanceTo(e) * 0.5,
      o = -this.direction.dot(or),
      a = Zn.dot(this.direction),
      l = -Zn.dot(or),
      c = Zn.lengthSq(),
      h = Math.abs(1 - o * o);
    let u, d, p, g;
    if (h > 0)
      if (((u = o * l - a), (d = o * a - l), (g = r * h), u >= 0))
        if (d >= -g)
          if (d <= g) {
            const v = 1 / h;
            ((u *= v),
              (d *= v),
              (p = u * (u + o * d + 2 * a) + d * (o * u + d + 2 * l) + c));
          } else
            ((d = r),
              (u = Math.max(0, -(o * d + a))),
              (p = -u * u + d * (d + 2 * l) + c));
        else
          ((d = -r),
            (u = Math.max(0, -(o * d + a))),
            (p = -u * u + d * (d + 2 * l) + c));
      else
        d <= -g
          ? ((u = Math.max(0, -(-o * r + a))),
            (d = u > 0 ? -r : Math.min(Math.max(-r, -l), r)),
            (p = -u * u + d * (d + 2 * l) + c))
          : d <= g
            ? ((u = 0),
              (d = Math.min(Math.max(-r, -l), r)),
              (p = d * (d + 2 * l) + c))
            : ((u = Math.max(0, -(o * r + a))),
              (d = u > 0 ? r : Math.min(Math.max(-r, -l), r)),
              (p = -u * u + d * (d + 2 * l) + c));
    else
      ((d = o > 0 ? -r : r),
        (u = Math.max(0, -(o * d + a))),
        (p = -u * u + d * (d + 2 * l) + c));
    return (
      n && n.copy(this.origin).addScaledVector(this.direction, u),
      s && s.copy(ao).addScaledVector(or, d),
      p
    );
  }
  intersectSphere(t, e) {
    Nn.subVectors(t.center, this.origin);
    const n = Nn.dot(this.direction),
      s = Nn.dot(Nn) - n * n,
      r = t.radius * t.radius;
    if (s > r) return null;
    const o = Math.sqrt(r - s),
      a = n - o,
      l = n + o;
    return l < 0 ? null : a < 0 ? this.at(l, e) : this.at(a, e);
  }
  intersectsSphere(t) {
    return this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  distanceToPlane(t) {
    const e = t.normal.dot(this.direction);
    if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    const n = -(this.origin.dot(t.normal) + t.constant) / e;
    return n >= 0 ? n : null;
  }
  intersectPlane(t, e) {
    const n = this.distanceToPlane(t);
    return n === null ? null : this.at(n, e);
  }
  intersectsPlane(t) {
    const e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  intersectBox(t, e) {
    let n, s, r, o, a, l;
    const c = 1 / this.direction.x,
      h = 1 / this.direction.y,
      u = 1 / this.direction.z,
      d = this.origin;
    return (
      c >= 0
        ? ((n = (t.min.x - d.x) * c), (s = (t.max.x - d.x) * c))
        : ((n = (t.max.x - d.x) * c), (s = (t.min.x - d.x) * c)),
      h >= 0
        ? ((r = (t.min.y - d.y) * h), (o = (t.max.y - d.y) * h))
        : ((r = (t.max.y - d.y) * h), (o = (t.min.y - d.y) * h)),
      n > o ||
      r > s ||
      ((r > n || isNaN(n)) && (n = r),
      (o < s || isNaN(s)) && (s = o),
      u >= 0
        ? ((a = (t.min.z - d.z) * u), (l = (t.max.z - d.z) * u))
        : ((a = (t.max.z - d.z) * u), (l = (t.min.z - d.z) * u)),
      n > l || a > s) ||
      ((a > n || n !== n) && (n = a), (l < s || s !== s) && (s = l), s < 0)
        ? null
        : this.at(n >= 0 ? n : s, e)
    );
  }
  intersectsBox(t) {
    return this.intersectBox(t, Nn) !== null;
  }
  intersectTriangle(t, e, n, s, r) {
    (lo.subVectors(e, t), ar.subVectors(n, t), co.crossVectors(lo, ar));
    let o = this.direction.dot(co),
      a;
    if (o > 0) {
      if (s) return null;
      a = 1;
    } else if (o < 0) ((a = -1), (o = -o));
    else return null;
    Zn.subVectors(this.origin, t);
    const l = a * this.direction.dot(ar.crossVectors(Zn, ar));
    if (l < 0) return null;
    const c = a * this.direction.dot(lo.cross(Zn));
    if (c < 0 || l + c > o) return null;
    const h = -a * Zn.dot(co);
    return h < 0 ? null : this.at(h / o, r);
  }
  applyMatrix4(t) {
    return (
      this.origin.applyMatrix4(t),
      this.direction.transformDirection(t),
      this
    );
  }
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class ye {
  constructor(t, e, n, s, r, o, a, l, c, h, u, d, p, g, v, m) {
    ((ye.prototype.isMatrix4 = !0),
      (this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
      t !== void 0 && this.set(t, e, n, s, r, o, a, l, c, h, u, d, p, g, v, m));
  }
  set(t, e, n, s, r, o, a, l, c, h, u, d, p, g, v, m) {
    const f = this.elements;
    return (
      (f[0] = t),
      (f[4] = e),
      (f[8] = n),
      (f[12] = s),
      (f[1] = r),
      (f[5] = o),
      (f[9] = a),
      (f[13] = l),
      (f[2] = c),
      (f[6] = h),
      (f[10] = u),
      (f[14] = d),
      (f[3] = p),
      (f[7] = g),
      (f[11] = v),
      (f[15] = m),
      this
    );
  }
  identity() {
    return (this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
  }
  clone() {
    return new ye().fromArray(this.elements);
  }
  copy(t) {
    const e = this.elements,
      n = t.elements;
    return (
      (e[0] = n[0]),
      (e[1] = n[1]),
      (e[2] = n[2]),
      (e[3] = n[3]),
      (e[4] = n[4]),
      (e[5] = n[5]),
      (e[6] = n[6]),
      (e[7] = n[7]),
      (e[8] = n[8]),
      (e[9] = n[9]),
      (e[10] = n[10]),
      (e[11] = n[11]),
      (e[12] = n[12]),
      (e[13] = n[13]),
      (e[14] = n[14]),
      (e[15] = n[15]),
      this
    );
  }
  copyPosition(t) {
    const e = this.elements,
      n = t.elements;
    return ((e[12] = n[12]), (e[13] = n[13]), (e[14] = n[14]), this);
  }
  setFromMatrix3(t) {
    const e = t.elements;
    return (
      this.set(
        e[0],
        e[3],
        e[6],
        0,
        e[1],
        e[4],
        e[7],
        0,
        e[2],
        e[5],
        e[8],
        0,
        0,
        0,
        0,
        1,
      ),
      this
    );
  }
  extractBasis(t, e, n) {
    return (
      t.setFromMatrixColumn(this, 0),
      e.setFromMatrixColumn(this, 1),
      n.setFromMatrixColumn(this, 2),
      this
    );
  }
  makeBasis(t, e, n) {
    return (
      this.set(
        t.x,
        e.x,
        n.x,
        0,
        t.y,
        e.y,
        n.y,
        0,
        t.z,
        e.z,
        n.z,
        0,
        0,
        0,
        0,
        1,
      ),
      this
    );
  }
  extractRotation(t) {
    const e = this.elements,
      n = t.elements,
      s = 1 / Gi.setFromMatrixColumn(t, 0).length(),
      r = 1 / Gi.setFromMatrixColumn(t, 1).length(),
      o = 1 / Gi.setFromMatrixColumn(t, 2).length();
    return (
      (e[0] = n[0] * s),
      (e[1] = n[1] * s),
      (e[2] = n[2] * s),
      (e[3] = 0),
      (e[4] = n[4] * r),
      (e[5] = n[5] * r),
      (e[6] = n[6] * r),
      (e[7] = 0),
      (e[8] = n[8] * o),
      (e[9] = n[9] * o),
      (e[10] = n[10] * o),
      (e[11] = 0),
      (e[12] = 0),
      (e[13] = 0),
      (e[14] = 0),
      (e[15] = 1),
      this
    );
  }
  makeRotationFromEuler(t) {
    const e = this.elements,
      n = t.x,
      s = t.y,
      r = t.z,
      o = Math.cos(n),
      a = Math.sin(n),
      l = Math.cos(s),
      c = Math.sin(s),
      h = Math.cos(r),
      u = Math.sin(r);
    if (t.order === "XYZ") {
      const d = o * h,
        p = o * u,
        g = a * h,
        v = a * u;
      ((e[0] = l * h),
        (e[4] = -l * u),
        (e[8] = c),
        (e[1] = p + g * c),
        (e[5] = d - v * c),
        (e[9] = -a * l),
        (e[2] = v - d * c),
        (e[6] = g + p * c),
        (e[10] = o * l));
    } else if (t.order === "YXZ") {
      const d = l * h,
        p = l * u,
        g = c * h,
        v = c * u;
      ((e[0] = d + v * a),
        (e[4] = g * a - p),
        (e[8] = o * c),
        (e[1] = o * u),
        (e[5] = o * h),
        (e[9] = -a),
        (e[2] = p * a - g),
        (e[6] = v + d * a),
        (e[10] = o * l));
    } else if (t.order === "ZXY") {
      const d = l * h,
        p = l * u,
        g = c * h,
        v = c * u;
      ((e[0] = d - v * a),
        (e[4] = -o * u),
        (e[8] = g + p * a),
        (e[1] = p + g * a),
        (e[5] = o * h),
        (e[9] = v - d * a),
        (e[2] = -o * c),
        (e[6] = a),
        (e[10] = o * l));
    } else if (t.order === "ZYX") {
      const d = o * h,
        p = o * u,
        g = a * h,
        v = a * u;
      ((e[0] = l * h),
        (e[4] = g * c - p),
        (e[8] = d * c + v),
        (e[1] = l * u),
        (e[5] = v * c + d),
        (e[9] = p * c - g),
        (e[2] = -c),
        (e[6] = a * l),
        (e[10] = o * l));
    } else if (t.order === "YZX") {
      const d = o * l,
        p = o * c,
        g = a * l,
        v = a * c;
      ((e[0] = l * h),
        (e[4] = v - d * u),
        (e[8] = g * u + p),
        (e[1] = u),
        (e[5] = o * h),
        (e[9] = -a * h),
        (e[2] = -c * h),
        (e[6] = p * u + g),
        (e[10] = d - v * u));
    } else if (t.order === "XZY") {
      const d = o * l,
        p = o * c,
        g = a * l,
        v = a * c;
      ((e[0] = l * h),
        (e[4] = -u),
        (e[8] = c * h),
        (e[1] = d * u + v),
        (e[5] = o * h),
        (e[9] = p * u - g),
        (e[2] = g * u - p),
        (e[6] = a * h),
        (e[10] = v * u + d));
    }
    return (
      (e[3] = 0),
      (e[7] = 0),
      (e[11] = 0),
      (e[12] = 0),
      (e[13] = 0),
      (e[14] = 0),
      (e[15] = 1),
      this
    );
  }
  makeRotationFromQuaternion(t) {
    return this.compose(ed, t, nd);
  }
  lookAt(t, e, n) {
    const s = this.elements;
    return (
      dn.subVectors(t, e),
      dn.lengthSq() === 0 && (dn.z = 1),
      dn.normalize(),
      Jn.crossVectors(n, dn),
      Jn.lengthSq() === 0 &&
        (Math.abs(n.z) === 1 ? (dn.x += 1e-4) : (dn.z += 1e-4),
        dn.normalize(),
        Jn.crossVectors(n, dn)),
      Jn.normalize(),
      lr.crossVectors(dn, Jn),
      (s[0] = Jn.x),
      (s[4] = lr.x),
      (s[8] = dn.x),
      (s[1] = Jn.y),
      (s[5] = lr.y),
      (s[9] = dn.y),
      (s[2] = Jn.z),
      (s[6] = lr.z),
      (s[10] = dn.z),
      this
    );
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements,
      s = e.elements,
      r = this.elements,
      o = n[0],
      a = n[4],
      l = n[8],
      c = n[12],
      h = n[1],
      u = n[5],
      d = n[9],
      p = n[13],
      g = n[2],
      v = n[6],
      m = n[10],
      f = n[14],
      x = n[3],
      M = n[7],
      _ = n[11],
      C = n[15],
      P = s[0],
      R = s[4],
      D = s[8],
      y = s[12],
      S = s[1],
      I = s[5],
      X = s[9],
      W = s[13],
      Z = s[2],
      $ = s[6],
      U = s[10],
      K = s[14],
      G = s[3],
      ct = s[7],
      mt = s[11],
      vt = s[15];
    return (
      (r[0] = o * P + a * S + l * Z + c * G),
      (r[4] = o * R + a * I + l * $ + c * ct),
      (r[8] = o * D + a * X + l * U + c * mt),
      (r[12] = o * y + a * W + l * K + c * vt),
      (r[1] = h * P + u * S + d * Z + p * G),
      (r[5] = h * R + u * I + d * $ + p * ct),
      (r[9] = h * D + u * X + d * U + p * mt),
      (r[13] = h * y + u * W + d * K + p * vt),
      (r[2] = g * P + v * S + m * Z + f * G),
      (r[6] = g * R + v * I + m * $ + f * ct),
      (r[10] = g * D + v * X + m * U + f * mt),
      (r[14] = g * y + v * W + m * K + f * vt),
      (r[3] = x * P + M * S + _ * Z + C * G),
      (r[7] = x * R + M * I + _ * $ + C * ct),
      (r[11] = x * D + M * X + _ * U + C * mt),
      (r[15] = x * y + M * W + _ * K + C * vt),
      this
    );
  }
  multiplyScalar(t) {
    const e = this.elements;
    return (
      (e[0] *= t),
      (e[4] *= t),
      (e[8] *= t),
      (e[12] *= t),
      (e[1] *= t),
      (e[5] *= t),
      (e[9] *= t),
      (e[13] *= t),
      (e[2] *= t),
      (e[6] *= t),
      (e[10] *= t),
      (e[14] *= t),
      (e[3] *= t),
      (e[7] *= t),
      (e[11] *= t),
      (e[15] *= t),
      this
    );
  }
  determinant() {
    const t = this.elements,
      e = t[0],
      n = t[4],
      s = t[8],
      r = t[12],
      o = t[1],
      a = t[5],
      l = t[9],
      c = t[13],
      h = t[2],
      u = t[6],
      d = t[10],
      p = t[14],
      g = t[3],
      v = t[7],
      m = t[11],
      f = t[15];
    return (
      g *
        (+r * l * u -
          s * c * u -
          r * a * d +
          n * c * d +
          s * a * p -
          n * l * p) +
      v *
        (+e * l * p -
          e * c * d +
          r * o * d -
          s * o * p +
          s * c * h -
          r * l * h) +
      m *
        (+e * c * u -
          e * a * p -
          r * o * u +
          n * o * p +
          r * a * h -
          n * c * h) +
      f *
        (-s * a * h - e * l * u + e * a * d + s * o * u - n * o * d + n * l * h)
    );
  }
  transpose() {
    const t = this.elements;
    let e;
    return (
      (e = t[1]),
      (t[1] = t[4]),
      (t[4] = e),
      (e = t[2]),
      (t[2] = t[8]),
      (t[8] = e),
      (e = t[6]),
      (t[6] = t[9]),
      (t[9] = e),
      (e = t[3]),
      (t[3] = t[12]),
      (t[12] = e),
      (e = t[7]),
      (t[7] = t[13]),
      (t[13] = e),
      (e = t[11]),
      (t[11] = t[14]),
      (t[14] = e),
      this
    );
  }
  setPosition(t, e, n) {
    const s = this.elements;
    return (
      t.isVector3
        ? ((s[12] = t.x), (s[13] = t.y), (s[14] = t.z))
        : ((s[12] = t), (s[13] = e), (s[14] = n)),
      this
    );
  }
  invert() {
    const t = this.elements,
      e = t[0],
      n = t[1],
      s = t[2],
      r = t[3],
      o = t[4],
      a = t[5],
      l = t[6],
      c = t[7],
      h = t[8],
      u = t[9],
      d = t[10],
      p = t[11],
      g = t[12],
      v = t[13],
      m = t[14],
      f = t[15],
      x = u * m * c - v * d * c + v * l * p - a * m * p - u * l * f + a * d * f,
      M = g * d * c - h * m * c - g * l * p + o * m * p + h * l * f - o * d * f,
      _ = h * v * c - g * u * c + g * a * p - o * v * p - h * a * f + o * u * f,
      C = g * u * l - h * v * l - g * a * d + o * v * d + h * a * m - o * u * m,
      P = e * x + n * M + s * _ + r * C;
    if (P === 0)
      return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const R = 1 / P;
    return (
      (t[0] = x * R),
      (t[1] =
        (v * d * r -
          u * m * r -
          v * s * p +
          n * m * p +
          u * s * f -
          n * d * f) *
        R),
      (t[2] =
        (a * m * r -
          v * l * r +
          v * s * c -
          n * m * c -
          a * s * f +
          n * l * f) *
        R),
      (t[3] =
        (u * l * r -
          a * d * r -
          u * s * c +
          n * d * c +
          a * s * p -
          n * l * p) *
        R),
      (t[4] = M * R),
      (t[5] =
        (h * m * r -
          g * d * r +
          g * s * p -
          e * m * p -
          h * s * f +
          e * d * f) *
        R),
      (t[6] =
        (g * l * r -
          o * m * r -
          g * s * c +
          e * m * c +
          o * s * f -
          e * l * f) *
        R),
      (t[7] =
        (o * d * r -
          h * l * r +
          h * s * c -
          e * d * c -
          o * s * p +
          e * l * p) *
        R),
      (t[8] = _ * R),
      (t[9] =
        (g * u * r -
          h * v * r -
          g * n * p +
          e * v * p +
          h * n * f -
          e * u * f) *
        R),
      (t[10] =
        (o * v * r -
          g * a * r +
          g * n * c -
          e * v * c -
          o * n * f +
          e * a * f) *
        R),
      (t[11] =
        (h * a * r -
          o * u * r -
          h * n * c +
          e * u * c +
          o * n * p -
          e * a * p) *
        R),
      (t[12] = C * R),
      (t[13] =
        (h * v * s -
          g * u * s +
          g * n * d -
          e * v * d -
          h * n * m +
          e * u * m) *
        R),
      (t[14] =
        (g * a * s -
          o * v * s -
          g * n * l +
          e * v * l +
          o * n * m -
          e * a * m) *
        R),
      (t[15] =
        (o * u * s -
          h * a * s +
          h * n * l -
          e * u * l -
          o * n * d +
          e * a * d) *
        R),
      this
    );
  }
  scale(t) {
    const e = this.elements,
      n = t.x,
      s = t.y,
      r = t.z;
    return (
      (e[0] *= n),
      (e[4] *= s),
      (e[8] *= r),
      (e[1] *= n),
      (e[5] *= s),
      (e[9] *= r),
      (e[2] *= n),
      (e[6] *= s),
      (e[10] *= r),
      (e[3] *= n),
      (e[7] *= s),
      (e[11] *= r),
      this
    );
  }
  getMaxScaleOnAxis() {
    const t = this.elements,
      e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2],
      n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6],
      s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, n, s));
  }
  makeTranslation(t, e, n) {
    return (
      t.isVector3
        ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1)
        : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, n, 0, 0, 0, 1),
      this
    );
  }
  makeRotationX(t) {
    const e = Math.cos(t),
      n = Math.sin(t);
    return (this.set(1, 0, 0, 0, 0, e, -n, 0, 0, n, e, 0, 0, 0, 0, 1), this);
  }
  makeRotationY(t) {
    const e = Math.cos(t),
      n = Math.sin(t);
    return (this.set(e, 0, n, 0, 0, 1, 0, 0, -n, 0, e, 0, 0, 0, 0, 1), this);
  }
  makeRotationZ(t) {
    const e = Math.cos(t),
      n = Math.sin(t);
    return (this.set(e, -n, 0, 0, n, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
  }
  makeRotationAxis(t, e) {
    const n = Math.cos(e),
      s = Math.sin(e),
      r = 1 - n,
      o = t.x,
      a = t.y,
      l = t.z,
      c = r * o,
      h = r * a;
    return (
      this.set(
        c * o + n,
        c * a - s * l,
        c * l + s * a,
        0,
        c * a + s * l,
        h * a + n,
        h * l - s * o,
        0,
        c * l - s * a,
        h * l + s * o,
        r * l * l + n,
        0,
        0,
        0,
        0,
        1,
      ),
      this
    );
  }
  makeScale(t, e, n) {
    return (this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this);
  }
  makeShear(t, e, n, s, r, o) {
    return (this.set(1, n, r, 0, t, 1, o, 0, e, s, 1, 0, 0, 0, 0, 1), this);
  }
  compose(t, e, n) {
    const s = this.elements,
      r = e._x,
      o = e._y,
      a = e._z,
      l = e._w,
      c = r + r,
      h = o + o,
      u = a + a,
      d = r * c,
      p = r * h,
      g = r * u,
      v = o * h,
      m = o * u,
      f = a * u,
      x = l * c,
      M = l * h,
      _ = l * u,
      C = n.x,
      P = n.y,
      R = n.z;
    return (
      (s[0] = (1 - (v + f)) * C),
      (s[1] = (p + _) * C),
      (s[2] = (g - M) * C),
      (s[3] = 0),
      (s[4] = (p - _) * P),
      (s[5] = (1 - (d + f)) * P),
      (s[6] = (m + x) * P),
      (s[7] = 0),
      (s[8] = (g + M) * R),
      (s[9] = (m - x) * R),
      (s[10] = (1 - (d + v)) * R),
      (s[11] = 0),
      (s[12] = t.x),
      (s[13] = t.y),
      (s[14] = t.z),
      (s[15] = 1),
      this
    );
  }
  decompose(t, e, n) {
    const s = this.elements;
    let r = Gi.set(s[0], s[1], s[2]).length();
    const o = Gi.set(s[4], s[5], s[6]).length(),
      a = Gi.set(s[8], s[9], s[10]).length();
    (this.determinant() < 0 && (r = -r),
      (t.x = s[12]),
      (t.y = s[13]),
      (t.z = s[14]),
      Sn.copy(this));
    const c = 1 / r,
      h = 1 / o,
      u = 1 / a;
    return (
      (Sn.elements[0] *= c),
      (Sn.elements[1] *= c),
      (Sn.elements[2] *= c),
      (Sn.elements[4] *= h),
      (Sn.elements[5] *= h),
      (Sn.elements[6] *= h),
      (Sn.elements[8] *= u),
      (Sn.elements[9] *= u),
      (Sn.elements[10] *= u),
      e.setFromRotationMatrix(Sn),
      (n.x = r),
      (n.y = o),
      (n.z = a),
      this
    );
  }
  makePerspective(t, e, n, s, r, o, a = Wn) {
    const l = this.elements,
      c = (2 * r) / (e - t),
      h = (2 * r) / (n - s),
      u = (e + t) / (e - t),
      d = (n + s) / (n - s);
    let p, g;
    if (a === Wn) ((p = -(o + r) / (o - r)), (g = (-2 * o * r) / (o - r)));
    else if (a === Vr) ((p = -o / (o - r)), (g = (-o * r) / (o - r)));
    else
      throw new Error(
        "THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a,
      );
    return (
      (l[0] = c),
      (l[4] = 0),
      (l[8] = u),
      (l[12] = 0),
      (l[1] = 0),
      (l[5] = h),
      (l[9] = d),
      (l[13] = 0),
      (l[2] = 0),
      (l[6] = 0),
      (l[10] = p),
      (l[14] = g),
      (l[3] = 0),
      (l[7] = 0),
      (l[11] = -1),
      (l[15] = 0),
      this
    );
  }
  makeOrthographic(t, e, n, s, r, o, a = Wn) {
    const l = this.elements,
      c = 1 / (e - t),
      h = 1 / (n - s),
      u = 1 / (o - r),
      d = (e + t) * c,
      p = (n + s) * h;
    let g, v;
    if (a === Wn) ((g = (o + r) * u), (v = -2 * u));
    else if (a === Vr) ((g = r * u), (v = -1 * u));
    else
      throw new Error(
        "THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a,
      );
    return (
      (l[0] = 2 * c),
      (l[4] = 0),
      (l[8] = 0),
      (l[12] = -d),
      (l[1] = 0),
      (l[5] = 2 * h),
      (l[9] = 0),
      (l[13] = -p),
      (l[2] = 0),
      (l[6] = 0),
      (l[10] = v),
      (l[14] = -g),
      (l[3] = 0),
      (l[7] = 0),
      (l[11] = 0),
      (l[15] = 1),
      this
    );
  }
  equals(t) {
    const e = this.elements,
      n = t.elements;
    for (let s = 0; s < 16; s++) if (e[s] !== n[s]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 16; n++) this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.elements;
    return (
      (t[e] = n[0]),
      (t[e + 1] = n[1]),
      (t[e + 2] = n[2]),
      (t[e + 3] = n[3]),
      (t[e + 4] = n[4]),
      (t[e + 5] = n[5]),
      (t[e + 6] = n[6]),
      (t[e + 7] = n[7]),
      (t[e + 8] = n[8]),
      (t[e + 9] = n[9]),
      (t[e + 10] = n[10]),
      (t[e + 11] = n[11]),
      (t[e + 12] = n[12]),
      (t[e + 13] = n[13]),
      (t[e + 14] = n[14]),
      (t[e + 15] = n[15]),
      t
    );
  }
}
const Gi = new L(),
  Sn = new ye(),
  ed = new L(0, 0, 0),
  nd = new L(1, 1, 1),
  Jn = new L(),
  lr = new L(),
  dn = new L(),
  El = new ye(),
  wl = new xs();
class Pn {
  constructor(t = 0, e = 0, n = 0, s = Pn.DEFAULT_ORDER) {
    ((this.isEuler = !0),
      (this._x = t),
      (this._y = e),
      (this._z = n),
      (this._order = s));
  }
  get x() {
    return this._x;
  }
  set x(t) {
    ((this._x = t), this._onChangeCallback());
  }
  get y() {
    return this._y;
  }
  set y(t) {
    ((this._y = t), this._onChangeCallback());
  }
  get z() {
    return this._z;
  }
  set z(t) {
    ((this._z = t), this._onChangeCallback());
  }
  get order() {
    return this._order;
  }
  set order(t) {
    ((this._order = t), this._onChangeCallback());
  }
  set(t, e, n, s = this._order) {
    return (
      (this._x = t),
      (this._y = e),
      (this._z = n),
      (this._order = s),
      this._onChangeCallback(),
      this
    );
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return (
      (this._x = t._x),
      (this._y = t._y),
      (this._z = t._z),
      (this._order = t._order),
      this._onChangeCallback(),
      this
    );
  }
  setFromRotationMatrix(t, e = this._order, n = !0) {
    const s = t.elements,
      r = s[0],
      o = s[4],
      a = s[8],
      l = s[1],
      c = s[5],
      h = s[9],
      u = s[2],
      d = s[6],
      p = s[10];
    switch (e) {
      case "XYZ":
        ((this._y = Math.asin(de(a, -1, 1))),
          Math.abs(a) < 0.9999999
            ? ((this._x = Math.atan2(-h, p)), (this._z = Math.atan2(-o, r)))
            : ((this._x = Math.atan2(d, c)), (this._z = 0)));
        break;
      case "YXZ":
        ((this._x = Math.asin(-de(h, -1, 1))),
          Math.abs(h) < 0.9999999
            ? ((this._y = Math.atan2(a, p)), (this._z = Math.atan2(l, c)))
            : ((this._y = Math.atan2(-u, r)), (this._z = 0)));
        break;
      case "ZXY":
        ((this._x = Math.asin(de(d, -1, 1))),
          Math.abs(d) < 0.9999999
            ? ((this._y = Math.atan2(-u, p)), (this._z = Math.atan2(-o, c)))
            : ((this._y = 0), (this._z = Math.atan2(l, r))));
        break;
      case "ZYX":
        ((this._y = Math.asin(-de(u, -1, 1))),
          Math.abs(u) < 0.9999999
            ? ((this._x = Math.atan2(d, p)), (this._z = Math.atan2(l, r)))
            : ((this._x = 0), (this._z = Math.atan2(-o, c))));
        break;
      case "YZX":
        ((this._z = Math.asin(de(l, -1, 1))),
          Math.abs(l) < 0.9999999
            ? ((this._x = Math.atan2(-h, c)), (this._y = Math.atan2(-u, r)))
            : ((this._x = 0), (this._y = Math.atan2(a, p))));
        break;
      case "XZY":
        ((this._z = Math.asin(-de(o, -1, 1))),
          Math.abs(o) < 0.9999999
            ? ((this._x = Math.atan2(d, c)), (this._y = Math.atan2(a, r)))
            : ((this._x = Math.atan2(-h, p)), (this._y = 0)));
        break;
      default:
        console.warn(
          "THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " +
            e,
        );
    }
    return ((this._order = e), n === !0 && this._onChangeCallback(), this);
  }
  setFromQuaternion(t, e, n) {
    return (
      El.makeRotationFromQuaternion(t),
      this.setFromRotationMatrix(El, e, n)
    );
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return (wl.setFromEuler(this), this.setFromQuaternion(wl, t));
  }
  equals(t) {
    return (
      t._x === this._x &&
      t._y === this._y &&
      t._z === this._z &&
      t._order === this._order
    );
  }
  fromArray(t) {
    return (
      (this._x = t[0]),
      (this._y = t[1]),
      (this._z = t[2]),
      t[3] !== void 0 && (this._order = t[3]),
      this._onChangeCallback(),
      this
    );
  }
  toArray(t = [], e = 0) {
    return (
      (t[e] = this._x),
      (t[e + 1] = this._y),
      (t[e + 2] = this._z),
      (t[e + 3] = this._order),
      t
    );
  }
  _onChange(t) {
    return ((this._onChangeCallback = t), this);
  }
  _onChangeCallback() {}
  *[Symbol.iterator]() {
    (yield this._x, yield this._y, yield this._z, yield this._order);
  }
}
Pn.DEFAULT_ORDER = "XYZ";
class dh {
  constructor() {
    this.mask = 1;
  }
  set(t) {
    this.mask = ((1 << t) | 0) >>> 0;
  }
  enable(t) {
    this.mask |= (1 << t) | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(t) {
    this.mask ^= (1 << t) | 0;
  }
  disable(t) {
    this.mask &= ~((1 << t) | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  isEnabled(t) {
    return (this.mask & ((1 << t) | 0)) !== 0;
  }
}
let id = 0;
const bl = new L(),
  Hi = new xs(),
  Un = new ye(),
  cr = new L(),
  As = new L(),
  sd = new L(),
  rd = new xs(),
  Tl = new L(1, 0, 0),
  Al = new L(0, 1, 0),
  Cl = new L(0, 0, 1),
  Rl = { type: "added" },
  od = { type: "removed" },
  Vi = { type: "childadded", child: null },
  ho = { type: "childremoved", child: null };
class He extends _s {
  constructor() {
    (super(),
      (this.isObject3D = !0),
      Object.defineProperty(this, "id", { value: id++ }),
      (this.uuid = Ri()),
      (this.name = ""),
      (this.type = "Object3D"),
      (this.parent = null),
      (this.children = []),
      (this.up = He.DEFAULT_UP.clone()));
    const t = new L(),
      e = new Pn(),
      n = new xs(),
      s = new L(1, 1, 1);
    function r() {
      n.setFromEuler(e, !1);
    }
    function o() {
      e.setFromQuaternion(n, void 0, !1);
    }
    (e._onChange(r),
      n._onChange(o),
      Object.defineProperties(this, {
        position: { configurable: !0, enumerable: !0, value: t },
        rotation: { configurable: !0, enumerable: !0, value: e },
        quaternion: { configurable: !0, enumerable: !0, value: n },
        scale: { configurable: !0, enumerable: !0, value: s },
        modelViewMatrix: { value: new ye() },
        normalMatrix: { value: new le() },
      }),
      (this.matrix = new ye()),
      (this.matrixWorld = new ye()),
      (this.matrixAutoUpdate = He.DEFAULT_MATRIX_AUTO_UPDATE),
      (this.matrixWorldAutoUpdate = He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE),
      (this.matrixWorldNeedsUpdate = !1),
      (this.layers = new dh()),
      (this.visible = !0),
      (this.castShadow = !1),
      (this.receiveShadow = !1),
      (this.frustumCulled = !0),
      (this.renderOrder = 0),
      (this.animations = []),
      (this.userData = {}));
  }
  onBeforeShadow() {}
  onAfterShadow() {}
  onBeforeRender() {}
  onAfterRender() {}
  applyMatrix4(t) {
    (this.matrixAutoUpdate && this.updateMatrix(),
      this.matrix.premultiply(t),
      this.matrix.decompose(this.position, this.quaternion, this.scale));
  }
  applyQuaternion(t) {
    return (this.quaternion.premultiply(t), this);
  }
  setRotationFromAxisAngle(t, e) {
    this.quaternion.setFromAxisAngle(t, e);
  }
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, !0);
  }
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  rotateOnAxis(t, e) {
    return (Hi.setFromAxisAngle(t, e), this.quaternion.multiply(Hi), this);
  }
  rotateOnWorldAxis(t, e) {
    return (Hi.setFromAxisAngle(t, e), this.quaternion.premultiply(Hi), this);
  }
  rotateX(t) {
    return this.rotateOnAxis(Tl, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(Al, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(Cl, t);
  }
  translateOnAxis(t, e) {
    return (
      bl.copy(t).applyQuaternion(this.quaternion),
      this.position.add(bl.multiplyScalar(e)),
      this
    );
  }
  translateX(t) {
    return this.translateOnAxis(Tl, t);
  }
  translateY(t) {
    return this.translateOnAxis(Al, t);
  }
  translateZ(t) {
    return this.translateOnAxis(Cl, t);
  }
  localToWorld(t) {
    return (this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld));
  }
  worldToLocal(t) {
    return (
      this.updateWorldMatrix(!0, !1),
      t.applyMatrix4(Un.copy(this.matrixWorld).invert())
    );
  }
  lookAt(t, e, n) {
    t.isVector3 ? cr.copy(t) : cr.set(t, e, n);
    const s = this.parent;
    (this.updateWorldMatrix(!0, !1),
      As.setFromMatrixPosition(this.matrixWorld),
      this.isCamera || this.isLight
        ? Un.lookAt(As, cr, this.up)
        : Un.lookAt(cr, As, this.up),
      this.quaternion.setFromRotationMatrix(Un),
      s &&
        (Un.extractRotation(s.matrixWorld),
        Hi.setFromRotationMatrix(Un),
        this.quaternion.premultiply(Hi.invert())));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
      return this;
    }
    return t === this
      ? (console.error(
          "THREE.Object3D.add: object can't be added as a child of itself.",
          t,
        ),
        this)
      : (t && t.isObject3D
          ? (t.removeFromParent(),
            (t.parent = this),
            this.children.push(t),
            t.dispatchEvent(Rl),
            (Vi.child = t),
            this.dispatchEvent(Vi),
            (Vi.child = null))
          : console.error(
              "THREE.Object3D.add: object not an instance of THREE.Object3D.",
              t,
            ),
        this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return (
      e !== -1 &&
        ((t.parent = null),
        this.children.splice(e, 1),
        t.dispatchEvent(od),
        (ho.child = t),
        this.dispatchEvent(ho),
        (ho.child = null)),
      this
    );
  }
  removeFromParent() {
    const t = this.parent;
    return (t !== null && t.remove(this), this);
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return (
      this.updateWorldMatrix(!0, !1),
      Un.copy(this.matrixWorld).invert(),
      t.parent !== null &&
        (t.parent.updateWorldMatrix(!0, !1), Un.multiply(t.parent.matrixWorld)),
      t.applyMatrix4(Un),
      t.removeFromParent(),
      (t.parent = this),
      this.children.push(t),
      t.updateWorldMatrix(!1, !0),
      t.dispatchEvent(Rl),
      (Vi.child = t),
      this.dispatchEvent(Vi),
      (Vi.child = null),
      this
    );
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let n = 0, s = this.children.length; n < s; n++) {
      const o = this.children[n].getObjectByProperty(t, e);
      if (o !== void 0) return o;
    }
  }
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    const s = this.children;
    for (let r = 0, o = s.length; r < o; r++)
      s[r].getObjectsByProperty(t, e, n);
    return n;
  }
  getWorldPosition(t) {
    return (
      this.updateWorldMatrix(!0, !1),
      t.setFromMatrixPosition(this.matrixWorld)
    );
  }
  getWorldQuaternion(t) {
    return (
      this.updateWorldMatrix(!0, !1),
      this.matrixWorld.decompose(As, t, sd),
      t
    );
  }
  getWorldScale(t) {
    return (
      this.updateWorldMatrix(!0, !1),
      this.matrixWorld.decompose(As, rd, t),
      t
    );
  }
  getWorldDirection(t) {
    this.updateWorldMatrix(!0, !1);
    const e = this.matrixWorld.elements;
    return t.set(e[8], e[9], e[10]).normalize();
  }
  raycast() {}
  traverse(t) {
    t(this);
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++) e[n].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === !1) return;
    t(this);
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++) e[n].traverseVisible(t);
  }
  traverseAncestors(t) {
    const e = this.parent;
    e !== null && (t(e), e.traverseAncestors(t));
  }
  updateMatrix() {
    (this.matrix.compose(this.position, this.quaternion, this.scale),
      (this.matrixWorldNeedsUpdate = !0));
  }
  updateMatrixWorld(t) {
    (this.matrixAutoUpdate && this.updateMatrix(),
      (this.matrixWorldNeedsUpdate || t) &&
        (this.matrixWorldAutoUpdate === !0 &&
          (this.parent === null
            ? this.matrixWorld.copy(this.matrix)
            : this.matrixWorld.multiplyMatrices(
                this.parent.matrixWorld,
                this.matrix,
              )),
        (this.matrixWorldNeedsUpdate = !1),
        (t = !0)));
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++) e[n].updateMatrixWorld(t);
  }
  updateWorldMatrix(t, e) {
    const n = this.parent;
    if (
      (t === !0 && n !== null && n.updateWorldMatrix(!0, !1),
      this.matrixAutoUpdate && this.updateMatrix(),
      this.matrixWorldAutoUpdate === !0 &&
        (this.parent === null
          ? this.matrixWorld.copy(this.matrix)
          : this.matrixWorld.multiplyMatrices(
              this.parent.matrixWorld,
              this.matrix,
            )),
      e === !0)
    ) {
      const s = this.children;
      for (let r = 0, o = s.length; r < o; r++) s[r].updateWorldMatrix(!1, !0);
    }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string",
      n = {};
    e &&
      ((t = {
        geometries: {},
        materials: {},
        textures: {},
        images: {},
        shapes: {},
        skeletons: {},
        animations: {},
        nodes: {},
      }),
      (n.metadata = {
        version: 4.6,
        type: "Object",
        generator: "Object3D.toJSON",
      }));
    const s = {};
    ((s.uuid = this.uuid),
      (s.type = this.type),
      this.name !== "" && (s.name = this.name),
      this.castShadow === !0 && (s.castShadow = !0),
      this.receiveShadow === !0 && (s.receiveShadow = !0),
      this.visible === !1 && (s.visible = !1),
      this.frustumCulled === !1 && (s.frustumCulled = !1),
      this.renderOrder !== 0 && (s.renderOrder = this.renderOrder),
      Object.keys(this.userData).length > 0 && (s.userData = this.userData),
      (s.layers = this.layers.mask),
      (s.matrix = this.matrix.toArray()),
      (s.up = this.up.toArray()),
      this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1),
      this.isInstancedMesh &&
        ((s.type = "InstancedMesh"),
        (s.count = this.count),
        (s.instanceMatrix = this.instanceMatrix.toJSON()),
        this.instanceColor !== null &&
          (s.instanceColor = this.instanceColor.toJSON())),
      this.isBatchedMesh &&
        ((s.type = "BatchedMesh"),
        (s.perObjectFrustumCulled = this.perObjectFrustumCulled),
        (s.sortObjects = this.sortObjects),
        (s.drawRanges = this._drawRanges),
        (s.reservedRanges = this._reservedRanges),
        (s.visibility = this._visibility),
        (s.active = this._active),
        (s.bounds = this._bounds.map((a) => ({
          boxInitialized: a.boxInitialized,
          boxMin: a.box.min.toArray(),
          boxMax: a.box.max.toArray(),
          sphereInitialized: a.sphereInitialized,
          sphereRadius: a.sphere.radius,
          sphereCenter: a.sphere.center.toArray(),
        }))),
        (s.maxInstanceCount = this._maxInstanceCount),
        (s.maxVertexCount = this._maxVertexCount),
        (s.maxIndexCount = this._maxIndexCount),
        (s.geometryInitialized = this._geometryInitialized),
        (s.geometryCount = this._geometryCount),
        (s.matricesTexture = this._matricesTexture.toJSON(t)),
        this._colorsTexture !== null &&
          (s.colorsTexture = this._colorsTexture.toJSON(t)),
        this.boundingSphere !== null &&
          (s.boundingSphere = {
            center: s.boundingSphere.center.toArray(),
            radius: s.boundingSphere.radius,
          }),
        this.boundingBox !== null &&
          (s.boundingBox = {
            min: s.boundingBox.min.toArray(),
            max: s.boundingBox.max.toArray(),
          })));
    function r(a, l) {
      return (a[l.uuid] === void 0 && (a[l.uuid] = l.toJSON(t)), l.uuid);
    }
    if (this.isScene)
      (this.background &&
        (this.background.isColor
          ? (s.background = this.background.toJSON())
          : this.background.isTexture &&
            (s.background = this.background.toJSON(t).uuid)),
        this.environment &&
          this.environment.isTexture &&
          this.environment.isRenderTargetTexture !== !0 &&
          (s.environment = this.environment.toJSON(t).uuid));
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(t.geometries, this.geometry);
      const a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        const l = a.shapes;
        if (Array.isArray(l))
          for (let c = 0, h = l.length; c < h; c++) {
            const u = l[c];
            r(t.shapes, u);
          }
        else r(t.shapes, l);
      }
    }
    if (
      (this.isSkinnedMesh &&
        ((s.bindMode = this.bindMode),
        (s.bindMatrix = this.bindMatrix.toArray()),
        this.skeleton !== void 0 &&
          (r(t.skeletons, this.skeleton), (s.skeleton = this.skeleton.uuid))),
      this.material !== void 0)
    )
      if (Array.isArray(this.material)) {
        const a = [];
        for (let l = 0, c = this.material.length; l < c; l++)
          a.push(r(t.materials, this.material[l]));
        s.material = a;
      } else s.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let a = 0; a < this.children.length; a++)
        s.children.push(this.children[a].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        const l = this.animations[a];
        s.animations.push(r(t.animations, l));
      }
    }
    if (e) {
      const a = o(t.geometries),
        l = o(t.materials),
        c = o(t.textures),
        h = o(t.images),
        u = o(t.shapes),
        d = o(t.skeletons),
        p = o(t.animations),
        g = o(t.nodes);
      (a.length > 0 && (n.geometries = a),
        l.length > 0 && (n.materials = l),
        c.length > 0 && (n.textures = c),
        h.length > 0 && (n.images = h),
        u.length > 0 && (n.shapes = u),
        d.length > 0 && (n.skeletons = d),
        p.length > 0 && (n.animations = p),
        g.length > 0 && (n.nodes = g));
    }
    return ((n.object = s), n);
    function o(a) {
      const l = [];
      for (const c in a) {
        const h = a[c];
        (delete h.metadata, l.push(h));
      }
      return l;
    }
  }
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  copy(t, e = !0) {
    if (
      ((this.name = t.name),
      this.up.copy(t.up),
      this.position.copy(t.position),
      (this.rotation.order = t.rotation.order),
      this.quaternion.copy(t.quaternion),
      this.scale.copy(t.scale),
      this.matrix.copy(t.matrix),
      this.matrixWorld.copy(t.matrixWorld),
      (this.matrixAutoUpdate = t.matrixAutoUpdate),
      (this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate),
      (this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate),
      (this.layers.mask = t.layers.mask),
      (this.visible = t.visible),
      (this.castShadow = t.castShadow),
      (this.receiveShadow = t.receiveShadow),
      (this.frustumCulled = t.frustumCulled),
      (this.renderOrder = t.renderOrder),
      (this.animations = t.animations.slice()),
      (this.userData = JSON.parse(JSON.stringify(t.userData))),
      e === !0)
    )
      for (let n = 0; n < t.children.length; n++) {
        const s = t.children[n];
        this.add(s.clone());
      }
    return this;
  }
}
He.DEFAULT_UP = new L(0, 1, 0);
He.DEFAULT_MATRIX_AUTO_UPDATE = !0;
He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const yn = new L(),
  Fn = new L(),
  uo = new L(),
  On = new L(),
  Wi = new L(),
  Xi = new L(),
  Pl = new L(),
  fo = new L(),
  po = new L(),
  mo = new L(),
  go = new ke(),
  vo = new ke(),
  _o = new ke();
class En {
  constructor(t = new L(), e = new L(), n = new L()) {
    ((this.a = t), (this.b = e), (this.c = n));
  }
  static getNormal(t, e, n, s) {
    (s.subVectors(n, e), yn.subVectors(t, e), s.cross(yn));
    const r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  static getBarycoord(t, e, n, s, r) {
    (yn.subVectors(s, e), Fn.subVectors(n, e), uo.subVectors(t, e));
    const o = yn.dot(yn),
      a = yn.dot(Fn),
      l = yn.dot(uo),
      c = Fn.dot(Fn),
      h = Fn.dot(uo),
      u = o * c - a * a;
    if (u === 0) return (r.set(0, 0, 0), null);
    const d = 1 / u,
      p = (c * l - a * h) * d,
      g = (o * h - a * l) * d;
    return r.set(1 - p - g, g, p);
  }
  static containsPoint(t, e, n, s) {
    return this.getBarycoord(t, e, n, s, On) === null
      ? !1
      : On.x >= 0 && On.y >= 0 && On.x + On.y <= 1;
  }
  static getInterpolation(t, e, n, s, r, o, a, l) {
    return this.getBarycoord(t, e, n, s, On) === null
      ? ((l.x = 0),
        (l.y = 0),
        "z" in l && (l.z = 0),
        "w" in l && (l.w = 0),
        null)
      : (l.setScalar(0),
        l.addScaledVector(r, On.x),
        l.addScaledVector(o, On.y),
        l.addScaledVector(a, On.z),
        l);
  }
  static getInterpolatedAttribute(t, e, n, s, r, o) {
    return (
      go.setScalar(0),
      vo.setScalar(0),
      _o.setScalar(0),
      go.fromBufferAttribute(t, e),
      vo.fromBufferAttribute(t, n),
      _o.fromBufferAttribute(t, s),
      o.setScalar(0),
      o.addScaledVector(go, r.x),
      o.addScaledVector(vo, r.y),
      o.addScaledVector(_o, r.z),
      o
    );
  }
  static isFrontFacing(t, e, n, s) {
    return (yn.subVectors(n, e), Fn.subVectors(t, e), yn.cross(Fn).dot(s) < 0);
  }
  set(t, e, n) {
    return (this.a.copy(t), this.b.copy(e), this.c.copy(n), this);
  }
  setFromPointsAndIndices(t, e, n, s) {
    return (this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[s]), this);
  }
  setFromAttributeAndIndices(t, e, n, s) {
    return (
      this.a.fromBufferAttribute(t, e),
      this.b.fromBufferAttribute(t, n),
      this.c.fromBufferAttribute(t, s),
      this
    );
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return (this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this);
  }
  getArea() {
    return (
      yn.subVectors(this.c, this.b),
      Fn.subVectors(this.a, this.b),
      yn.cross(Fn).length() * 0.5
    );
  }
  getMidpoint(t) {
    return t
      .addVectors(this.a, this.b)
      .add(this.c)
      .multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return En.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return En.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, s, r) {
    return En.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
  }
  containsPoint(t) {
    return En.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return En.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const n = this.a,
      s = this.b,
      r = this.c;
    let o, a;
    (Wi.subVectors(s, n), Xi.subVectors(r, n), fo.subVectors(t, n));
    const l = Wi.dot(fo),
      c = Xi.dot(fo);
    if (l <= 0 && c <= 0) return e.copy(n);
    po.subVectors(t, s);
    const h = Wi.dot(po),
      u = Xi.dot(po);
    if (h >= 0 && u <= h) return e.copy(s);
    const d = l * u - h * c;
    if (d <= 0 && l >= 0 && h <= 0)
      return ((o = l / (l - h)), e.copy(n).addScaledVector(Wi, o));
    mo.subVectors(t, r);
    const p = Wi.dot(mo),
      g = Xi.dot(mo);
    if (g >= 0 && p <= g) return e.copy(r);
    const v = p * c - l * g;
    if (v <= 0 && c >= 0 && g <= 0)
      return ((a = c / (c - g)), e.copy(n).addScaledVector(Xi, a));
    const m = h * g - p * u;
    if (m <= 0 && u - h >= 0 && p - g >= 0)
      return (
        Pl.subVectors(r, s),
        (a = (u - h) / (u - h + (p - g))),
        e.copy(s).addScaledVector(Pl, a)
      );
    const f = 1 / (m + v + d);
    return (
      (o = v * f),
      (a = d * f),
      e.copy(n).addScaledVector(Wi, o).addScaledVector(Xi, a)
    );
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const fh = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
  },
  jn = { h: 0, s: 0, l: 0 },
  hr = { h: 0, s: 0, l: 0 };
function xo(i, t, e) {
  return (
    e < 0 && (e += 1),
    e > 1 && (e -= 1),
    e < 1 / 6
      ? i + (t - i) * 6 * e
      : e < 1 / 2
        ? t
        : e < 2 / 3
          ? i + (t - i) * 6 * (2 / 3 - e)
          : i
  );
}
class Mt {
  constructor(t, e, n) {
    return (
      (this.isColor = !0),
      (this.r = 1),
      (this.g = 1),
      (this.b = 1),
      this.set(t, e, n)
    );
  }
  set(t, e, n) {
    if (e === void 0 && n === void 0) {
      const s = t;
      s && s.isColor
        ? this.copy(s)
        : typeof s == "number"
          ? this.setHex(s)
          : typeof s == "string" && this.setStyle(s);
    } else this.setRGB(t, e, n);
    return this;
  }
  setScalar(t) {
    return ((this.r = t), (this.g = t), (this.b = t), this);
  }
  setHex(t, e = Oe) {
    return (
      (t = Math.floor(t)),
      (this.r = ((t >> 16) & 255) / 255),
      (this.g = ((t >> 8) & 255) / 255),
      (this.b = (t & 255) / 255),
      Se.toWorkingColorSpace(this, e),
      this
    );
  }
  setRGB(t, e, n, s = Se.workingColorSpace) {
    return (
      (this.r = t),
      (this.g = e),
      (this.b = n),
      Se.toWorkingColorSpace(this, s),
      this
    );
  }
  setHSL(t, e, n, s = Se.workingColorSpace) {
    if (((t = Qa(t, 1)), (e = de(e, 0, 1)), (n = de(n, 0, 1)), e === 0))
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + e) : n + e - n * e,
        o = 2 * n - r;
      ((this.r = xo(o, r, t + 1 / 3)),
        (this.g = xo(o, r, t)),
        (this.b = xo(o, r, t - 1 / 3)));
    }
    return (Se.toWorkingColorSpace(this, s), this);
  }
  setStyle(t, e = Oe) {
    function n(r) {
      r !== void 0 &&
        parseFloat(r) < 1 &&
        console.warn(
          "THREE.Color: Alpha component of " + t + " will be ignored.",
        );
    }
    let s;
    if ((s = /^(\w+)\(([^\)]*)\)/.exec(t))) {
      let r;
      const o = s[1],
        a = s[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (
            (r =
              /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                a,
              ))
          )
            return (
              n(r[4]),
              this.setRGB(
                Math.min(255, parseInt(r[1], 10)) / 255,
                Math.min(255, parseInt(r[2], 10)) / 255,
                Math.min(255, parseInt(r[3], 10)) / 255,
                e,
              )
            );
          if (
            (r =
              /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                a,
              ))
          )
            return (
              n(r[4]),
              this.setRGB(
                Math.min(100, parseInt(r[1], 10)) / 100,
                Math.min(100, parseInt(r[2], 10)) / 100,
                Math.min(100, parseInt(r[3], 10)) / 100,
                e,
              )
            );
          break;
        case "hsl":
        case "hsla":
          if (
            (r =
              /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                a,
              ))
          )
            return (
              n(r[4]),
              this.setHSL(
                parseFloat(r[1]) / 360,
                parseFloat(r[2]) / 100,
                parseFloat(r[3]) / 100,
                e,
              )
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + t);
      }
    } else if ((s = /^\#([A-Fa-f\d]+)$/.exec(t))) {
      const r = s[1],
        o = r.length;
      if (o === 3)
        return this.setRGB(
          parseInt(r.charAt(0), 16) / 15,
          parseInt(r.charAt(1), 16) / 15,
          parseInt(r.charAt(2), 16) / 15,
          e,
        );
      if (o === 6) return this.setHex(parseInt(r, 16), e);
      console.warn("THREE.Color: Invalid hex color " + t);
    } else if (t && t.length > 0) return this.setColorName(t, e);
    return this;
  }
  setColorName(t, e = Oe) {
    const n = fh[t.toLowerCase()];
    return (
      n !== void 0
        ? this.setHex(n, e)
        : console.warn("THREE.Color: Unknown color " + t),
      this
    );
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return ((this.r = t.r), (this.g = t.g), (this.b = t.b), this);
  }
  copySRGBToLinear(t) {
    return ((this.r = Xn(t.r)), (this.g = Xn(t.g)), (this.b = Xn(t.b)), this);
  }
  copyLinearToSRGB(t) {
    return ((this.r = ls(t.r)), (this.g = ls(t.g)), (this.b = ls(t.b)), this);
  }
  convertSRGBToLinear() {
    return (this.copySRGBToLinear(this), this);
  }
  convertLinearToSRGB() {
    return (this.copyLinearToSRGB(this), this);
  }
  getHex(t = Oe) {
    return (
      Se.fromWorkingColorSpace(en.copy(this), t),
      Math.round(de(en.r * 255, 0, 255)) * 65536 +
        Math.round(de(en.g * 255, 0, 255)) * 256 +
        Math.round(de(en.b * 255, 0, 255))
    );
  }
  getHexString(t = Oe) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = Se.workingColorSpace) {
    Se.fromWorkingColorSpace(en.copy(this), e);
    const n = en.r,
      s = en.g,
      r = en.b,
      o = Math.max(n, s, r),
      a = Math.min(n, s, r);
    let l, c;
    const h = (a + o) / 2;
    if (a === o) ((l = 0), (c = 0));
    else {
      const u = o - a;
      switch (((c = h <= 0.5 ? u / (o + a) : u / (2 - o - a)), o)) {
        case n:
          l = (s - r) / u + (s < r ? 6 : 0);
          break;
        case s:
          l = (r - n) / u + 2;
          break;
        case r:
          l = (n - s) / u + 4;
          break;
      }
      l /= 6;
    }
    return ((t.h = l), (t.s = c), (t.l = h), t);
  }
  getRGB(t, e = Se.workingColorSpace) {
    return (
      Se.fromWorkingColorSpace(en.copy(this), e),
      (t.r = en.r),
      (t.g = en.g),
      (t.b = en.b),
      t
    );
  }
  getStyle(t = Oe) {
    Se.fromWorkingColorSpace(en.copy(this), t);
    const e = en.r,
      n = en.g,
      s = en.b;
    return t !== Oe
      ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`
      : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(t, e, n) {
    return (this.getHSL(jn), this.setHSL(jn.h + t, jn.s + e, jn.l + n));
  }
  add(t) {
    return ((this.r += t.r), (this.g += t.g), (this.b += t.b), this);
  }
  addColors(t, e) {
    return (
      (this.r = t.r + e.r),
      (this.g = t.g + e.g),
      (this.b = t.b + e.b),
      this
    );
  }
  addScalar(t) {
    return ((this.r += t), (this.g += t), (this.b += t), this);
  }
  sub(t) {
    return (
      (this.r = Math.max(0, this.r - t.r)),
      (this.g = Math.max(0, this.g - t.g)),
      (this.b = Math.max(0, this.b - t.b)),
      this
    );
  }
  multiply(t) {
    return ((this.r *= t.r), (this.g *= t.g), (this.b *= t.b), this);
  }
  multiplyScalar(t) {
    return ((this.r *= t), (this.g *= t), (this.b *= t), this);
  }
  lerp(t, e) {
    return (
      (this.r += (t.r - this.r) * e),
      (this.g += (t.g - this.g) * e),
      (this.b += (t.b - this.b) * e),
      this
    );
  }
  lerpColors(t, e, n) {
    return (
      (this.r = t.r + (e.r - t.r) * n),
      (this.g = t.g + (e.g - t.g) * n),
      (this.b = t.b + (e.b - t.b) * n),
      this
    );
  }
  lerpHSL(t, e) {
    (this.getHSL(jn), t.getHSL(hr));
    const n = Us(jn.h, hr.h, e),
      s = Us(jn.s, hr.s, e),
      r = Us(jn.l, hr.l, e);
    return (this.setHSL(n, s, r), this);
  }
  setFromVector3(t) {
    return ((this.r = t.x), (this.g = t.y), (this.b = t.z), this);
  }
  applyMatrix3(t) {
    const e = this.r,
      n = this.g,
      s = this.b,
      r = t.elements;
    return (
      (this.r = r[0] * e + r[3] * n + r[6] * s),
      (this.g = r[1] * e + r[4] * n + r[7] * s),
      (this.b = r[2] * e + r[5] * n + r[8] * s),
      this
    );
  }
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  fromArray(t, e = 0) {
    return ((this.r = t[e]), (this.g = t[e + 1]), (this.b = t[e + 2]), this);
  }
  toArray(t = [], e = 0) {
    return ((t[e] = this.r), (t[e + 1] = this.g), (t[e + 2] = this.b), t);
  }
  fromBufferAttribute(t, e) {
    return (
      (this.r = t.getX(e)),
      (this.g = t.getY(e)),
      (this.b = t.getZ(e)),
      this
    );
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    (yield this.r, yield this.g, yield this.b);
  }
}
const en = new Mt();
Mt.NAMES = fh;
let ad = 0;
class Di extends _s {
  constructor() {
    (super(),
      (this.isMaterial = !0),
      Object.defineProperty(this, "id", { value: ad++ }),
      (this.uuid = Ri()),
      (this.name = ""),
      (this.type = "Material"),
      (this.blending = wi),
      (this.side = ci),
      (this.vertexColors = !1),
      (this.opacity = 1),
      (this.transparent = !1),
      (this.alphaHash = !1),
      (this.blendSrc = ea),
      (this.blendDst = na),
      (this.blendEquation = Mi),
      (this.blendSrcAlpha = null),
      (this.blendDstAlpha = null),
      (this.blendEquationAlpha = null),
      (this.blendColor = new Mt(0, 0, 0)),
      (this.blendAlpha = 0),
      (this.depthFunc = cs),
      (this.depthTest = !0),
      (this.depthWrite = !0),
      (this.stencilWriteMask = 255),
      (this.stencilFunc = ml),
      (this.stencilRef = 0),
      (this.stencilFuncMask = 255),
      (this.stencilFail = Fi),
      (this.stencilZFail = Fi),
      (this.stencilZPass = Fi),
      (this.stencilWrite = !1),
      (this.clippingPlanes = null),
      (this.clipIntersection = !1),
      (this.clipShadows = !1),
      (this.shadowSide = null),
      (this.colorWrite = !0),
      (this.precision = null),
      (this.polygonOffset = !1),
      (this.polygonOffsetFactor = 0),
      (this.polygonOffsetUnits = 0),
      (this.dithering = !1),
      (this.alphaToCoverage = !1),
      (this.premultipliedAlpha = !1),
      (this.forceSinglePass = !1),
      (this.visible = !0),
      (this.toneMapped = !0),
      (this.userData = {}),
      (this.version = 0),
      (this._alphaTest = 0));
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(t) {
    (this._alphaTest > 0 != t > 0 && this.version++, (this._alphaTest = t));
  }
  onBeforeRender() {}
  onBeforeCompile() {}
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(t) {
    if (t !== void 0)
      for (const e in t) {
        const n = t[e];
        if (n === void 0) {
          console.warn(
            `THREE.Material: parameter '${e}' has value of undefined.`,
          );
          continue;
        }
        const s = this[e];
        if (s === void 0) {
          console.warn(
            `THREE.Material: '${e}' is not a property of THREE.${this.type}.`,
          );
          continue;
        }
        s && s.isColor
          ? s.set(n)
          : s && s.isVector3 && n && n.isVector3
            ? s.copy(n)
            : (this[e] = n);
      }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    e && (t = { textures: {}, images: {} });
    const n = {
      metadata: {
        version: 4.6,
        type: "Material",
        generator: "Material.toJSON",
      },
    };
    ((n.uuid = this.uuid),
      (n.type = this.type),
      this.name !== "" && (n.name = this.name),
      this.color && this.color.isColor && (n.color = this.color.getHex()),
      this.roughness !== void 0 && (n.roughness = this.roughness),
      this.metalness !== void 0 && (n.metalness = this.metalness),
      this.sheen !== void 0 && (n.sheen = this.sheen),
      this.sheenColor &&
        this.sheenColor.isColor &&
        (n.sheenColor = this.sheenColor.getHex()),
      this.sheenRoughness !== void 0 &&
        (n.sheenRoughness = this.sheenRoughness),
      this.emissive &&
        this.emissive.isColor &&
        (n.emissive = this.emissive.getHex()),
      this.emissiveIntensity !== void 0 &&
        this.emissiveIntensity !== 1 &&
        (n.emissiveIntensity = this.emissiveIntensity),
      this.specular &&
        this.specular.isColor &&
        (n.specular = this.specular.getHex()),
      this.specularIntensity !== void 0 &&
        (n.specularIntensity = this.specularIntensity),
      this.specularColor &&
        this.specularColor.isColor &&
        (n.specularColor = this.specularColor.getHex()),
      this.shininess !== void 0 && (n.shininess = this.shininess),
      this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat),
      this.clearcoatRoughness !== void 0 &&
        (n.clearcoatRoughness = this.clearcoatRoughness),
      this.clearcoatMap &&
        this.clearcoatMap.isTexture &&
        (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid),
      this.clearcoatRoughnessMap &&
        this.clearcoatRoughnessMap.isTexture &&
        (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid),
      this.clearcoatNormalMap &&
        this.clearcoatNormalMap.isTexture &&
        ((n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid),
        (n.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
      this.dispersion !== void 0 && (n.dispersion = this.dispersion),
      this.iridescence !== void 0 && (n.iridescence = this.iridescence),
      this.iridescenceIOR !== void 0 &&
        (n.iridescenceIOR = this.iridescenceIOR),
      this.iridescenceThicknessRange !== void 0 &&
        (n.iridescenceThicknessRange = this.iridescenceThicknessRange),
      this.iridescenceMap &&
        this.iridescenceMap.isTexture &&
        (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid),
      this.iridescenceThicknessMap &&
        this.iridescenceThicknessMap.isTexture &&
        (n.iridescenceThicknessMap =
          this.iridescenceThicknessMap.toJSON(t).uuid),
      this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy),
      this.anisotropyRotation !== void 0 &&
        (n.anisotropyRotation = this.anisotropyRotation),
      this.anisotropyMap &&
        this.anisotropyMap.isTexture &&
        (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid),
      this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid),
      this.matcap &&
        this.matcap.isTexture &&
        (n.matcap = this.matcap.toJSON(t).uuid),
      this.alphaMap &&
        this.alphaMap.isTexture &&
        (n.alphaMap = this.alphaMap.toJSON(t).uuid),
      this.lightMap &&
        this.lightMap.isTexture &&
        ((n.lightMap = this.lightMap.toJSON(t).uuid),
        (n.lightMapIntensity = this.lightMapIntensity)),
      this.aoMap &&
        this.aoMap.isTexture &&
        ((n.aoMap = this.aoMap.toJSON(t).uuid),
        (n.aoMapIntensity = this.aoMapIntensity)),
      this.bumpMap &&
        this.bumpMap.isTexture &&
        ((n.bumpMap = this.bumpMap.toJSON(t).uuid),
        (n.bumpScale = this.bumpScale)),
      this.normalMap &&
        this.normalMap.isTexture &&
        ((n.normalMap = this.normalMap.toJSON(t).uuid),
        (n.normalMapType = this.normalMapType),
        (n.normalScale = this.normalScale.toArray())),
      this.displacementMap &&
        this.displacementMap.isTexture &&
        ((n.displacementMap = this.displacementMap.toJSON(t).uuid),
        (n.displacementScale = this.displacementScale),
        (n.displacementBias = this.displacementBias)),
      this.roughnessMap &&
        this.roughnessMap.isTexture &&
        (n.roughnessMap = this.roughnessMap.toJSON(t).uuid),
      this.metalnessMap &&
        this.metalnessMap.isTexture &&
        (n.metalnessMap = this.metalnessMap.toJSON(t).uuid),
      this.emissiveMap &&
        this.emissiveMap.isTexture &&
        (n.emissiveMap = this.emissiveMap.toJSON(t).uuid),
      this.specularMap &&
        this.specularMap.isTexture &&
        (n.specularMap = this.specularMap.toJSON(t).uuid),
      this.specularIntensityMap &&
        this.specularIntensityMap.isTexture &&
        (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid),
      this.specularColorMap &&
        this.specularColorMap.isTexture &&
        (n.specularColorMap = this.specularColorMap.toJSON(t).uuid),
      this.envMap &&
        this.envMap.isTexture &&
        ((n.envMap = this.envMap.toJSON(t).uuid),
        this.combine !== void 0 && (n.combine = this.combine)),
      this.envMapRotation !== void 0 &&
        (n.envMapRotation = this.envMapRotation.toArray()),
      this.envMapIntensity !== void 0 &&
        (n.envMapIntensity = this.envMapIntensity),
      this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity),
      this.refractionRatio !== void 0 &&
        (n.refractionRatio = this.refractionRatio),
      this.gradientMap &&
        this.gradientMap.isTexture &&
        (n.gradientMap = this.gradientMap.toJSON(t).uuid),
      this.transmission !== void 0 && (n.transmission = this.transmission),
      this.transmissionMap &&
        this.transmissionMap.isTexture &&
        (n.transmissionMap = this.transmissionMap.toJSON(t).uuid),
      this.thickness !== void 0 && (n.thickness = this.thickness),
      this.thicknessMap &&
        this.thicknessMap.isTexture &&
        (n.thicknessMap = this.thicknessMap.toJSON(t).uuid),
      this.attenuationDistance !== void 0 &&
        this.attenuationDistance !== 1 / 0 &&
        (n.attenuationDistance = this.attenuationDistance),
      this.attenuationColor !== void 0 &&
        (n.attenuationColor = this.attenuationColor.getHex()),
      this.size !== void 0 && (n.size = this.size),
      this.shadowSide !== null && (n.shadowSide = this.shadowSide),
      this.sizeAttenuation !== void 0 &&
        (n.sizeAttenuation = this.sizeAttenuation),
      this.blending !== wi && (n.blending = this.blending),
      this.side !== ci && (n.side = this.side),
      this.vertexColors === !0 && (n.vertexColors = !0),
      this.opacity < 1 && (n.opacity = this.opacity),
      this.transparent === !0 && (n.transparent = !0),
      this.blendSrc !== ea && (n.blendSrc = this.blendSrc),
      this.blendDst !== na && (n.blendDst = this.blendDst),
      this.blendEquation !== Mi && (n.blendEquation = this.blendEquation),
      this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha),
      this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha),
      this.blendEquationAlpha !== null &&
        (n.blendEquationAlpha = this.blendEquationAlpha),
      this.blendColor &&
        this.blendColor.isColor &&
        (n.blendColor = this.blendColor.getHex()),
      this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha),
      this.depthFunc !== cs && (n.depthFunc = this.depthFunc),
      this.depthTest === !1 && (n.depthTest = this.depthTest),
      this.depthWrite === !1 && (n.depthWrite = this.depthWrite),
      this.colorWrite === !1 && (n.colorWrite = this.colorWrite),
      this.stencilWriteMask !== 255 &&
        (n.stencilWriteMask = this.stencilWriteMask),
      this.stencilFunc !== ml && (n.stencilFunc = this.stencilFunc),
      this.stencilRef !== 0 && (n.stencilRef = this.stencilRef),
      this.stencilFuncMask !== 255 &&
        (n.stencilFuncMask = this.stencilFuncMask),
      this.stencilFail !== Fi && (n.stencilFail = this.stencilFail),
      this.stencilZFail !== Fi && (n.stencilZFail = this.stencilZFail),
      this.stencilZPass !== Fi && (n.stencilZPass = this.stencilZPass),
      this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite),
      this.rotation !== void 0 &&
        this.rotation !== 0 &&
        (n.rotation = this.rotation),
      this.polygonOffset === !0 && (n.polygonOffset = !0),
      this.polygonOffsetFactor !== 0 &&
        (n.polygonOffsetFactor = this.polygonOffsetFactor),
      this.polygonOffsetUnits !== 0 &&
        (n.polygonOffsetUnits = this.polygonOffsetUnits),
      this.linewidth !== void 0 &&
        this.linewidth !== 1 &&
        (n.linewidth = this.linewidth),
      this.dashSize !== void 0 && (n.dashSize = this.dashSize),
      this.gapSize !== void 0 && (n.gapSize = this.gapSize),
      this.scale !== void 0 && (n.scale = this.scale),
      this.dithering === !0 && (n.dithering = !0),
      this.alphaTest > 0 && (n.alphaTest = this.alphaTest),
      this.alphaHash === !0 && (n.alphaHash = !0),
      this.alphaToCoverage === !0 && (n.alphaToCoverage = !0),
      this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0),
      this.forceSinglePass === !0 && (n.forceSinglePass = !0),
      this.wireframe === !0 && (n.wireframe = !0),
      this.wireframeLinewidth > 1 &&
        (n.wireframeLinewidth = this.wireframeLinewidth),
      this.wireframeLinecap !== "round" &&
        (n.wireframeLinecap = this.wireframeLinecap),
      this.wireframeLinejoin !== "round" &&
        (n.wireframeLinejoin = this.wireframeLinejoin),
      this.flatShading === !0 && (n.flatShading = !0),
      this.visible === !1 && (n.visible = !1),
      this.toneMapped === !1 && (n.toneMapped = !1),
      this.fog === !1 && (n.fog = !1),
      Object.keys(this.userData).length > 0 && (n.userData = this.userData));
    function s(r) {
      const o = [];
      for (const a in r) {
        const l = r[a];
        (delete l.metadata, o.push(l));
      }
      return o;
    }
    if (e) {
      const r = s(t.textures),
        o = s(t.images);
      (r.length > 0 && (n.textures = r), o.length > 0 && (n.images = o));
    }
    return n;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    ((this.name = t.name),
      (this.blending = t.blending),
      (this.side = t.side),
      (this.vertexColors = t.vertexColors),
      (this.opacity = t.opacity),
      (this.transparent = t.transparent),
      (this.blendSrc = t.blendSrc),
      (this.blendDst = t.blendDst),
      (this.blendEquation = t.blendEquation),
      (this.blendSrcAlpha = t.blendSrcAlpha),
      (this.blendDstAlpha = t.blendDstAlpha),
      (this.blendEquationAlpha = t.blendEquationAlpha),
      this.blendColor.copy(t.blendColor),
      (this.blendAlpha = t.blendAlpha),
      (this.depthFunc = t.depthFunc),
      (this.depthTest = t.depthTest),
      (this.depthWrite = t.depthWrite),
      (this.stencilWriteMask = t.stencilWriteMask),
      (this.stencilFunc = t.stencilFunc),
      (this.stencilRef = t.stencilRef),
      (this.stencilFuncMask = t.stencilFuncMask),
      (this.stencilFail = t.stencilFail),
      (this.stencilZFail = t.stencilZFail),
      (this.stencilZPass = t.stencilZPass),
      (this.stencilWrite = t.stencilWrite));
    const e = t.clippingPlanes;
    let n = null;
    if (e !== null) {
      const s = e.length;
      n = new Array(s);
      for (let r = 0; r !== s; ++r) n[r] = e[r].clone();
    }
    return (
      (this.clippingPlanes = n),
      (this.clipIntersection = t.clipIntersection),
      (this.clipShadows = t.clipShadows),
      (this.shadowSide = t.shadowSide),
      (this.colorWrite = t.colorWrite),
      (this.precision = t.precision),
      (this.polygonOffset = t.polygonOffset),
      (this.polygonOffsetFactor = t.polygonOffsetFactor),
      (this.polygonOffsetUnits = t.polygonOffsetUnits),
      (this.dithering = t.dithering),
      (this.alphaTest = t.alphaTest),
      (this.alphaHash = t.alphaHash),
      (this.alphaToCoverage = t.alphaToCoverage),
      (this.premultipliedAlpha = t.premultipliedAlpha),
      (this.forceSinglePass = t.forceSinglePass),
      (this.visible = t.visible),
      (this.toneMapped = t.toneMapped),
      (this.userData = JSON.parse(JSON.stringify(t.userData))),
      this
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  onBuild() {
    console.warn("Material: onBuild() has been removed.");
  }
}
class Jr extends Di {
  constructor(t) {
    (super(),
      (this.isMeshBasicMaterial = !0),
      (this.type = "MeshBasicMaterial"),
      (this.color = new Mt(16777215)),
      (this.map = null),
      (this.lightMap = null),
      (this.lightMapIntensity = 1),
      (this.aoMap = null),
      (this.aoMapIntensity = 1),
      (this.specularMap = null),
      (this.alphaMap = null),
      (this.envMap = null),
      (this.envMapRotation = new Pn()),
      (this.combine = $c),
      (this.reflectivity = 1),
      (this.refractionRatio = 0.98),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.wireframeLinecap = "round"),
      (this.wireframeLinejoin = "round"),
      (this.fog = !0),
      this.setValues(t));
  }
  copy(t) {
    return (
      super.copy(t),
      this.color.copy(t.color),
      (this.map = t.map),
      (this.lightMap = t.lightMap),
      (this.lightMapIntensity = t.lightMapIntensity),
      (this.aoMap = t.aoMap),
      (this.aoMapIntensity = t.aoMapIntensity),
      (this.specularMap = t.specularMap),
      (this.alphaMap = t.alphaMap),
      (this.envMap = t.envMap),
      this.envMapRotation.copy(t.envMapRotation),
      (this.combine = t.combine),
      (this.reflectivity = t.reflectivity),
      (this.refractionRatio = t.refractionRatio),
      (this.wireframe = t.wireframe),
      (this.wireframeLinewidth = t.wireframeLinewidth),
      (this.wireframeLinecap = t.wireframeLinecap),
      (this.wireframeLinejoin = t.wireframeLinejoin),
      (this.fog = t.fog),
      this
    );
  }
}
const We = new L(),
  ur = new At();
class qe {
  constructor(t, e, n = !1) {
    if (Array.isArray(t))
      throw new TypeError(
        "THREE.BufferAttribute: array should be a Typed Array.",
      );
    ((this.isBufferAttribute = !0),
      (this.name = ""),
      (this.array = t),
      (this.itemSize = e),
      (this.count = t !== void 0 ? t.length / e : 0),
      (this.normalized = n),
      (this.usage = gl),
      (this.updateRanges = []),
      (this.gpuType = Rn),
      (this.version = 0));
  }
  onUploadCallback() {}
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  setUsage(t) {
    return ((this.usage = t), this);
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return (
      (this.name = t.name),
      (this.array = new t.array.constructor(t.array)),
      (this.itemSize = t.itemSize),
      (this.count = t.count),
      (this.normalized = t.normalized),
      (this.usage = t.usage),
      (this.gpuType = t.gpuType),
      this
    );
  }
  copyAt(t, e, n) {
    ((t *= this.itemSize), (n *= e.itemSize));
    for (let s = 0, r = this.itemSize; s < r; s++)
      this.array[t + s] = e.array[n + s];
    return this;
  }
  copyArray(t) {
    return (this.array.set(t), this);
  }
  applyMatrix3(t) {
    if (this.itemSize === 2)
      for (let e = 0, n = this.count; e < n; e++)
        (ur.fromBufferAttribute(this, e),
          ur.applyMatrix3(t),
          this.setXY(e, ur.x, ur.y));
    else if (this.itemSize === 3)
      for (let e = 0, n = this.count; e < n; e++)
        (We.fromBufferAttribute(this, e),
          We.applyMatrix3(t),
          this.setXYZ(e, We.x, We.y, We.z));
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++)
      (We.fromBufferAttribute(this, e),
        We.applyMatrix4(t),
        this.setXYZ(e, We.x, We.y, We.z));
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      (We.fromBufferAttribute(this, e),
        We.applyNormalMatrix(t),
        this.setXYZ(e, We.x, We.y, We.z));
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      (We.fromBufferAttribute(this, e),
        We.transformDirection(t),
        this.setXYZ(e, We.x, We.y, We.z));
    return this;
  }
  set(t, e = 0) {
    return (this.array.set(t, e), this);
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return (this.normalized && (n = is(n, this.array)), n);
  }
  setComponent(t, e, n) {
    return (
      this.normalized && (n = an(n, this.array)),
      (this.array[t * this.itemSize + e] = n),
      this
    );
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return (this.normalized && (e = is(e, this.array)), e);
  }
  setX(t, e) {
    return (
      this.normalized && (e = an(e, this.array)),
      (this.array[t * this.itemSize] = e),
      this
    );
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return (this.normalized && (e = is(e, this.array)), e);
  }
  setY(t, e) {
    return (
      this.normalized && (e = an(e, this.array)),
      (this.array[t * this.itemSize + 1] = e),
      this
    );
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return (this.normalized && (e = is(e, this.array)), e);
  }
  setZ(t, e) {
    return (
      this.normalized && (e = an(e, this.array)),
      (this.array[t * this.itemSize + 2] = e),
      this
    );
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return (this.normalized && (e = is(e, this.array)), e);
  }
  setW(t, e) {
    return (
      this.normalized && (e = an(e, this.array)),
      (this.array[t * this.itemSize + 3] = e),
      this
    );
  }
  setXY(t, e, n) {
    return (
      (t *= this.itemSize),
      this.normalized && ((e = an(e, this.array)), (n = an(n, this.array))),
      (this.array[t + 0] = e),
      (this.array[t + 1] = n),
      this
    );
  }
  setXYZ(t, e, n, s) {
    return (
      (t *= this.itemSize),
      this.normalized &&
        ((e = an(e, this.array)),
        (n = an(n, this.array)),
        (s = an(s, this.array))),
      (this.array[t + 0] = e),
      (this.array[t + 1] = n),
      (this.array[t + 2] = s),
      this
    );
  }
  setXYZW(t, e, n, s, r) {
    return (
      (t *= this.itemSize),
      this.normalized &&
        ((e = an(e, this.array)),
        (n = an(n, this.array)),
        (s = an(s, this.array)),
        (r = an(r, this.array))),
      (this.array[t + 0] = e),
      (this.array[t + 1] = n),
      (this.array[t + 2] = s),
      (this.array[t + 3] = r),
      this
    );
  }
  onUpload(t) {
    return ((this.onUploadCallback = t), this);
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const t = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized,
    };
    return (
      this.name !== "" && (t.name = this.name),
      this.usage !== gl && (t.usage = this.usage),
      t
    );
  }
}
class ph extends qe {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class mh extends qe {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class Qt extends qe {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let ld = 0;
const gn = new ye(),
  Mo = new He(),
  qi = new L(),
  fn = new Pi(),
  Cs = new Pi(),
  Ze = new L();
class Ee extends _s {
  constructor() {
    (super(),
      (this.isBufferGeometry = !0),
      Object.defineProperty(this, "id", { value: ld++ }),
      (this.uuid = Ri()),
      (this.name = ""),
      (this.type = "BufferGeometry"),
      (this.index = null),
      (this.indirect = null),
      (this.attributes = {}),
      (this.morphAttributes = {}),
      (this.morphTargetsRelative = !1),
      (this.groups = []),
      (this.boundingBox = null),
      (this.boundingSphere = null),
      (this.drawRange = { start: 0, count: 1 / 0 }),
      (this.userData = {}));
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return (
      Array.isArray(t)
        ? (this.index = new (ch(t) ? mh : ph)(t, 1))
        : (this.index = t),
      this
    );
  }
  setIndirect(t) {
    return ((this.indirect = t), this);
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(t) {
    return this.attributes[t];
  }
  setAttribute(t, e) {
    return ((this.attributes[t] = e), this);
  }
  deleteAttribute(t) {
    return (delete this.attributes[t], this);
  }
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  addGroup(t, e, n = 0) {
    this.groups.push({ start: t, count: e, materialIndex: n });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(t, e) {
    ((this.drawRange.start = t), (this.drawRange.count = e));
  }
  applyMatrix4(t) {
    const e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(t), (e.needsUpdate = !0));
    const n = this.attributes.normal;
    if (n !== void 0) {
      const r = new le().getNormalMatrix(t);
      (n.applyNormalMatrix(r), (n.needsUpdate = !0));
    }
    const s = this.attributes.tangent;
    return (
      s !== void 0 && (s.transformDirection(t), (s.needsUpdate = !0)),
      this.boundingBox !== null && this.computeBoundingBox(),
      this.boundingSphere !== null && this.computeBoundingSphere(),
      this
    );
  }
  applyQuaternion(t) {
    return (gn.makeRotationFromQuaternion(t), this.applyMatrix4(gn), this);
  }
  rotateX(t) {
    return (gn.makeRotationX(t), this.applyMatrix4(gn), this);
  }
  rotateY(t) {
    return (gn.makeRotationY(t), this.applyMatrix4(gn), this);
  }
  rotateZ(t) {
    return (gn.makeRotationZ(t), this.applyMatrix4(gn), this);
  }
  translate(t, e, n) {
    return (gn.makeTranslation(t, e, n), this.applyMatrix4(gn), this);
  }
  scale(t, e, n) {
    return (gn.makeScale(t, e, n), this.applyMatrix4(gn), this);
  }
  lookAt(t) {
    return (
      Mo.lookAt(t),
      Mo.updateMatrix(),
      this.applyMatrix4(Mo.matrix),
      this
    );
  }
  center() {
    return (
      this.computeBoundingBox(),
      this.boundingBox.getCenter(qi).negate(),
      this.translate(qi.x, qi.y, qi.z),
      this
    );
  }
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const n = [];
      for (let s = 0, r = t.length; s < r; s++) {
        const o = t[s];
        n.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new Qt(n, 3));
    } else {
      const n = Math.min(t.length, e.count);
      for (let s = 0; s < n; s++) {
        const r = t[s];
        e.setXYZ(s, r.x, r.y, r.z || 0);
      }
      (t.length > e.count &&
        console.warn(
          "THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.",
        ),
        (e.needsUpdate = !0));
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Pi());
    const t = this.attributes.position,
      e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      (console.error(
        "THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",
        this,
      ),
        this.boundingBox.set(
          new L(-1 / 0, -1 / 0, -1 / 0),
          new L(1 / 0, 1 / 0, 1 / 0),
        ));
      return;
    }
    if (t !== void 0) {
      if ((this.boundingBox.setFromBufferAttribute(t), e))
        for (let n = 0, s = e.length; n < s; n++) {
          const r = e[n];
          (fn.setFromBufferAttribute(r),
            this.morphTargetsRelative
              ? (Ze.addVectors(this.boundingBox.min, fn.min),
                this.boundingBox.expandByPoint(Ze),
                Ze.addVectors(this.boundingBox.max, fn.max),
                this.boundingBox.expandByPoint(Ze))
              : (this.boundingBox.expandByPoint(fn.min),
                this.boundingBox.expandByPoint(fn.max)));
        }
    } else this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) ||
      isNaN(this.boundingBox.min.y) ||
      isNaN(this.boundingBox.min.z)) &&
      console.error(
        'THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
        this,
      );
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Li());
    const t = this.attributes.position,
      e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      (console.error(
        "THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",
        this,
      ),
        this.boundingSphere.set(new L(), 1 / 0));
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if ((fn.setFromBufferAttribute(t), e))
        for (let r = 0, o = e.length; r < o; r++) {
          const a = e[r];
          (Cs.setFromBufferAttribute(a),
            this.morphTargetsRelative
              ? (Ze.addVectors(fn.min, Cs.min),
                fn.expandByPoint(Ze),
                Ze.addVectors(fn.max, Cs.max),
                fn.expandByPoint(Ze))
              : (fn.expandByPoint(Cs.min), fn.expandByPoint(Cs.max)));
        }
      fn.getCenter(n);
      let s = 0;
      for (let r = 0, o = t.count; r < o; r++)
        (Ze.fromBufferAttribute(t, r),
          (s = Math.max(s, n.distanceToSquared(Ze))));
      if (e)
        for (let r = 0, o = e.length; r < o; r++) {
          const a = e[r],
            l = this.morphTargetsRelative;
          for (let c = 0, h = a.count; c < h; c++)
            (Ze.fromBufferAttribute(a, c),
              l && (qi.fromBufferAttribute(t, c), Ze.add(qi)),
              (s = Math.max(s, n.distanceToSquared(Ze))));
        }
      ((this.boundingSphere.radius = Math.sqrt(s)),
        isNaN(this.boundingSphere.radius) &&
          console.error(
            'THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
            this,
          ));
    }
  }
  computeTangents() {
    const t = this.index,
      e = this.attributes;
    if (
      t === null ||
      e.position === void 0 ||
      e.normal === void 0 ||
      e.uv === void 0
    ) {
      console.error(
        "THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)",
      );
      return;
    }
    const n = e.position,
      s = e.normal,
      r = e.uv;
    this.hasAttribute("tangent") === !1 &&
      this.setAttribute("tangent", new qe(new Float32Array(4 * n.count), 4));
    const o = this.getAttribute("tangent"),
      a = [],
      l = [];
    for (let D = 0; D < n.count; D++) ((a[D] = new L()), (l[D] = new L()));
    const c = new L(),
      h = new L(),
      u = new L(),
      d = new At(),
      p = new At(),
      g = new At(),
      v = new L(),
      m = new L();
    function f(D, y, S) {
      (c.fromBufferAttribute(n, D),
        h.fromBufferAttribute(n, y),
        u.fromBufferAttribute(n, S),
        d.fromBufferAttribute(r, D),
        p.fromBufferAttribute(r, y),
        g.fromBufferAttribute(r, S),
        h.sub(c),
        u.sub(c),
        p.sub(d),
        g.sub(d));
      const I = 1 / (p.x * g.y - g.x * p.y);
      isFinite(I) &&
        (v
          .copy(h)
          .multiplyScalar(g.y)
          .addScaledVector(u, -p.y)
          .multiplyScalar(I),
        m
          .copy(u)
          .multiplyScalar(p.x)
          .addScaledVector(h, -g.x)
          .multiplyScalar(I),
        a[D].add(v),
        a[y].add(v),
        a[S].add(v),
        l[D].add(m),
        l[y].add(m),
        l[S].add(m));
    }
    let x = this.groups;
    x.length === 0 && (x = [{ start: 0, count: t.count }]);
    for (let D = 0, y = x.length; D < y; ++D) {
      const S = x[D],
        I = S.start,
        X = S.count;
      for (let W = I, Z = I + X; W < Z; W += 3)
        f(t.getX(W + 0), t.getX(W + 1), t.getX(W + 2));
    }
    const M = new L(),
      _ = new L(),
      C = new L(),
      P = new L();
    function R(D) {
      (C.fromBufferAttribute(s, D), P.copy(C));
      const y = a[D];
      (M.copy(y),
        M.sub(C.multiplyScalar(C.dot(y))).normalize(),
        _.crossVectors(P, y));
      const I = _.dot(l[D]) < 0 ? -1 : 1;
      o.setXYZW(D, M.x, M.y, M.z, I);
    }
    for (let D = 0, y = x.length; D < y; ++D) {
      const S = x[D],
        I = S.start,
        X = S.count;
      for (let W = I, Z = I + X; W < Z; W += 3)
        (R(t.getX(W + 0)), R(t.getX(W + 1)), R(t.getX(W + 2)));
    }
  }
  computeVertexNormals() {
    const t = this.index,
      e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        ((n = new qe(new Float32Array(e.count * 3), 3)),
          this.setAttribute("normal", n));
      else for (let d = 0, p = n.count; d < p; d++) n.setXYZ(d, 0, 0, 0);
      const s = new L(),
        r = new L(),
        o = new L(),
        a = new L(),
        l = new L(),
        c = new L(),
        h = new L(),
        u = new L();
      if (t)
        for (let d = 0, p = t.count; d < p; d += 3) {
          const g = t.getX(d + 0),
            v = t.getX(d + 1),
            m = t.getX(d + 2);
          (s.fromBufferAttribute(e, g),
            r.fromBufferAttribute(e, v),
            o.fromBufferAttribute(e, m),
            h.subVectors(o, r),
            u.subVectors(s, r),
            h.cross(u),
            a.fromBufferAttribute(n, g),
            l.fromBufferAttribute(n, v),
            c.fromBufferAttribute(n, m),
            a.add(h),
            l.add(h),
            c.add(h),
            n.setXYZ(g, a.x, a.y, a.z),
            n.setXYZ(v, l.x, l.y, l.z),
            n.setXYZ(m, c.x, c.y, c.z));
        }
      else
        for (let d = 0, p = e.count; d < p; d += 3)
          (s.fromBufferAttribute(e, d + 0),
            r.fromBufferAttribute(e, d + 1),
            o.fromBufferAttribute(e, d + 2),
            h.subVectors(o, r),
            u.subVectors(s, r),
            h.cross(u),
            n.setXYZ(d + 0, h.x, h.y, h.z),
            n.setXYZ(d + 1, h.x, h.y, h.z),
            n.setXYZ(d + 2, h.x, h.y, h.z));
      (this.normalizeNormals(), (n.needsUpdate = !0));
    }
  }
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++)
      (Ze.fromBufferAttribute(t, e),
        Ze.normalize(),
        t.setXYZ(e, Ze.x, Ze.y, Ze.z));
  }
  toNonIndexed() {
    function t(a, l) {
      const c = a.array,
        h = a.itemSize,
        u = a.normalized,
        d = new c.constructor(l.length * h);
      let p = 0,
        g = 0;
      for (let v = 0, m = l.length; v < m; v++) {
        a.isInterleavedBufferAttribute
          ? (p = l[v] * a.data.stride + a.offset)
          : (p = l[v] * h);
        for (let f = 0; f < h; f++) d[g++] = c[p++];
      }
      return new qe(d, h, u);
    }
    if (this.index === null)
      return (
        console.warn(
          "THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.",
        ),
        this
      );
    const e = new Ee(),
      n = this.index.array,
      s = this.attributes;
    for (const a in s) {
      const l = s[a],
        c = t(l, n);
      e.setAttribute(a, c);
    }
    const r = this.morphAttributes;
    for (const a in r) {
      const l = [],
        c = r[a];
      for (let h = 0, u = c.length; h < u; h++) {
        const d = c[h],
          p = t(d, n);
        l.push(p);
      }
      e.morphAttributes[a] = l;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    const o = this.groups;
    for (let a = 0, l = o.length; a < l; a++) {
      const c = o[a];
      e.addGroup(c.start, c.count, c.materialIndex);
    }
    return e;
  }
  toJSON() {
    const t = {
      metadata: {
        version: 4.6,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON",
      },
    };
    if (
      ((t.uuid = this.uuid),
      (t.type = this.type),
      this.name !== "" && (t.name = this.name),
      Object.keys(this.userData).length > 0 && (t.userData = this.userData),
      this.parameters !== void 0)
    ) {
      const l = this.parameters;
      for (const c in l) l[c] !== void 0 && (t[c] = l[c]);
      return t;
    }
    t.data = { attributes: {} };
    const e = this.index;
    e !== null &&
      (t.data.index = {
        type: e.array.constructor.name,
        array: Array.prototype.slice.call(e.array),
      });
    const n = this.attributes;
    for (const l in n) {
      const c = n[l];
      t.data.attributes[l] = c.toJSON(t.data);
    }
    const s = {};
    let r = !1;
    for (const l in this.morphAttributes) {
      const c = this.morphAttributes[l],
        h = [];
      for (let u = 0, d = c.length; u < d; u++) {
        const p = c[u];
        h.push(p.toJSON(t.data));
      }
      h.length > 0 && ((s[l] = h), (r = !0));
    }
    r &&
      ((t.data.morphAttributes = s),
      (t.data.morphTargetsRelative = this.morphTargetsRelative));
    const o = this.groups;
    o.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(o)));
    const a = this.boundingSphere;
    return (
      a !== null &&
        (t.data.boundingSphere = {
          center: a.center.toArray(),
          radius: a.radius,
        }),
      t
    );
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    ((this.index = null),
      (this.attributes = {}),
      (this.morphAttributes = {}),
      (this.groups = []),
      (this.boundingBox = null),
      (this.boundingSphere = null));
    const e = {};
    this.name = t.name;
    const n = t.index;
    n !== null && this.setIndex(n.clone(e));
    const s = t.attributes;
    for (const c in s) {
      const h = s[c];
      this.setAttribute(c, h.clone(e));
    }
    const r = t.morphAttributes;
    for (const c in r) {
      const h = [],
        u = r[c];
      for (let d = 0, p = u.length; d < p; d++) h.push(u[d].clone(e));
      this.morphAttributes[c] = h;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    const o = t.groups;
    for (let c = 0, h = o.length; c < h; c++) {
      const u = o[c];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    const a = t.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    const l = t.boundingSphere;
    return (
      l !== null && (this.boundingSphere = l.clone()),
      (this.drawRange.start = t.drawRange.start),
      (this.drawRange.count = t.drawRange.count),
      (this.userData = t.userData),
      this
    );
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const Ll = new ye(),
  pi = new tl(),
  dr = new Li(),
  Dl = new L(),
  fr = new L(),
  pr = new L(),
  mr = new L(),
  So = new L(),
  gr = new L(),
  Il = new L(),
  vr = new L();
class Y extends He {
  constructor(t = new Ee(), e = new Jr()) {
    (super(),
      (this.isMesh = !0),
      (this.type = "Mesh"),
      (this.geometry = t),
      (this.material = e),
      this.updateMorphTargets());
  }
  copy(t, e) {
    return (
      super.copy(t, e),
      t.morphTargetInfluences !== void 0 &&
        (this.morphTargetInfluences = t.morphTargetInfluences.slice()),
      t.morphTargetDictionary !== void 0 &&
        (this.morphTargetDictionary = Object.assign(
          {},
          t.morphTargetDictionary,
        )),
      (this.material = Array.isArray(t.material)
        ? t.material.slice()
        : t.material),
      (this.geometry = t.geometry),
      this
    );
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes,
      n = Object.keys(e);
    if (n.length > 0) {
      const s = e[n[0]];
      if (s !== void 0) {
        ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
        for (let r = 0, o = s.length; r < o; r++) {
          const a = s[r].name || String(r);
          (this.morphTargetInfluences.push(0),
            (this.morphTargetDictionary[a] = r));
        }
      }
    }
  }
  getVertexPosition(t, e) {
    const n = this.geometry,
      s = n.attributes.position,
      r = n.morphAttributes.position,
      o = n.morphTargetsRelative;
    e.fromBufferAttribute(s, t);
    const a = this.morphTargetInfluences;
    if (r && a) {
      gr.set(0, 0, 0);
      for (let l = 0, c = r.length; l < c; l++) {
        const h = a[l],
          u = r[l];
        h !== 0 &&
          (So.fromBufferAttribute(u, t),
          o ? gr.addScaledVector(So, h) : gr.addScaledVector(So.sub(e), h));
      }
      e.add(gr);
    }
    return e;
  }
  raycast(t, e) {
    const n = this.geometry,
      s = this.material,
      r = this.matrixWorld;
    s !== void 0 &&
      (n.boundingSphere === null && n.computeBoundingSphere(),
      dr.copy(n.boundingSphere),
      dr.applyMatrix4(r),
      pi.copy(t.ray).recast(t.near),
      !(
        dr.containsPoint(pi.origin) === !1 &&
        (pi.intersectSphere(dr, Dl) === null ||
          pi.origin.distanceToSquared(Dl) > (t.far - t.near) ** 2)
      ) &&
        (Ll.copy(r).invert(),
        pi.copy(t.ray).applyMatrix4(Ll),
        !(n.boundingBox !== null && pi.intersectsBox(n.boundingBox) === !1) &&
          this._computeIntersections(t, e, pi)));
  }
  _computeIntersections(t, e, n) {
    let s;
    const r = this.geometry,
      o = this.material,
      a = r.index,
      l = r.attributes.position,
      c = r.attributes.uv,
      h = r.attributes.uv1,
      u = r.attributes.normal,
      d = r.groups,
      p = r.drawRange;
    if (a !== null)
      if (Array.isArray(o))
        for (let g = 0, v = d.length; g < v; g++) {
          const m = d[g],
            f = o[m.materialIndex],
            x = Math.max(m.start, p.start),
            M = Math.min(
              a.count,
              Math.min(m.start + m.count, p.start + p.count),
            );
          for (let _ = x, C = M; _ < C; _ += 3) {
            const P = a.getX(_),
              R = a.getX(_ + 1),
              D = a.getX(_ + 2);
            ((s = _r(this, f, t, n, c, h, u, P, R, D)),
              s &&
                ((s.faceIndex = Math.floor(_ / 3)),
                (s.face.materialIndex = m.materialIndex),
                e.push(s)));
          }
        }
      else {
        const g = Math.max(0, p.start),
          v = Math.min(a.count, p.start + p.count);
        for (let m = g, f = v; m < f; m += 3) {
          const x = a.getX(m),
            M = a.getX(m + 1),
            _ = a.getX(m + 2);
          ((s = _r(this, o, t, n, c, h, u, x, M, _)),
            s && ((s.faceIndex = Math.floor(m / 3)), e.push(s)));
        }
      }
    else if (l !== void 0)
      if (Array.isArray(o))
        for (let g = 0, v = d.length; g < v; g++) {
          const m = d[g],
            f = o[m.materialIndex],
            x = Math.max(m.start, p.start),
            M = Math.min(
              l.count,
              Math.min(m.start + m.count, p.start + p.count),
            );
          for (let _ = x, C = M; _ < C; _ += 3) {
            const P = _,
              R = _ + 1,
              D = _ + 2;
            ((s = _r(this, f, t, n, c, h, u, P, R, D)),
              s &&
                ((s.faceIndex = Math.floor(_ / 3)),
                (s.face.materialIndex = m.materialIndex),
                e.push(s)));
          }
        }
      else {
        const g = Math.max(0, p.start),
          v = Math.min(l.count, p.start + p.count);
        for (let m = g, f = v; m < f; m += 3) {
          const x = m,
            M = m + 1,
            _ = m + 2;
          ((s = _r(this, o, t, n, c, h, u, x, M, _)),
            s && ((s.faceIndex = Math.floor(m / 3)), e.push(s)));
        }
      }
  }
}
function cd(i, t, e, n, s, r, o, a) {
  let l;
  if (
    (t.side === un
      ? (l = n.intersectTriangle(o, r, s, !0, a))
      : (l = n.intersectTriangle(s, r, o, t.side === ci, a)),
    l === null)
  )
    return null;
  (vr.copy(a), vr.applyMatrix4(i.matrixWorld));
  const c = e.ray.origin.distanceTo(vr);
  return c < e.near || c > e.far
    ? null
    : { distance: c, point: vr.clone(), object: i };
}
function _r(i, t, e, n, s, r, o, a, l, c) {
  (i.getVertexPosition(a, fr),
    i.getVertexPosition(l, pr),
    i.getVertexPosition(c, mr));
  const h = cd(i, t, e, n, fr, pr, mr, Il);
  if (h) {
    const u = new L();
    (En.getBarycoord(Il, fr, pr, mr, u),
      s && (h.uv = En.getInterpolatedAttribute(s, a, l, c, u, new At())),
      r && (h.uv1 = En.getInterpolatedAttribute(r, a, l, c, u, new At())),
      o &&
        ((h.normal = En.getInterpolatedAttribute(o, a, l, c, u, new L())),
        h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1)));
    const d = { a, b: l, c, normal: new L(), materialIndex: 0 };
    (En.getNormal(fr, pr, mr, d.normal), (h.face = d), (h.barycoord = u));
  }
  return h;
}
class yt extends Ee {
  constructor(t = 1, e = 1, n = 1, s = 1, r = 1, o = 1) {
    (super(),
      (this.type = "BoxGeometry"),
      (this.parameters = {
        width: t,
        height: e,
        depth: n,
        widthSegments: s,
        heightSegments: r,
        depthSegments: o,
      }));
    const a = this;
    ((s = Math.floor(s)), (r = Math.floor(r)), (o = Math.floor(o)));
    const l = [],
      c = [],
      h = [],
      u = [];
    let d = 0,
      p = 0;
    (g("z", "y", "x", -1, -1, n, e, t, o, r, 0),
      g("z", "y", "x", 1, -1, n, e, -t, o, r, 1),
      g("x", "z", "y", 1, 1, t, n, e, s, o, 2),
      g("x", "z", "y", 1, -1, t, n, -e, s, o, 3),
      g("x", "y", "z", 1, -1, t, e, n, s, r, 4),
      g("x", "y", "z", -1, -1, t, e, -n, s, r, 5),
      this.setIndex(l),
      this.setAttribute("position", new Qt(c, 3)),
      this.setAttribute("normal", new Qt(h, 3)),
      this.setAttribute("uv", new Qt(u, 2)));
    function g(v, m, f, x, M, _, C, P, R, D, y) {
      const S = _ / R,
        I = C / D,
        X = _ / 2,
        W = C / 2,
        Z = P / 2,
        $ = R + 1,
        U = D + 1;
      let K = 0,
        G = 0;
      const ct = new L();
      for (let mt = 0; mt < U; mt++) {
        const vt = mt * I - W;
        for (let Ct = 0; Ct < $; Ct++) {
          const kt = Ct * S - X;
          ((ct[v] = kt * x),
            (ct[m] = vt * M),
            (ct[f] = Z),
            c.push(ct.x, ct.y, ct.z),
            (ct[v] = 0),
            (ct[m] = 0),
            (ct[f] = P > 0 ? 1 : -1),
            h.push(ct.x, ct.y, ct.z),
            u.push(Ct / R),
            u.push(1 - mt / D),
            (K += 1));
        }
      }
      for (let mt = 0; mt < D; mt++)
        for (let vt = 0; vt < R; vt++) {
          const Ct = d + vt + $ * mt,
            kt = d + vt + $ * (mt + 1),
            J = d + (vt + 1) + $ * (mt + 1),
            ft = d + (vt + 1) + $ * mt;
          (l.push(Ct, kt, ft), l.push(kt, J, ft), (G += 6));
        }
      (a.addGroup(p, G, y), (p += G), (d += K));
    }
  }
  copy(t) {
    return (
      super.copy(t),
      (this.parameters = Object.assign({}, t.parameters)),
      this
    );
  }
  static fromJSON(t) {
    return new yt(
      t.width,
      t.height,
      t.depth,
      t.widthSegments,
      t.heightSegments,
      t.depthSegments,
    );
  }
}
function ms(i) {
  const t = {};
  for (const e in i) {
    t[e] = {};
    for (const n in i[e]) {
      const s = i[e][n];
      s &&
      (s.isColor ||
        s.isMatrix3 ||
        s.isMatrix4 ||
        s.isVector2 ||
        s.isVector3 ||
        s.isVector4 ||
        s.isTexture ||
        s.isQuaternion)
        ? s.isRenderTargetTexture
          ? (console.warn(
              "UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().",
            ),
            (t[e][n] = null))
          : (t[e][n] = s.clone())
        : Array.isArray(s)
          ? (t[e][n] = s.slice())
          : (t[e][n] = s);
    }
  }
  return t;
}
function ln(i) {
  const t = {};
  for (let e = 0; e < i.length; e++) {
    const n = ms(i[e]);
    for (const s in n) t[s] = n[s];
  }
  return t;
}
function hd(i) {
  const t = [];
  for (let e = 0; e < i.length; e++) t.push(i[e].clone());
  return t;
}
function gh(i) {
  const t = i.getRenderTarget();
  return t === null
    ? i.outputColorSpace
    : t.isXRRenderTarget === !0
      ? t.texture.colorSpace
      : Se.workingColorSpace;
}
const ud = { clone: ms, merge: ln };
var dd = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,
  fd = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class Ln extends Di {
  constructor(t) {
    (super(),
      (this.isShaderMaterial = !0),
      (this.type = "ShaderMaterial"),
      (this.defines = {}),
      (this.uniforms = {}),
      (this.uniformsGroups = []),
      (this.vertexShader = dd),
      (this.fragmentShader = fd),
      (this.linewidth = 1),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.fog = !1),
      (this.lights = !1),
      (this.clipping = !1),
      (this.forceSinglePass = !0),
      (this.extensions = { clipCullDistance: !1, multiDraw: !1 }),
      (this.defaultAttributeValues = {
        color: [1, 1, 1],
        uv: [0, 0],
        uv1: [0, 0],
      }),
      (this.index0AttributeName = void 0),
      (this.uniformsNeedUpdate = !1),
      (this.glslVersion = null),
      t !== void 0 && this.setValues(t));
  }
  copy(t) {
    return (
      super.copy(t),
      (this.fragmentShader = t.fragmentShader),
      (this.vertexShader = t.vertexShader),
      (this.uniforms = ms(t.uniforms)),
      (this.uniformsGroups = hd(t.uniformsGroups)),
      (this.defines = Object.assign({}, t.defines)),
      (this.wireframe = t.wireframe),
      (this.wireframeLinewidth = t.wireframeLinewidth),
      (this.fog = t.fog),
      (this.lights = t.lights),
      (this.clipping = t.clipping),
      (this.extensions = Object.assign({}, t.extensions)),
      (this.glslVersion = t.glslVersion),
      this
    );
  }
  toJSON(t) {
    const e = super.toJSON(t);
    ((e.glslVersion = this.glslVersion), (e.uniforms = {}));
    for (const s in this.uniforms) {
      const o = this.uniforms[s].value;
      o && o.isTexture
        ? (e.uniforms[s] = { type: "t", value: o.toJSON(t).uuid })
        : o && o.isColor
          ? (e.uniforms[s] = { type: "c", value: o.getHex() })
          : o && o.isVector2
            ? (e.uniforms[s] = { type: "v2", value: o.toArray() })
            : o && o.isVector3
              ? (e.uniforms[s] = { type: "v3", value: o.toArray() })
              : o && o.isVector4
                ? (e.uniforms[s] = { type: "v4", value: o.toArray() })
                : o && o.isMatrix3
                  ? (e.uniforms[s] = { type: "m3", value: o.toArray() })
                  : o && o.isMatrix4
                    ? (e.uniforms[s] = { type: "m4", value: o.toArray() })
                    : (e.uniforms[s] = { value: o });
    }
    (Object.keys(this.defines).length > 0 && (e.defines = this.defines),
      (e.vertexShader = this.vertexShader),
      (e.fragmentShader = this.fragmentShader),
      (e.lights = this.lights),
      (e.clipping = this.clipping));
    const n = {};
    for (const s in this.extensions) this.extensions[s] === !0 && (n[s] = !0);
    return (Object.keys(n).length > 0 && (e.extensions = n), e);
  }
}
class vh extends He {
  constructor() {
    (super(),
      (this.isCamera = !0),
      (this.type = "Camera"),
      (this.matrixWorldInverse = new ye()),
      (this.projectionMatrix = new ye()),
      (this.projectionMatrixInverse = new ye()),
      (this.coordinateSystem = Wn));
  }
  copy(t, e) {
    return (
      super.copy(t, e),
      this.matrixWorldInverse.copy(t.matrixWorldInverse),
      this.projectionMatrix.copy(t.projectionMatrix),
      this.projectionMatrixInverse.copy(t.projectionMatrixInverse),
      (this.coordinateSystem = t.coordinateSystem),
      this
    );
  }
  getWorldDirection(t) {
    return super.getWorldDirection(t).negate();
  }
  updateMatrixWorld(t) {
    (super.updateMatrixWorld(t),
      this.matrixWorldInverse.copy(this.matrixWorld).invert());
  }
  updateWorldMatrix(t, e) {
    (super.updateWorldMatrix(t, e),
      this.matrixWorldInverse.copy(this.matrixWorld).invert());
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Qn = new L(),
  Nl = new At(),
  Ul = new At();
class vn extends vh {
  constructor(t = 50, e = 1, n = 0.1, s = 2e3) {
    (super(),
      (this.isPerspectiveCamera = !0),
      (this.type = "PerspectiveCamera"),
      (this.fov = t),
      (this.zoom = 1),
      (this.near = n),
      (this.far = s),
      (this.focus = 10),
      (this.aspect = e),
      (this.view = null),
      (this.filmGauge = 35),
      (this.filmOffset = 0),
      this.updateProjectionMatrix());
  }
  copy(t, e) {
    return (
      super.copy(t, e),
      (this.fov = t.fov),
      (this.zoom = t.zoom),
      (this.near = t.near),
      (this.far = t.far),
      (this.focus = t.focus),
      (this.aspect = t.aspect),
      (this.view = t.view === null ? null : Object.assign({}, t.view)),
      (this.filmGauge = t.filmGauge),
      (this.filmOffset = t.filmOffset),
      this
    );
  }
  setFocalLength(t) {
    const e = (0.5 * this.getFilmHeight()) / t;
    ((this.fov = Ws * 2 * Math.atan(e)), this.updateProjectionMatrix());
  }
  getFocalLength() {
    const t = Math.tan(Ns * 0.5 * this.fov);
    return (0.5 * this.getFilmHeight()) / t;
  }
  getEffectiveFOV() {
    return Ws * 2 * Math.atan(Math.tan(Ns * 0.5 * this.fov) / this.zoom);
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  getViewBounds(t, e, n) {
    (Qn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
      e.set(Qn.x, Qn.y).multiplyScalar(-t / Qn.z),
      Qn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
      n.set(Qn.x, Qn.y).multiplyScalar(-t / Qn.z));
  }
  getViewSize(t, e) {
    return (this.getViewBounds(t, Nl, Ul), e.subVectors(Ul, Nl));
  }
  setViewOffset(t, e, n, s, r, o) {
    ((this.aspect = t / e),
      this.view === null &&
        (this.view = {
          enabled: !0,
          fullWidth: 1,
          fullHeight: 1,
          offsetX: 0,
          offsetY: 0,
          width: 1,
          height: 1,
        }),
      (this.view.enabled = !0),
      (this.view.fullWidth = t),
      (this.view.fullHeight = e),
      (this.view.offsetX = n),
      (this.view.offsetY = s),
      (this.view.width = r),
      (this.view.height = o),
      this.updateProjectionMatrix());
  }
  clearViewOffset() {
    (this.view !== null && (this.view.enabled = !1),
      this.updateProjectionMatrix());
  }
  updateProjectionMatrix() {
    const t = this.near;
    let e = (t * Math.tan(Ns * 0.5 * this.fov)) / this.zoom,
      n = 2 * e,
      s = this.aspect * n,
      r = -0.5 * s;
    const o = this.view;
    if (this.view !== null && this.view.enabled) {
      const l = o.fullWidth,
        c = o.fullHeight;
      ((r += (o.offsetX * s) / l),
        (e -= (o.offsetY * n) / c),
        (s *= o.width / l),
        (n *= o.height / c));
    }
    const a = this.filmOffset;
    (a !== 0 && (r += (t * a) / this.getFilmWidth()),
      this.projectionMatrix.makePerspective(
        r,
        r + s,
        e,
        e - n,
        t,
        this.far,
        this.coordinateSystem,
      ),
      this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return (
      (e.object.fov = this.fov),
      (e.object.zoom = this.zoom),
      (e.object.near = this.near),
      (e.object.far = this.far),
      (e.object.focus = this.focus),
      (e.object.aspect = this.aspect),
      this.view !== null && (e.object.view = Object.assign({}, this.view)),
      (e.object.filmGauge = this.filmGauge),
      (e.object.filmOffset = this.filmOffset),
      e
    );
  }
}
const Yi = -90,
  Ki = 1;
class pd extends He {
  constructor(t, e, n) {
    (super(),
      (this.type = "CubeCamera"),
      (this.renderTarget = n),
      (this.coordinateSystem = null),
      (this.activeMipmapLevel = 0));
    const s = new vn(Yi, Ki, t, e);
    ((s.layers = this.layers), this.add(s));
    const r = new vn(Yi, Ki, t, e);
    ((r.layers = this.layers), this.add(r));
    const o = new vn(Yi, Ki, t, e);
    ((o.layers = this.layers), this.add(o));
    const a = new vn(Yi, Ki, t, e);
    ((a.layers = this.layers), this.add(a));
    const l = new vn(Yi, Ki, t, e);
    ((l.layers = this.layers), this.add(l));
    const c = new vn(Yi, Ki, t, e);
    ((c.layers = this.layers), this.add(c));
  }
  updateCoordinateSystem() {
    const t = this.coordinateSystem,
      e = this.children.concat(),
      [n, s, r, o, a, l] = e;
    for (const c of e) this.remove(c);
    if (t === Wn)
      (n.up.set(0, 1, 0),
        n.lookAt(1, 0, 0),
        s.up.set(0, 1, 0),
        s.lookAt(-1, 0, 0),
        r.up.set(0, 0, -1),
        r.lookAt(0, 1, 0),
        o.up.set(0, 0, 1),
        o.lookAt(0, -1, 0),
        a.up.set(0, 1, 0),
        a.lookAt(0, 0, 1),
        l.up.set(0, 1, 0),
        l.lookAt(0, 0, -1));
    else if (t === Vr)
      (n.up.set(0, -1, 0),
        n.lookAt(-1, 0, 0),
        s.up.set(0, -1, 0),
        s.lookAt(1, 0, 0),
        r.up.set(0, 0, 1),
        r.lookAt(0, 1, 0),
        o.up.set(0, 0, -1),
        o.lookAt(0, -1, 0),
        a.up.set(0, -1, 0),
        a.lookAt(0, 0, 1),
        l.up.set(0, -1, 0),
        l.lookAt(0, 0, -1));
    else
      throw new Error(
        "THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " +
          t,
      );
    for (const c of e) (this.add(c), c.updateMatrixWorld());
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: s } = this;
    this.coordinateSystem !== t.coordinateSystem &&
      ((this.coordinateSystem = t.coordinateSystem),
      this.updateCoordinateSystem());
    const [r, o, a, l, c, h] = this.children,
      u = t.getRenderTarget(),
      d = t.getActiveCubeFace(),
      p = t.getActiveMipmapLevel(),
      g = t.xr.enabled;
    t.xr.enabled = !1;
    const v = n.texture.generateMipmaps;
    ((n.texture.generateMipmaps = !1),
      t.setRenderTarget(n, 0, s),
      t.render(e, r),
      t.setRenderTarget(n, 1, s),
      t.render(e, o),
      t.setRenderTarget(n, 2, s),
      t.render(e, a),
      t.setRenderTarget(n, 3, s),
      t.render(e, l),
      t.setRenderTarget(n, 4, s),
      t.render(e, c),
      (n.texture.generateMipmaps = v),
      t.setRenderTarget(n, 5, s),
      t.render(e, h),
      t.setRenderTarget(u, d, p),
      (t.xr.enabled = g),
      (n.texture.needsPMREMUpdate = !0));
  }
}
class _h extends Qe {
  constructor(t, e, n, s, r, o, a, l, c, h) {
    ((t = t !== void 0 ? t : []),
      (e = e !== void 0 ? e : hs),
      super(t, e, n, s, r, o, a, l, c, h),
      (this.isCubeTexture = !0),
      (this.flipY = !1));
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}
class md extends Ai {
  constructor(t = 1, e = {}) {
    (super(t, t, e), (this.isWebGLCubeRenderTarget = !0));
    const n = { width: t, height: t, depth: 1 },
      s = [n, n, n, n, n, n];
    ((this.texture = new _h(
      s,
      e.mapping,
      e.wrapS,
      e.wrapT,
      e.magFilter,
      e.minFilter,
      e.format,
      e.type,
      e.anisotropy,
      e.colorSpace,
    )),
      (this.texture.isRenderTargetTexture = !0),
      (this.texture.generateMipmaps =
        e.generateMipmaps !== void 0 ? e.generateMipmaps : !1),
      (this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : Cn));
  }
  fromEquirectangularTexture(t, e) {
    ((this.texture.type = e.type),
      (this.texture.colorSpace = e.colorSpace),
      (this.texture.generateMipmaps = e.generateMipmaps),
      (this.texture.minFilter = e.minFilter),
      (this.texture.magFilter = e.magFilter));
    const n = {
        uniforms: { tEquirect: { value: null } },
        vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
        fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,
      },
      s = new yt(5, 5, 5),
      r = new Ln({
        name: "CubemapFromEquirect",
        uniforms: ms(n.uniforms),
        vertexShader: n.vertexShader,
        fragmentShader: n.fragmentShader,
        side: un,
        blending: ai,
      });
    r.uniforms.tEquirect.value = e;
    const o = new Y(s, r),
      a = e.minFilter;
    return (
      e.minFilter === yi && (e.minFilter = Cn),
      new pd(1, 10, this).update(t, o),
      (e.minFilter = a),
      o.geometry.dispose(),
      o.material.dispose(),
      this
    );
  }
  clear(t, e, n, s) {
    const r = t.getRenderTarget();
    for (let o = 0; o < 6; o++) (t.setRenderTarget(this, o), t.clear(e, n, s));
    t.setRenderTarget(r);
  }
}
class el {
  constructor(t, e = 25e-5) {
    ((this.isFogExp2 = !0),
      (this.name = ""),
      (this.color = new Mt(t)),
      (this.density = e));
  }
  clone() {
    return new el(this.color, this.density);
  }
  toJSON() {
    return {
      type: "FogExp2",
      name: this.name,
      color: this.color.getHex(),
      density: this.density,
    };
  }
}
class gd extends He {
  constructor() {
    (super(),
      (this.isScene = !0),
      (this.type = "Scene"),
      (this.background = null),
      (this.environment = null),
      (this.fog = null),
      (this.backgroundBlurriness = 0),
      (this.backgroundIntensity = 1),
      (this.backgroundRotation = new Pn()),
      (this.environmentIntensity = 1),
      (this.environmentRotation = new Pn()),
      (this.overrideMaterial = null),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(
          new CustomEvent("observe", { detail: this }),
        ));
  }
  copy(t, e) {
    return (
      super.copy(t, e),
      t.background !== null && (this.background = t.background.clone()),
      t.environment !== null && (this.environment = t.environment.clone()),
      t.fog !== null && (this.fog = t.fog.clone()),
      (this.backgroundBlurriness = t.backgroundBlurriness),
      (this.backgroundIntensity = t.backgroundIntensity),
      this.backgroundRotation.copy(t.backgroundRotation),
      (this.environmentIntensity = t.environmentIntensity),
      this.environmentRotation.copy(t.environmentRotation),
      t.overrideMaterial !== null &&
        (this.overrideMaterial = t.overrideMaterial.clone()),
      (this.matrixAutoUpdate = t.matrixAutoUpdate),
      this
    );
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return (
      this.fog !== null && (e.object.fog = this.fog.toJSON()),
      this.backgroundBlurriness > 0 &&
        (e.object.backgroundBlurriness = this.backgroundBlurriness),
      this.backgroundIntensity !== 1 &&
        (e.object.backgroundIntensity = this.backgroundIntensity),
      (e.object.backgroundRotation = this.backgroundRotation.toArray()),
      this.environmentIntensity !== 1 &&
        (e.object.environmentIntensity = this.environmentIntensity),
      (e.object.environmentRotation = this.environmentRotation.toArray()),
      e
    );
  }
}
class vd extends Qe {
  constructor(t = null, e = 1, n = 1, s, r, o, a, l, c = pn, h = pn, u, d) {
    (super(null, o, a, l, c, h, s, r, u, d),
      (this.isDataTexture = !0),
      (this.image = { data: t, width: e, height: n }),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1));
  }
}
class Fl extends qe {
  constructor(t, e, n, s = 1) {
    (super(t, e, n),
      (this.isInstancedBufferAttribute = !0),
      (this.meshPerAttribute = s));
  }
  copy(t) {
    return (super.copy(t), (this.meshPerAttribute = t.meshPerAttribute), this);
  }
  toJSON() {
    const t = super.toJSON();
    return (
      (t.meshPerAttribute = this.meshPerAttribute),
      (t.isInstancedBufferAttribute = !0),
      t
    );
  }
}
const $i = new ye(),
  Ol = new ye(),
  xr = [],
  Bl = new Pi(),
  _d = new ye(),
  Rs = new Y(),
  Ps = new Li();
class ii extends Y {
  constructor(t, e, n) {
    (super(t, e),
      (this.isInstancedMesh = !0),
      (this.instanceMatrix = new Fl(new Float32Array(n * 16), 16)),
      (this.instanceColor = null),
      (this.morphTexture = null),
      (this.count = n),
      (this.boundingBox = null),
      (this.boundingSphere = null));
    for (let s = 0; s < n; s++) this.setMatrixAt(s, _d);
  }
  computeBoundingBox() {
    const t = this.geometry,
      e = this.count;
    (this.boundingBox === null && (this.boundingBox = new Pi()),
      t.boundingBox === null && t.computeBoundingBox(),
      this.boundingBox.makeEmpty());
    for (let n = 0; n < e; n++)
      (this.getMatrixAt(n, $i),
        Bl.copy(t.boundingBox).applyMatrix4($i),
        this.boundingBox.union(Bl));
  }
  computeBoundingSphere() {
    const t = this.geometry,
      e = this.count;
    (this.boundingSphere === null && (this.boundingSphere = new Li()),
      t.boundingSphere === null && t.computeBoundingSphere(),
      this.boundingSphere.makeEmpty());
    for (let n = 0; n < e; n++)
      (this.getMatrixAt(n, $i),
        Ps.copy(t.boundingSphere).applyMatrix4($i),
        this.boundingSphere.union(Ps));
  }
  copy(t, e) {
    return (
      super.copy(t, e),
      this.instanceMatrix.copy(t.instanceMatrix),
      t.morphTexture !== null && (this.morphTexture = t.morphTexture.clone()),
      t.instanceColor !== null &&
        (this.instanceColor = t.instanceColor.clone()),
      (this.count = t.count),
      t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()),
      t.boundingSphere !== null &&
        (this.boundingSphere = t.boundingSphere.clone()),
      this
    );
  }
  getColorAt(t, e) {
    e.fromArray(this.instanceColor.array, t * 3);
  }
  getMatrixAt(t, e) {
    e.fromArray(this.instanceMatrix.array, t * 16);
  }
  getMorphAt(t, e) {
    const n = e.morphTargetInfluences,
      s = this.morphTexture.source.data.data,
      r = n.length + 1,
      o = t * r + 1;
    for (let a = 0; a < n.length; a++) n[a] = s[o + a];
  }
  raycast(t, e) {
    const n = this.matrixWorld,
      s = this.count;
    if (
      ((Rs.geometry = this.geometry),
      (Rs.material = this.material),
      Rs.material !== void 0 &&
        (this.boundingSphere === null && this.computeBoundingSphere(),
        Ps.copy(this.boundingSphere),
        Ps.applyMatrix4(n),
        t.ray.intersectsSphere(Ps) !== !1))
    )
      for (let r = 0; r < s; r++) {
        (this.getMatrixAt(r, $i),
          Ol.multiplyMatrices(n, $i),
          (Rs.matrixWorld = Ol),
          Rs.raycast(t, xr));
        for (let o = 0, a = xr.length; o < a; o++) {
          const l = xr[o];
          ((l.instanceId = r), (l.object = this), e.push(l));
        }
        xr.length = 0;
      }
  }
  setColorAt(t, e) {
    (this.instanceColor === null &&
      (this.instanceColor = new Fl(
        new Float32Array(this.instanceMatrix.count * 3).fill(1),
        3,
      )),
      e.toArray(this.instanceColor.array, t * 3));
  }
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  setMorphAt(t, e) {
    const n = e.morphTargetInfluences,
      s = n.length + 1;
    this.morphTexture === null &&
      (this.morphTexture = new vd(
        new Float32Array(s * this.count),
        s,
        this.count,
        $a,
        Rn,
      ));
    const r = this.morphTexture.source.data.data;
    let o = 0;
    for (let c = 0; c < n.length; c++) o += n[c];
    const a = this.geometry.morphTargetsRelative ? 1 : 1 - o,
      l = s * t;
    ((r[l] = a), r.set(n, l + 1));
  }
  updateMorphTargets() {}
  dispose() {
    return (
      this.dispatchEvent({ type: "dispose" }),
      this.morphTexture !== null &&
        (this.morphTexture.dispose(), (this.morphTexture = null)),
      this
    );
  }
}
const yo = new L(),
  xd = new L(),
  Md = new le();
class _i {
  constructor(t = new L(1, 0, 0), e = 0) {
    ((this.isPlane = !0), (this.normal = t), (this.constant = e));
  }
  set(t, e) {
    return (this.normal.copy(t), (this.constant = e), this);
  }
  setComponents(t, e, n, s) {
    return (this.normal.set(t, e, n), (this.constant = s), this);
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return (this.normal.copy(t), (this.constant = -e.dot(this.normal)), this);
  }
  setFromCoplanarPoints(t, e, n) {
    const s = yo.subVectors(n, e).cross(xd.subVectors(t, e)).normalize();
    return (this.setFromNormalAndCoplanarPoint(s, t), this);
  }
  copy(t) {
    return (this.normal.copy(t.normal), (this.constant = t.constant), this);
  }
  normalize() {
    const t = 1 / this.normal.length();
    return (this.normal.multiplyScalar(t), (this.constant *= t), this);
  }
  negate() {
    return ((this.constant *= -1), this.normal.negate(), this);
  }
  distanceToPoint(t) {
    return this.normal.dot(t) + this.constant;
  }
  distanceToSphere(t) {
    return this.distanceToPoint(t.center) - t.radius;
  }
  projectPoint(t, e) {
    return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
  }
  intersectLine(t, e) {
    const n = t.delta(yo),
      s = this.normal.dot(n);
    if (s === 0)
      return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    const r = -(t.start.dot(this.normal) + this.constant) / s;
    return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r);
  }
  intersectsLine(t) {
    const e = this.distanceToPoint(t.start),
      n = this.distanceToPoint(t.end);
    return (e < 0 && n > 0) || (n < 0 && e > 0);
  }
  intersectsBox(t) {
    return t.intersectsPlane(this);
  }
  intersectsSphere(t) {
    return t.intersectsPlane(this);
  }
  coplanarPoint(t) {
    return t.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(t, e) {
    const n = e || Md.getNormalMatrix(t),
      s = this.coplanarPoint(yo).applyMatrix4(t),
      r = this.normal.applyMatrix3(n).normalize();
    return ((this.constant = -s.dot(r)), this);
  }
  translate(t) {
    return ((this.constant -= t.dot(this.normal)), this);
  }
  equals(t) {
    return t.normal.equals(this.normal) && t.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const mi = new Li(),
  Mr = new L();
class nl {
  constructor(
    t = new _i(),
    e = new _i(),
    n = new _i(),
    s = new _i(),
    r = new _i(),
    o = new _i(),
  ) {
    this.planes = [t, e, n, s, r, o];
  }
  set(t, e, n, s, r, o) {
    const a = this.planes;
    return (
      a[0].copy(t),
      a[1].copy(e),
      a[2].copy(n),
      a[3].copy(s),
      a[4].copy(r),
      a[5].copy(o),
      this
    );
  }
  copy(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++) e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t, e = Wn) {
    const n = this.planes,
      s = t.elements,
      r = s[0],
      o = s[1],
      a = s[2],
      l = s[3],
      c = s[4],
      h = s[5],
      u = s[6],
      d = s[7],
      p = s[8],
      g = s[9],
      v = s[10],
      m = s[11],
      f = s[12],
      x = s[13],
      M = s[14],
      _ = s[15];
    if (
      (n[0].setComponents(l - r, d - c, m - p, _ - f).normalize(),
      n[1].setComponents(l + r, d + c, m + p, _ + f).normalize(),
      n[2].setComponents(l + o, d + h, m + g, _ + x).normalize(),
      n[3].setComponents(l - o, d - h, m - g, _ - x).normalize(),
      n[4].setComponents(l - a, d - u, m - v, _ - M).normalize(),
      e === Wn)
    )
      n[5].setComponents(l + a, d + u, m + v, _ + M).normalize();
    else if (e === Vr) n[5].setComponents(a, u, v, M).normalize();
    else
      throw new Error(
        "THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " +
          e,
      );
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      (t.boundingSphere === null && t.computeBoundingSphere(),
        mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld));
    else {
      const e = t.geometry;
      (e.boundingSphere === null && e.computeBoundingSphere(),
        mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld));
    }
    return this.intersectsSphere(mi);
  }
  intersectsSprite(t) {
    return (
      mi.center.set(0, 0, 0),
      (mi.radius = 0.7071067811865476),
      mi.applyMatrix4(t.matrixWorld),
      this.intersectsSphere(mi)
    );
  }
  intersectsSphere(t) {
    const e = this.planes,
      n = t.center,
      s = -t.radius;
    for (let r = 0; r < 6; r++) if (e[r].distanceToPoint(n) < s) return !1;
    return !0;
  }
  intersectsBox(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++) {
      const s = e[n];
      if (
        ((Mr.x = s.normal.x > 0 ? t.max.x : t.min.x),
        (Mr.y = s.normal.y > 0 ? t.max.y : t.min.y),
        (Mr.z = s.normal.z > 0 ? t.max.z : t.min.z),
        s.distanceToPoint(Mr) < 0)
      )
        return !1;
    }
    return !0;
  }
  containsPoint(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++) if (e[n].distanceToPoint(t) < 0) return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class Sd extends Di {
  constructor(t) {
    (super(),
      (this.isLineBasicMaterial = !0),
      (this.type = "LineBasicMaterial"),
      (this.color = new Mt(16777215)),
      (this.map = null),
      (this.linewidth = 1),
      (this.linecap = "round"),
      (this.linejoin = "round"),
      (this.fog = !0),
      this.setValues(t));
  }
  copy(t) {
    return (
      super.copy(t),
      this.color.copy(t.color),
      (this.map = t.map),
      (this.linewidth = t.linewidth),
      (this.linecap = t.linecap),
      (this.linejoin = t.linejoin),
      (this.fog = t.fog),
      this
    );
  }
}
const Wr = new L(),
  Xr = new L(),
  zl = new ye(),
  Ls = new tl(),
  Sr = new Li(),
  Eo = new L(),
  kl = new L();
class yd extends He {
  constructor(t = new Ee(), e = new Sd()) {
    (super(),
      (this.isLine = !0),
      (this.type = "Line"),
      (this.geometry = t),
      (this.material = e),
      this.updateMorphTargets());
  }
  copy(t, e) {
    return (
      super.copy(t, e),
      (this.material = Array.isArray(t.material)
        ? t.material.slice()
        : t.material),
      (this.geometry = t.geometry),
      this
    );
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.index === null) {
      const e = t.attributes.position,
        n = [0];
      for (let s = 1, r = e.count; s < r; s++)
        (Wr.fromBufferAttribute(e, s - 1),
          Xr.fromBufferAttribute(e, s),
          (n[s] = n[s - 1]),
          (n[s] += Wr.distanceTo(Xr)));
      t.setAttribute("lineDistance", new Qt(n, 1));
    } else
      console.warn(
        "THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.",
      );
    return this;
  }
  raycast(t, e) {
    const n = this.geometry,
      s = this.matrixWorld,
      r = t.params.Line.threshold,
      o = n.drawRange;
    if (
      (n.boundingSphere === null && n.computeBoundingSphere(),
      Sr.copy(n.boundingSphere),
      Sr.applyMatrix4(s),
      (Sr.radius += r),
      t.ray.intersectsSphere(Sr) === !1)
    )
      return;
    (zl.copy(s).invert(), Ls.copy(t.ray).applyMatrix4(zl));
    const a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3),
      l = a * a,
      c = this.isLineSegments ? 2 : 1,
      h = n.index,
      d = n.attributes.position;
    if (h !== null) {
      const p = Math.max(0, o.start),
        g = Math.min(h.count, o.start + o.count);
      for (let v = p, m = g - 1; v < m; v += c) {
        const f = h.getX(v),
          x = h.getX(v + 1),
          M = yr(this, t, Ls, l, f, x);
        M && e.push(M);
      }
      if (this.isLineLoop) {
        const v = h.getX(g - 1),
          m = h.getX(p),
          f = yr(this, t, Ls, l, v, m);
        f && e.push(f);
      }
    } else {
      const p = Math.max(0, o.start),
        g = Math.min(d.count, o.start + o.count);
      for (let v = p, m = g - 1; v < m; v += c) {
        const f = yr(this, t, Ls, l, v, v + 1);
        f && e.push(f);
      }
      if (this.isLineLoop) {
        const v = yr(this, t, Ls, l, g - 1, p);
        v && e.push(v);
      }
    }
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes,
      n = Object.keys(e);
    if (n.length > 0) {
      const s = e[n[0]];
      if (s !== void 0) {
        ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
        for (let r = 0, o = s.length; r < o; r++) {
          const a = s[r].name || String(r);
          (this.morphTargetInfluences.push(0),
            (this.morphTargetDictionary[a] = r));
        }
      }
    }
  }
}
function yr(i, t, e, n, s, r) {
  const o = i.geometry.attributes.position;
  if (
    (Wr.fromBufferAttribute(o, s),
    Xr.fromBufferAttribute(o, r),
    e.distanceSqToSegment(Wr, Xr, Eo, kl) > n)
  )
    return;
  Eo.applyMatrix4(i.matrixWorld);
  const l = t.ray.origin.distanceTo(Eo);
  if (!(l < t.near || l > t.far))
    return {
      distance: l,
      point: kl.clone().applyMatrix4(i.matrixWorld),
      index: s,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: i,
    };
}
const Gl = new L(),
  Hl = new L();
class Ed extends yd {
  constructor(t, e) {
    (super(t, e), (this.isLineSegments = !0), (this.type = "LineSegments"));
  }
  computeLineDistances() {
    const t = this.geometry;
    if (t.index === null) {
      const e = t.attributes.position,
        n = [];
      for (let s = 0, r = e.count; s < r; s += 2)
        (Gl.fromBufferAttribute(e, s),
          Hl.fromBufferAttribute(e, s + 1),
          (n[s] = s === 0 ? 0 : n[s - 1]),
          (n[s + 1] = n[s] + Gl.distanceTo(Hl)));
      t.setAttribute("lineDistance", new Qt(n, 1));
    } else
      console.warn(
        "THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.",
      );
    return this;
  }
}
class xh extends Di {
  constructor(t) {
    (super(),
      (this.isPointsMaterial = !0),
      (this.type = "PointsMaterial"),
      (this.color = new Mt(16777215)),
      (this.map = null),
      (this.alphaMap = null),
      (this.size = 1),
      (this.sizeAttenuation = !0),
      (this.fog = !0),
      this.setValues(t));
  }
  copy(t) {
    return (
      super.copy(t),
      this.color.copy(t.color),
      (this.map = t.map),
      (this.alphaMap = t.alphaMap),
      (this.size = t.size),
      (this.sizeAttenuation = t.sizeAttenuation),
      (this.fog = t.fog),
      this
    );
  }
}
const Vl = new ye(),
  za = new tl(),
  Er = new Li(),
  wr = new L();
class wd extends He {
  constructor(t = new Ee(), e = new xh()) {
    (super(),
      (this.isPoints = !0),
      (this.type = "Points"),
      (this.geometry = t),
      (this.material = e),
      this.updateMorphTargets());
  }
  copy(t, e) {
    return (
      super.copy(t, e),
      (this.material = Array.isArray(t.material)
        ? t.material.slice()
        : t.material),
      (this.geometry = t.geometry),
      this
    );
  }
  raycast(t, e) {
    const n = this.geometry,
      s = this.matrixWorld,
      r = t.params.Points.threshold,
      o = n.drawRange;
    if (
      (n.boundingSphere === null && n.computeBoundingSphere(),
      Er.copy(n.boundingSphere),
      Er.applyMatrix4(s),
      (Er.radius += r),
      t.ray.intersectsSphere(Er) === !1)
    )
      return;
    (Vl.copy(s).invert(), za.copy(t.ray).applyMatrix4(Vl));
    const a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3),
      l = a * a,
      c = n.index,
      u = n.attributes.position;
    if (c !== null) {
      const d = Math.max(0, o.start),
        p = Math.min(c.count, o.start + o.count);
      for (let g = d, v = p; g < v; g++) {
        const m = c.getX(g);
        (wr.fromBufferAttribute(u, m), Wl(wr, m, l, s, t, e, this));
      }
    } else {
      const d = Math.max(0, o.start),
        p = Math.min(u.count, o.start + o.count);
      for (let g = d, v = p; g < v; g++)
        (wr.fromBufferAttribute(u, g), Wl(wr, g, l, s, t, e, this));
    }
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes,
      n = Object.keys(e);
    if (n.length > 0) {
      const s = e[n[0]];
      if (s !== void 0) {
        ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
        for (let r = 0, o = s.length; r < o; r++) {
          const a = s[r].name || String(r);
          (this.morphTargetInfluences.push(0),
            (this.morphTargetDictionary[a] = r));
        }
      }
    }
  }
}
function Wl(i, t, e, n, s, r, o) {
  const a = za.distanceSqToPoint(i);
  if (a < e) {
    const l = new L();
    (za.closestPointToPoint(i, l), l.applyMatrix4(n));
    const c = s.ray.origin.distanceTo(l);
    if (c < s.near || c > s.far) return;
    r.push({
      distance: c,
      distanceToRay: Math.sqrt(a),
      point: l,
      index: t,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: o,
    });
  }
}
class Re extends He {
  constructor() {
    (super(), (this.isGroup = !0), (this.type = "Group"));
  }
}
class Ye extends Qe {
  constructor(t, e, n, s, r, o, a, l, c) {
    (super(t, e, n, s, r, o, a, l, c),
      (this.isCanvasTexture = !0),
      (this.needsUpdate = !0));
  }
}
class Mh extends Qe {
  constructor(t, e, n, s, r, o, a, l, c, h = as) {
    if (h !== as && h !== fs)
      throw new Error(
        "DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat",
      );
    (n === void 0 && h === as && (n = Ti),
      n === void 0 && h === fs && (n = ds),
      super(null, s, r, o, a, l, h, n, c),
      (this.isDepthTexture = !0),
      (this.image = { width: t, height: e }),
      (this.magFilter = a !== void 0 ? a : pn),
      (this.minFilter = l !== void 0 ? l : pn),
      (this.flipY = !1),
      (this.generateMipmaps = !1),
      (this.compareFunction = null));
  }
  copy(t) {
    return (super.copy(t), (this.compareFunction = t.compareFunction), this);
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return (
      this.compareFunction !== null &&
        (e.compareFunction = this.compareFunction),
      e
    );
  }
}
class Dn {
  constructor() {
    ((this.type = "Curve"), (this.arcLengthDivisions = 200));
  }
  getPoint() {
    return (console.warn("THREE.Curve: .getPoint() not implemented."), null);
  }
  getPointAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getPoint(n, e);
  }
  getPoints(t = 5) {
    const e = [];
    for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
    return e;
  }
  getSpacedPoints(t = 5) {
    const e = [];
    for (let n = 0; n <= t; n++) e.push(this.getPointAt(n / t));
    return e;
  }
  getLength() {
    const t = this.getLengths();
    return t[t.length - 1];
  }
  getLengths(t = this.arcLengthDivisions) {
    if (
      this.cacheArcLengths &&
      this.cacheArcLengths.length === t + 1 &&
      !this.needsUpdate
    )
      return this.cacheArcLengths;
    this.needsUpdate = !1;
    const e = [];
    let n,
      s = this.getPoint(0),
      r = 0;
    e.push(0);
    for (let o = 1; o <= t; o++)
      ((n = this.getPoint(o / t)), (r += n.distanceTo(s)), e.push(r), (s = n));
    return ((this.cacheArcLengths = e), e);
  }
  updateArcLengths() {
    ((this.needsUpdate = !0), this.getLengths());
  }
  getUtoTmapping(t, e) {
    const n = this.getLengths();
    let s = 0;
    const r = n.length;
    let o;
    e ? (o = e) : (o = t * n[r - 1]);
    let a = 0,
      l = r - 1,
      c;
    for (; a <= l;)
      if (((s = Math.floor(a + (l - a) / 2)), (c = n[s] - o), c < 0)) a = s + 1;
      else if (c > 0) l = s - 1;
      else {
        l = s;
        break;
      }
    if (((s = l), n[s] === o)) return s / (r - 1);
    const h = n[s],
      d = n[s + 1] - h,
      p = (o - h) / d;
    return (s + p) / (r - 1);
  }
  getTangent(t, e) {
    let s = t - 1e-4,
      r = t + 1e-4;
    (s < 0 && (s = 0), r > 1 && (r = 1));
    const o = this.getPoint(s),
      a = this.getPoint(r),
      l = e || (o.isVector2 ? new At() : new L());
    return (l.copy(a).sub(o).normalize(), l);
  }
  getTangentAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e) {
    const n = new L(),
      s = [],
      r = [],
      o = [],
      a = new L(),
      l = new ye();
    for (let p = 0; p <= t; p++) {
      const g = p / t;
      s[p] = this.getTangentAt(g, new L());
    }
    ((r[0] = new L()), (o[0] = new L()));
    let c = Number.MAX_VALUE;
    const h = Math.abs(s[0].x),
      u = Math.abs(s[0].y),
      d = Math.abs(s[0].z);
    (h <= c && ((c = h), n.set(1, 0, 0)),
      u <= c && ((c = u), n.set(0, 1, 0)),
      d <= c && n.set(0, 0, 1),
      a.crossVectors(s[0], n).normalize(),
      r[0].crossVectors(s[0], a),
      o[0].crossVectors(s[0], r[0]));
    for (let p = 1; p <= t; p++) {
      if (
        ((r[p] = r[p - 1].clone()),
        (o[p] = o[p - 1].clone()),
        a.crossVectors(s[p - 1], s[p]),
        a.length() > Number.EPSILON)
      ) {
        a.normalize();
        const g = Math.acos(de(s[p - 1].dot(s[p]), -1, 1));
        r[p].applyMatrix4(l.makeRotationAxis(a, g));
      }
      o[p].crossVectors(s[p], r[p]);
    }
    if (e === !0) {
      let p = Math.acos(de(r[0].dot(r[t]), -1, 1));
      ((p /= t), s[0].dot(a.crossVectors(r[0], r[t])) > 0 && (p = -p));
      for (let g = 1; g <= t; g++)
        (r[g].applyMatrix4(l.makeRotationAxis(s[g], p * g)),
          o[g].crossVectors(s[g], r[g]));
    }
    return { tangents: s, normals: r, binormals: o };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return ((this.arcLengthDivisions = t.arcLengthDivisions), this);
  }
  toJSON() {
    const t = {
      metadata: { version: 4.6, type: "Curve", generator: "Curve.toJSON" },
    };
    return (
      (t.arcLengthDivisions = this.arcLengthDivisions),
      (t.type = this.type),
      t
    );
  }
  fromJSON(t) {
    return ((this.arcLengthDivisions = t.arcLengthDivisions), this);
  }
}
class il extends Dn {
  constructor(
    t = 0,
    e = 0,
    n = 1,
    s = 1,
    r = 0,
    o = Math.PI * 2,
    a = !1,
    l = 0,
  ) {
    (super(),
      (this.isEllipseCurve = !0),
      (this.type = "EllipseCurve"),
      (this.aX = t),
      (this.aY = e),
      (this.xRadius = n),
      (this.yRadius = s),
      (this.aStartAngle = r),
      (this.aEndAngle = o),
      (this.aClockwise = a),
      (this.aRotation = l));
  }
  getPoint(t, e = new At()) {
    const n = e,
      s = Math.PI * 2;
    let r = this.aEndAngle - this.aStartAngle;
    const o = Math.abs(r) < Number.EPSILON;
    for (; r < 0;) r += s;
    for (; r > s;) r -= s;
    (r < Number.EPSILON && (o ? (r = 0) : (r = s)),
      this.aClockwise === !0 && !o && (r === s ? (r = -s) : (r = r - s)));
    const a = this.aStartAngle + t * r;
    let l = this.aX + this.xRadius * Math.cos(a),
      c = this.aY + this.yRadius * Math.sin(a);
    if (this.aRotation !== 0) {
      const h = Math.cos(this.aRotation),
        u = Math.sin(this.aRotation),
        d = l - this.aX,
        p = c - this.aY;
      ((l = d * h - p * u + this.aX), (c = d * u + p * h + this.aY));
    }
    return n.set(l, c);
  }
  copy(t) {
    return (
      super.copy(t),
      (this.aX = t.aX),
      (this.aY = t.aY),
      (this.xRadius = t.xRadius),
      (this.yRadius = t.yRadius),
      (this.aStartAngle = t.aStartAngle),
      (this.aEndAngle = t.aEndAngle),
      (this.aClockwise = t.aClockwise),
      (this.aRotation = t.aRotation),
      this
    );
  }
  toJSON() {
    const t = super.toJSON();
    return (
      (t.aX = this.aX),
      (t.aY = this.aY),
      (t.xRadius = this.xRadius),
      (t.yRadius = this.yRadius),
      (t.aStartAngle = this.aStartAngle),
      (t.aEndAngle = this.aEndAngle),
      (t.aClockwise = this.aClockwise),
      (t.aRotation = this.aRotation),
      t
    );
  }
  fromJSON(t) {
    return (
      super.fromJSON(t),
      (this.aX = t.aX),
      (this.aY = t.aY),
      (this.xRadius = t.xRadius),
      (this.yRadius = t.yRadius),
      (this.aStartAngle = t.aStartAngle),
      (this.aEndAngle = t.aEndAngle),
      (this.aClockwise = t.aClockwise),
      (this.aRotation = t.aRotation),
      this
    );
  }
}
class bd extends il {
  constructor(t, e, n, s, r, o) {
    (super(t, e, n, n, s, r, o),
      (this.isArcCurve = !0),
      (this.type = "ArcCurve"));
  }
}
function sl() {
  let i = 0,
    t = 0,
    e = 0,
    n = 0;
  function s(r, o, a, l) {
    ((i = r),
      (t = a),
      (e = -3 * r + 3 * o - 2 * a - l),
      (n = 2 * r - 2 * o + a + l));
  }
  return {
    initCatmullRom: function (r, o, a, l, c) {
      s(o, a, c * (a - r), c * (l - o));
    },
    initNonuniformCatmullRom: function (r, o, a, l, c, h, u) {
      let d = (o - r) / c - (a - r) / (c + h) + (a - o) / h,
        p = (a - o) / h - (l - o) / (h + u) + (l - a) / u;
      ((d *= h), (p *= h), s(o, a, d, p));
    },
    calc: function (r) {
      const o = r * r,
        a = o * r;
      return i + t * r + e * o + n * a;
    },
  };
}
const br = new L(),
  wo = new sl(),
  bo = new sl(),
  To = new sl();
class Fs extends Dn {
  constructor(t = [], e = !1, n = "centripetal", s = 0.5) {
    (super(),
      (this.isCatmullRomCurve3 = !0),
      (this.type = "CatmullRomCurve3"),
      (this.points = t),
      (this.closed = e),
      (this.curveType = n),
      (this.tension = s));
  }
  getPoint(t, e = new L()) {
    const n = e,
      s = this.points,
      r = s.length,
      o = (r - (this.closed ? 0 : 1)) * t;
    let a = Math.floor(o),
      l = o - a;
    this.closed
      ? (a += a > 0 ? 0 : (Math.floor(Math.abs(a) / r) + 1) * r)
      : l === 0 && a === r - 1 && ((a = r - 2), (l = 1));
    let c, h;
    this.closed || a > 0
      ? (c = s[(a - 1) % r])
      : (br.subVectors(s[0], s[1]).add(s[0]), (c = br));
    const u = s[a % r],
      d = s[(a + 1) % r];
    if (
      (this.closed || a + 2 < r
        ? (h = s[(a + 2) % r])
        : (br.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), (h = br)),
      this.curveType === "centripetal" || this.curveType === "chordal")
    ) {
      const p = this.curveType === "chordal" ? 0.5 : 0.25;
      let g = Math.pow(c.distanceToSquared(u), p),
        v = Math.pow(u.distanceToSquared(d), p),
        m = Math.pow(d.distanceToSquared(h), p);
      (v < 1e-4 && (v = 1),
        g < 1e-4 && (g = v),
        m < 1e-4 && (m = v),
        wo.initNonuniformCatmullRom(c.x, u.x, d.x, h.x, g, v, m),
        bo.initNonuniformCatmullRom(c.y, u.y, d.y, h.y, g, v, m),
        To.initNonuniformCatmullRom(c.z, u.z, d.z, h.z, g, v, m));
    } else
      this.curveType === "catmullrom" &&
        (wo.initCatmullRom(c.x, u.x, d.x, h.x, this.tension),
        bo.initCatmullRom(c.y, u.y, d.y, h.y, this.tension),
        To.initCatmullRom(c.z, u.z, d.z, h.z, this.tension));
    return (n.set(wo.calc(l), bo.calc(l), To.calc(l)), n);
  }
  copy(t) {
    (super.copy(t), (this.points = []));
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(s.clone());
    }
    return (
      (this.closed = t.closed),
      (this.curveType = t.curveType),
      (this.tension = t.tension),
      this
    );
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      const s = this.points[e];
      t.points.push(s.toArray());
    }
    return (
      (t.closed = this.closed),
      (t.curveType = this.curveType),
      (t.tension = this.tension),
      t
    );
  }
  fromJSON(t) {
    (super.fromJSON(t), (this.points = []));
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(new L().fromArray(s));
    }
    return (
      (this.closed = t.closed),
      (this.curveType = t.curveType),
      (this.tension = t.tension),
      this
    );
  }
}
function Xl(i, t, e, n, s) {
  const r = (n - t) * 0.5,
    o = (s - e) * 0.5,
    a = i * i,
    l = i * a;
  return (
    (2 * e - 2 * n + r + o) * l + (-3 * e + 3 * n - 2 * r - o) * a + r * i + e
  );
}
function Td(i, t) {
  const e = 1 - i;
  return e * e * t;
}
function Ad(i, t) {
  return 2 * (1 - i) * i * t;
}
function Cd(i, t) {
  return i * i * t;
}
function Os(i, t, e, n) {
  return Td(i, t) + Ad(i, e) + Cd(i, n);
}
function Rd(i, t) {
  const e = 1 - i;
  return e * e * e * t;
}
function Pd(i, t) {
  const e = 1 - i;
  return 3 * e * e * i * t;
}
function Ld(i, t) {
  return 3 * (1 - i) * i * i * t;
}
function Dd(i, t) {
  return i * i * i * t;
}
function Bs(i, t, e, n, s) {
  return Rd(i, t) + Pd(i, e) + Ld(i, n) + Dd(i, s);
}
class Sh extends Dn {
  constructor(t = new At(), e = new At(), n = new At(), s = new At()) {
    (super(),
      (this.isCubicBezierCurve = !0),
      (this.type = "CubicBezierCurve"),
      (this.v0 = t),
      (this.v1 = e),
      (this.v2 = n),
      (this.v3 = s));
  }
  getPoint(t, e = new At()) {
    const n = e,
      s = this.v0,
      r = this.v1,
      o = this.v2,
      a = this.v3;
    return (n.set(Bs(t, s.x, r.x, o.x, a.x), Bs(t, s.y, r.y, o.y, a.y)), n);
  }
  copy(t) {
    return (
      super.copy(t),
      this.v0.copy(t.v0),
      this.v1.copy(t.v1),
      this.v2.copy(t.v2),
      this.v3.copy(t.v3),
      this
    );
  }
  toJSON() {
    const t = super.toJSON();
    return (
      (t.v0 = this.v0.toArray()),
      (t.v1 = this.v1.toArray()),
      (t.v2 = this.v2.toArray()),
      (t.v3 = this.v3.toArray()),
      t
    );
  }
  fromJSON(t) {
    return (
      super.fromJSON(t),
      this.v0.fromArray(t.v0),
      this.v1.fromArray(t.v1),
      this.v2.fromArray(t.v2),
      this.v3.fromArray(t.v3),
      this
    );
  }
}
class Id extends Dn {
  constructor(t = new L(), e = new L(), n = new L(), s = new L()) {
    (super(),
      (this.isCubicBezierCurve3 = !0),
      (this.type = "CubicBezierCurve3"),
      (this.v0 = t),
      (this.v1 = e),
      (this.v2 = n),
      (this.v3 = s));
  }
  getPoint(t, e = new L()) {
    const n = e,
      s = this.v0,
      r = this.v1,
      o = this.v2,
      a = this.v3;
    return (
      n.set(
        Bs(t, s.x, r.x, o.x, a.x),
        Bs(t, s.y, r.y, o.y, a.y),
        Bs(t, s.z, r.z, o.z, a.z),
      ),
      n
    );
  }
  copy(t) {
    return (
      super.copy(t),
      this.v0.copy(t.v0),
      this.v1.copy(t.v1),
      this.v2.copy(t.v2),
      this.v3.copy(t.v3),
      this
    );
  }
  toJSON() {
    const t = super.toJSON();
    return (
      (t.v0 = this.v0.toArray()),
      (t.v1 = this.v1.toArray()),
      (t.v2 = this.v2.toArray()),
      (t.v3 = this.v3.toArray()),
      t
    );
  }
  fromJSON(t) {
    return (
      super.fromJSON(t),
      this.v0.fromArray(t.v0),
      this.v1.fromArray(t.v1),
      this.v2.fromArray(t.v2),
      this.v3.fromArray(t.v3),
      this
    );
  }
}
class yh extends Dn {
  constructor(t = new At(), e = new At()) {
    (super(),
      (this.isLineCurve = !0),
      (this.type = "LineCurve"),
      (this.v1 = t),
      (this.v2 = e));
  }
  getPoint(t, e = new At()) {
    const n = e;
    return (
      t === 1
        ? n.copy(this.v2)
        : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)),
      n
    );
  }
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new At()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return (super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this);
  }
  toJSON() {
    const t = super.toJSON();
    return ((t.v1 = this.v1.toArray()), (t.v2 = this.v2.toArray()), t);
  }
  fromJSON(t) {
    return (
      super.fromJSON(t),
      this.v1.fromArray(t.v1),
      this.v2.fromArray(t.v2),
      this
    );
  }
}
class Nd extends Dn {
  constructor(t = new L(), e = new L()) {
    (super(),
      (this.isLineCurve3 = !0),
      (this.type = "LineCurve3"),
      (this.v1 = t),
      (this.v2 = e));
  }
  getPoint(t, e = new L()) {
    const n = e;
    return (
      t === 1
        ? n.copy(this.v2)
        : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)),
      n
    );
  }
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new L()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return (super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this);
  }
  toJSON() {
    const t = super.toJSON();
    return ((t.v1 = this.v1.toArray()), (t.v2 = this.v2.toArray()), t);
  }
  fromJSON(t) {
    return (
      super.fromJSON(t),
      this.v1.fromArray(t.v1),
      this.v2.fromArray(t.v2),
      this
    );
  }
}
class Eh extends Dn {
  constructor(t = new At(), e = new At(), n = new At()) {
    (super(),
      (this.isQuadraticBezierCurve = !0),
      (this.type = "QuadraticBezierCurve"),
      (this.v0 = t),
      (this.v1 = e),
      (this.v2 = n));
  }
  getPoint(t, e = new At()) {
    const n = e,
      s = this.v0,
      r = this.v1,
      o = this.v2;
    return (n.set(Os(t, s.x, r.x, o.x), Os(t, s.y, r.y, o.y)), n);
  }
  copy(t) {
    return (
      super.copy(t),
      this.v0.copy(t.v0),
      this.v1.copy(t.v1),
      this.v2.copy(t.v2),
      this
    );
  }
  toJSON() {
    const t = super.toJSON();
    return (
      (t.v0 = this.v0.toArray()),
      (t.v1 = this.v1.toArray()),
      (t.v2 = this.v2.toArray()),
      t
    );
  }
  fromJSON(t) {
    return (
      super.fromJSON(t),
      this.v0.fromArray(t.v0),
      this.v1.fromArray(t.v1),
      this.v2.fromArray(t.v2),
      this
    );
  }
}
class wh extends Dn {
  constructor(t = new L(), e = new L(), n = new L()) {
    (super(),
      (this.isQuadraticBezierCurve3 = !0),
      (this.type = "QuadraticBezierCurve3"),
      (this.v0 = t),
      (this.v1 = e),
      (this.v2 = n));
  }
  getPoint(t, e = new L()) {
    const n = e,
      s = this.v0,
      r = this.v1,
      o = this.v2;
    return (
      n.set(Os(t, s.x, r.x, o.x), Os(t, s.y, r.y, o.y), Os(t, s.z, r.z, o.z)),
      n
    );
  }
  copy(t) {
    return (
      super.copy(t),
      this.v0.copy(t.v0),
      this.v1.copy(t.v1),
      this.v2.copy(t.v2),
      this
    );
  }
  toJSON() {
    const t = super.toJSON();
    return (
      (t.v0 = this.v0.toArray()),
      (t.v1 = this.v1.toArray()),
      (t.v2 = this.v2.toArray()),
      t
    );
  }
  fromJSON(t) {
    return (
      super.fromJSON(t),
      this.v0.fromArray(t.v0),
      this.v1.fromArray(t.v1),
      this.v2.fromArray(t.v2),
      this
    );
  }
}
class bh extends Dn {
  constructor(t = []) {
    (super(),
      (this.isSplineCurve = !0),
      (this.type = "SplineCurve"),
      (this.points = t));
  }
  getPoint(t, e = new At()) {
    const n = e,
      s = this.points,
      r = (s.length - 1) * t,
      o = Math.floor(r),
      a = r - o,
      l = s[o === 0 ? o : o - 1],
      c = s[o],
      h = s[o > s.length - 2 ? s.length - 1 : o + 1],
      u = s[o > s.length - 3 ? s.length - 1 : o + 2];
    return (n.set(Xl(a, l.x, c.x, h.x, u.x), Xl(a, l.y, c.y, h.y, u.y)), n);
  }
  copy(t) {
    (super.copy(t), (this.points = []));
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(s.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      const s = this.points[e];
      t.points.push(s.toArray());
    }
    return t;
  }
  fromJSON(t) {
    (super.fromJSON(t), (this.points = []));
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(new At().fromArray(s));
    }
    return this;
  }
}
var qr = Object.freeze({
  __proto__: null,
  ArcCurve: bd,
  CatmullRomCurve3: Fs,
  CubicBezierCurve: Sh,
  CubicBezierCurve3: Id,
  EllipseCurve: il,
  LineCurve: yh,
  LineCurve3: Nd,
  QuadraticBezierCurve: Eh,
  QuadraticBezierCurve3: wh,
  SplineCurve: bh,
});
class Ud extends Dn {
  constructor() {
    (super(),
      (this.type = "CurvePath"),
      (this.curves = []),
      (this.autoClose = !1));
  }
  add(t) {
    this.curves.push(t);
  }
  closePath() {
    const t = this.curves[0].getPoint(0),
      e = this.curves[this.curves.length - 1].getPoint(1);
    if (!t.equals(e)) {
      const n = t.isVector2 === !0 ? "LineCurve" : "LineCurve3";
      this.curves.push(new qr[n](e, t));
    }
    return this;
  }
  getPoint(t, e) {
    const n = t * this.getLength(),
      s = this.getCurveLengths();
    let r = 0;
    for (; r < s.length;) {
      if (s[r] >= n) {
        const o = s[r] - n,
          a = this.curves[r],
          l = a.getLength(),
          c = l === 0 ? 0 : 1 - o / l;
        return a.getPointAt(c, e);
      }
      r++;
    }
    return null;
  }
  getLength() {
    const t = this.getCurveLengths();
    return t[t.length - 1];
  }
  updateArcLengths() {
    ((this.needsUpdate = !0),
      (this.cacheLengths = null),
      this.getCurveLengths());
  }
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length)
      return this.cacheLengths;
    const t = [];
    let e = 0;
    for (let n = 0, s = this.curves.length; n < s; n++)
      ((e += this.curves[n].getLength()), t.push(e));
    return ((this.cacheLengths = t), t);
  }
  getSpacedPoints(t = 40) {
    const e = [];
    for (let n = 0; n <= t; n++) e.push(this.getPoint(n / t));
    return (this.autoClose && e.push(e[0]), e);
  }
  getPoints(t = 12) {
    const e = [];
    let n;
    for (let s = 0, r = this.curves; s < r.length; s++) {
      const o = r[s],
        a = o.isEllipseCurve
          ? t * 2
          : o.isLineCurve || o.isLineCurve3
            ? 1
            : o.isSplineCurve
              ? t * o.points.length
              : t,
        l = o.getPoints(a);
      for (let c = 0; c < l.length; c++) {
        const h = l[c];
        (n && n.equals(h)) || (e.push(h), (n = h));
      }
    }
    return (
      this.autoClose &&
        e.length > 1 &&
        !e[e.length - 1].equals(e[0]) &&
        e.push(e[0]),
      e
    );
  }
  copy(t) {
    (super.copy(t), (this.curves = []));
    for (let e = 0, n = t.curves.length; e < n; e++) {
      const s = t.curves[e];
      this.curves.push(s.clone());
    }
    return ((this.autoClose = t.autoClose), this);
  }
  toJSON() {
    const t = super.toJSON();
    ((t.autoClose = this.autoClose), (t.curves = []));
    for (let e = 0, n = this.curves.length; e < n; e++) {
      const s = this.curves[e];
      t.curves.push(s.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    (super.fromJSON(t), (this.autoClose = t.autoClose), (this.curves = []));
    for (let e = 0, n = t.curves.length; e < n; e++) {
      const s = t.curves[e];
      this.curves.push(new qr[s.type]().fromJSON(s));
    }
    return this;
  }
}
class ql extends Ud {
  constructor(t) {
    (super(),
      (this.type = "Path"),
      (this.currentPoint = new At()),
      t && this.setFromPoints(t));
  }
  setFromPoints(t) {
    this.moveTo(t[0].x, t[0].y);
    for (let e = 1, n = t.length; e < n; e++) this.lineTo(t[e].x, t[e].y);
    return this;
  }
  moveTo(t, e) {
    return (this.currentPoint.set(t, e), this);
  }
  lineTo(t, e) {
    const n = new yh(this.currentPoint.clone(), new At(t, e));
    return (this.curves.push(n), this.currentPoint.set(t, e), this);
  }
  quadraticCurveTo(t, e, n, s) {
    const r = new Eh(this.currentPoint.clone(), new At(t, e), new At(n, s));
    return (this.curves.push(r), this.currentPoint.set(n, s), this);
  }
  bezierCurveTo(t, e, n, s, r, o) {
    const a = new Sh(
      this.currentPoint.clone(),
      new At(t, e),
      new At(n, s),
      new At(r, o),
    );
    return (this.curves.push(a), this.currentPoint.set(r, o), this);
  }
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t),
      n = new bh(e);
    return (this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this);
  }
  arc(t, e, n, s, r, o) {
    const a = this.currentPoint.x,
      l = this.currentPoint.y;
    return (this.absarc(t + a, e + l, n, s, r, o), this);
  }
  absarc(t, e, n, s, r, o) {
    return (this.absellipse(t, e, n, n, s, r, o), this);
  }
  ellipse(t, e, n, s, r, o, a, l) {
    const c = this.currentPoint.x,
      h = this.currentPoint.y;
    return (this.absellipse(t + c, e + h, n, s, r, o, a, l), this);
  }
  absellipse(t, e, n, s, r, o, a, l) {
    const c = new il(t, e, n, s, r, o, a, l);
    if (this.curves.length > 0) {
      const u = c.getPoint(0);
      u.equals(this.currentPoint) || this.lineTo(u.x, u.y);
    }
    this.curves.push(c);
    const h = c.getPoint(1);
    return (this.currentPoint.copy(h), this);
  }
  copy(t) {
    return (super.copy(t), this.currentPoint.copy(t.currentPoint), this);
  }
  toJSON() {
    const t = super.toJSON();
    return ((t.currentPoint = this.currentPoint.toArray()), t);
  }
  fromJSON(t) {
    return (
      super.fromJSON(t),
      this.currentPoint.fromArray(t.currentPoint),
      this
    );
  }
}
class rl extends Ee {
  constructor(
    t = [new At(0, -0.5), new At(0.5, 0), new At(0, 0.5)],
    e = 12,
    n = 0,
    s = Math.PI * 2,
  ) {
    (super(),
      (this.type = "LatheGeometry"),
      (this.parameters = { points: t, segments: e, phiStart: n, phiLength: s }),
      (e = Math.floor(e)),
      (s = de(s, 0, Math.PI * 2)));
    const r = [],
      o = [],
      a = [],
      l = [],
      c = [],
      h = 1 / e,
      u = new L(),
      d = new At(),
      p = new L(),
      g = new L(),
      v = new L();
    let m = 0,
      f = 0;
    for (let x = 0; x <= t.length - 1; x++)
      switch (x) {
        case 0:
          ((m = t[x + 1].x - t[x].x),
            (f = t[x + 1].y - t[x].y),
            (p.x = f * 1),
            (p.y = -m),
            (p.z = f * 0),
            v.copy(p),
            p.normalize(),
            l.push(p.x, p.y, p.z));
          break;
        case t.length - 1:
          l.push(v.x, v.y, v.z);
          break;
        default:
          ((m = t[x + 1].x - t[x].x),
            (f = t[x + 1].y - t[x].y),
            (p.x = f * 1),
            (p.y = -m),
            (p.z = f * 0),
            g.copy(p),
            (p.x += v.x),
            (p.y += v.y),
            (p.z += v.z),
            p.normalize(),
            l.push(p.x, p.y, p.z),
            v.copy(g));
      }
    for (let x = 0; x <= e; x++) {
      const M = n + x * h * s,
        _ = Math.sin(M),
        C = Math.cos(M);
      for (let P = 0; P <= t.length - 1; P++) {
        ((u.x = t[P].x * _),
          (u.y = t[P].y),
          (u.z = t[P].x * C),
          o.push(u.x, u.y, u.z),
          (d.x = x / e),
          (d.y = P / (t.length - 1)),
          a.push(d.x, d.y));
        const R = l[3 * P + 0] * _,
          D = l[3 * P + 1],
          y = l[3 * P + 0] * C;
        c.push(R, D, y);
      }
    }
    for (let x = 0; x < e; x++)
      for (let M = 0; M < t.length - 1; M++) {
        const _ = M + x * t.length,
          C = _,
          P = _ + t.length,
          R = _ + t.length + 1,
          D = _ + 1;
        (r.push(C, P, D), r.push(R, D, P));
      }
    (this.setIndex(r),
      this.setAttribute("position", new Qt(o, 3)),
      this.setAttribute("uv", new Qt(a, 2)),
      this.setAttribute("normal", new Qt(c, 3)));
  }
  copy(t) {
    return (
      super.copy(t),
      (this.parameters = Object.assign({}, t.parameters)),
      this
    );
  }
  static fromJSON(t) {
    return new rl(t.points, t.segments, t.phiStart, t.phiLength);
  }
}
class ol extends Ee {
  constructor(t = 1, e = 32, n = 0, s = Math.PI * 2) {
    (super(),
      (this.type = "CircleGeometry"),
      (this.parameters = {
        radius: t,
        segments: e,
        thetaStart: n,
        thetaLength: s,
      }),
      (e = Math.max(3, e)));
    const r = [],
      o = [],
      a = [],
      l = [],
      c = new L(),
      h = new At();
    (o.push(0, 0, 0), a.push(0, 0, 1), l.push(0.5, 0.5));
    for (let u = 0, d = 3; u <= e; u++, d += 3) {
      const p = n + (u / e) * s;
      ((c.x = t * Math.cos(p)),
        (c.y = t * Math.sin(p)),
        o.push(c.x, c.y, c.z),
        a.push(0, 0, 1),
        (h.x = (o[d] / t + 1) / 2),
        (h.y = (o[d + 1] / t + 1) / 2),
        l.push(h.x, h.y));
    }
    for (let u = 1; u <= e; u++) r.push(u, u + 1, 0);
    (this.setIndex(r),
      this.setAttribute("position", new Qt(o, 3)),
      this.setAttribute("normal", new Qt(a, 3)),
      this.setAttribute("uv", new Qt(l, 2)));
  }
  copy(t) {
    return (
      super.copy(t),
      (this.parameters = Object.assign({}, t.parameters)),
      this
    );
  }
  static fromJSON(t) {
    return new ol(t.radius, t.segments, t.thetaStart, t.thetaLength);
  }
}
class hn extends Ee {
  constructor(
    t = 1,
    e = 1,
    n = 1,
    s = 32,
    r = 1,
    o = !1,
    a = 0,
    l = Math.PI * 2,
  ) {
    (super(),
      (this.type = "CylinderGeometry"),
      (this.parameters = {
        radiusTop: t,
        radiusBottom: e,
        height: n,
        radialSegments: s,
        heightSegments: r,
        openEnded: o,
        thetaStart: a,
        thetaLength: l,
      }));
    const c = this;
    ((s = Math.floor(s)), (r = Math.floor(r)));
    const h = [],
      u = [],
      d = [],
      p = [];
    let g = 0;
    const v = [],
      m = n / 2;
    let f = 0;
    (x(),
      o === !1 && (t > 0 && M(!0), e > 0 && M(!1)),
      this.setIndex(h),
      this.setAttribute("position", new Qt(u, 3)),
      this.setAttribute("normal", new Qt(d, 3)),
      this.setAttribute("uv", new Qt(p, 2)));
    function x() {
      const _ = new L(),
        C = new L();
      let P = 0;
      const R = (e - t) / n;
      for (let D = 0; D <= r; D++) {
        const y = [],
          S = D / r,
          I = S * (e - t) + t;
        for (let X = 0; X <= s; X++) {
          const W = X / s,
            Z = W * l + a,
            $ = Math.sin(Z),
            U = Math.cos(Z);
          ((C.x = I * $),
            (C.y = -S * n + m),
            (C.z = I * U),
            u.push(C.x, C.y, C.z),
            _.set($, R, U).normalize(),
            d.push(_.x, _.y, _.z),
            p.push(W, 1 - S),
            y.push(g++));
        }
        v.push(y);
      }
      for (let D = 0; D < s; D++)
        for (let y = 0; y < r; y++) {
          const S = v[y][D],
            I = v[y + 1][D],
            X = v[y + 1][D + 1],
            W = v[y][D + 1];
          ((t > 0 || y !== 0) && (h.push(S, I, W), (P += 3)),
            (e > 0 || y !== r - 1) && (h.push(I, X, W), (P += 3)));
        }
      (c.addGroup(f, P, 0), (f += P));
    }
    function M(_) {
      const C = g,
        P = new At(),
        R = new L();
      let D = 0;
      const y = _ === !0 ? t : e,
        S = _ === !0 ? 1 : -1;
      for (let X = 1; X <= s; X++)
        (u.push(0, m * S, 0), d.push(0, S, 0), p.push(0.5, 0.5), g++);
      const I = g;
      for (let X = 0; X <= s; X++) {
        const Z = (X / s) * l + a,
          $ = Math.cos(Z),
          U = Math.sin(Z);
        ((R.x = y * U),
          (R.y = m * S),
          (R.z = y * $),
          u.push(R.x, R.y, R.z),
          d.push(0, S, 0),
          (P.x = $ * 0.5 + 0.5),
          (P.y = U * 0.5 * S + 0.5),
          p.push(P.x, P.y),
          g++);
      }
      for (let X = 0; X < s; X++) {
        const W = C + X,
          Z = I + X;
        (_ === !0 ? h.push(Z, Z + 1, W) : h.push(Z + 1, Z, W), (D += 3));
      }
      (c.addGroup(f, D, _ === !0 ? 1 : 2), (f += D));
    }
  }
  copy(t) {
    return (
      super.copy(t),
      (this.parameters = Object.assign({}, t.parameters)),
      this
    );
  }
  static fromJSON(t) {
    return new hn(
      t.radiusTop,
      t.radiusBottom,
      t.height,
      t.radialSegments,
      t.heightSegments,
      t.openEnded,
      t.thetaStart,
      t.thetaLength,
    );
  }
}
class Yr extends hn {
  constructor(t = 1, e = 1, n = 32, s = 1, r = !1, o = 0, a = Math.PI * 2) {
    (super(0, t, e, n, s, r, o, a),
      (this.type = "ConeGeometry"),
      (this.parameters = {
        radius: t,
        height: e,
        radialSegments: n,
        heightSegments: s,
        openEnded: r,
        thetaStart: o,
        thetaLength: a,
      }));
  }
  static fromJSON(t) {
    return new Yr(
      t.radius,
      t.height,
      t.radialSegments,
      t.heightSegments,
      t.openEnded,
      t.thetaStart,
      t.thetaLength,
    );
  }
}
class kr extends ql {
  constructor(t) {
    (super(t), (this.uuid = Ri()), (this.type = "Shape"), (this.holes = []));
  }
  getPointsHoles(t) {
    const e = [];
    for (let n = 0, s = this.holes.length; n < s; n++)
      e[n] = this.holes[n].getPoints(t);
    return e;
  }
  extractPoints(t) {
    return { shape: this.getPoints(t), holes: this.getPointsHoles(t) };
  }
  copy(t) {
    (super.copy(t), (this.holes = []));
    for (let e = 0, n = t.holes.length; e < n; e++) {
      const s = t.holes[e];
      this.holes.push(s.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    ((t.uuid = this.uuid), (t.holes = []));
    for (let e = 0, n = this.holes.length; e < n; e++) {
      const s = this.holes[e];
      t.holes.push(s.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    (super.fromJSON(t), (this.uuid = t.uuid), (this.holes = []));
    for (let e = 0, n = t.holes.length; e < n; e++) {
      const s = t.holes[e];
      this.holes.push(new ql().fromJSON(s));
    }
    return this;
  }
}
const Fd = {
  triangulate: function (i, t, e = 2) {
    const n = t && t.length,
      s = n ? t[0] * e : i.length;
    let r = Th(i, 0, s, e, !0);
    const o = [];
    if (!r || r.next === r.prev) return o;
    let a, l, c, h, u, d, p;
    if ((n && (r = Gd(i, t, r, e)), i.length > 80 * e)) {
      ((a = c = i[0]), (l = h = i[1]));
      for (let g = e; g < s; g += e)
        ((u = i[g]),
          (d = i[g + 1]),
          u < a && (a = u),
          d < l && (l = d),
          u > c && (c = u),
          d > h && (h = d));
      ((p = Math.max(c - a, h - l)), (p = p !== 0 ? 32767 / p : 0));
    }
    return (qs(r, o, e, a, l, p, 0), o);
  },
};
function Th(i, t, e, n, s) {
  let r, o;
  if (s === jd(i, t, e, n) > 0)
    for (r = t; r < e; r += n) o = Yl(r, i[r], i[r + 1], o);
  else for (r = e - n; r >= t; r -= n) o = Yl(r, i[r], i[r + 1], o);
  return (o && jr(o, o.next) && (Ks(o), (o = o.next)), o);
}
function Ci(i, t) {
  if (!i) return i;
  t || (t = i);
  let e = i,
    n;
  do
    if (
      ((n = !1), !e.steiner && (jr(e, e.next) || Be(e.prev, e, e.next) === 0))
    ) {
      if ((Ks(e), (e = t = e.prev), e === e.next)) break;
      n = !0;
    } else e = e.next;
  while (n || e !== t);
  return t;
}
function qs(i, t, e, n, s, r, o) {
  if (!i) return;
  !o && r && qd(i, n, s, r);
  let a = i,
    l,
    c;
  for (; i.prev !== i.next;) {
    if (((l = i.prev), (c = i.next), r ? Bd(i, n, s, r) : Od(i))) {
      (t.push((l.i / e) | 0),
        t.push((i.i / e) | 0),
        t.push((c.i / e) | 0),
        Ks(i),
        (i = c.next),
        (a = c.next));
      continue;
    }
    if (((i = c), i === a)) {
      o
        ? o === 1
          ? ((i = zd(Ci(i), t, e)), qs(i, t, e, n, s, r, 2))
          : o === 2 && kd(i, t, e, n, s, r)
        : qs(Ci(i), t, e, n, s, r, 1);
      break;
    }
  }
}
function Od(i) {
  const t = i.prev,
    e = i,
    n = i.next;
  if (Be(t, e, n) >= 0) return !1;
  const s = t.x,
    r = e.x,
    o = n.x,
    a = t.y,
    l = e.y,
    c = n.y,
    h = s < r ? (s < o ? s : o) : r < o ? r : o,
    u = a < l ? (a < c ? a : c) : l < c ? l : c,
    d = s > r ? (s > o ? s : o) : r > o ? r : o,
    p = a > l ? (a > c ? a : c) : l > c ? l : c;
  let g = n.next;
  for (; g !== t;) {
    if (
      g.x >= h &&
      g.x <= d &&
      g.y >= u &&
      g.y <= p &&
      rs(s, a, r, l, o, c, g.x, g.y) &&
      Be(g.prev, g, g.next) >= 0
    )
      return !1;
    g = g.next;
  }
  return !0;
}
function Bd(i, t, e, n) {
  const s = i.prev,
    r = i,
    o = i.next;
  if (Be(s, r, o) >= 0) return !1;
  const a = s.x,
    l = r.x,
    c = o.x,
    h = s.y,
    u = r.y,
    d = o.y,
    p = a < l ? (a < c ? a : c) : l < c ? l : c,
    g = h < u ? (h < d ? h : d) : u < d ? u : d,
    v = a > l ? (a > c ? a : c) : l > c ? l : c,
    m = h > u ? (h > d ? h : d) : u > d ? u : d,
    f = ka(p, g, t, e, n),
    x = ka(v, m, t, e, n);
  let M = i.prevZ,
    _ = i.nextZ;
  for (; M && M.z >= f && _ && _.z <= x;) {
    if (
      (M.x >= p &&
        M.x <= v &&
        M.y >= g &&
        M.y <= m &&
        M !== s &&
        M !== o &&
        rs(a, h, l, u, c, d, M.x, M.y) &&
        Be(M.prev, M, M.next) >= 0) ||
      ((M = M.prevZ),
      _.x >= p &&
        _.x <= v &&
        _.y >= g &&
        _.y <= m &&
        _ !== s &&
        _ !== o &&
        rs(a, h, l, u, c, d, _.x, _.y) &&
        Be(_.prev, _, _.next) >= 0)
    )
      return !1;
    _ = _.nextZ;
  }
  for (; M && M.z >= f;) {
    if (
      M.x >= p &&
      M.x <= v &&
      M.y >= g &&
      M.y <= m &&
      M !== s &&
      M !== o &&
      rs(a, h, l, u, c, d, M.x, M.y) &&
      Be(M.prev, M, M.next) >= 0
    )
      return !1;
    M = M.prevZ;
  }
  for (; _ && _.z <= x;) {
    if (
      _.x >= p &&
      _.x <= v &&
      _.y >= g &&
      _.y <= m &&
      _ !== s &&
      _ !== o &&
      rs(a, h, l, u, c, d, _.x, _.y) &&
      Be(_.prev, _, _.next) >= 0
    )
      return !1;
    _ = _.nextZ;
  }
  return !0;
}
function zd(i, t, e) {
  let n = i;
  do {
    const s = n.prev,
      r = n.next.next;
    (!jr(s, r) &&
      Ah(s, n, n.next, r) &&
      Ys(s, r) &&
      Ys(r, s) &&
      (t.push((s.i / e) | 0),
      t.push((n.i / e) | 0),
      t.push((r.i / e) | 0),
      Ks(n),
      Ks(n.next),
      (n = i = r)),
      (n = n.next));
  } while (n !== i);
  return Ci(n);
}
function kd(i, t, e, n, s, r) {
  let o = i;
  do {
    let a = o.next.next;
    for (; a !== o.prev;) {
      if (o.i !== a.i && $d(o, a)) {
        let l = Ch(o, a);
        ((o = Ci(o, o.next)),
          (l = Ci(l, l.next)),
          qs(o, t, e, n, s, r, 0),
          qs(l, t, e, n, s, r, 0));
        return;
      }
      a = a.next;
    }
    o = o.next;
  } while (o !== i);
}
function Gd(i, t, e, n) {
  const s = [];
  let r, o, a, l, c;
  for (r = 0, o = t.length; r < o; r++)
    ((a = t[r] * n),
      (l = r < o - 1 ? t[r + 1] * n : i.length),
      (c = Th(i, a, l, n, !1)),
      c === c.next && (c.steiner = !0),
      s.push(Kd(c)));
  for (s.sort(Hd), r = 0; r < s.length; r++) e = Vd(s[r], e);
  return e;
}
function Hd(i, t) {
  return i.x - t.x;
}
function Vd(i, t) {
  const e = Wd(i, t);
  if (!e) return t;
  const n = Ch(e, i);
  return (Ci(n, n.next), Ci(e, e.next));
}
function Wd(i, t) {
  let e = t,
    n = -1 / 0,
    s;
  const r = i.x,
    o = i.y;
  do {
    if (o <= e.y && o >= e.next.y && e.next.y !== e.y) {
      const d = e.x + ((o - e.y) * (e.next.x - e.x)) / (e.next.y - e.y);
      if (
        d <= r &&
        d > n &&
        ((n = d), (s = e.x < e.next.x ? e : e.next), d === r)
      )
        return s;
    }
    e = e.next;
  } while (e !== t);
  if (!s) return null;
  const a = s,
    l = s.x,
    c = s.y;
  let h = 1 / 0,
    u;
  e = s;
  do
    (r >= e.x &&
      e.x >= l &&
      r !== e.x &&
      rs(o < c ? r : n, o, l, c, o < c ? n : r, o, e.x, e.y) &&
      ((u = Math.abs(o - e.y) / (r - e.x)),
      Ys(e, i) &&
        (u < h || (u === h && (e.x > s.x || (e.x === s.x && Xd(s, e))))) &&
        ((s = e), (h = u))),
      (e = e.next));
  while (e !== a);
  return s;
}
function Xd(i, t) {
  return Be(i.prev, i, t.prev) < 0 && Be(t.next, i, i.next) < 0;
}
function qd(i, t, e, n) {
  let s = i;
  do
    (s.z === 0 && (s.z = ka(s.x, s.y, t, e, n)),
      (s.prevZ = s.prev),
      (s.nextZ = s.next),
      (s = s.next));
  while (s !== i);
  ((s.prevZ.nextZ = null), (s.prevZ = null), Yd(s));
}
function Yd(i) {
  let t,
    e,
    n,
    s,
    r,
    o,
    a,
    l,
    c = 1;
  do {
    for (e = i, i = null, r = null, o = 0; e;) {
      for (o++, n = e, a = 0, t = 0; t < c && (a++, (n = n.nextZ), !!n); t++);
      for (l = c; a > 0 || (l > 0 && n);)
        (a !== 0 && (l === 0 || !n || e.z <= n.z)
          ? ((s = e), (e = e.nextZ), a--)
          : ((s = n), (n = n.nextZ), l--),
          r ? (r.nextZ = s) : (i = s),
          (s.prevZ = r),
          (r = s));
      e = n;
    }
    ((r.nextZ = null), (c *= 2));
  } while (o > 1);
  return i;
}
function ka(i, t, e, n, s) {
  return (
    (i = ((i - e) * s) | 0),
    (t = ((t - n) * s) | 0),
    (i = (i | (i << 8)) & 16711935),
    (i = (i | (i << 4)) & 252645135),
    (i = (i | (i << 2)) & 858993459),
    (i = (i | (i << 1)) & 1431655765),
    (t = (t | (t << 8)) & 16711935),
    (t = (t | (t << 4)) & 252645135),
    (t = (t | (t << 2)) & 858993459),
    (t = (t | (t << 1)) & 1431655765),
    i | (t << 1)
  );
}
function Kd(i) {
  let t = i,
    e = i;
  do ((t.x < e.x || (t.x === e.x && t.y < e.y)) && (e = t), (t = t.next));
  while (t !== i);
  return e;
}
function rs(i, t, e, n, s, r, o, a) {
  return (
    (s - o) * (t - a) >= (i - o) * (r - a) &&
    (i - o) * (n - a) >= (e - o) * (t - a) &&
    (e - o) * (r - a) >= (s - o) * (n - a)
  );
}
function $d(i, t) {
  return (
    i.next.i !== t.i &&
    i.prev.i !== t.i &&
    !Zd(i, t) &&
    ((Ys(i, t) &&
      Ys(t, i) &&
      Jd(i, t) &&
      (Be(i.prev, i, t.prev) || Be(i, t.prev, t))) ||
      (jr(i, t) && Be(i.prev, i, i.next) > 0 && Be(t.prev, t, t.next) > 0))
  );
}
function Be(i, t, e) {
  return (t.y - i.y) * (e.x - t.x) - (t.x - i.x) * (e.y - t.y);
}
function jr(i, t) {
  return i.x === t.x && i.y === t.y;
}
function Ah(i, t, e, n) {
  const s = Ar(Be(i, t, e)),
    r = Ar(Be(i, t, n)),
    o = Ar(Be(e, n, i)),
    a = Ar(Be(e, n, t));
  return !!(
    (s !== r && o !== a) ||
    (s === 0 && Tr(i, e, t)) ||
    (r === 0 && Tr(i, n, t)) ||
    (o === 0 && Tr(e, i, n)) ||
    (a === 0 && Tr(e, t, n))
  );
}
function Tr(i, t, e) {
  return (
    t.x <= Math.max(i.x, e.x) &&
    t.x >= Math.min(i.x, e.x) &&
    t.y <= Math.max(i.y, e.y) &&
    t.y >= Math.min(i.y, e.y)
  );
}
function Ar(i) {
  return i > 0 ? 1 : i < 0 ? -1 : 0;
}
function Zd(i, t) {
  let e = i;
  do {
    if (
      e.i !== i.i &&
      e.next.i !== i.i &&
      e.i !== t.i &&
      e.next.i !== t.i &&
      Ah(e, e.next, i, t)
    )
      return !0;
    e = e.next;
  } while (e !== i);
  return !1;
}
function Ys(i, t) {
  return Be(i.prev, i, i.next) < 0
    ? Be(i, t, i.next) >= 0 && Be(i, i.prev, t) >= 0
    : Be(i, t, i.prev) < 0 || Be(i, i.next, t) < 0;
}
function Jd(i, t) {
  let e = i,
    n = !1;
  const s = (i.x + t.x) / 2,
    r = (i.y + t.y) / 2;
  do
    (e.y > r != e.next.y > r &&
      e.next.y !== e.y &&
      s < ((e.next.x - e.x) * (r - e.y)) / (e.next.y - e.y) + e.x &&
      (n = !n),
      (e = e.next));
  while (e !== i);
  return n;
}
function Ch(i, t) {
  const e = new Ga(i.i, i.x, i.y),
    n = new Ga(t.i, t.x, t.y),
    s = i.next,
    r = t.prev;
  return (
    (i.next = t),
    (t.prev = i),
    (e.next = s),
    (s.prev = e),
    (n.next = e),
    (e.prev = n),
    (r.next = n),
    (n.prev = r),
    n
  );
}
function Yl(i, t, e, n) {
  const s = new Ga(i, t, e);
  return (
    n
      ? ((s.next = n.next), (s.prev = n), (n.next.prev = s), (n.next = s))
      : ((s.prev = s), (s.next = s)),
    s
  );
}
function Ks(i) {
  ((i.next.prev = i.prev),
    (i.prev.next = i.next),
    i.prevZ && (i.prevZ.nextZ = i.nextZ),
    i.nextZ && (i.nextZ.prevZ = i.prevZ));
}
function Ga(i, t, e) {
  ((this.i = i),
    (this.x = t),
    (this.y = e),
    (this.prev = null),
    (this.next = null),
    (this.z = 0),
    (this.prevZ = null),
    (this.nextZ = null),
    (this.steiner = !1));
}
function jd(i, t, e, n) {
  let s = 0;
  for (let r = t, o = e - n; r < e; r += n)
    ((s += (i[o] - i[r]) * (i[r + 1] + i[o + 1])), (o = r));
  return s;
}
class zs {
  static area(t) {
    const e = t.length;
    let n = 0;
    for (let s = e - 1, r = 0; r < e; s = r++)
      n += t[s].x * t[r].y - t[r].x * t[s].y;
    return n * 0.5;
  }
  static isClockWise(t) {
    return zs.area(t) < 0;
  }
  static triangulateShape(t, e) {
    const n = [],
      s = [],
      r = [];
    (Kl(t), $l(n, t));
    let o = t.length;
    e.forEach(Kl);
    for (let l = 0; l < e.length; l++)
      (s.push(o), (o += e[l].length), $l(n, e[l]));
    const a = Fd.triangulate(n, s);
    for (let l = 0; l < a.length; l += 3) r.push(a.slice(l, l + 3));
    return r;
  }
}
function Kl(i) {
  const t = i.length;
  t > 2 && i[t - 1].equals(i[0]) && i.pop();
}
function $l(i, t) {
  for (let e = 0; e < t.length; e++) (i.push(t[e].x), i.push(t[e].y));
}
class ks extends Ee {
  constructor(
    t = new kr([
      new At(0.5, 0.5),
      new At(-0.5, 0.5),
      new At(-0.5, -0.5),
      new At(0.5, -0.5),
    ]),
    e = {},
  ) {
    (super(),
      (this.type = "ExtrudeGeometry"),
      (this.parameters = { shapes: t, options: e }),
      (t = Array.isArray(t) ? t : [t]));
    const n = this,
      s = [],
      r = [];
    for (let a = 0, l = t.length; a < l; a++) {
      const c = t[a];
      o(c);
    }
    (this.setAttribute("position", new Qt(s, 3)),
      this.setAttribute("uv", new Qt(r, 2)),
      this.computeVertexNormals());
    function o(a) {
      const l = [],
        c = e.curveSegments !== void 0 ? e.curveSegments : 12,
        h = e.steps !== void 0 ? e.steps : 1,
        u = e.depth !== void 0 ? e.depth : 1;
      let d = e.bevelEnabled !== void 0 ? e.bevelEnabled : !0,
        p = e.bevelThickness !== void 0 ? e.bevelThickness : 0.2,
        g = e.bevelSize !== void 0 ? e.bevelSize : p - 0.1,
        v = e.bevelOffset !== void 0 ? e.bevelOffset : 0,
        m = e.bevelSegments !== void 0 ? e.bevelSegments : 3;
      const f = e.extrudePath,
        x = e.UVGenerator !== void 0 ? e.UVGenerator : Qd;
      let M,
        _ = !1,
        C,
        P,
        R,
        D;
      (f &&
        ((M = f.getSpacedPoints(h)),
        (_ = !0),
        (d = !1),
        (C = f.computeFrenetFrames(h, !1)),
        (P = new L()),
        (R = new L()),
        (D = new L())),
        d || ((m = 0), (p = 0), (g = 0), (v = 0)));
      const y = a.extractPoints(c);
      let S = y.shape;
      const I = y.holes;
      if (!zs.isClockWise(S)) {
        S = S.reverse();
        for (let et = 0, rt = I.length; et < rt; et++) {
          const b = I[et];
          zs.isClockWise(b) && (I[et] = b.reverse());
        }
      }
      const W = zs.triangulateShape(S, I),
        Z = S;
      for (let et = 0, rt = I.length; et < rt; et++) {
        const b = I[et];
        S = S.concat(b);
      }
      function $(et, rt, b) {
        return (
          rt || console.error("THREE.ExtrudeGeometry: vec does not exist"),
          et.clone().addScaledVector(rt, b)
        );
      }
      const U = S.length,
        K = W.length;
      function G(et, rt, b) {
        let wt, lt, Et;
        const dt = et.x - rt.x,
          Gt = et.y - rt.y,
          St = b.x - et.x,
          A = b.y - et.y,
          E = dt * dt + Gt * Gt,
          k = dt * A - Gt * St;
        if (Math.abs(k) > Number.EPSILON) {
          const it = Math.sqrt(E),
            at = Math.sqrt(St * St + A * A),
            ot = rt.x - Gt / it,
            Wt = rt.y + dt / it,
            Pt = b.x - A / at,
            Bt = b.y + St / at,
            re = ((Pt - ot) * A - (Bt - Wt) * St) / (dt * A - Gt * St);
          ((wt = ot + dt * re - et.x), (lt = Wt + Gt * re - et.y));
          const gt = wt * wt + lt * lt;
          if (gt <= 2) return new At(wt, lt);
          Et = Math.sqrt(gt / 2);
        } else {
          let it = !1;
          (dt > Number.EPSILON
            ? St > Number.EPSILON && (it = !0)
            : dt < -Number.EPSILON
              ? St < -Number.EPSILON && (it = !0)
              : Math.sign(Gt) === Math.sign(A) && (it = !0),
            it
              ? ((wt = -Gt), (lt = dt), (Et = Math.sqrt(E)))
              : ((wt = dt), (lt = Gt), (Et = Math.sqrt(E / 2))));
        }
        return new At(wt / Et, lt / Et);
      }
      const ct = [];
      for (
        let et = 0, rt = Z.length, b = rt - 1, wt = et + 1;
        et < rt;
        et++, b++, wt++
      )
        (b === rt && (b = 0),
          wt === rt && (wt = 0),
          (ct[et] = G(Z[et], Z[b], Z[wt])));
      const mt = [];
      let vt,
        Ct = ct.concat();
      for (let et = 0, rt = I.length; et < rt; et++) {
        const b = I[et];
        vt = [];
        for (
          let wt = 0, lt = b.length, Et = lt - 1, dt = wt + 1;
          wt < lt;
          wt++, Et++, dt++
        )
          (Et === lt && (Et = 0),
            dt === lt && (dt = 0),
            (vt[wt] = G(b[wt], b[Et], b[dt])));
        (mt.push(vt), (Ct = Ct.concat(vt)));
      }
      for (let et = 0; et < m; et++) {
        const rt = et / m,
          b = p * Math.cos((rt * Math.PI) / 2),
          wt = g * Math.sin((rt * Math.PI) / 2) + v;
        for (let lt = 0, Et = Z.length; lt < Et; lt++) {
          const dt = $(Z[lt], ct[lt], wt);
          ut(dt.x, dt.y, -b);
        }
        for (let lt = 0, Et = I.length; lt < Et; lt++) {
          const dt = I[lt];
          vt = mt[lt];
          for (let Gt = 0, St = dt.length; Gt < St; Gt++) {
            const A = $(dt[Gt], vt[Gt], wt);
            ut(A.x, A.y, -b);
          }
        }
      }
      const kt = g + v;
      for (let et = 0; et < U; et++) {
        const rt = d ? $(S[et], Ct[et], kt) : S[et];
        _
          ? (R.copy(C.normals[0]).multiplyScalar(rt.x),
            P.copy(C.binormals[0]).multiplyScalar(rt.y),
            D.copy(M[0]).add(R).add(P),
            ut(D.x, D.y, D.z))
          : ut(rt.x, rt.y, 0);
      }
      for (let et = 1; et <= h; et++)
        for (let rt = 0; rt < U; rt++) {
          const b = d ? $(S[rt], Ct[rt], kt) : S[rt];
          _
            ? (R.copy(C.normals[et]).multiplyScalar(b.x),
              P.copy(C.binormals[et]).multiplyScalar(b.y),
              D.copy(M[et]).add(R).add(P),
              ut(D.x, D.y, D.z))
            : ut(b.x, b.y, (u / h) * et);
        }
      for (let et = m - 1; et >= 0; et--) {
        const rt = et / m,
          b = p * Math.cos((rt * Math.PI) / 2),
          wt = g * Math.sin((rt * Math.PI) / 2) + v;
        for (let lt = 0, Et = Z.length; lt < Et; lt++) {
          const dt = $(Z[lt], ct[lt], wt);
          ut(dt.x, dt.y, u + b);
        }
        for (let lt = 0, Et = I.length; lt < Et; lt++) {
          const dt = I[lt];
          vt = mt[lt];
          for (let Gt = 0, St = dt.length; Gt < St; Gt++) {
            const A = $(dt[Gt], vt[Gt], wt);
            _ ? ut(A.x, A.y + M[h - 1].y, M[h - 1].x + b) : ut(A.x, A.y, u + b);
          }
        }
      }
      (J(), ft());
      function J() {
        const et = s.length / 3;
        if (d) {
          let rt = 0,
            b = U * rt;
          for (let wt = 0; wt < K; wt++) {
            const lt = W[wt];
            Lt(lt[2] + b, lt[1] + b, lt[0] + b);
          }
          ((rt = h + m * 2), (b = U * rt));
          for (let wt = 0; wt < K; wt++) {
            const lt = W[wt];
            Lt(lt[0] + b, lt[1] + b, lt[2] + b);
          }
        } else {
          for (let rt = 0; rt < K; rt++) {
            const b = W[rt];
            Lt(b[2], b[1], b[0]);
          }
          for (let rt = 0; rt < K; rt++) {
            const b = W[rt];
            Lt(b[0] + U * h, b[1] + U * h, b[2] + U * h);
          }
        }
        n.addGroup(et, s.length / 3 - et, 0);
      }
      function ft() {
        const et = s.length / 3;
        let rt = 0;
        (xt(Z, rt), (rt += Z.length));
        for (let b = 0, wt = I.length; b < wt; b++) {
          const lt = I[b];
          (xt(lt, rt), (rt += lt.length));
        }
        n.addGroup(et, s.length / 3 - et, 1);
      }
      function xt(et, rt) {
        let b = et.length;
        for (; --b >= 0;) {
          const wt = b;
          let lt = b - 1;
          lt < 0 && (lt = et.length - 1);
          for (let Et = 0, dt = h + m * 2; Et < dt; Et++) {
            const Gt = U * Et,
              St = U * (Et + 1),
              A = rt + wt + Gt,
              E = rt + lt + Gt,
              k = rt + lt + St,
              it = rt + wt + St;
            Rt(A, E, k, it);
          }
        }
      }
      function ut(et, rt, b) {
        (l.push(et), l.push(rt), l.push(b));
      }
      function Lt(et, rt, b) {
        (_t(et), _t(rt), _t(b));
        const wt = s.length / 3,
          lt = x.generateTopUV(n, s, wt - 3, wt - 2, wt - 1);
        (Vt(lt[0]), Vt(lt[1]), Vt(lt[2]));
      }
      function Rt(et, rt, b, wt) {
        (_t(et), _t(rt), _t(wt), _t(rt), _t(b), _t(wt));
        const lt = s.length / 3,
          Et = x.generateSideWallUV(n, s, lt - 6, lt - 3, lt - 2, lt - 1);
        (Vt(Et[0]), Vt(Et[1]), Vt(Et[3]), Vt(Et[1]), Vt(Et[2]), Vt(Et[3]));
      }
      function _t(et) {
        (s.push(l[et * 3 + 0]), s.push(l[et * 3 + 1]), s.push(l[et * 3 + 2]));
      }
      function Vt(et) {
        (r.push(et.x), r.push(et.y));
      }
    }
  }
  copy(t) {
    return (
      super.copy(t),
      (this.parameters = Object.assign({}, t.parameters)),
      this
    );
  }
  toJSON() {
    const t = super.toJSON(),
      e = this.parameters.shapes,
      n = this.parameters.options;
    return tf(e, n, t);
  }
  static fromJSON(t, e) {
    const n = [];
    for (let r = 0, o = t.shapes.length; r < o; r++) {
      const a = e[t.shapes[r]];
      n.push(a);
    }
    const s = t.options.extrudePath;
    return (
      s !== void 0 && (t.options.extrudePath = new qr[s.type]().fromJSON(s)),
      new ks(n, t.options)
    );
  }
}
const Qd = {
  generateTopUV: function (i, t, e, n, s) {
    const r = t[e * 3],
      o = t[e * 3 + 1],
      a = t[n * 3],
      l = t[n * 3 + 1],
      c = t[s * 3],
      h = t[s * 3 + 1];
    return [new At(r, o), new At(a, l), new At(c, h)];
  },
  generateSideWallUV: function (i, t, e, n, s, r) {
    const o = t[e * 3],
      a = t[e * 3 + 1],
      l = t[e * 3 + 2],
      c = t[n * 3],
      h = t[n * 3 + 1],
      u = t[n * 3 + 2],
      d = t[s * 3],
      p = t[s * 3 + 1],
      g = t[s * 3 + 2],
      v = t[r * 3],
      m = t[r * 3 + 1],
      f = t[r * 3 + 2];
    return Math.abs(a - h) < Math.abs(o - c)
      ? [new At(o, 1 - l), new At(c, 1 - u), new At(d, 1 - g), new At(v, 1 - f)]
      : [
          new At(a, 1 - l),
          new At(h, 1 - u),
          new At(p, 1 - g),
          new At(m, 1 - f),
        ];
  },
};
function tf(i, t, e) {
  if (((e.shapes = []), Array.isArray(i)))
    for (let n = 0, s = i.length; n < s; n++) {
      const r = i[n];
      e.shapes.push(r.uuid);
    }
  else e.shapes.push(i.uuid);
  return (
    (e.options = Object.assign({}, t)),
    t.extrudePath !== void 0 &&
      (e.options.extrudePath = t.extrudePath.toJSON()),
    e
  );
}
class Je extends Ee {
  constructor(t = 1, e = 1, n = 1, s = 1) {
    (super(),
      (this.type = "PlaneGeometry"),
      (this.parameters = {
        width: t,
        height: e,
        widthSegments: n,
        heightSegments: s,
      }));
    const r = t / 2,
      o = e / 2,
      a = Math.floor(n),
      l = Math.floor(s),
      c = a + 1,
      h = l + 1,
      u = t / a,
      d = e / l,
      p = [],
      g = [],
      v = [],
      m = [];
    for (let f = 0; f < h; f++) {
      const x = f * d - o;
      for (let M = 0; M < c; M++) {
        const _ = M * u - r;
        (g.push(_, -x, 0), v.push(0, 0, 1), m.push(M / a), m.push(1 - f / l));
      }
    }
    for (let f = 0; f < l; f++)
      for (let x = 0; x < a; x++) {
        const M = x + c * f,
          _ = x + c * (f + 1),
          C = x + 1 + c * (f + 1),
          P = x + 1 + c * f;
        (p.push(M, _, P), p.push(_, C, P));
      }
    (this.setIndex(p),
      this.setAttribute("position", new Qt(g, 3)),
      this.setAttribute("normal", new Qt(v, 3)),
      this.setAttribute("uv", new Qt(m, 2)));
  }
  copy(t) {
    return (
      super.copy(t),
      (this.parameters = Object.assign({}, t.parameters)),
      this
    );
  }
  static fromJSON(t) {
    return new Je(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
class al extends Ee {
  constructor(t = 0.5, e = 1, n = 32, s = 1, r = 0, o = Math.PI * 2) {
    (super(),
      (this.type = "RingGeometry"),
      (this.parameters = {
        innerRadius: t,
        outerRadius: e,
        thetaSegments: n,
        phiSegments: s,
        thetaStart: r,
        thetaLength: o,
      }),
      (n = Math.max(3, n)),
      (s = Math.max(1, s)));
    const a = [],
      l = [],
      c = [],
      h = [];
    let u = t;
    const d = (e - t) / s,
      p = new L(),
      g = new At();
    for (let v = 0; v <= s; v++) {
      for (let m = 0; m <= n; m++) {
        const f = r + (m / n) * o;
        ((p.x = u * Math.cos(f)),
          (p.y = u * Math.sin(f)),
          l.push(p.x, p.y, p.z),
          c.push(0, 0, 1),
          (g.x = (p.x / e + 1) / 2),
          (g.y = (p.y / e + 1) / 2),
          h.push(g.x, g.y));
      }
      u += d;
    }
    for (let v = 0; v < s; v++) {
      const m = v * (n + 1);
      for (let f = 0; f < n; f++) {
        const x = f + m,
          M = x,
          _ = x + n + 1,
          C = x + n + 2,
          P = x + 1;
        (a.push(M, _, P), a.push(_, C, P));
      }
    }
    (this.setIndex(a),
      this.setAttribute("position", new Qt(l, 3)),
      this.setAttribute("normal", new Qt(c, 3)),
      this.setAttribute("uv", new Qt(h, 2)));
  }
  copy(t) {
    return (
      super.copy(t),
      (this.parameters = Object.assign({}, t.parameters)),
      this
    );
  }
  static fromJSON(t) {
    return new al(
      t.innerRadius,
      t.outerRadius,
      t.thetaSegments,
      t.phiSegments,
      t.thetaStart,
      t.thetaLength,
    );
  }
}
class bi extends Ee {
  constructor(
    t = 1,
    e = 32,
    n = 16,
    s = 0,
    r = Math.PI * 2,
    o = 0,
    a = Math.PI,
  ) {
    (super(),
      (this.type = "SphereGeometry"),
      (this.parameters = {
        radius: t,
        widthSegments: e,
        heightSegments: n,
        phiStart: s,
        phiLength: r,
        thetaStart: o,
        thetaLength: a,
      }),
      (e = Math.max(3, Math.floor(e))),
      (n = Math.max(2, Math.floor(n))));
    const l = Math.min(o + a, Math.PI);
    let c = 0;
    const h = [],
      u = new L(),
      d = new L(),
      p = [],
      g = [],
      v = [],
      m = [];
    for (let f = 0; f <= n; f++) {
      const x = [],
        M = f / n;
      let _ = 0;
      f === 0 && o === 0
        ? (_ = 0.5 / e)
        : f === n && l === Math.PI && (_ = -0.5 / e);
      for (let C = 0; C <= e; C++) {
        const P = C / e;
        ((u.x = -t * Math.cos(s + P * r) * Math.sin(o + M * a)),
          (u.y = t * Math.cos(o + M * a)),
          (u.z = t * Math.sin(s + P * r) * Math.sin(o + M * a)),
          g.push(u.x, u.y, u.z),
          d.copy(u).normalize(),
          v.push(d.x, d.y, d.z),
          m.push(P + _, 1 - M),
          x.push(c++));
      }
      h.push(x);
    }
    for (let f = 0; f < n; f++)
      for (let x = 0; x < e; x++) {
        const M = h[f][x + 1],
          _ = h[f][x],
          C = h[f + 1][x],
          P = h[f + 1][x + 1];
        ((f !== 0 || o > 0) && p.push(M, _, P),
          (f !== n - 1 || l < Math.PI) && p.push(_, C, P));
      }
    (this.setIndex(p),
      this.setAttribute("position", new Qt(g, 3)),
      this.setAttribute("normal", new Qt(v, 3)),
      this.setAttribute("uv", new Qt(m, 2)));
  }
  copy(t) {
    return (
      super.copy(t),
      (this.parameters = Object.assign({}, t.parameters)),
      this
    );
  }
  static fromJSON(t) {
    return new bi(
      t.radius,
      t.widthSegments,
      t.heightSegments,
      t.phiStart,
      t.phiLength,
      t.thetaStart,
      t.thetaLength,
    );
  }
}
class Qr extends Ee {
  constructor(t = 1, e = 0.4, n = 12, s = 48, r = Math.PI * 2) {
    (super(),
      (this.type = "TorusGeometry"),
      (this.parameters = {
        radius: t,
        tube: e,
        radialSegments: n,
        tubularSegments: s,
        arc: r,
      }),
      (n = Math.floor(n)),
      (s = Math.floor(s)));
    const o = [],
      a = [],
      l = [],
      c = [],
      h = new L(),
      u = new L(),
      d = new L();
    for (let p = 0; p <= n; p++)
      for (let g = 0; g <= s; g++) {
        const v = (g / s) * r,
          m = (p / n) * Math.PI * 2;
        ((u.x = (t + e * Math.cos(m)) * Math.cos(v)),
          (u.y = (t + e * Math.cos(m)) * Math.sin(v)),
          (u.z = e * Math.sin(m)),
          a.push(u.x, u.y, u.z),
          (h.x = t * Math.cos(v)),
          (h.y = t * Math.sin(v)),
          d.subVectors(u, h).normalize(),
          l.push(d.x, d.y, d.z),
          c.push(g / s),
          c.push(p / n));
      }
    for (let p = 1; p <= n; p++)
      for (let g = 1; g <= s; g++) {
        const v = (s + 1) * p + g - 1,
          m = (s + 1) * (p - 1) + g - 1,
          f = (s + 1) * (p - 1) + g,
          x = (s + 1) * p + g;
        (o.push(v, m, x), o.push(m, f, x));
      }
    (this.setIndex(o),
      this.setAttribute("position", new Qt(a, 3)),
      this.setAttribute("normal", new Qt(l, 3)),
      this.setAttribute("uv", new Qt(c, 2)));
  }
  copy(t) {
    return (
      super.copy(t),
      (this.parameters = Object.assign({}, t.parameters)),
      this
    );
  }
  static fromJSON(t) {
    return new Qr(t.radius, t.tube, t.radialSegments, t.tubularSegments, t.arc);
  }
}
class Gs extends Ee {
  constructor(
    t = new wh(new L(-1, -1, 0), new L(-1, 1, 0), new L(1, 1, 0)),
    e = 64,
    n = 1,
    s = 8,
    r = !1,
  ) {
    (super(),
      (this.type = "TubeGeometry"),
      (this.parameters = {
        path: t,
        tubularSegments: e,
        radius: n,
        radialSegments: s,
        closed: r,
      }));
    const o = t.computeFrenetFrames(e, r);
    ((this.tangents = o.tangents),
      (this.normals = o.normals),
      (this.binormals = o.binormals));
    const a = new L(),
      l = new L(),
      c = new At();
    let h = new L();
    const u = [],
      d = [],
      p = [],
      g = [];
    (v(),
      this.setIndex(g),
      this.setAttribute("position", new Qt(u, 3)),
      this.setAttribute("normal", new Qt(d, 3)),
      this.setAttribute("uv", new Qt(p, 2)));
    function v() {
      for (let M = 0; M < e; M++) m(M);
      (m(r === !1 ? e : 0), x(), f());
    }
    function m(M) {
      h = t.getPointAt(M / e, h);
      const _ = o.normals[M],
        C = o.binormals[M];
      for (let P = 0; P <= s; P++) {
        const R = (P / s) * Math.PI * 2,
          D = Math.sin(R),
          y = -Math.cos(R);
        ((l.x = y * _.x + D * C.x),
          (l.y = y * _.y + D * C.y),
          (l.z = y * _.z + D * C.z),
          l.normalize(),
          d.push(l.x, l.y, l.z),
          (a.x = h.x + n * l.x),
          (a.y = h.y + n * l.y),
          (a.z = h.z + n * l.z),
          u.push(a.x, a.y, a.z));
      }
    }
    function f() {
      for (let M = 1; M <= e; M++)
        for (let _ = 1; _ <= s; _++) {
          const C = (s + 1) * (M - 1) + (_ - 1),
            P = (s + 1) * M + (_ - 1),
            R = (s + 1) * M + _,
            D = (s + 1) * (M - 1) + _;
          (g.push(C, P, D), g.push(P, R, D));
        }
    }
    function x() {
      for (let M = 0; M <= e; M++)
        for (let _ = 0; _ <= s; _++)
          ((c.x = M / e), (c.y = _ / s), p.push(c.x, c.y));
    }
  }
  copy(t) {
    return (
      super.copy(t),
      (this.parameters = Object.assign({}, t.parameters)),
      this
    );
  }
  toJSON() {
    const t = super.toJSON();
    return ((t.path = this.parameters.path.toJSON()), t);
  }
  static fromJSON(t) {
    return new Gs(
      new qr[t.path.type]().fromJSON(t.path),
      t.tubularSegments,
      t.radius,
      t.radialSegments,
      t.closed,
    );
  }
}
class Yt extends Di {
  constructor(t) {
    (super(),
      (this.isMeshStandardMaterial = !0),
      (this.type = "MeshStandardMaterial"),
      (this.defines = { STANDARD: "" }),
      (this.color = new Mt(16777215)),
      (this.roughness = 1),
      (this.metalness = 0),
      (this.map = null),
      (this.lightMap = null),
      (this.lightMapIntensity = 1),
      (this.aoMap = null),
      (this.aoMapIntensity = 1),
      (this.emissive = new Mt(0)),
      (this.emissiveIntensity = 1),
      (this.emissiveMap = null),
      (this.bumpMap = null),
      (this.bumpScale = 1),
      (this.normalMap = null),
      (this.normalMapType = ah),
      (this.normalScale = new At(1, 1)),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      (this.roughnessMap = null),
      (this.metalnessMap = null),
      (this.alphaMap = null),
      (this.envMap = null),
      (this.envMapRotation = new Pn()),
      (this.envMapIntensity = 1),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      (this.wireframeLinecap = "round"),
      (this.wireframeLinejoin = "round"),
      (this.flatShading = !1),
      (this.fog = !0),
      this.setValues(t));
  }
  copy(t) {
    return (
      super.copy(t),
      (this.defines = { STANDARD: "" }),
      this.color.copy(t.color),
      (this.roughness = t.roughness),
      (this.metalness = t.metalness),
      (this.map = t.map),
      (this.lightMap = t.lightMap),
      (this.lightMapIntensity = t.lightMapIntensity),
      (this.aoMap = t.aoMap),
      (this.aoMapIntensity = t.aoMapIntensity),
      this.emissive.copy(t.emissive),
      (this.emissiveMap = t.emissiveMap),
      (this.emissiveIntensity = t.emissiveIntensity),
      (this.bumpMap = t.bumpMap),
      (this.bumpScale = t.bumpScale),
      (this.normalMap = t.normalMap),
      (this.normalMapType = t.normalMapType),
      this.normalScale.copy(t.normalScale),
      (this.displacementMap = t.displacementMap),
      (this.displacementScale = t.displacementScale),
      (this.displacementBias = t.displacementBias),
      (this.roughnessMap = t.roughnessMap),
      (this.metalnessMap = t.metalnessMap),
      (this.alphaMap = t.alphaMap),
      (this.envMap = t.envMap),
      this.envMapRotation.copy(t.envMapRotation),
      (this.envMapIntensity = t.envMapIntensity),
      (this.wireframe = t.wireframe),
      (this.wireframeLinewidth = t.wireframeLinewidth),
      (this.wireframeLinecap = t.wireframeLinecap),
      (this.wireframeLinejoin = t.wireframeLinejoin),
      (this.flatShading = t.flatShading),
      (this.fog = t.fog),
      this
    );
  }
}
class Zi extends Yt {
  constructor(t) {
    (super(),
      (this.isMeshPhysicalMaterial = !0),
      (this.defines = { STANDARD: "", PHYSICAL: "" }),
      (this.type = "MeshPhysicalMaterial"),
      (this.anisotropyRotation = 0),
      (this.anisotropyMap = null),
      (this.clearcoatMap = null),
      (this.clearcoatRoughness = 0),
      (this.clearcoatRoughnessMap = null),
      (this.clearcoatNormalScale = new At(1, 1)),
      (this.clearcoatNormalMap = null),
      (this.ior = 1.5),
      Object.defineProperty(this, "reflectivity", {
        get: function () {
          return de((2.5 * (this.ior - 1)) / (this.ior + 1), 0, 1);
        },
        set: function (e) {
          this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
        },
      }),
      (this.iridescenceMap = null),
      (this.iridescenceIOR = 1.3),
      (this.iridescenceThicknessRange = [100, 400]),
      (this.iridescenceThicknessMap = null),
      (this.sheenColor = new Mt(0)),
      (this.sheenColorMap = null),
      (this.sheenRoughness = 1),
      (this.sheenRoughnessMap = null),
      (this.transmissionMap = null),
      (this.thickness = 0),
      (this.thicknessMap = null),
      (this.attenuationDistance = 1 / 0),
      (this.attenuationColor = new Mt(1, 1, 1)),
      (this.specularIntensity = 1),
      (this.specularIntensityMap = null),
      (this.specularColor = new Mt(1, 1, 1)),
      (this.specularColorMap = null),
      (this._anisotropy = 0),
      (this._clearcoat = 0),
      (this._dispersion = 0),
      (this._iridescence = 0),
      (this._sheen = 0),
      (this._transmission = 0),
      this.setValues(t));
  }
  get anisotropy() {
    return this._anisotropy;
  }
  set anisotropy(t) {
    (this._anisotropy > 0 != t > 0 && this.version++, (this._anisotropy = t));
  }
  get clearcoat() {
    return this._clearcoat;
  }
  set clearcoat(t) {
    (this._clearcoat > 0 != t > 0 && this.version++, (this._clearcoat = t));
  }
  get iridescence() {
    return this._iridescence;
  }
  set iridescence(t) {
    (this._iridescence > 0 != t > 0 && this.version++, (this._iridescence = t));
  }
  get dispersion() {
    return this._dispersion;
  }
  set dispersion(t) {
    (this._dispersion > 0 != t > 0 && this.version++, (this._dispersion = t));
  }
  get sheen() {
    return this._sheen;
  }
  set sheen(t) {
    (this._sheen > 0 != t > 0 && this.version++, (this._sheen = t));
  }
  get transmission() {
    return this._transmission;
  }
  set transmission(t) {
    (this._transmission > 0 != t > 0 && this.version++,
      (this._transmission = t));
  }
  copy(t) {
    return (
      super.copy(t),
      (this.defines = { STANDARD: "", PHYSICAL: "" }),
      (this.anisotropy = t.anisotropy),
      (this.anisotropyRotation = t.anisotropyRotation),
      (this.anisotropyMap = t.anisotropyMap),
      (this.clearcoat = t.clearcoat),
      (this.clearcoatMap = t.clearcoatMap),
      (this.clearcoatRoughness = t.clearcoatRoughness),
      (this.clearcoatRoughnessMap = t.clearcoatRoughnessMap),
      (this.clearcoatNormalMap = t.clearcoatNormalMap),
      this.clearcoatNormalScale.copy(t.clearcoatNormalScale),
      (this.dispersion = t.dispersion),
      (this.ior = t.ior),
      (this.iridescence = t.iridescence),
      (this.iridescenceMap = t.iridescenceMap),
      (this.iridescenceIOR = t.iridescenceIOR),
      (this.iridescenceThicknessRange = [...t.iridescenceThicknessRange]),
      (this.iridescenceThicknessMap = t.iridescenceThicknessMap),
      (this.sheen = t.sheen),
      this.sheenColor.copy(t.sheenColor),
      (this.sheenColorMap = t.sheenColorMap),
      (this.sheenRoughness = t.sheenRoughness),
      (this.sheenRoughnessMap = t.sheenRoughnessMap),
      (this.transmission = t.transmission),
      (this.transmissionMap = t.transmissionMap),
      (this.thickness = t.thickness),
      (this.thicknessMap = t.thicknessMap),
      (this.attenuationDistance = t.attenuationDistance),
      this.attenuationColor.copy(t.attenuationColor),
      (this.specularIntensity = t.specularIntensity),
      (this.specularIntensityMap = t.specularIntensityMap),
      this.specularColor.copy(t.specularColor),
      (this.specularColorMap = t.specularColorMap),
      this
    );
  }
}
class ef extends Di {
  constructor(t) {
    (super(),
      (this.isMeshDepthMaterial = !0),
      (this.type = "MeshDepthMaterial"),
      (this.depthPacking = _u),
      (this.map = null),
      (this.alphaMap = null),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      (this.wireframe = !1),
      (this.wireframeLinewidth = 1),
      this.setValues(t));
  }
  copy(t) {
    return (
      super.copy(t),
      (this.depthPacking = t.depthPacking),
      (this.map = t.map),
      (this.alphaMap = t.alphaMap),
      (this.displacementMap = t.displacementMap),
      (this.displacementScale = t.displacementScale),
      (this.displacementBias = t.displacementBias),
      (this.wireframe = t.wireframe),
      (this.wireframeLinewidth = t.wireframeLinewidth),
      this
    );
  }
}
class nf extends Di {
  constructor(t) {
    (super(),
      (this.isMeshDistanceMaterial = !0),
      (this.type = "MeshDistanceMaterial"),
      (this.map = null),
      (this.alphaMap = null),
      (this.displacementMap = null),
      (this.displacementScale = 1),
      (this.displacementBias = 0),
      this.setValues(t));
  }
  copy(t) {
    return (
      super.copy(t),
      (this.map = t.map),
      (this.alphaMap = t.alphaMap),
      (this.displacementMap = t.displacementMap),
      (this.displacementScale = t.displacementScale),
      (this.displacementBias = t.displacementBias),
      this
    );
  }
}
const Zl = {
  enabled: !1,
  files: {},
  add: function (i, t) {
    this.enabled !== !1 && (this.files[i] = t);
  },
  get: function (i) {
    if (this.enabled !== !1) return this.files[i];
  },
  remove: function (i) {
    delete this.files[i];
  },
  clear: function () {
    this.files = {};
  },
};
class sf {
  constructor(t, e, n) {
    const s = this;
    let r = !1,
      o = 0,
      a = 0,
      l;
    const c = [];
    ((this.onStart = void 0),
      (this.onLoad = t),
      (this.onProgress = e),
      (this.onError = n),
      (this.itemStart = function (h) {
        (a++, r === !1 && s.onStart !== void 0 && s.onStart(h, o, a), (r = !0));
      }),
      (this.itemEnd = function (h) {
        (o++,
          s.onProgress !== void 0 && s.onProgress(h, o, a),
          o === a && ((r = !1), s.onLoad !== void 0 && s.onLoad()));
      }),
      (this.itemError = function (h) {
        s.onError !== void 0 && s.onError(h);
      }),
      (this.resolveURL = function (h) {
        return l ? l(h) : h;
      }),
      (this.setURLModifier = function (h) {
        return ((l = h), this);
      }),
      (this.addHandler = function (h, u) {
        return (c.push(h, u), this);
      }),
      (this.removeHandler = function (h) {
        const u = c.indexOf(h);
        return (u !== -1 && c.splice(u, 2), this);
      }),
      (this.getHandler = function (h) {
        for (let u = 0, d = c.length; u < d; u += 2) {
          const p = c[u],
            g = c[u + 1];
          if ((p.global && (p.lastIndex = 0), p.test(h))) return g;
        }
        return null;
      }));
  }
}
const rf = new sf();
class ll {
  constructor(t) {
    ((this.manager = t !== void 0 ? t : rf),
      (this.crossOrigin = "anonymous"),
      (this.withCredentials = !1),
      (this.path = ""),
      (this.resourcePath = ""),
      (this.requestHeader = {}));
  }
  load() {}
  loadAsync(t, e) {
    const n = this;
    return new Promise(function (s, r) {
      n.load(t, s, e, r);
    });
  }
  parse() {}
  setCrossOrigin(t) {
    return ((this.crossOrigin = t), this);
  }
  setWithCredentials(t) {
    return ((this.withCredentials = t), this);
  }
  setPath(t) {
    return ((this.path = t), this);
  }
  setResourcePath(t) {
    return ((this.resourcePath = t), this);
  }
  setRequestHeader(t) {
    return ((this.requestHeader = t), this);
  }
}
ll.DEFAULT_MATERIAL_NAME = "__DEFAULT";
class of extends ll {
  constructor(t) {
    super(t);
  }
  load(t, e, n, s) {
    (this.path !== void 0 && (t = this.path + t),
      (t = this.manager.resolveURL(t)));
    const r = this,
      o = Zl.get(t);
    if (o !== void 0)
      return (
        r.manager.itemStart(t),
        setTimeout(function () {
          (e && e(o), r.manager.itemEnd(t));
        }, 0),
        o
      );
    const a = Xs("img");
    function l() {
      (h(), Zl.add(t, this), e && e(this), r.manager.itemEnd(t));
    }
    function c(u) {
      (h(), s && s(u), r.manager.itemError(t), r.manager.itemEnd(t));
    }
    function h() {
      (a.removeEventListener("load", l, !1),
        a.removeEventListener("error", c, !1));
    }
    return (
      a.addEventListener("load", l, !1),
      a.addEventListener("error", c, !1),
      t.slice(0, 5) !== "data:" &&
        this.crossOrigin !== void 0 &&
        (a.crossOrigin = this.crossOrigin),
      r.manager.itemStart(t),
      (a.src = t),
      a
    );
  }
}
class Rh extends ll {
  constructor(t) {
    super(t);
  }
  load(t, e, n, s) {
    const r = new Qe(),
      o = new of(this.manager);
    return (
      o.setCrossOrigin(this.crossOrigin),
      o.setPath(this.path),
      o.load(
        t,
        function (a) {
          ((r.image = a), (r.needsUpdate = !0), e !== void 0 && e(r));
        },
        n,
        s,
      ),
      r
    );
  }
}
class cl extends He {
  constructor(t, e = 1) {
    (super(),
      (this.isLight = !0),
      (this.type = "Light"),
      (this.color = new Mt(t)),
      (this.intensity = e));
  }
  dispose() {}
  copy(t, e) {
    return (
      super.copy(t, e),
      this.color.copy(t.color),
      (this.intensity = t.intensity),
      this
    );
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return (
      (e.object.color = this.color.getHex()),
      (e.object.intensity = this.intensity),
      this.groundColor !== void 0 &&
        (e.object.groundColor = this.groundColor.getHex()),
      this.distance !== void 0 && (e.object.distance = this.distance),
      this.angle !== void 0 && (e.object.angle = this.angle),
      this.decay !== void 0 && (e.object.decay = this.decay),
      this.penumbra !== void 0 && (e.object.penumbra = this.penumbra),
      this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()),
      this.target !== void 0 && (e.object.target = this.target.uuid),
      e
    );
  }
}
class af extends cl {
  constructor(t, e, n) {
    (super(t, n),
      (this.isHemisphereLight = !0),
      (this.type = "HemisphereLight"),
      this.position.copy(He.DEFAULT_UP),
      this.updateMatrix(),
      (this.groundColor = new Mt(e)));
  }
  copy(t, e) {
    return (super.copy(t, e), this.groundColor.copy(t.groundColor), this);
  }
}
const Ao = new ye(),
  Jl = new L(),
  jl = new L();
class lf {
  constructor(t) {
    ((this.camera = t),
      (this.intensity = 1),
      (this.bias = 0),
      (this.normalBias = 0),
      (this.radius = 1),
      (this.blurSamples = 8),
      (this.mapSize = new At(512, 512)),
      (this.map = null),
      (this.mapPass = null),
      (this.matrix = new ye()),
      (this.autoUpdate = !0),
      (this.needsUpdate = !1),
      (this._frustum = new nl()),
      (this._frameExtents = new At(1, 1)),
      (this._viewportCount = 1),
      (this._viewports = [new ke(0, 0, 1, 1)]));
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(t) {
    const e = this.camera,
      n = this.matrix;
    (Jl.setFromMatrixPosition(t.matrixWorld),
      e.position.copy(Jl),
      jl.setFromMatrixPosition(t.target.matrixWorld),
      e.lookAt(jl),
      e.updateMatrixWorld(),
      Ao.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse),
      this._frustum.setFromProjectionMatrix(Ao),
      n.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1),
      n.multiply(Ao));
  }
  getViewport(t) {
    return this._viewports[t];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    (this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose());
  }
  copy(t) {
    return (
      (this.camera = t.camera.clone()),
      (this.intensity = t.intensity),
      (this.bias = t.bias),
      (this.radius = t.radius),
      this.mapSize.copy(t.mapSize),
      this
    );
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const t = {};
    return (
      this.intensity !== 1 && (t.intensity = this.intensity),
      this.bias !== 0 && (t.bias = this.bias),
      this.normalBias !== 0 && (t.normalBias = this.normalBias),
      this.radius !== 1 && (t.radius = this.radius),
      (this.mapSize.x !== 512 || this.mapSize.y !== 512) &&
        (t.mapSize = this.mapSize.toArray()),
      (t.camera = this.camera.toJSON(!1).object),
      delete t.camera.matrix,
      t
    );
  }
}
class Ph extends vh {
  constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, o = 2e3) {
    (super(),
      (this.isOrthographicCamera = !0),
      (this.type = "OrthographicCamera"),
      (this.zoom = 1),
      (this.view = null),
      (this.left = t),
      (this.right = e),
      (this.top = n),
      (this.bottom = s),
      (this.near = r),
      (this.far = o),
      this.updateProjectionMatrix());
  }
  copy(t, e) {
    return (
      super.copy(t, e),
      (this.left = t.left),
      (this.right = t.right),
      (this.top = t.top),
      (this.bottom = t.bottom),
      (this.near = t.near),
      (this.far = t.far),
      (this.zoom = t.zoom),
      (this.view = t.view === null ? null : Object.assign({}, t.view)),
      this
    );
  }
  setViewOffset(t, e, n, s, r, o) {
    (this.view === null &&
      (this.view = {
        enabled: !0,
        fullWidth: 1,
        fullHeight: 1,
        offsetX: 0,
        offsetY: 0,
        width: 1,
        height: 1,
      }),
      (this.view.enabled = !0),
      (this.view.fullWidth = t),
      (this.view.fullHeight = e),
      (this.view.offsetX = n),
      (this.view.offsetY = s),
      (this.view.width = r),
      (this.view.height = o),
      this.updateProjectionMatrix());
  }
  clearViewOffset() {
    (this.view !== null && (this.view.enabled = !1),
      this.updateProjectionMatrix());
  }
  updateProjectionMatrix() {
    const t = (this.right - this.left) / (2 * this.zoom),
      e = (this.top - this.bottom) / (2 * this.zoom),
      n = (this.right + this.left) / 2,
      s = (this.top + this.bottom) / 2;
    let r = n - t,
      o = n + t,
      a = s + e,
      l = s - e;
    if (this.view !== null && this.view.enabled) {
      const c = (this.right - this.left) / this.view.fullWidth / this.zoom,
        h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      ((r += c * this.view.offsetX),
        (o = r + c * this.view.width),
        (a -= h * this.view.offsetY),
        (l = a - h * this.view.height));
    }
    (this.projectionMatrix.makeOrthographic(
      r,
      o,
      a,
      l,
      this.near,
      this.far,
      this.coordinateSystem,
    ),
      this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return (
      (e.object.zoom = this.zoom),
      (e.object.left = this.left),
      (e.object.right = this.right),
      (e.object.top = this.top),
      (e.object.bottom = this.bottom),
      (e.object.near = this.near),
      (e.object.far = this.far),
      this.view !== null && (e.object.view = Object.assign({}, this.view)),
      e
    );
  }
}
class cf extends lf {
  constructor() {
    (super(new Ph(-5, 5, 5, -5, 0.5, 500)),
      (this.isDirectionalLightShadow = !0));
  }
}
class hf extends cl {
  constructor(t, e) {
    (super(t, e),
      (this.isDirectionalLight = !0),
      (this.type = "DirectionalLight"),
      this.position.copy(He.DEFAULT_UP),
      this.updateMatrix(),
      (this.target = new He()),
      (this.shadow = new cf()));
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return (
      super.copy(t),
      (this.target = t.target.clone()),
      (this.shadow = t.shadow.clone()),
      this
    );
  }
}
class uf extends cl {
  constructor(t, e) {
    (super(t, e), (this.isAmbientLight = !0), (this.type = "AmbientLight"));
  }
}
class df extends vn {
  constructor(t = []) {
    (super(), (this.isArrayCamera = !0), (this.cameras = t));
  }
}
function Ql(i, t, e, n) {
  const s = ff(n);
  switch (e) {
    case eh:
      return i * t;
    case ih:
      return i * t;
    case sh:
      return i * t * 2;
    case $a:
      return ((i * t) / s.components) * s.byteLength;
    case Za:
      return ((i * t) / s.components) * s.byteLength;
    case rh:
      return ((i * t * 2) / s.components) * s.byteLength;
    case Ja:
      return ((i * t * 2) / s.components) * s.byteLength;
    case nh:
      return ((i * t * 3) / s.components) * s.byteLength;
    case wn:
      return ((i * t * 4) / s.components) * s.byteLength;
    case ja:
      return ((i * t * 4) / s.components) * s.byteLength;
    case Ur:
    case Fr:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case Or:
    case Br:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case pa:
    case ga:
      return (Math.max(i, 16) * Math.max(t, 8)) / 4;
    case fa:
    case ma:
      return (Math.max(i, 8) * Math.max(t, 8)) / 2;
    case va:
    case _a:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case xa:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Ma:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Sa:
      return Math.floor((i + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case ya:
      return Math.floor((i + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case Ea:
      return Math.floor((i + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case wa:
      return Math.floor((i + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case ba:
      return Math.floor((i + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case Ta:
      return Math.floor((i + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case Aa:
      return Math.floor((i + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case Ca:
      return Math.floor((i + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case Ra:
      return Math.floor((i + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case Pa:
      return Math.floor((i + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case La:
      return Math.floor((i + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case Da:
      return Math.floor((i + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case Ia:
      return Math.floor((i + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    case zr:
    case Na:
    case Ua:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
    case oh:
    case Fa:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 8;
    case Oa:
    case Ba:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${e} format.`);
}
function ff(i) {
  switch (i) {
    case qn:
    case jc:
      return { byteLength: 1, components: 1 };
    case Vs:
    case Qc:
    case js:
      return { byteLength: 2, components: 1 };
    case Ya:
    case Ka:
      return { byteLength: 2, components: 4 };
    case Ti:
    case qa:
    case Rn:
      return { byteLength: 4, components: 1 };
    case th:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i}.`);
}
typeof __THREE_DEVTOOLS__ < "u" &&
  __THREE_DEVTOOLS__.dispatchEvent(
    new CustomEvent("register", { detail: { revision: Xa } }),
  );
typeof window < "u" &&
  (window.__THREE__
    ? console.warn("WARNING: Multiple instances of Three.js being imported.")
    : (window.__THREE__ = Xa));
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */ function Lh() {
  let i = null,
    t = !1,
    e = null,
    n = null;
  function s(r, o) {
    (e(r, o), (n = i.requestAnimationFrame(s)));
  }
  return {
    start: function () {
      t !== !0 && e !== null && ((n = i.requestAnimationFrame(s)), (t = !0));
    },
    stop: function () {
      (i.cancelAnimationFrame(n), (t = !1));
    },
    setAnimationLoop: function (r) {
      e = r;
    },
    setContext: function (r) {
      i = r;
    },
  };
}
function pf(i) {
  const t = new WeakMap();
  function e(a, l) {
    const c = a.array,
      h = a.usage,
      u = c.byteLength,
      d = i.createBuffer();
    (i.bindBuffer(l, d), i.bufferData(l, c, h), a.onUploadCallback());
    let p;
    if (c instanceof Float32Array) p = i.FLOAT;
    else if (c instanceof Uint16Array)
      a.isFloat16BufferAttribute ? (p = i.HALF_FLOAT) : (p = i.UNSIGNED_SHORT);
    else if (c instanceof Int16Array) p = i.SHORT;
    else if (c instanceof Uint32Array) p = i.UNSIGNED_INT;
    else if (c instanceof Int32Array) p = i.INT;
    else if (c instanceof Int8Array) p = i.BYTE;
    else if (c instanceof Uint8Array) p = i.UNSIGNED_BYTE;
    else if (c instanceof Uint8ClampedArray) p = i.UNSIGNED_BYTE;
    else
      throw new Error(
        "THREE.WebGLAttributes: Unsupported buffer data format: " + c,
      );
    return {
      buffer: d,
      type: p,
      bytesPerElement: c.BYTES_PER_ELEMENT,
      version: a.version,
      size: u,
    };
  }
  function n(a, l, c) {
    const h = l.array,
      u = l.updateRanges;
    if ((i.bindBuffer(c, a), u.length === 0)) i.bufferSubData(c, 0, h);
    else {
      u.sort((p, g) => p.start - g.start);
      let d = 0;
      for (let p = 1; p < u.length; p++) {
        const g = u[d],
          v = u[p];
        v.start <= g.start + g.count + 1
          ? (g.count = Math.max(g.count, v.start + v.count - g.start))
          : (++d, (u[d] = v));
      }
      u.length = d + 1;
      for (let p = 0, g = u.length; p < g; p++) {
        const v = u[p];
        i.bufferSubData(c, v.start * h.BYTES_PER_ELEMENT, h, v.start, v.count);
      }
      l.clearUpdateRanges();
    }
    l.onUploadCallback();
  }
  function s(a) {
    return (a.isInterleavedBufferAttribute && (a = a.data), t.get(a));
  }
  function r(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    const l = t.get(a);
    l && (i.deleteBuffer(l.buffer), t.delete(a));
  }
  function o(a, l) {
    if (
      (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute)
    ) {
      const h = t.get(a);
      (!h || h.version < a.version) &&
        t.set(a, {
          buffer: a.buffer,
          type: a.type,
          bytesPerElement: a.elementSize,
          version: a.version,
        });
      return;
    }
    const c = t.get(a);
    if (c === void 0) t.set(a, e(a, l));
    else if (c.version < a.version) {
      if (c.size !== a.array.byteLength)
        throw new Error(
          "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.",
        );
      (n(c.buffer, a, l), (c.version = a.version));
    }
  }
  return { get: s, remove: r, update: o };
}
var mf = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
  gf = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
  vf = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
  _f = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  xf = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
  Mf = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
  Sf = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
  yf = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
  Ef = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,
  wf = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
  bf = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
  Tf = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
  Af = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
  Cf = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
  Rf = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
  Pf = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
  Lf = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
  Df = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
  If = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
  Nf = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,
  Uf = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,
  Ff = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,
  Of = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,
  Bf = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
  zf = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,
  kf = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,
  Gf = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
  Hf = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
  Vf = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
  Wf = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
  Xf = "gl_FragColor = linearToOutputTexel( gl_FragColor );",
  qf = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
  Yf = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,
  Kf = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,
  $f = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
  Zf = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
  Jf = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
  jf = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
  Qf = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
  tp = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
  ep = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
  np = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
  ip = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
  sp = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
  rp = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
  op = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,
  ap = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,
  lp = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
  cp = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
  hp = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
  up = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
  dp = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
  fp = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
  pp = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,
  mp = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
  gp = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
  vp = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
  _p = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  xp = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  Mp = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
  Sp = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
  yp = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
  Ep = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
  wp = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  bp = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
  Tp = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
  Ap = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
  Cp = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
  Rp = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  Pp = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
  Lp = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  Dp = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
  Ip = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
  Np = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  Up = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  Fp = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,
  Op = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
  Bp = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
  zp = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
  kp = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
  Gp = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
  Hp = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
  Vp = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,
  Wp = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
  Xp = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
  qp = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
  Yp = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
  Kp = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
  $p = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
  Zp = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,
  Jp = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
  jp = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
  Qp = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
  tm = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
  em = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
  nm = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
  im = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
  sm = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
  rm = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
  om = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
  am = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
  lm = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
  cm = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
  hm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  um = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  dm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
  fm = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const pm = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
  mm = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  gm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  vm = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  _m = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  xm = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  Mm = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
  Sm = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
  ym = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
  Em = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,
  wm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
  bm = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  Tm = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  Am = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  Cm = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
  Rm = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Pm = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  Lm = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Dm = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
  Im = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Nm = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
  Um = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
  Fm = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  Om = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Bm = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
  zm = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  km = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  Gm = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Hm = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
  Vm = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  Wm = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  Xm = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  qm = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  Ym = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  ue = {
    alphahash_fragment: mf,
    alphahash_pars_fragment: gf,
    alphamap_fragment: vf,
    alphamap_pars_fragment: _f,
    alphatest_fragment: xf,
    alphatest_pars_fragment: Mf,
    aomap_fragment: Sf,
    aomap_pars_fragment: yf,
    batching_pars_vertex: Ef,
    batching_vertex: wf,
    begin_vertex: bf,
    beginnormal_vertex: Tf,
    bsdfs: Af,
    iridescence_fragment: Cf,
    bumpmap_pars_fragment: Rf,
    clipping_planes_fragment: Pf,
    clipping_planes_pars_fragment: Lf,
    clipping_planes_pars_vertex: Df,
    clipping_planes_vertex: If,
    color_fragment: Nf,
    color_pars_fragment: Uf,
    color_pars_vertex: Ff,
    color_vertex: Of,
    common: Bf,
    cube_uv_reflection_fragment: zf,
    defaultnormal_vertex: kf,
    displacementmap_pars_vertex: Gf,
    displacementmap_vertex: Hf,
    emissivemap_fragment: Vf,
    emissivemap_pars_fragment: Wf,
    colorspace_fragment: Xf,
    colorspace_pars_fragment: qf,
    envmap_fragment: Yf,
    envmap_common_pars_fragment: Kf,
    envmap_pars_fragment: $f,
    envmap_pars_vertex: Zf,
    envmap_physical_pars_fragment: ap,
    envmap_vertex: Jf,
    fog_vertex: jf,
    fog_pars_vertex: Qf,
    fog_fragment: tp,
    fog_pars_fragment: ep,
    gradientmap_pars_fragment: np,
    lightmap_pars_fragment: ip,
    lights_lambert_fragment: sp,
    lights_lambert_pars_fragment: rp,
    lights_pars_begin: op,
    lights_toon_fragment: lp,
    lights_toon_pars_fragment: cp,
    lights_phong_fragment: hp,
    lights_phong_pars_fragment: up,
    lights_physical_fragment: dp,
    lights_physical_pars_fragment: fp,
    lights_fragment_begin: pp,
    lights_fragment_maps: mp,
    lights_fragment_end: gp,
    logdepthbuf_fragment: vp,
    logdepthbuf_pars_fragment: _p,
    logdepthbuf_pars_vertex: xp,
    logdepthbuf_vertex: Mp,
    map_fragment: Sp,
    map_pars_fragment: yp,
    map_particle_fragment: Ep,
    map_particle_pars_fragment: wp,
    metalnessmap_fragment: bp,
    metalnessmap_pars_fragment: Tp,
    morphinstance_vertex: Ap,
    morphcolor_vertex: Cp,
    morphnormal_vertex: Rp,
    morphtarget_pars_vertex: Pp,
    morphtarget_vertex: Lp,
    normal_fragment_begin: Dp,
    normal_fragment_maps: Ip,
    normal_pars_fragment: Np,
    normal_pars_vertex: Up,
    normal_vertex: Fp,
    normalmap_pars_fragment: Op,
    clearcoat_normal_fragment_begin: Bp,
    clearcoat_normal_fragment_maps: zp,
    clearcoat_pars_fragment: kp,
    iridescence_pars_fragment: Gp,
    opaque_fragment: Hp,
    packing: Vp,
    premultiplied_alpha_fragment: Wp,
    project_vertex: Xp,
    dithering_fragment: qp,
    dithering_pars_fragment: Yp,
    roughnessmap_fragment: Kp,
    roughnessmap_pars_fragment: $p,
    shadowmap_pars_fragment: Zp,
    shadowmap_pars_vertex: Jp,
    shadowmap_vertex: jp,
    shadowmask_pars_fragment: Qp,
    skinbase_vertex: tm,
    skinning_pars_vertex: em,
    skinning_vertex: nm,
    skinnormal_vertex: im,
    specularmap_fragment: sm,
    specularmap_pars_fragment: rm,
    tonemapping_fragment: om,
    tonemapping_pars_fragment: am,
    transmission_fragment: lm,
    transmission_pars_fragment: cm,
    uv_pars_fragment: hm,
    uv_pars_vertex: um,
    uv_vertex: dm,
    worldpos_vertex: fm,
    background_vert: pm,
    background_frag: mm,
    backgroundCube_vert: gm,
    backgroundCube_frag: vm,
    cube_vert: _m,
    cube_frag: xm,
    depth_vert: Mm,
    depth_frag: Sm,
    distanceRGBA_vert: ym,
    distanceRGBA_frag: Em,
    equirect_vert: wm,
    equirect_frag: bm,
    linedashed_vert: Tm,
    linedashed_frag: Am,
    meshbasic_vert: Cm,
    meshbasic_frag: Rm,
    meshlambert_vert: Pm,
    meshlambert_frag: Lm,
    meshmatcap_vert: Dm,
    meshmatcap_frag: Im,
    meshnormal_vert: Nm,
    meshnormal_frag: Um,
    meshphong_vert: Fm,
    meshphong_frag: Om,
    meshphysical_vert: Bm,
    meshphysical_frag: zm,
    meshtoon_vert: km,
    meshtoon_frag: Gm,
    points_vert: Hm,
    points_frag: Vm,
    shadow_vert: Wm,
    shadow_frag: Xm,
    sprite_vert: qm,
    sprite_frag: Ym,
  },
  Ht = {
    common: {
      diffuse: { value: new Mt(16777215) },
      opacity: { value: 1 },
      map: { value: null },
      mapTransform: { value: new le() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new le() },
      alphaTest: { value: 0 },
    },
    specularmap: {
      specularMap: { value: null },
      specularMapTransform: { value: new le() },
    },
    envmap: {
      envMap: { value: null },
      envMapRotation: { value: new le() },
      flipEnvMap: { value: -1 },
      reflectivity: { value: 1 },
      ior: { value: 1.5 },
      refractionRatio: { value: 0.98 },
    },
    aomap: {
      aoMap: { value: null },
      aoMapIntensity: { value: 1 },
      aoMapTransform: { value: new le() },
    },
    lightmap: {
      lightMap: { value: null },
      lightMapIntensity: { value: 1 },
      lightMapTransform: { value: new le() },
    },
    bumpmap: {
      bumpMap: { value: null },
      bumpMapTransform: { value: new le() },
      bumpScale: { value: 1 },
    },
    normalmap: {
      normalMap: { value: null },
      normalMapTransform: { value: new le() },
      normalScale: { value: new At(1, 1) },
    },
    displacementmap: {
      displacementMap: { value: null },
      displacementMapTransform: { value: new le() },
      displacementScale: { value: 1 },
      displacementBias: { value: 0 },
    },
    emissivemap: {
      emissiveMap: { value: null },
      emissiveMapTransform: { value: new le() },
    },
    metalnessmap: {
      metalnessMap: { value: null },
      metalnessMapTransform: { value: new le() },
    },
    roughnessmap: {
      roughnessMap: { value: null },
      roughnessMapTransform: { value: new le() },
    },
    gradientmap: { gradientMap: { value: null } },
    fog: {
      fogDensity: { value: 25e-5 },
      fogNear: { value: 1 },
      fogFar: { value: 2e3 },
      fogColor: { value: new Mt(16777215) },
    },
    lights: {
      ambientLightColor: { value: [] },
      lightProbe: { value: [] },
      directionalLights: {
        value: [],
        properties: { direction: {}, color: {} },
      },
      directionalLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
        },
      },
      directionalShadowMap: { value: [] },
      directionalShadowMatrix: { value: [] },
      spotLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          direction: {},
          distance: {},
          coneCos: {},
          penumbraCos: {},
          decay: {},
        },
      },
      spotLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
        },
      },
      spotLightMap: { value: [] },
      spotShadowMap: { value: [] },
      spotLightMatrix: { value: [] },
      pointLights: {
        value: [],
        properties: { color: {}, position: {}, decay: {}, distance: {} },
      },
      pointLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
          shadowCameraNear: {},
          shadowCameraFar: {},
        },
      },
      pointShadowMap: { value: [] },
      pointShadowMatrix: { value: [] },
      hemisphereLights: {
        value: [],
        properties: { direction: {}, skyColor: {}, groundColor: {} },
      },
      rectAreaLights: {
        value: [],
        properties: { color: {}, position: {}, width: {}, height: {} },
      },
      ltc_1: { value: null },
      ltc_2: { value: null },
    },
    points: {
      diffuse: { value: new Mt(16777215) },
      opacity: { value: 1 },
      size: { value: 1 },
      scale: { value: 1 },
      map: { value: null },
      alphaMap: { value: null },
      alphaMapTransform: { value: new le() },
      alphaTest: { value: 0 },
      uvTransform: { value: new le() },
    },
    sprite: {
      diffuse: { value: new Mt(16777215) },
      opacity: { value: 1 },
      center: { value: new At(0.5, 0.5) },
      rotation: { value: 0 },
      map: { value: null },
      mapTransform: { value: new le() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new le() },
      alphaTest: { value: 0 },
    },
  },
  An = {
    basic: {
      uniforms: ln([
        Ht.common,
        Ht.specularmap,
        Ht.envmap,
        Ht.aomap,
        Ht.lightmap,
        Ht.fog,
      ]),
      vertexShader: ue.meshbasic_vert,
      fragmentShader: ue.meshbasic_frag,
    },
    lambert: {
      uniforms: ln([
        Ht.common,
        Ht.specularmap,
        Ht.envmap,
        Ht.aomap,
        Ht.lightmap,
        Ht.emissivemap,
        Ht.bumpmap,
        Ht.normalmap,
        Ht.displacementmap,
        Ht.fog,
        Ht.lights,
        { emissive: { value: new Mt(0) } },
      ]),
      vertexShader: ue.meshlambert_vert,
      fragmentShader: ue.meshlambert_frag,
    },
    phong: {
      uniforms: ln([
        Ht.common,
        Ht.specularmap,
        Ht.envmap,
        Ht.aomap,
        Ht.lightmap,
        Ht.emissivemap,
        Ht.bumpmap,
        Ht.normalmap,
        Ht.displacementmap,
        Ht.fog,
        Ht.lights,
        {
          emissive: { value: new Mt(0) },
          specular: { value: new Mt(1118481) },
          shininess: { value: 30 },
        },
      ]),
      vertexShader: ue.meshphong_vert,
      fragmentShader: ue.meshphong_frag,
    },
    standard: {
      uniforms: ln([
        Ht.common,
        Ht.envmap,
        Ht.aomap,
        Ht.lightmap,
        Ht.emissivemap,
        Ht.bumpmap,
        Ht.normalmap,
        Ht.displacementmap,
        Ht.roughnessmap,
        Ht.metalnessmap,
        Ht.fog,
        Ht.lights,
        {
          emissive: { value: new Mt(0) },
          roughness: { value: 1 },
          metalness: { value: 0 },
          envMapIntensity: { value: 1 },
        },
      ]),
      vertexShader: ue.meshphysical_vert,
      fragmentShader: ue.meshphysical_frag,
    },
    toon: {
      uniforms: ln([
        Ht.common,
        Ht.aomap,
        Ht.lightmap,
        Ht.emissivemap,
        Ht.bumpmap,
        Ht.normalmap,
        Ht.displacementmap,
        Ht.gradientmap,
        Ht.fog,
        Ht.lights,
        { emissive: { value: new Mt(0) } },
      ]),
      vertexShader: ue.meshtoon_vert,
      fragmentShader: ue.meshtoon_frag,
    },
    matcap: {
      uniforms: ln([
        Ht.common,
        Ht.bumpmap,
        Ht.normalmap,
        Ht.displacementmap,
        Ht.fog,
        { matcap: { value: null } },
      ]),
      vertexShader: ue.meshmatcap_vert,
      fragmentShader: ue.meshmatcap_frag,
    },
    points: {
      uniforms: ln([Ht.points, Ht.fog]),
      vertexShader: ue.points_vert,
      fragmentShader: ue.points_frag,
    },
    dashed: {
      uniforms: ln([
        Ht.common,
        Ht.fog,
        {
          scale: { value: 1 },
          dashSize: { value: 1 },
          totalSize: { value: 2 },
        },
      ]),
      vertexShader: ue.linedashed_vert,
      fragmentShader: ue.linedashed_frag,
    },
    depth: {
      uniforms: ln([Ht.common, Ht.displacementmap]),
      vertexShader: ue.depth_vert,
      fragmentShader: ue.depth_frag,
    },
    normal: {
      uniforms: ln([
        Ht.common,
        Ht.bumpmap,
        Ht.normalmap,
        Ht.displacementmap,
        { opacity: { value: 1 } },
      ]),
      vertexShader: ue.meshnormal_vert,
      fragmentShader: ue.meshnormal_frag,
    },
    sprite: {
      uniforms: ln([Ht.sprite, Ht.fog]),
      vertexShader: ue.sprite_vert,
      fragmentShader: ue.sprite_frag,
    },
    background: {
      uniforms: {
        uvTransform: { value: new le() },
        t2D: { value: null },
        backgroundIntensity: { value: 1 },
      },
      vertexShader: ue.background_vert,
      fragmentShader: ue.background_frag,
    },
    backgroundCube: {
      uniforms: {
        envMap: { value: null },
        flipEnvMap: { value: -1 },
        backgroundBlurriness: { value: 0 },
        backgroundIntensity: { value: 1 },
        backgroundRotation: { value: new le() },
      },
      vertexShader: ue.backgroundCube_vert,
      fragmentShader: ue.backgroundCube_frag,
    },
    cube: {
      uniforms: {
        tCube: { value: null },
        tFlip: { value: -1 },
        opacity: { value: 1 },
      },
      vertexShader: ue.cube_vert,
      fragmentShader: ue.cube_frag,
    },
    equirect: {
      uniforms: { tEquirect: { value: null } },
      vertexShader: ue.equirect_vert,
      fragmentShader: ue.equirect_frag,
    },
    distanceRGBA: {
      uniforms: ln([
        Ht.common,
        Ht.displacementmap,
        {
          referencePosition: { value: new L() },
          nearDistance: { value: 1 },
          farDistance: { value: 1e3 },
        },
      ]),
      vertexShader: ue.distanceRGBA_vert,
      fragmentShader: ue.distanceRGBA_frag,
    },
    shadow: {
      uniforms: ln([
        Ht.lights,
        Ht.fog,
        { color: { value: new Mt(0) }, opacity: { value: 1 } },
      ]),
      vertexShader: ue.shadow_vert,
      fragmentShader: ue.shadow_frag,
    },
  };
An.physical = {
  uniforms: ln([
    An.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: new le() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: new le() },
      clearcoatNormalScale: { value: new At(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: new le() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: new le() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: new le() },
      sheen: { value: 0 },
      sheenColor: { value: new Mt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: new le() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: new le() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: new le() },
      transmissionSamplerSize: { value: new At() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: new le() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: new Mt(0) },
      specularColor: { value: new Mt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: new le() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: new le() },
      anisotropyVector: { value: new At() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: new le() },
    },
  ]),
  vertexShader: ue.meshphysical_vert,
  fragmentShader: ue.meshphysical_frag,
};
const Cr = { r: 0, b: 0, g: 0 },
  gi = new Pn(),
  Km = new ye();
function $m(i, t, e, n, s, r, o) {
  const a = new Mt(0);
  let l = r === !0 ? 0 : 1,
    c,
    h,
    u = null,
    d = 0,
    p = null;
  function g(M) {
    let _ = M.isScene === !0 ? M.background : null;
    return (
      _ && _.isTexture && (_ = (M.backgroundBlurriness > 0 ? e : t).get(_)),
      _
    );
  }
  function v(M) {
    let _ = !1;
    const C = g(M);
    C === null ? f(a, l) : C && C.isColor && (f(C, 1), (_ = !0));
    const P = i.xr.getEnvironmentBlendMode();
    (P === "additive"
      ? n.buffers.color.setClear(0, 0, 0, 1, o)
      : P === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o),
      (i.autoClear || _) &&
        (n.buffers.depth.setTest(!0),
        n.buffers.depth.setMask(!0),
        n.buffers.color.setMask(!0),
        i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil)));
  }
  function m(M, _) {
    const C = g(_);
    C && (C.isCubeTexture || C.mapping === Zr)
      ? (h === void 0 &&
          ((h = new Y(
            new yt(1, 1, 1),
            new Ln({
              name: "BackgroundCubeMaterial",
              uniforms: ms(An.backgroundCube.uniforms),
              vertexShader: An.backgroundCube.vertexShader,
              fragmentShader: An.backgroundCube.fragmentShader,
              side: un,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
            }),
          )),
          h.geometry.deleteAttribute("normal"),
          h.geometry.deleteAttribute("uv"),
          (h.onBeforeRender = function (P, R, D) {
            this.matrixWorld.copyPosition(D.matrixWorld);
          }),
          Object.defineProperty(h.material, "envMap", {
            get: function () {
              return this.uniforms.envMap.value;
            },
          }),
          s.update(h)),
        gi.copy(_.backgroundRotation),
        (gi.x *= -1),
        (gi.y *= -1),
        (gi.z *= -1),
        C.isCubeTexture &&
          C.isRenderTargetTexture === !1 &&
          ((gi.y *= -1), (gi.z *= -1)),
        (h.material.uniforms.envMap.value = C),
        (h.material.uniforms.flipEnvMap.value =
          C.isCubeTexture && C.isRenderTargetTexture === !1 ? -1 : 1),
        (h.material.uniforms.backgroundBlurriness.value =
          _.backgroundBlurriness),
        (h.material.uniforms.backgroundIntensity.value = _.backgroundIntensity),
        h.material.uniforms.backgroundRotation.value.setFromMatrix4(
          Km.makeRotationFromEuler(gi),
        ),
        (h.material.toneMapped = Se.getTransfer(C.colorSpace) !== De),
        (u !== C || d !== C.version || p !== i.toneMapping) &&
          ((h.material.needsUpdate = !0),
          (u = C),
          (d = C.version),
          (p = i.toneMapping)),
        h.layers.enableAll(),
        M.unshift(h, h.geometry, h.material, 0, 0, null))
      : C &&
        C.isTexture &&
        (c === void 0 &&
          ((c = new Y(
            new Je(2, 2),
            new Ln({
              name: "BackgroundMaterial",
              uniforms: ms(An.background.uniforms),
              vertexShader: An.background.vertexShader,
              fragmentShader: An.background.fragmentShader,
              side: ci,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
            }),
          )),
          c.geometry.deleteAttribute("normal"),
          Object.defineProperty(c.material, "map", {
            get: function () {
              return this.uniforms.t2D.value;
            },
          }),
          s.update(c)),
        (c.material.uniforms.t2D.value = C),
        (c.material.uniforms.backgroundIntensity.value = _.backgroundIntensity),
        (c.material.toneMapped = Se.getTransfer(C.colorSpace) !== De),
        C.matrixAutoUpdate === !0 && C.updateMatrix(),
        c.material.uniforms.uvTransform.value.copy(C.matrix),
        (u !== C || d !== C.version || p !== i.toneMapping) &&
          ((c.material.needsUpdate = !0),
          (u = C),
          (d = C.version),
          (p = i.toneMapping)),
        c.layers.enableAll(),
        M.unshift(c, c.geometry, c.material, 0, 0, null));
  }
  function f(M, _) {
    (M.getRGB(Cr, gh(i)), n.buffers.color.setClear(Cr.r, Cr.g, Cr.b, _, o));
  }
  function x() {
    (h !== void 0 && (h.geometry.dispose(), h.material.dispose()),
      c !== void 0 && (c.geometry.dispose(), c.material.dispose()));
  }
  return {
    getClearColor: function () {
      return a;
    },
    setClearColor: function (M, _ = 1) {
      (a.set(M), (l = _), f(a, l));
    },
    getClearAlpha: function () {
      return l;
    },
    setClearAlpha: function (M) {
      ((l = M), f(a, l));
    },
    render: v,
    addToRenderList: m,
    dispose: x,
  };
}
function Zm(i, t) {
  const e = i.getParameter(i.MAX_VERTEX_ATTRIBS),
    n = {},
    s = d(null);
  let r = s,
    o = !1;
  function a(S, I, X, W, Z) {
    let $ = !1;
    const U = u(W, X, I);
    (r !== U && ((r = U), c(r.object)),
      ($ = p(S, W, X, Z)),
      $ && g(S, W, X, Z),
      Z !== null && t.update(Z, i.ELEMENT_ARRAY_BUFFER),
      ($ || o) &&
        ((o = !1),
        _(S, I, X, W),
        Z !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(Z).buffer)));
  }
  function l() {
    return i.createVertexArray();
  }
  function c(S) {
    return i.bindVertexArray(S);
  }
  function h(S) {
    return i.deleteVertexArray(S);
  }
  function u(S, I, X) {
    const W = X.wireframe === !0;
    let Z = n[S.id];
    Z === void 0 && ((Z = {}), (n[S.id] = Z));
    let $ = Z[I.id];
    $ === void 0 && (($ = {}), (Z[I.id] = $));
    let U = $[W];
    return (U === void 0 && ((U = d(l())), ($[W] = U)), U);
  }
  function d(S) {
    const I = [],
      X = [],
      W = [];
    for (let Z = 0; Z < e; Z++) ((I[Z] = 0), (X[Z] = 0), (W[Z] = 0));
    return {
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: I,
      enabledAttributes: X,
      attributeDivisors: W,
      object: S,
      attributes: {},
      index: null,
    };
  }
  function p(S, I, X, W) {
    const Z = r.attributes,
      $ = I.attributes;
    let U = 0;
    const K = X.getAttributes();
    for (const G in K)
      if (K[G].location >= 0) {
        const mt = Z[G];
        let vt = $[G];
        if (
          (vt === void 0 &&
            (G === "instanceMatrix" &&
              S.instanceMatrix &&
              (vt = S.instanceMatrix),
            G === "instanceColor" && S.instanceColor && (vt = S.instanceColor)),
          mt === void 0 || mt.attribute !== vt || (vt && mt.data !== vt.data))
        )
          return !0;
        U++;
      }
    return r.attributesNum !== U || r.index !== W;
  }
  function g(S, I, X, W) {
    const Z = {},
      $ = I.attributes;
    let U = 0;
    const K = X.getAttributes();
    for (const G in K)
      if (K[G].location >= 0) {
        let mt = $[G];
        mt === void 0 &&
          (G === "instanceMatrix" &&
            S.instanceMatrix &&
            (mt = S.instanceMatrix),
          G === "instanceColor" && S.instanceColor && (mt = S.instanceColor));
        const vt = {};
        ((vt.attribute = mt),
          mt && mt.data && (vt.data = mt.data),
          (Z[G] = vt),
          U++);
      }
    ((r.attributes = Z), (r.attributesNum = U), (r.index = W));
  }
  function v() {
    const S = r.newAttributes;
    for (let I = 0, X = S.length; I < X; I++) S[I] = 0;
  }
  function m(S) {
    f(S, 0);
  }
  function f(S, I) {
    const X = r.newAttributes,
      W = r.enabledAttributes,
      Z = r.attributeDivisors;
    ((X[S] = 1),
      W[S] === 0 && (i.enableVertexAttribArray(S), (W[S] = 1)),
      Z[S] !== I && (i.vertexAttribDivisor(S, I), (Z[S] = I)));
  }
  function x() {
    const S = r.newAttributes,
      I = r.enabledAttributes;
    for (let X = 0, W = I.length; X < W; X++)
      I[X] !== S[X] && (i.disableVertexAttribArray(X), (I[X] = 0));
  }
  function M(S, I, X, W, Z, $, U) {
    U === !0
      ? i.vertexAttribIPointer(S, I, X, Z, $)
      : i.vertexAttribPointer(S, I, X, W, Z, $);
  }
  function _(S, I, X, W) {
    v();
    const Z = W.attributes,
      $ = X.getAttributes(),
      U = I.defaultAttributeValues;
    for (const K in $) {
      const G = $[K];
      if (G.location >= 0) {
        let ct = Z[K];
        if (
          (ct === void 0 &&
            (K === "instanceMatrix" &&
              S.instanceMatrix &&
              (ct = S.instanceMatrix),
            K === "instanceColor" && S.instanceColor && (ct = S.instanceColor)),
          ct !== void 0)
        ) {
          const mt = ct.normalized,
            vt = ct.itemSize,
            Ct = t.get(ct);
          if (Ct === void 0) continue;
          const kt = Ct.buffer,
            J = Ct.type,
            ft = Ct.bytesPerElement,
            xt = J === i.INT || J === i.UNSIGNED_INT || ct.gpuType === qa;
          if (ct.isInterleavedBufferAttribute) {
            const ut = ct.data,
              Lt = ut.stride,
              Rt = ct.offset;
            if (ut.isInstancedInterleavedBuffer) {
              for (let _t = 0; _t < G.locationSize; _t++)
                f(G.location + _t, ut.meshPerAttribute);
              S.isInstancedMesh !== !0 &&
                W._maxInstanceCount === void 0 &&
                (W._maxInstanceCount = ut.meshPerAttribute * ut.count);
            } else
              for (let _t = 0; _t < G.locationSize; _t++) m(G.location + _t);
            i.bindBuffer(i.ARRAY_BUFFER, kt);
            for (let _t = 0; _t < G.locationSize; _t++)
              M(
                G.location + _t,
                vt / G.locationSize,
                J,
                mt,
                Lt * ft,
                (Rt + (vt / G.locationSize) * _t) * ft,
                xt,
              );
          } else {
            if (ct.isInstancedBufferAttribute) {
              for (let ut = 0; ut < G.locationSize; ut++)
                f(G.location + ut, ct.meshPerAttribute);
              S.isInstancedMesh !== !0 &&
                W._maxInstanceCount === void 0 &&
                (W._maxInstanceCount = ct.meshPerAttribute * ct.count);
            } else
              for (let ut = 0; ut < G.locationSize; ut++) m(G.location + ut);
            i.bindBuffer(i.ARRAY_BUFFER, kt);
            for (let ut = 0; ut < G.locationSize; ut++)
              M(
                G.location + ut,
                vt / G.locationSize,
                J,
                mt,
                vt * ft,
                (vt / G.locationSize) * ut * ft,
                xt,
              );
          }
        } else if (U !== void 0) {
          const mt = U[K];
          if (mt !== void 0)
            switch (mt.length) {
              case 2:
                i.vertexAttrib2fv(G.location, mt);
                break;
              case 3:
                i.vertexAttrib3fv(G.location, mt);
                break;
              case 4:
                i.vertexAttrib4fv(G.location, mt);
                break;
              default:
                i.vertexAttrib1fv(G.location, mt);
            }
        }
      }
    }
    x();
  }
  function C() {
    D();
    for (const S in n) {
      const I = n[S];
      for (const X in I) {
        const W = I[X];
        for (const Z in W) (h(W[Z].object), delete W[Z]);
        delete I[X];
      }
      delete n[S];
    }
  }
  function P(S) {
    if (n[S.id] === void 0) return;
    const I = n[S.id];
    for (const X in I) {
      const W = I[X];
      for (const Z in W) (h(W[Z].object), delete W[Z]);
      delete I[X];
    }
    delete n[S.id];
  }
  function R(S) {
    for (const I in n) {
      const X = n[I];
      if (X[S.id] === void 0) continue;
      const W = X[S.id];
      for (const Z in W) (h(W[Z].object), delete W[Z]);
      delete X[S.id];
    }
  }
  function D() {
    (y(), (o = !0), r !== s && ((r = s), c(r.object)));
  }
  function y() {
    ((s.geometry = null), (s.program = null), (s.wireframe = !1));
  }
  return {
    setup: a,
    reset: D,
    resetDefaultState: y,
    dispose: C,
    releaseStatesOfGeometry: P,
    releaseStatesOfProgram: R,
    initAttributes: v,
    enableAttribute: m,
    disableUnusedAttributes: x,
  };
}
function Jm(i, t, e) {
  let n;
  function s(c) {
    n = c;
  }
  function r(c, h) {
    (i.drawArrays(n, c, h), e.update(h, n, 1));
  }
  function o(c, h, u) {
    u !== 0 && (i.drawArraysInstanced(n, c, h, u), e.update(h, n, u));
  }
  function a(c, h, u) {
    if (u === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, c, 0, h, 0, u);
    let p = 0;
    for (let g = 0; g < u; g++) p += h[g];
    e.update(p, n, 1);
  }
  function l(c, h, u, d) {
    if (u === 0) return;
    const p = t.get("WEBGL_multi_draw");
    if (p === null) for (let g = 0; g < c.length; g++) o(c[g], h[g], d[g]);
    else {
      p.multiDrawArraysInstancedWEBGL(n, c, 0, h, 0, d, 0, u);
      let g = 0;
      for (let v = 0; v < u; v++) g += h[v] * d[v];
      e.update(g, n, 1);
    }
  }
  ((this.setMode = s),
    (this.render = r),
    (this.renderInstances = o),
    (this.renderMultiDraw = a),
    (this.renderMultiDrawInstances = l));
}
function jm(i, t, e, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      const R = t.get("EXT_texture_filter_anisotropic");
      s = i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else s = 0;
    return s;
  }
  function o(R) {
    return !(
      R !== wn &&
      n.convert(R) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)
    );
  }
  function a(R) {
    const D =
      R === js &&
      (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(
      R !== qn &&
      n.convert(R) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) &&
      R !== Rn &&
      !D
    );
  }
  function l(R) {
    if (R === "highp") {
      if (
        i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision >
          0 &&
        i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision >
          0
      )
        return "highp";
      R = "mediump";
    }
    return R === "mediump" &&
      i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision >
        0 &&
      i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision >
        0
      ? "mediump"
      : "lowp";
  }
  let c = e.precision !== void 0 ? e.precision : "highp";
  const h = l(c);
  h !== c &&
    (console.warn(
      "THREE.WebGLRenderer:",
      c,
      "not supported, using",
      h,
      "instead.",
    ),
    (c = h));
  const u = e.logarithmicDepthBuffer === !0,
    d = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"),
    p = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),
    g = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
    v = i.getParameter(i.MAX_TEXTURE_SIZE),
    m = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),
    f = i.getParameter(i.MAX_VERTEX_ATTRIBS),
    x = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),
    M = i.getParameter(i.MAX_VARYING_VECTORS),
    _ = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),
    C = g > 0,
    P = i.getParameter(i.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    getMaxAnisotropy: r,
    getMaxPrecision: l,
    textureFormatReadable: o,
    textureTypeReadable: a,
    precision: c,
    logarithmicDepthBuffer: u,
    reverseDepthBuffer: d,
    maxTextures: p,
    maxVertexTextures: g,
    maxTextureSize: v,
    maxCubemapSize: m,
    maxAttributes: f,
    maxVertexUniforms: x,
    maxVaryings: M,
    maxFragmentUniforms: _,
    vertexTextures: C,
    maxSamples: P,
  };
}
function Qm(i) {
  const t = this;
  let e = null,
    n = 0,
    s = !1,
    r = !1;
  const o = new _i(),
    a = new le(),
    l = { value: null, needsUpdate: !1 };
  ((this.uniform = l),
    (this.numPlanes = 0),
    (this.numIntersection = 0),
    (this.init = function (u, d) {
      const p = u.length !== 0 || d || n !== 0 || s;
      return ((s = d), (n = u.length), p);
    }),
    (this.beginShadows = function () {
      ((r = !0), h(null));
    }),
    (this.endShadows = function () {
      r = !1;
    }),
    (this.setGlobalState = function (u, d) {
      e = h(u, d, 0);
    }),
    (this.setState = function (u, d, p) {
      const g = u.clippingPlanes,
        v = u.clipIntersection,
        m = u.clipShadows,
        f = i.get(u);
      if (!s || g === null || g.length === 0 || (r && !m)) r ? h(null) : c();
      else {
        const x = r ? 0 : n,
          M = x * 4;
        let _ = f.clippingState || null;
        ((l.value = _), (_ = h(g, d, M, p)));
        for (let C = 0; C !== M; ++C) _[C] = e[C];
        ((f.clippingState = _),
          (this.numIntersection = v ? this.numPlanes : 0),
          (this.numPlanes += x));
      }
    }));
  function c() {
    (l.value !== e && ((l.value = e), (l.needsUpdate = n > 0)),
      (t.numPlanes = n),
      (t.numIntersection = 0));
  }
  function h(u, d, p, g) {
    const v = u !== null ? u.length : 0;
    let m = null;
    if (v !== 0) {
      if (((m = l.value), g !== !0 || m === null)) {
        const f = p + v * 4,
          x = d.matrixWorldInverse;
        (a.getNormalMatrix(x),
          (m === null || m.length < f) && (m = new Float32Array(f)));
        for (let M = 0, _ = p; M !== v; ++M, _ += 4)
          (o.copy(u[M]).applyMatrix4(x, a),
            o.normal.toArray(m, _),
            (m[_ + 3] = o.constant));
      }
      ((l.value = m), (l.needsUpdate = !0));
    }
    return ((t.numPlanes = v), (t.numIntersection = 0), m);
  }
}
function t0(i) {
  let t = new WeakMap();
  function e(o, a) {
    return (a === ha ? (o.mapping = hs) : a === ua && (o.mapping = us), o);
  }
  function n(o) {
    if (o && o.isTexture) {
      const a = o.mapping;
      if (a === ha || a === ua)
        if (t.has(o)) {
          const l = t.get(o).texture;
          return e(l, o.mapping);
        } else {
          const l = o.image;
          if (l && l.height > 0) {
            const c = new md(l.height);
            return (
              c.fromEquirectangularTexture(i, o),
              t.set(o, c),
              o.addEventListener("dispose", s),
              e(c.texture, o.mapping)
            );
          } else return null;
        }
    }
    return o;
  }
  function s(o) {
    const a = o.target;
    a.removeEventListener("dispose", s);
    const l = t.get(a);
    l !== void 0 && (t.delete(a), l.dispose());
  }
  function r() {
    t = new WeakMap();
  }
  return { get: n, dispose: r };
}
const os = 4,
  tc = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582],
  Si = 20,
  Co = new Ph(),
  ec = new Mt();
let Ro = null,
  Po = 0,
  Lo = 0,
  Do = !1;
const xi = (1 + Math.sqrt(5)) / 2,
  Ji = 1 / xi,
  nc = [
    new L(-xi, Ji, 0),
    new L(xi, Ji, 0),
    new L(-Ji, 0, xi),
    new L(Ji, 0, xi),
    new L(0, xi, -Ji),
    new L(0, xi, Ji),
    new L(-1, 1, -1),
    new L(1, 1, -1),
    new L(-1, 1, 1),
    new L(1, 1, 1),
  ];
class ic {
  constructor(t) {
    ((this._renderer = t),
      (this._pingPongRenderTarget = null),
      (this._lodMax = 0),
      (this._cubeSize = 0),
      (this._lodPlanes = []),
      (this._sizeLods = []),
      (this._sigmas = []),
      (this._blurMaterial = null),
      (this._cubemapMaterial = null),
      (this._equirectMaterial = null),
      this._compileMaterial(this._blurMaterial));
  }
  fromScene(t, e = 0, n = 0.1, s = 100) {
    ((Ro = this._renderer.getRenderTarget()),
      (Po = this._renderer.getActiveCubeFace()),
      (Lo = this._renderer.getActiveMipmapLevel()),
      (Do = this._renderer.xr.enabled),
      (this._renderer.xr.enabled = !1),
      this._setSize(256));
    const r = this._allocateTargets();
    return (
      (r.depthBuffer = !0),
      this._sceneToCubeUV(t, n, s, r),
      e > 0 && this._blur(r, 0, 0, e),
      this._applyPMREM(r),
      this._cleanup(r),
      r
    );
  }
  fromEquirectangular(t, e = null) {
    return this._fromTexture(t, e);
  }
  fromCubemap(t, e = null) {
    return this._fromTexture(t, e);
  }
  compileCubemapShader() {
    this._cubemapMaterial === null &&
      ((this._cubemapMaterial = oc()),
      this._compileMaterial(this._cubemapMaterial));
  }
  compileEquirectangularShader() {
    this._equirectMaterial === null &&
      ((this._equirectMaterial = rc()),
      this._compileMaterial(this._equirectMaterial));
  }
  dispose() {
    (this._dispose(),
      this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
      this._equirectMaterial !== null && this._equirectMaterial.dispose());
  }
  _setSize(t) {
    ((this._lodMax = Math.floor(Math.log2(t))),
      (this._cubeSize = Math.pow(2, this._lodMax)));
  }
  _dispose() {
    (this._blurMaterial !== null && this._blurMaterial.dispose(),
      this._pingPongRenderTarget !== null &&
        this._pingPongRenderTarget.dispose());
    for (let t = 0; t < this._lodPlanes.length; t++)
      this._lodPlanes[t].dispose();
  }
  _cleanup(t) {
    (this._renderer.setRenderTarget(Ro, Po, Lo),
      (this._renderer.xr.enabled = Do),
      (t.scissorTest = !1),
      Rr(t, 0, 0, t.width, t.height));
  }
  _fromTexture(t, e) {
    (t.mapping === hs || t.mapping === us
      ? this._setSize(
          t.image.length === 0
            ? 16
            : t.image[0].width || t.image[0].image.width,
        )
      : this._setSize(t.image.width / 4),
      (Ro = this._renderer.getRenderTarget()),
      (Po = this._renderer.getActiveCubeFace()),
      (Lo = this._renderer.getActiveMipmapLevel()),
      (Do = this._renderer.xr.enabled),
      (this._renderer.xr.enabled = !1));
    const n = e || this._allocateTargets();
    return (
      this._textureToCubeUV(t, n),
      this._applyPMREM(n),
      this._cleanup(n),
      n
    );
  }
  _allocateTargets() {
    const t = 3 * Math.max(this._cubeSize, 112),
      e = 4 * this._cubeSize,
      n = {
        magFilter: Cn,
        minFilter: Cn,
        generateMipmaps: !1,
        type: js,
        format: wn,
        colorSpace: ps,
        depthBuffer: !1,
      },
      s = sc(t, e, n);
    if (
      this._pingPongRenderTarget === null ||
      this._pingPongRenderTarget.width !== t ||
      this._pingPongRenderTarget.height !== e
    ) {
      (this._pingPongRenderTarget !== null && this._dispose(),
        (this._pingPongRenderTarget = sc(t, e, n)));
      const { _lodMax: r } = this;
      (({
        sizeLods: this._sizeLods,
        lodPlanes: this._lodPlanes,
        sigmas: this._sigmas,
      } = e0(r)),
        (this._blurMaterial = n0(r, t, e)));
    }
    return s;
  }
  _compileMaterial(t) {
    const e = new Y(this._lodPlanes[0], t);
    this._renderer.compile(e, Co);
  }
  _sceneToCubeUV(t, e, n, s) {
    const a = new vn(90, 1, e, n),
      l = [1, -1, 1, 1, 1, 1],
      c = [1, 1, 1, -1, -1, -1],
      h = this._renderer,
      u = h.autoClear,
      d = h.toneMapping;
    (h.getClearColor(ec), (h.toneMapping = li), (h.autoClear = !1));
    const p = new Jr({
        name: "PMREM.Background",
        side: un,
        depthWrite: !1,
        depthTest: !1,
      }),
      g = new Y(new yt(), p);
    let v = !1;
    const m = t.background;
    m
      ? m.isColor && (p.color.copy(m), (t.background = null), (v = !0))
      : (p.color.copy(ec), (v = !0));
    for (let f = 0; f < 6; f++) {
      const x = f % 3;
      x === 0
        ? (a.up.set(0, l[f], 0), a.lookAt(c[f], 0, 0))
        : x === 1
          ? (a.up.set(0, 0, l[f]), a.lookAt(0, c[f], 0))
          : (a.up.set(0, l[f], 0), a.lookAt(0, 0, c[f]));
      const M = this._cubeSize;
      (Rr(s, x * M, f > 2 ? M : 0, M, M),
        h.setRenderTarget(s),
        v && h.render(g, a),
        h.render(t, a));
    }
    (g.geometry.dispose(),
      g.material.dispose(),
      (h.toneMapping = d),
      (h.autoClear = u),
      (t.background = m));
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer,
      s = t.mapping === hs || t.mapping === us;
    s
      ? (this._cubemapMaterial === null && (this._cubemapMaterial = oc()),
        (this._cubemapMaterial.uniforms.flipEnvMap.value =
          t.isRenderTargetTexture === !1 ? -1 : 1))
      : this._equirectMaterial === null && (this._equirectMaterial = rc());
    const r = s ? this._cubemapMaterial : this._equirectMaterial,
      o = new Y(this._lodPlanes[0], r),
      a = r.uniforms;
    a.envMap.value = t;
    const l = this._cubeSize;
    (Rr(e, 0, 0, 3 * l, 2 * l), n.setRenderTarget(e), n.render(o, Co));
  }
  _applyPMREM(t) {
    const e = this._renderer,
      n = e.autoClear;
    e.autoClear = !1;
    const s = this._lodPlanes.length;
    for (let r = 1; r < s; r++) {
      const o = Math.sqrt(
          this._sigmas[r] * this._sigmas[r] -
            this._sigmas[r - 1] * this._sigmas[r - 1],
        ),
        a = nc[(s - r - 1) % nc.length];
      this._blur(t, r - 1, r, o, a);
    }
    e.autoClear = n;
  }
  _blur(t, e, n, s, r) {
    const o = this._pingPongRenderTarget;
    (this._halfBlur(t, o, e, n, s, "latitudinal", r),
      this._halfBlur(o, t, n, n, s, "longitudinal", r));
  }
  _halfBlur(t, e, n, s, r, o, a) {
    const l = this._renderer,
      c = this._blurMaterial;
    o !== "latitudinal" &&
      o !== "longitudinal" &&
      console.error(
        "blur direction must be either latitudinal or longitudinal!",
      );
    const h = 3,
      u = new Y(this._lodPlanes[s], c),
      d = c.uniforms,
      p = this._sizeLods[n] - 1,
      g = isFinite(r) ? Math.PI / (2 * p) : (2 * Math.PI) / (2 * Si - 1),
      v = r / g,
      m = isFinite(r) ? 1 + Math.floor(h * v) : Si;
    m > Si &&
      console.warn(
        `sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Si}`,
      );
    const f = [];
    let x = 0;
    for (let R = 0; R < Si; ++R) {
      const D = R / v,
        y = Math.exp((-D * D) / 2);
      (f.push(y), R === 0 ? (x += y) : R < m && (x += 2 * y));
    }
    for (let R = 0; R < f.length; R++) f[R] = f[R] / x;
    ((d.envMap.value = t.texture),
      (d.samples.value = m),
      (d.weights.value = f),
      (d.latitudinal.value = o === "latitudinal"),
      a && (d.poleAxis.value = a));
    const { _lodMax: M } = this;
    ((d.dTheta.value = g), (d.mipInt.value = M - n));
    const _ = this._sizeLods[s],
      C = 3 * _ * (s > M - os ? s - M + os : 0),
      P = 4 * (this._cubeSize - _);
    (Rr(e, C, P, 3 * _, 2 * _), l.setRenderTarget(e), l.render(u, Co));
  }
}
function e0(i) {
  const t = [],
    e = [],
    n = [];
  let s = i;
  const r = i - os + 1 + tc.length;
  for (let o = 0; o < r; o++) {
    const a = Math.pow(2, s);
    e.push(a);
    let l = 1 / a;
    (o > i - os ? (l = tc[o - i + os - 1]) : o === 0 && (l = 0), n.push(l));
    const c = 1 / (a - 2),
      h = -c,
      u = 1 + c,
      d = [h, h, u, h, u, u, h, h, u, u, h, u],
      p = 6,
      g = 6,
      v = 3,
      m = 2,
      f = 1,
      x = new Float32Array(v * g * p),
      M = new Float32Array(m * g * p),
      _ = new Float32Array(f * g * p);
    for (let P = 0; P < p; P++) {
      const R = ((P % 3) * 2) / 3 - 1,
        D = P > 2 ? 0 : -1,
        y = [
          R,
          D,
          0,
          R + 2 / 3,
          D,
          0,
          R + 2 / 3,
          D + 1,
          0,
          R,
          D,
          0,
          R + 2 / 3,
          D + 1,
          0,
          R,
          D + 1,
          0,
        ];
      (x.set(y, v * g * P), M.set(d, m * g * P));
      const S = [P, P, P, P, P, P];
      _.set(S, f * g * P);
    }
    const C = new Ee();
    (C.setAttribute("position", new qe(x, v)),
      C.setAttribute("uv", new qe(M, m)),
      C.setAttribute("faceIndex", new qe(_, f)),
      t.push(C),
      s > os && s--);
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function sc(i, t, e) {
  const n = new Ai(i, t, e);
  return (
    (n.texture.mapping = Zr),
    (n.texture.name = "PMREM.cubeUv"),
    (n.scissorTest = !0),
    n
  );
}
function Rr(i, t, e, n, s) {
  (i.viewport.set(t, e, n, s), i.scissor.set(t, e, n, s));
}
function n0(i, t, e) {
  const n = new Float32Array(Si),
    s = new L(0, 1, 0);
  return new Ln({
    name: "SphericalGaussianBlur",
    defines: {
      n: Si,
      CUBEUV_TEXEL_WIDTH: 1 / t,
      CUBEUV_TEXEL_HEIGHT: 1 / e,
      CUBEUV_MAX_MIP: `${i}.0`,
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: n },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: s },
    },
    vertexShader: hl(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,
    blending: ai,
    depthTest: !1,
    depthWrite: !1,
  });
}
function rc() {
  return new Ln({
    name: "EquirectangularToCubeUV",
    uniforms: { envMap: { value: null } },
    vertexShader: hl(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,
    blending: ai,
    depthTest: !1,
    depthWrite: !1,
  });
}
function oc() {
  return new Ln({
    name: "CubemapToCubeUV",
    uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } },
    vertexShader: hl(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
    blending: ai,
    depthTest: !1,
    depthWrite: !1,
  });
}
function hl() {
  return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
}
function i0(i) {
  let t = new WeakMap(),
    e = null;
  function n(a) {
    if (a && a.isTexture) {
      const l = a.mapping,
        c = l === ha || l === ua,
        h = l === hs || l === us;
      if (c || h) {
        let u = t.get(a);
        const d = u !== void 0 ? u.texture.pmremVersion : 0;
        if (a.isRenderTargetTexture && a.pmremVersion !== d)
          return (
            e === null && (e = new ic(i)),
            (u = c ? e.fromEquirectangular(a, u) : e.fromCubemap(a, u)),
            (u.texture.pmremVersion = a.pmremVersion),
            t.set(a, u),
            u.texture
          );
        if (u !== void 0) return u.texture;
        {
          const p = a.image;
          return (c && p && p.height > 0) || (h && p && s(p))
            ? (e === null && (e = new ic(i)),
              (u = c ? e.fromEquirectangular(a) : e.fromCubemap(a)),
              (u.texture.pmremVersion = a.pmremVersion),
              t.set(a, u),
              a.addEventListener("dispose", r),
              u.texture)
            : null;
        }
      }
    }
    return a;
  }
  function s(a) {
    let l = 0;
    const c = 6;
    for (let h = 0; h < c; h++) a[h] !== void 0 && l++;
    return l === c;
  }
  function r(a) {
    const l = a.target;
    l.removeEventListener("dispose", r);
    const c = t.get(l);
    c !== void 0 && (t.delete(l), c.dispose());
  }
  function o() {
    ((t = new WeakMap()), e !== null && (e.dispose(), (e = null)));
  }
  return { get: n, dispose: o };
}
function s0(i) {
  const t = {};
  function e(n) {
    if (t[n] !== void 0) return t[n];
    let s;
    switch (n) {
      case "WEBGL_depth_texture":
        s =
          i.getExtension("WEBGL_depth_texture") ||
          i.getExtension("MOZ_WEBGL_depth_texture") ||
          i.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s =
          i.getExtension("EXT_texture_filter_anisotropic") ||
          i.getExtension("MOZ_EXT_texture_filter_anisotropic") ||
          i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s =
          i.getExtension("WEBGL_compressed_texture_s3tc") ||
          i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") ||
          i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s =
          i.getExtension("WEBGL_compressed_texture_pvrtc") ||
          i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = i.getExtension(n);
    }
    return ((t[n] = s), s);
  }
  return {
    has: function (n) {
      return e(n) !== null;
    },
    init: function () {
      (e("EXT_color_buffer_float"),
        e("WEBGL_clip_cull_distance"),
        e("OES_texture_float_linear"),
        e("EXT_color_buffer_half_float"),
        e("WEBGL_multisampled_render_to_texture"),
        e("WEBGL_render_shared_exponent"));
    },
    get: function (n) {
      const s = e(n);
      return (
        s === null &&
          ss("THREE.WebGLRenderer: " + n + " extension not supported."),
        s
      );
    },
  };
}
function r0(i, t, e, n) {
  const s = {},
    r = new WeakMap();
  function o(u) {
    const d = u.target;
    d.index !== null && t.remove(d.index);
    for (const g in d.attributes) t.remove(d.attributes[g]);
    (d.removeEventListener("dispose", o), delete s[d.id]);
    const p = r.get(d);
    (p && (t.remove(p), r.delete(d)),
      n.releaseStatesOfGeometry(d),
      d.isInstancedBufferGeometry === !0 && delete d._maxInstanceCount,
      e.memory.geometries--);
  }
  function a(u, d) {
    return (
      s[d.id] === !0 ||
        (d.addEventListener("dispose", o),
        (s[d.id] = !0),
        e.memory.geometries++),
      d
    );
  }
  function l(u) {
    const d = u.attributes;
    for (const p in d) t.update(d[p], i.ARRAY_BUFFER);
  }
  function c(u) {
    const d = [],
      p = u.index,
      g = u.attributes.position;
    let v = 0;
    if (p !== null) {
      const x = p.array;
      v = p.version;
      for (let M = 0, _ = x.length; M < _; M += 3) {
        const C = x[M + 0],
          P = x[M + 1],
          R = x[M + 2];
        d.push(C, P, P, R, R, C);
      }
    } else if (g !== void 0) {
      const x = g.array;
      v = g.version;
      for (let M = 0, _ = x.length / 3 - 1; M < _; M += 3) {
        const C = M + 0,
          P = M + 1,
          R = M + 2;
        d.push(C, P, P, R, R, C);
      }
    } else return;
    const m = new (ch(d) ? mh : ph)(d, 1);
    m.version = v;
    const f = r.get(u);
    (f && t.remove(f), r.set(u, m));
  }
  function h(u) {
    const d = r.get(u);
    if (d) {
      const p = u.index;
      p !== null && d.version < p.version && c(u);
    } else c(u);
    return r.get(u);
  }
  return { get: a, update: l, getWireframeAttribute: h };
}
function o0(i, t, e) {
  let n;
  function s(d) {
    n = d;
  }
  let r, o;
  function a(d) {
    ((r = d.type), (o = d.bytesPerElement));
  }
  function l(d, p) {
    (i.drawElements(n, p, r, d * o), e.update(p, n, 1));
  }
  function c(d, p, g) {
    g !== 0 && (i.drawElementsInstanced(n, p, r, d * o, g), e.update(p, n, g));
  }
  function h(d, p, g) {
    if (g === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, p, 0, r, d, 0, g);
    let m = 0;
    for (let f = 0; f < g; f++) m += p[f];
    e.update(m, n, 1);
  }
  function u(d, p, g, v) {
    if (g === 0) return;
    const m = t.get("WEBGL_multi_draw");
    if (m === null) for (let f = 0; f < d.length; f++) c(d[f] / o, p[f], v[f]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, p, 0, r, d, 0, v, 0, g);
      let f = 0;
      for (let x = 0; x < g; x++) f += p[x] * v[x];
      e.update(f, n, 1);
    }
  }
  ((this.setMode = s),
    (this.setIndex = a),
    (this.render = l),
    (this.renderInstances = c),
    (this.renderMultiDraw = h),
    (this.renderMultiDrawInstances = u));
}
function a0(i) {
  const t = { geometries: 0, textures: 0 },
    e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(r, o, a) {
    switch ((e.calls++, o)) {
      case i.TRIANGLES:
        e.triangles += a * (r / 3);
        break;
      case i.LINES:
        e.lines += a * (r / 2);
        break;
      case i.LINE_STRIP:
        e.lines += a * (r - 1);
        break;
      case i.LINE_LOOP:
        e.lines += a * r;
        break;
      case i.POINTS:
        e.points += a * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function s() {
    ((e.calls = 0), (e.triangles = 0), (e.points = 0), (e.lines = 0));
  }
  return {
    memory: t,
    render: e,
    programs: null,
    autoReset: !0,
    reset: s,
    update: n,
  };
}
function l0(i, t, e) {
  const n = new WeakMap(),
    s = new ke();
  function r(o, a, l) {
    const c = o.morphTargetInfluences,
      h =
        a.morphAttributes.position ||
        a.morphAttributes.normal ||
        a.morphAttributes.color,
      u = h !== void 0 ? h.length : 0;
    let d = n.get(a);
    if (d === void 0 || d.count !== u) {
      let S = function () {
        (D.dispose(), n.delete(a), a.removeEventListener("dispose", S));
      };
      var p = S;
      d !== void 0 && d.texture.dispose();
      const g = a.morphAttributes.position !== void 0,
        v = a.morphAttributes.normal !== void 0,
        m = a.morphAttributes.color !== void 0,
        f = a.morphAttributes.position || [],
        x = a.morphAttributes.normal || [],
        M = a.morphAttributes.color || [];
      let _ = 0;
      (g === !0 && (_ = 1), v === !0 && (_ = 2), m === !0 && (_ = 3));
      let C = a.attributes.position.count * _,
        P = 1;
      C > t.maxTextureSize &&
        ((P = Math.ceil(C / t.maxTextureSize)), (C = t.maxTextureSize));
      const R = new Float32Array(C * P * 4 * u),
        D = new uh(R, C, P, u);
      ((D.type = Rn), (D.needsUpdate = !0));
      const y = _ * 4;
      for (let I = 0; I < u; I++) {
        const X = f[I],
          W = x[I],
          Z = M[I],
          $ = C * P * 4 * I;
        for (let U = 0; U < X.count; U++) {
          const K = U * y;
          (g === !0 &&
            (s.fromBufferAttribute(X, U),
            (R[$ + K + 0] = s.x),
            (R[$ + K + 1] = s.y),
            (R[$ + K + 2] = s.z),
            (R[$ + K + 3] = 0)),
            v === !0 &&
              (s.fromBufferAttribute(W, U),
              (R[$ + K + 4] = s.x),
              (R[$ + K + 5] = s.y),
              (R[$ + K + 6] = s.z),
              (R[$ + K + 7] = 0)),
            m === !0 &&
              (s.fromBufferAttribute(Z, U),
              (R[$ + K + 8] = s.x),
              (R[$ + K + 9] = s.y),
              (R[$ + K + 10] = s.z),
              (R[$ + K + 11] = Z.itemSize === 4 ? s.w : 1)));
        }
      }
      ((d = { count: u, texture: D, size: new At(C, P) }),
        n.set(a, d),
        a.addEventListener("dispose", S));
    }
    if (o.isInstancedMesh === !0 && o.morphTexture !== null)
      l.getUniforms().setValue(i, "morphTexture", o.morphTexture, e);
    else {
      let g = 0;
      for (let m = 0; m < c.length; m++) g += c[m];
      const v = a.morphTargetsRelative ? 1 : 1 - g;
      (l.getUniforms().setValue(i, "morphTargetBaseInfluence", v),
        l.getUniforms().setValue(i, "morphTargetInfluences", c));
    }
    (l.getUniforms().setValue(i, "morphTargetsTexture", d.texture, e),
      l.getUniforms().setValue(i, "morphTargetsTextureSize", d.size));
  }
  return { update: r };
}
function c0(i, t, e, n) {
  let s = new WeakMap();
  function r(l) {
    const c = n.render.frame,
      h = l.geometry,
      u = t.get(l, h);
    if (
      (s.get(u) !== c && (t.update(u), s.set(u, c)),
      l.isInstancedMesh &&
        (l.hasEventListener("dispose", a) === !1 &&
          l.addEventListener("dispose", a),
        s.get(l) !== c &&
          (e.update(l.instanceMatrix, i.ARRAY_BUFFER),
          l.instanceColor !== null && e.update(l.instanceColor, i.ARRAY_BUFFER),
          s.set(l, c))),
      l.isSkinnedMesh)
    ) {
      const d = l.skeleton;
      s.get(d) !== c && (d.update(), s.set(d, c));
    }
    return u;
  }
  function o() {
    s = new WeakMap();
  }
  function a(l) {
    const c = l.target;
    (c.removeEventListener("dispose", a),
      e.remove(c.instanceMatrix),
      c.instanceColor !== null && e.remove(c.instanceColor));
  }
  return { update: r, dispose: o };
}
const Dh = new Qe(),
  ac = new Mh(1, 1),
  Ih = new uh(),
  Nh = new Qu(),
  Uh = new _h(),
  lc = [],
  cc = [],
  hc = new Float32Array(16),
  uc = new Float32Array(9),
  dc = new Float32Array(4);
function Ms(i, t, e) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const s = t * e;
  let r = lc[s];
  if ((r === void 0 && ((r = new Float32Array(s)), (lc[s] = r)), t !== 0)) {
    n.toArray(r, 0);
    for (let o = 1, a = 0; o !== t; ++o) ((a += e), i[o].toArray(r, a));
  }
  return r;
}
function Ke(i, t) {
  if (i.length !== t.length) return !1;
  for (let e = 0, n = i.length; e < n; e++) if (i[e] !== t[e]) return !1;
  return !0;
}
function $e(i, t) {
  for (let e = 0, n = t.length; e < n; e++) i[e] = t[e];
}
function to(i, t) {
  let e = cc[t];
  e === void 0 && ((e = new Int32Array(t)), (cc[t] = e));
  for (let n = 0; n !== t; ++n) e[n] = i.allocateTextureUnit();
  return e;
}
function h0(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1f(this.addr, t), (e[0] = t));
}
function u0(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) &&
      (i.uniform2f(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
  else {
    if (Ke(e, t)) return;
    (i.uniform2fv(this.addr, t), $e(e, t));
  }
}
function d0(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
      (i.uniform3f(this.addr, t.x, t.y, t.z),
      (e[0] = t.x),
      (e[1] = t.y),
      (e[2] = t.z));
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) &&
      (i.uniform3f(this.addr, t.r, t.g, t.b),
      (e[0] = t.r),
      (e[1] = t.g),
      (e[2] = t.b));
  else {
    if (Ke(e, t)) return;
    (i.uniform3fv(this.addr, t), $e(e, t));
  }
}
function f0(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
      (i.uniform4f(this.addr, t.x, t.y, t.z, t.w),
      (e[0] = t.x),
      (e[1] = t.y),
      (e[2] = t.z),
      (e[3] = t.w));
  else {
    if (Ke(e, t)) return;
    (i.uniform4fv(this.addr, t), $e(e, t));
  }
}
function p0(i, t) {
  const e = this.cache,
    n = t.elements;
  if (n === void 0) {
    if (Ke(e, t)) return;
    (i.uniformMatrix2fv(this.addr, !1, t), $e(e, t));
  } else {
    if (Ke(e, n)) return;
    (dc.set(n), i.uniformMatrix2fv(this.addr, !1, dc), $e(e, n));
  }
}
function m0(i, t) {
  const e = this.cache,
    n = t.elements;
  if (n === void 0) {
    if (Ke(e, t)) return;
    (i.uniformMatrix3fv(this.addr, !1, t), $e(e, t));
  } else {
    if (Ke(e, n)) return;
    (uc.set(n), i.uniformMatrix3fv(this.addr, !1, uc), $e(e, n));
  }
}
function g0(i, t) {
  const e = this.cache,
    n = t.elements;
  if (n === void 0) {
    if (Ke(e, t)) return;
    (i.uniformMatrix4fv(this.addr, !1, t), $e(e, t));
  } else {
    if (Ke(e, n)) return;
    (hc.set(n), i.uniformMatrix4fv(this.addr, !1, hc), $e(e, n));
  }
}
function v0(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1i(this.addr, t), (e[0] = t));
}
function _0(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) &&
      (i.uniform2i(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
  else {
    if (Ke(e, t)) return;
    (i.uniform2iv(this.addr, t), $e(e, t));
  }
}
function x0(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
      (i.uniform3i(this.addr, t.x, t.y, t.z),
      (e[0] = t.x),
      (e[1] = t.y),
      (e[2] = t.z));
  else {
    if (Ke(e, t)) return;
    (i.uniform3iv(this.addr, t), $e(e, t));
  }
}
function M0(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
      (i.uniform4i(this.addr, t.x, t.y, t.z, t.w),
      (e[0] = t.x),
      (e[1] = t.y),
      (e[2] = t.z),
      (e[3] = t.w));
  else {
    if (Ke(e, t)) return;
    (i.uniform4iv(this.addr, t), $e(e, t));
  }
}
function S0(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1ui(this.addr, t), (e[0] = t));
}
function y0(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) &&
      (i.uniform2ui(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
  else {
    if (Ke(e, t)) return;
    (i.uniform2uiv(this.addr, t), $e(e, t));
  }
}
function E0(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
      (i.uniform3ui(this.addr, t.x, t.y, t.z),
      (e[0] = t.x),
      (e[1] = t.y),
      (e[2] = t.z));
  else {
    if (Ke(e, t)) return;
    (i.uniform3uiv(this.addr, t), $e(e, t));
  }
}
function w0(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
      (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w),
      (e[0] = t.x),
      (e[1] = t.y),
      (e[2] = t.z),
      (e[3] = t.w));
  else {
    if (Ke(e, t)) return;
    (i.uniform4uiv(this.addr, t), $e(e, t));
  }
}
function b0(i, t, e) {
  const n = this.cache,
    s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s));
  let r;
  (this.type === i.SAMPLER_2D_SHADOW
    ? ((ac.compareFunction = lh), (r = ac))
    : (r = Dh),
    e.setTexture2D(t || r, s));
}
function T0(i, t, e) {
  const n = this.cache,
    s = e.allocateTextureUnit();
  (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)),
    e.setTexture3D(t || Nh, s));
}
function A0(i, t, e) {
  const n = this.cache,
    s = e.allocateTextureUnit();
  (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)),
    e.setTextureCube(t || Uh, s));
}
function C0(i, t, e) {
  const n = this.cache,
    s = e.allocateTextureUnit();
  (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)),
    e.setTexture2DArray(t || Ih, s));
}
function R0(i) {
  switch (i) {
    case 5126:
      return h0;
    case 35664:
      return u0;
    case 35665:
      return d0;
    case 35666:
      return f0;
    case 35674:
      return p0;
    case 35675:
      return m0;
    case 35676:
      return g0;
    case 5124:
    case 35670:
      return v0;
    case 35667:
    case 35671:
      return _0;
    case 35668:
    case 35672:
      return x0;
    case 35669:
    case 35673:
      return M0;
    case 5125:
      return S0;
    case 36294:
      return y0;
    case 36295:
      return E0;
    case 36296:
      return w0;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return b0;
    case 35679:
    case 36299:
    case 36307:
      return T0;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return A0;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return C0;
  }
}
function P0(i, t) {
  i.uniform1fv(this.addr, t);
}
function L0(i, t) {
  const e = Ms(t, this.size, 2);
  i.uniform2fv(this.addr, e);
}
function D0(i, t) {
  const e = Ms(t, this.size, 3);
  i.uniform3fv(this.addr, e);
}
function I0(i, t) {
  const e = Ms(t, this.size, 4);
  i.uniform4fv(this.addr, e);
}
function N0(i, t) {
  const e = Ms(t, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, e);
}
function U0(i, t) {
  const e = Ms(t, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, e);
}
function F0(i, t) {
  const e = Ms(t, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, e);
}
function O0(i, t) {
  i.uniform1iv(this.addr, t);
}
function B0(i, t) {
  i.uniform2iv(this.addr, t);
}
function z0(i, t) {
  i.uniform3iv(this.addr, t);
}
function k0(i, t) {
  i.uniform4iv(this.addr, t);
}
function G0(i, t) {
  i.uniform1uiv(this.addr, t);
}
function H0(i, t) {
  i.uniform2uiv(this.addr, t);
}
function V0(i, t) {
  i.uniform3uiv(this.addr, t);
}
function W0(i, t) {
  i.uniform4uiv(this.addr, t);
}
function X0(i, t, e) {
  const n = this.cache,
    s = t.length,
    r = to(e, s);
  Ke(n, r) || (i.uniform1iv(this.addr, r), $e(n, r));
  for (let o = 0; o !== s; ++o) e.setTexture2D(t[o] || Dh, r[o]);
}
function q0(i, t, e) {
  const n = this.cache,
    s = t.length,
    r = to(e, s);
  Ke(n, r) || (i.uniform1iv(this.addr, r), $e(n, r));
  for (let o = 0; o !== s; ++o) e.setTexture3D(t[o] || Nh, r[o]);
}
function Y0(i, t, e) {
  const n = this.cache,
    s = t.length,
    r = to(e, s);
  Ke(n, r) || (i.uniform1iv(this.addr, r), $e(n, r));
  for (let o = 0; o !== s; ++o) e.setTextureCube(t[o] || Uh, r[o]);
}
function K0(i, t, e) {
  const n = this.cache,
    s = t.length,
    r = to(e, s);
  Ke(n, r) || (i.uniform1iv(this.addr, r), $e(n, r));
  for (let o = 0; o !== s; ++o) e.setTexture2DArray(t[o] || Ih, r[o]);
}
function $0(i) {
  switch (i) {
    case 5126:
      return P0;
    case 35664:
      return L0;
    case 35665:
      return D0;
    case 35666:
      return I0;
    case 35674:
      return N0;
    case 35675:
      return U0;
    case 35676:
      return F0;
    case 5124:
    case 35670:
      return O0;
    case 35667:
    case 35671:
      return B0;
    case 35668:
    case 35672:
      return z0;
    case 35669:
    case 35673:
      return k0;
    case 5125:
      return G0;
    case 36294:
      return H0;
    case 36295:
      return V0;
    case 36296:
      return W0;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return X0;
    case 35679:
    case 36299:
    case 36307:
      return q0;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Y0;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return K0;
  }
}
class Z0 {
  constructor(t, e, n) {
    ((this.id = t),
      (this.addr = n),
      (this.cache = []),
      (this.type = e.type),
      (this.setValue = R0(e.type)));
  }
}
class J0 {
  constructor(t, e, n) {
    ((this.id = t),
      (this.addr = n),
      (this.cache = []),
      (this.type = e.type),
      (this.size = e.size),
      (this.setValue = $0(e.type)));
  }
}
class j0 {
  constructor(t) {
    ((this.id = t), (this.seq = []), (this.map = {}));
  }
  setValue(t, e, n) {
    const s = this.seq;
    for (let r = 0, o = s.length; r !== o; ++r) {
      const a = s[r];
      a.setValue(t, e[a.id], n);
    }
  }
}
const Io = /(\w+)(\])?(\[|\.)?/g;
function fc(i, t) {
  (i.seq.push(t), (i.map[t.id] = t));
}
function Q0(i, t, e) {
  const n = i.name,
    s = n.length;
  for (Io.lastIndex = 0; ;) {
    const r = Io.exec(n),
      o = Io.lastIndex;
    let a = r[1];
    const l = r[2] === "]",
      c = r[3];
    if ((l && (a = a | 0), c === void 0 || (c === "[" && o + 2 === s))) {
      fc(e, c === void 0 ? new Z0(a, i, t) : new J0(a, i, t));
      break;
    } else {
      let u = e.map[a];
      (u === void 0 && ((u = new j0(a)), fc(e, u)), (e = u));
    }
  }
}
class Gr {
  constructor(t, e) {
    ((this.seq = []), (this.map = {}));
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      const r = t.getActiveUniform(e, s),
        o = t.getUniformLocation(e, r.name);
      Q0(r, o, this);
    }
  }
  setValue(t, e, n, s) {
    const r = this.map[e];
    r !== void 0 && r.setValue(t, n, s);
  }
  setOptional(t, e, n) {
    const s = e[n];
    s !== void 0 && this.setValue(t, n, s);
  }
  static upload(t, e, n, s) {
    for (let r = 0, o = e.length; r !== o; ++r) {
      const a = e[r],
        l = n[a.id];
      l.needsUpdate !== !1 && a.setValue(t, l.value, s);
    }
  }
  static seqWithValue(t, e) {
    const n = [];
    for (let s = 0, r = t.length; s !== r; ++s) {
      const o = t[s];
      o.id in e && n.push(o);
    }
    return n;
  }
}
function pc(i, t, e) {
  const n = i.createShader(t);
  return (i.shaderSource(n, e), i.compileShader(n), n);
}
const tg = 37297;
let eg = 0;
function ng(i, t) {
  const e = i.split(`
`),
    n = [],
    s = Math.max(t - 6, 0),
    r = Math.min(t + 6, e.length);
  for (let o = s; o < r; o++) {
    const a = o + 1;
    n.push(`${a === t ? ">" : " "} ${a}: ${e[o]}`);
  }
  return n.join(`
`);
}
const mc = new le();
function ig(i) {
  Se._getMatrix(mc, Se.workingColorSpace, i);
  const t = `mat3( ${mc.elements.map((e) => e.toFixed(4))} )`;
  switch (Se.getTransfer(i)) {
    case Hr:
      return [t, "LinearTransferOETF"];
    case De:
      return [t, "sRGBTransferOETF"];
    default:
      return (
        console.warn("THREE.WebGLProgram: Unsupported color space: ", i),
        [t, "LinearTransferOETF"]
      );
  }
}
function gc(i, t, e) {
  const n = i.getShaderParameter(t, i.COMPILE_STATUS),
    s = i.getShaderInfoLog(t).trim();
  if (n && s === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(s);
  if (r) {
    const o = parseInt(r[1]);
    return (
      e.toUpperCase() +
      `

` +
      s +
      `

` +
      ng(i.getShaderSource(t), o)
    );
  } else return s;
}
function sg(i, t) {
  const e = ig(t);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}",
  ].join(`
`);
}
function rg(i, t) {
  let e;
  switch (t) {
    case uu:
      e = "Linear";
      break;
    case du:
      e = "Reinhard";
      break;
    case fu:
      e = "Cineon";
      break;
    case Zc:
      e = "ACESFilmic";
      break;
    case mu:
      e = "AgX";
      break;
    case gu:
      e = "Neutral";
      break;
    case pu:
      e = "Custom";
      break;
    default:
      (console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t),
        (e = "Linear"));
  }
  return (
    "vec3 " + i + "( vec3 color ) { return " + e + "ToneMapping( color ); }"
  );
}
const Pr = new L();
function og() {
  Se.getLuminanceCoefficients(Pr);
  const i = Pr.x.toFixed(4),
    t = Pr.y.toFixed(4),
    e = Pr.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}",
  ].join(`
`);
}
function ag(i) {
  return [
    i.extensionClipCullDistance
      ? "#extension GL_ANGLE_clip_cull_distance : require"
      : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
  ].filter(Is).join(`
`);
}
function lg(i) {
  const t = [];
  for (const e in i) {
    const n = i[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function cg(i, t) {
  const e = {},
    n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    const r = i.getActiveAttrib(t, s),
      o = r.name;
    let a = 1;
    (r.type === i.FLOAT_MAT2 && (a = 2),
      r.type === i.FLOAT_MAT3 && (a = 3),
      r.type === i.FLOAT_MAT4 && (a = 4),
      (e[o] = {
        type: r.type,
        location: i.getAttribLocation(t, o),
        locationSize: a,
      }));
  }
  return e;
}
function Is(i) {
  return i !== "";
}
function vc(i, t) {
  const e =
    t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return i
    .replace(/NUM_DIR_LIGHTS/g, t.numDirLights)
    .replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights)
    .replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps)
    .replace(/NUM_SPOT_LIGHT_COORDS/g, e)
    .replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights)
    .replace(/NUM_POINT_LIGHTS/g, t.numPointLights)
    .replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights)
    .replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows)
    .replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps)
    .replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows)
    .replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function _c(i, t) {
  return i
    .replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes)
    .replace(
      /UNION_CLIPPING_PLANES/g,
      t.numClippingPlanes - t.numClipIntersection,
    );
}
const hg = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Ha(i) {
  return i.replace(hg, dg);
}
const ug = new Map();
function dg(i, t) {
  let e = ue[t];
  if (e === void 0) {
    const n = ug.get(t);
    if (n !== void 0)
      ((e = ue[n]),
        console.warn(
          'THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',
          t,
          n,
        ));
    else throw new Error("Can not resolve #include <" + t + ">");
  }
  return Ha(e);
}
const fg =
  /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function xc(i) {
  return i.replace(fg, pg);
}
function pg(i, t, e, n) {
  let s = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    s += n
      .replace(/\[\s*i\s*\]/g, "[ " + r + " ]")
      .replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function Mc(i) {
  let t = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return (
    i.precision === "highp"
      ? (t += `
#define HIGH_PRECISION`)
      : i.precision === "mediump"
        ? (t += `
#define MEDIUM_PRECISION`)
        : i.precision === "lowp" &&
          (t += `
#define LOW_PRECISION`),
    t
  );
}
function mg(i) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return (
    i.shadowMapType === Yc
      ? (t = "SHADOWMAP_TYPE_PCF")
      : i.shadowMapType === Kc
        ? (t = "SHADOWMAP_TYPE_PCF_SOFT")
        : i.shadowMapType === Gn && (t = "SHADOWMAP_TYPE_VSM"),
    t
  );
}
function gg(i) {
  let t = "ENVMAP_TYPE_CUBE";
  if (i.envMap)
    switch (i.envMapMode) {
      case hs:
      case us:
        t = "ENVMAP_TYPE_CUBE";
        break;
      case Zr:
        t = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return t;
}
function vg(i) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (i.envMap)
    switch (i.envMapMode) {
      case us:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function _g(i) {
  let t = "ENVMAP_BLENDING_NONE";
  if (i.envMap)
    switch (i.combine) {
      case $c:
        t = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case cu:
        t = "ENVMAP_BLENDING_MIX";
        break;
      case hu:
        t = "ENVMAP_BLENDING_ADD";
        break;
    }
  return t;
}
function xg(i) {
  const t = i.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2,
    n = 1 / t;
  return {
    texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)),
    texelHeight: n,
    maxMip: e,
  };
}
function Mg(i, t, e, n) {
  const s = i.getContext(),
    r = e.defines;
  let o = e.vertexShader,
    a = e.fragmentShader;
  const l = mg(e),
    c = gg(e),
    h = vg(e),
    u = _g(e),
    d = xg(e),
    p = ag(e),
    g = lg(r),
    v = s.createProgram();
  let m,
    f,
    x = e.glslVersion
      ? "#version " +
        e.glslVersion +
        `
`
      : "";
  (e.isRawShaderMaterial
    ? ((m = [
        "#define SHADER_TYPE " + e.shaderType,
        "#define SHADER_NAME " + e.shaderName,
        g,
      ].filter(Is).join(`
`)),
      m.length > 0 &&
        (m += `
`),
      (f = [
        "#define SHADER_TYPE " + e.shaderType,
        "#define SHADER_NAME " + e.shaderName,
        g,
      ].filter(Is).join(`
`)),
      f.length > 0 &&
        (f += `
`))
    : ((m = [
        Mc(e),
        "#define SHADER_TYPE " + e.shaderType,
        "#define SHADER_NAME " + e.shaderName,
        g,
        e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
        e.batching ? "#define USE_BATCHING" : "",
        e.batchingColor ? "#define USE_BATCHING_COLOR" : "",
        e.instancing ? "#define USE_INSTANCING" : "",
        e.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
        e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
        e.useFog && e.fog ? "#define USE_FOG" : "",
        e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
        e.map ? "#define USE_MAP" : "",
        e.envMap ? "#define USE_ENVMAP" : "",
        e.envMap ? "#define " + h : "",
        e.lightMap ? "#define USE_LIGHTMAP" : "",
        e.aoMap ? "#define USE_AOMAP" : "",
        e.bumpMap ? "#define USE_BUMPMAP" : "",
        e.normalMap ? "#define USE_NORMALMAP" : "",
        e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
        e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        e.anisotropy ? "#define USE_ANISOTROPY" : "",
        e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        e.specularMap ? "#define USE_SPECULARMAP" : "",
        e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        e.metalnessMap ? "#define USE_METALNESSMAP" : "",
        e.alphaMap ? "#define USE_ALPHAMAP" : "",
        e.alphaHash ? "#define USE_ALPHAHASH" : "",
        e.transmission ? "#define USE_TRANSMISSION" : "",
        e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        e.mapUv ? "#define MAP_UV " + e.mapUv : "",
        e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
        e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "",
        e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "",
        e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
        e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "",
        e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "",
        e.displacementMapUv
          ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv
          : "",
        e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "",
        e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
        e.anisotropyMapUv
          ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv
          : "",
        e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
        e.clearcoatNormalMapUv
          ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv
          : "",
        e.clearcoatRoughnessMapUv
          ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv
          : "",
        e.iridescenceMapUv
          ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv
          : "",
        e.iridescenceThicknessMapUv
          ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv
          : "",
        e.sheenColorMapUv
          ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv
          : "",
        e.sheenRoughnessMapUv
          ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv
          : "",
        e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "",
        e.specularColorMapUv
          ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv
          : "",
        e.specularIntensityMapUv
          ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv
          : "",
        e.transmissionMapUv
          ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv
          : "",
        e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "",
        e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
        e.vertexColors ? "#define USE_COLOR" : "",
        e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        e.vertexUv1s ? "#define USE_UV1" : "",
        e.vertexUv2s ? "#define USE_UV2" : "",
        e.vertexUv3s ? "#define USE_UV3" : "",
        e.pointsUvs ? "#define USE_POINTS_UV" : "",
        e.flatShading ? "#define FLAT_SHADED" : "",
        e.skinning ? "#define USE_SKINNING" : "",
        e.morphTargets ? "#define USE_MORPHTARGETS" : "",
        e.morphNormals && e.flatShading === !1
          ? "#define USE_MORPHNORMALS"
          : "",
        e.morphColors ? "#define USE_MORPHCOLORS" : "",
        e.morphTargetsCount > 0
          ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride
          : "",
        e.morphTargetsCount > 0
          ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount
          : "",
        e.doubleSided ? "#define DOUBLE_SIDED" : "",
        e.flipSided ? "#define FLIP_SIDED" : "",
        e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        e.shadowMapEnabled ? "#define " + l : "",
        e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
        e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
        e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
        "uniform mat4 modelMatrix;",
        "uniform mat4 modelViewMatrix;",
        "uniform mat4 projectionMatrix;",
        "uniform mat4 viewMatrix;",
        "uniform mat3 normalMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        "#ifdef USE_INSTANCING",
        "	attribute mat4 instanceMatrix;",
        "#endif",
        "#ifdef USE_INSTANCING_COLOR",
        "	attribute vec3 instanceColor;",
        "#endif",
        "#ifdef USE_INSTANCING_MORPH",
        "	uniform sampler2D morphTexture;",
        "#endif",
        "attribute vec3 position;",
        "attribute vec3 normal;",
        "attribute vec2 uv;",
        "#ifdef USE_UV1",
        "	attribute vec2 uv1;",
        "#endif",
        "#ifdef USE_UV2",
        "	attribute vec2 uv2;",
        "#endif",
        "#ifdef USE_UV3",
        "	attribute vec2 uv3;",
        "#endif",
        "#ifdef USE_TANGENT",
        "	attribute vec4 tangent;",
        "#endif",
        "#if defined( USE_COLOR_ALPHA )",
        "	attribute vec4 color;",
        "#elif defined( USE_COLOR )",
        "	attribute vec3 color;",
        "#endif",
        "#ifdef USE_SKINNING",
        "	attribute vec4 skinIndex;",
        "	attribute vec4 skinWeight;",
        "#endif",
        `
`,
      ].filter(Is).join(`
`)),
      (f = [
        Mc(e),
        "#define SHADER_TYPE " + e.shaderType,
        "#define SHADER_NAME " + e.shaderName,
        g,
        e.useFog && e.fog ? "#define USE_FOG" : "",
        e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
        e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
        e.map ? "#define USE_MAP" : "",
        e.matcap ? "#define USE_MATCAP" : "",
        e.envMap ? "#define USE_ENVMAP" : "",
        e.envMap ? "#define " + c : "",
        e.envMap ? "#define " + h : "",
        e.envMap ? "#define " + u : "",
        d ? "#define CUBEUV_TEXEL_WIDTH " + d.texelWidth : "",
        d ? "#define CUBEUV_TEXEL_HEIGHT " + d.texelHeight : "",
        d ? "#define CUBEUV_MAX_MIP " + d.maxMip + ".0" : "",
        e.lightMap ? "#define USE_LIGHTMAP" : "",
        e.aoMap ? "#define USE_AOMAP" : "",
        e.bumpMap ? "#define USE_BUMPMAP" : "",
        e.normalMap ? "#define USE_NORMALMAP" : "",
        e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        e.anisotropy ? "#define USE_ANISOTROPY" : "",
        e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        e.clearcoat ? "#define USE_CLEARCOAT" : "",
        e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        e.dispersion ? "#define USE_DISPERSION" : "",
        e.iridescence ? "#define USE_IRIDESCENCE" : "",
        e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        e.specularMap ? "#define USE_SPECULARMAP" : "",
        e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        e.metalnessMap ? "#define USE_METALNESSMAP" : "",
        e.alphaMap ? "#define USE_ALPHAMAP" : "",
        e.alphaTest ? "#define USE_ALPHATEST" : "",
        e.alphaHash ? "#define USE_ALPHAHASH" : "",
        e.sheen ? "#define USE_SHEEN" : "",
        e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        e.transmission ? "#define USE_TRANSMISSION" : "",
        e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
        e.vertexColors || e.instancingColor || e.batchingColor
          ? "#define USE_COLOR"
          : "",
        e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        e.vertexUv1s ? "#define USE_UV1" : "",
        e.vertexUv2s ? "#define USE_UV2" : "",
        e.vertexUv3s ? "#define USE_UV3" : "",
        e.pointsUvs ? "#define USE_POINTS_UV" : "",
        e.gradientMap ? "#define USE_GRADIENTMAP" : "",
        e.flatShading ? "#define FLAT_SHADED" : "",
        e.doubleSided ? "#define DOUBLE_SIDED" : "",
        e.flipSided ? "#define FLIP_SIDED" : "",
        e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        e.shadowMapEnabled ? "#define " + l : "",
        e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
        e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
        e.decodeVideoTextureEmissive
          ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE"
          : "",
        e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
        e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
        "uniform mat4 viewMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        e.toneMapping !== li ? "#define TONE_MAPPING" : "",
        e.toneMapping !== li ? ue.tonemapping_pars_fragment : "",
        e.toneMapping !== li ? rg("toneMapping", e.toneMapping) : "",
        e.dithering ? "#define DITHERING" : "",
        e.opaque ? "#define OPAQUE" : "",
        ue.colorspace_pars_fragment,
        sg("linearToOutputTexel", e.outputColorSpace),
        og(),
        e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
        `
`,
      ].filter(Is).join(`
`))),
    (o = Ha(o)),
    (o = vc(o, e)),
    (o = _c(o, e)),
    (a = Ha(a)),
    (a = vc(a, e)),
    (a = _c(a, e)),
    (o = xc(o)),
    (a = xc(a)),
    e.isRawShaderMaterial !== !0 &&
      ((x = `#version 300 es
`),
      (m =
        [
          p,
          "#define attribute in",
          "#define varying out",
          "#define texture2D texture",
        ].join(`
`) +
        `
` +
        m),
      (f =
        [
          "#define varying in",
          e.glslVersion === vl
            ? ""
            : "layout(location = 0) out highp vec4 pc_fragColor;",
          e.glslVersion === vl ? "" : "#define gl_FragColor pc_fragColor",
          "#define gl_FragDepthEXT gl_FragDepth",
          "#define texture2D texture",
          "#define textureCube texture",
          "#define texture2DProj textureProj",
          "#define texture2DLodEXT textureLod",
          "#define texture2DProjLodEXT textureProjLod",
          "#define textureCubeLodEXT textureLod",
          "#define texture2DGradEXT textureGrad",
          "#define texture2DProjGradEXT textureProjGrad",
          "#define textureCubeGradEXT textureGrad",
        ].join(`
`) +
        `
` +
        f)));
  const M = x + m + o,
    _ = x + f + a,
    C = pc(s, s.VERTEX_SHADER, M),
    P = pc(s, s.FRAGMENT_SHADER, _);
  (s.attachShader(v, C),
    s.attachShader(v, P),
    e.index0AttributeName !== void 0
      ? s.bindAttribLocation(v, 0, e.index0AttributeName)
      : e.morphTargets === !0 && s.bindAttribLocation(v, 0, "position"),
    s.linkProgram(v));
  function R(I) {
    if (i.debug.checkShaderErrors) {
      const X = s.getProgramInfoLog(v).trim(),
        W = s.getShaderInfoLog(C).trim(),
        Z = s.getShaderInfoLog(P).trim();
      let $ = !0,
        U = !0;
      if (s.getProgramParameter(v, s.LINK_STATUS) === !1)
        if ((($ = !1), typeof i.debug.onShaderError == "function"))
          i.debug.onShaderError(s, v, C, P);
        else {
          const K = gc(s, C, "vertex"),
            G = gc(s, P, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " +
              s.getError() +
              " - VALIDATE_STATUS " +
              s.getProgramParameter(v, s.VALIDATE_STATUS) +
              `

Material Name: ` +
              I.name +
              `
Material Type: ` +
              I.type +
              `

Program Info Log: ` +
              X +
              `
` +
              K +
              `
` +
              G,
          );
        }
      else
        X !== ""
          ? console.warn("THREE.WebGLProgram: Program Info Log:", X)
          : (W === "" || Z === "") && (U = !1);
      U &&
        (I.diagnostics = {
          runnable: $,
          programLog: X,
          vertexShader: { log: W, prefix: m },
          fragmentShader: { log: Z, prefix: f },
        });
    }
    (s.deleteShader(C), s.deleteShader(P), (D = new Gr(s, v)), (y = cg(s, v)));
  }
  let D;
  this.getUniforms = function () {
    return (D === void 0 && R(this), D);
  };
  let y;
  this.getAttributes = function () {
    return (y === void 0 && R(this), y);
  };
  let S = e.rendererExtensionParallelShaderCompile === !1;
  return (
    (this.isReady = function () {
      return (S === !1 && (S = s.getProgramParameter(v, tg)), S);
    }),
    (this.destroy = function () {
      (n.releaseStatesOfProgram(this),
        s.deleteProgram(v),
        (this.program = void 0));
    }),
    (this.type = e.shaderType),
    (this.name = e.shaderName),
    (this.id = eg++),
    (this.cacheKey = t),
    (this.usedTimes = 1),
    (this.program = v),
    (this.vertexShader = C),
    (this.fragmentShader = P),
    this
  );
}
let Sg = 0;
class yg {
  constructor() {
    ((this.shaderCache = new Map()), (this.materialCache = new Map()));
  }
  update(t) {
    const e = t.vertexShader,
      n = t.fragmentShader,
      s = this._getShaderStage(e),
      r = this._getShaderStage(n),
      o = this._getShaderCacheForMaterial(t);
    return (
      o.has(s) === !1 && (o.add(s), s.usedTimes++),
      o.has(r) === !1 && (o.add(r), r.usedTimes++),
      this
    );
  }
  remove(t) {
    const e = this.materialCache.get(t);
    for (const n of e)
      (n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code));
    return (this.materialCache.delete(t), this);
  }
  getVertexShaderID(t) {
    return this._getShaderStage(t.vertexShader).id;
  }
  getFragmentShaderID(t) {
    return this._getShaderStage(t.fragmentShader).id;
  }
  dispose() {
    (this.shaderCache.clear(), this.materialCache.clear());
  }
  _getShaderCacheForMaterial(t) {
    const e = this.materialCache;
    let n = e.get(t);
    return (n === void 0 && ((n = new Set()), e.set(t, n)), n);
  }
  _getShaderStage(t) {
    const e = this.shaderCache;
    let n = e.get(t);
    return (n === void 0 && ((n = new Eg(t)), e.set(t, n)), n);
  }
}
class Eg {
  constructor(t) {
    ((this.id = Sg++), (this.code = t), (this.usedTimes = 0));
  }
}
function wg(i, t, e, n, s, r, o) {
  const a = new dh(),
    l = new yg(),
    c = new Set(),
    h = [],
    u = s.logarithmicDepthBuffer,
    d = s.vertexTextures;
  let p = s.precision;
  const g = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite",
  };
  function v(y) {
    return (c.add(y), y === 0 ? "uv" : `uv${y}`);
  }
  function m(y, S, I, X, W) {
    const Z = X.fog,
      $ = W.geometry,
      U = y.isMeshStandardMaterial ? X.environment : null,
      K = (y.isMeshStandardMaterial ? e : t).get(y.envMap || U),
      G = K && K.mapping === Zr ? K.image.height : null,
      ct = g[y.type];
    y.precision !== null &&
      ((p = s.getMaxPrecision(y.precision)),
      p !== y.precision &&
        console.warn(
          "THREE.WebGLProgram.getParameters:",
          y.precision,
          "not supported, using",
          p,
          "instead.",
        ));
    const mt =
        $.morphAttributes.position ||
        $.morphAttributes.normal ||
        $.morphAttributes.color,
      vt = mt !== void 0 ? mt.length : 0;
    let Ct = 0;
    ($.morphAttributes.position !== void 0 && (Ct = 1),
      $.morphAttributes.normal !== void 0 && (Ct = 2),
      $.morphAttributes.color !== void 0 && (Ct = 3));
    let kt, J, ft, xt;
    if (ct) {
      const pe = An[ct];
      ((kt = pe.vertexShader), (J = pe.fragmentShader));
    } else
      ((kt = y.vertexShader),
        (J = y.fragmentShader),
        l.update(y),
        (ft = l.getVertexShaderID(y)),
        (xt = l.getFragmentShaderID(y)));
    const ut = i.getRenderTarget(),
      Lt = i.state.buffers.depth.getReversed(),
      Rt = W.isInstancedMesh === !0,
      _t = W.isBatchedMesh === !0,
      Vt = !!y.map,
      et = !!y.matcap,
      rt = !!K,
      b = !!y.aoMap,
      wt = !!y.lightMap,
      lt = !!y.bumpMap,
      Et = !!y.normalMap,
      dt = !!y.displacementMap,
      Gt = !!y.emissiveMap,
      St = !!y.metalnessMap,
      A = !!y.roughnessMap,
      E = y.anisotropy > 0,
      k = y.clearcoat > 0,
      it = y.dispersion > 0,
      at = y.iridescence > 0,
      ot = y.sheen > 0,
      Wt = y.transmission > 0,
      Pt = E && !!y.anisotropyMap,
      Bt = k && !!y.clearcoatMap,
      re = k && !!y.clearcoatNormalMap,
      gt = k && !!y.clearcoatRoughnessMap,
      Ut = at && !!y.iridescenceMap,
      Jt = at && !!y.iridescenceThicknessMap,
      jt = ot && !!y.sheenColorMap,
      It = ot && !!y.sheenRoughnessMap,
      oe = !!y.specularMap,
      te = !!y.specularColorMap,
      fe = !!y.specularIntensityMap,
      z = Wt && !!y.transmissionMap,
      Nt = Wt && !!y.thicknessMap,
      st = !!y.gradientMap,
      pt = !!y.alphaMap,
      Ft = y.alphaTest > 0,
      Dt = !!y.alphaHash,
      ne = !!y.extensions;
    let be = li;
    y.toneMapped &&
      (ut === null || ut.isXRRenderTarget === !0) &&
      (be = i.toneMapping);
    const Ae = {
      shaderID: ct,
      shaderType: y.type,
      shaderName: y.name,
      vertexShader: kt,
      fragmentShader: J,
      defines: y.defines,
      customVertexShaderID: ft,
      customFragmentShaderID: xt,
      isRawShaderMaterial: y.isRawShaderMaterial === !0,
      glslVersion: y.glslVersion,
      precision: p,
      batching: _t,
      batchingColor: _t && W._colorsTexture !== null,
      instancing: Rt,
      instancingColor: Rt && W.instanceColor !== null,
      instancingMorph: Rt && W.morphTexture !== null,
      supportsVertexTextures: d,
      outputColorSpace:
        ut === null
          ? i.outputColorSpace
          : ut.isXRRenderTarget === !0
            ? ut.texture.colorSpace
            : ps,
      alphaToCoverage: !!y.alphaToCoverage,
      map: Vt,
      matcap: et,
      envMap: rt,
      envMapMode: rt && K.mapping,
      envMapCubeUVHeight: G,
      aoMap: b,
      lightMap: wt,
      bumpMap: lt,
      normalMap: Et,
      displacementMap: d && dt,
      emissiveMap: Gt,
      normalMapObjectSpace: Et && y.normalMapType === Mu,
      normalMapTangentSpace: Et && y.normalMapType === ah,
      metalnessMap: St,
      roughnessMap: A,
      anisotropy: E,
      anisotropyMap: Pt,
      clearcoat: k,
      clearcoatMap: Bt,
      clearcoatNormalMap: re,
      clearcoatRoughnessMap: gt,
      dispersion: it,
      iridescence: at,
      iridescenceMap: Ut,
      iridescenceThicknessMap: Jt,
      sheen: ot,
      sheenColorMap: jt,
      sheenRoughnessMap: It,
      specularMap: oe,
      specularColorMap: te,
      specularIntensityMap: fe,
      transmission: Wt,
      transmissionMap: z,
      thicknessMap: Nt,
      gradientMap: st,
      opaque:
        y.transparent === !1 && y.blending === wi && y.alphaToCoverage === !1,
      alphaMap: pt,
      alphaTest: Ft,
      alphaHash: Dt,
      combine: y.combine,
      mapUv: Vt && v(y.map.channel),
      aoMapUv: b && v(y.aoMap.channel),
      lightMapUv: wt && v(y.lightMap.channel),
      bumpMapUv: lt && v(y.bumpMap.channel),
      normalMapUv: Et && v(y.normalMap.channel),
      displacementMapUv: dt && v(y.displacementMap.channel),
      emissiveMapUv: Gt && v(y.emissiveMap.channel),
      metalnessMapUv: St && v(y.metalnessMap.channel),
      roughnessMapUv: A && v(y.roughnessMap.channel),
      anisotropyMapUv: Pt && v(y.anisotropyMap.channel),
      clearcoatMapUv: Bt && v(y.clearcoatMap.channel),
      clearcoatNormalMapUv: re && v(y.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: gt && v(y.clearcoatRoughnessMap.channel),
      iridescenceMapUv: Ut && v(y.iridescenceMap.channel),
      iridescenceThicknessMapUv: Jt && v(y.iridescenceThicknessMap.channel),
      sheenColorMapUv: jt && v(y.sheenColorMap.channel),
      sheenRoughnessMapUv: It && v(y.sheenRoughnessMap.channel),
      specularMapUv: oe && v(y.specularMap.channel),
      specularColorMapUv: te && v(y.specularColorMap.channel),
      specularIntensityMapUv: fe && v(y.specularIntensityMap.channel),
      transmissionMapUv: z && v(y.transmissionMap.channel),
      thicknessMapUv: Nt && v(y.thicknessMap.channel),
      alphaMapUv: pt && v(y.alphaMap.channel),
      vertexTangents: !!$.attributes.tangent && (Et || E),
      vertexColors: y.vertexColors,
      vertexAlphas:
        y.vertexColors === !0 &&
        !!$.attributes.color &&
        $.attributes.color.itemSize === 4,
      pointsUvs: W.isPoints === !0 && !!$.attributes.uv && (Vt || pt),
      fog: !!Z,
      useFog: y.fog === !0,
      fogExp2: !!Z && Z.isFogExp2,
      flatShading: y.flatShading === !0,
      sizeAttenuation: y.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reverseDepthBuffer: Lt,
      skinning: W.isSkinnedMesh === !0,
      morphTargets: $.morphAttributes.position !== void 0,
      morphNormals: $.morphAttributes.normal !== void 0,
      morphColors: $.morphAttributes.color !== void 0,
      morphTargetsCount: vt,
      morphTextureStride: Ct,
      numDirLights: S.directional.length,
      numPointLights: S.point.length,
      numSpotLights: S.spot.length,
      numSpotLightMaps: S.spotLightMap.length,
      numRectAreaLights: S.rectArea.length,
      numHemiLights: S.hemi.length,
      numDirLightShadows: S.directionalShadowMap.length,
      numPointLightShadows: S.pointShadowMap.length,
      numSpotLightShadows: S.spotShadowMap.length,
      numSpotLightShadowsWithMaps: S.numSpotLightShadowsWithMaps,
      numLightProbes: S.numLightProbes,
      numClippingPlanes: o.numPlanes,
      numClipIntersection: o.numIntersection,
      dithering: y.dithering,
      shadowMapEnabled: i.shadowMap.enabled && I.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: be,
      decodeVideoTexture:
        Vt &&
        y.map.isVideoTexture === !0 &&
        Se.getTransfer(y.map.colorSpace) === De,
      decodeVideoTextureEmissive:
        Gt &&
        y.emissiveMap.isVideoTexture === !0 &&
        Se.getTransfer(y.emissiveMap.colorSpace) === De,
      premultipliedAlpha: y.premultipliedAlpha,
      doubleSided: y.side === sn,
      flipSided: y.side === un,
      useDepthPacking: y.depthPacking >= 0,
      depthPacking: y.depthPacking || 0,
      index0AttributeName: y.index0AttributeName,
      extensionClipCullDistance:
        ne &&
        y.extensions.clipCullDistance === !0 &&
        n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw:
        ((ne && y.extensions.multiDraw === !0) || _t) &&
        n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has(
        "KHR_parallel_shader_compile",
      ),
      customProgramCacheKey: y.customProgramCacheKey(),
    };
    return (
      (Ae.vertexUv1s = c.has(1)),
      (Ae.vertexUv2s = c.has(2)),
      (Ae.vertexUv3s = c.has(3)),
      c.clear(),
      Ae
    );
  }
  function f(y) {
    const S = [];
    if (
      (y.shaderID
        ? S.push(y.shaderID)
        : (S.push(y.customVertexShaderID), S.push(y.customFragmentShaderID)),
      y.defines !== void 0)
    )
      for (const I in y.defines) (S.push(I), S.push(y.defines[I]));
    return (
      y.isRawShaderMaterial === !1 &&
        (x(S, y), M(S, y), S.push(i.outputColorSpace)),
      S.push(y.customProgramCacheKey),
      S.join()
    );
  }
  function x(y, S) {
    (y.push(S.precision),
      y.push(S.outputColorSpace),
      y.push(S.envMapMode),
      y.push(S.envMapCubeUVHeight),
      y.push(S.mapUv),
      y.push(S.alphaMapUv),
      y.push(S.lightMapUv),
      y.push(S.aoMapUv),
      y.push(S.bumpMapUv),
      y.push(S.normalMapUv),
      y.push(S.displacementMapUv),
      y.push(S.emissiveMapUv),
      y.push(S.metalnessMapUv),
      y.push(S.roughnessMapUv),
      y.push(S.anisotropyMapUv),
      y.push(S.clearcoatMapUv),
      y.push(S.clearcoatNormalMapUv),
      y.push(S.clearcoatRoughnessMapUv),
      y.push(S.iridescenceMapUv),
      y.push(S.iridescenceThicknessMapUv),
      y.push(S.sheenColorMapUv),
      y.push(S.sheenRoughnessMapUv),
      y.push(S.specularMapUv),
      y.push(S.specularColorMapUv),
      y.push(S.specularIntensityMapUv),
      y.push(S.transmissionMapUv),
      y.push(S.thicknessMapUv),
      y.push(S.combine),
      y.push(S.fogExp2),
      y.push(S.sizeAttenuation),
      y.push(S.morphTargetsCount),
      y.push(S.morphAttributeCount),
      y.push(S.numDirLights),
      y.push(S.numPointLights),
      y.push(S.numSpotLights),
      y.push(S.numSpotLightMaps),
      y.push(S.numHemiLights),
      y.push(S.numRectAreaLights),
      y.push(S.numDirLightShadows),
      y.push(S.numPointLightShadows),
      y.push(S.numSpotLightShadows),
      y.push(S.numSpotLightShadowsWithMaps),
      y.push(S.numLightProbes),
      y.push(S.shadowMapType),
      y.push(S.toneMapping),
      y.push(S.numClippingPlanes),
      y.push(S.numClipIntersection),
      y.push(S.depthPacking));
  }
  function M(y, S) {
    (a.disableAll(),
      S.supportsVertexTextures && a.enable(0),
      S.instancing && a.enable(1),
      S.instancingColor && a.enable(2),
      S.instancingMorph && a.enable(3),
      S.matcap && a.enable(4),
      S.envMap && a.enable(5),
      S.normalMapObjectSpace && a.enable(6),
      S.normalMapTangentSpace && a.enable(7),
      S.clearcoat && a.enable(8),
      S.iridescence && a.enable(9),
      S.alphaTest && a.enable(10),
      S.vertexColors && a.enable(11),
      S.vertexAlphas && a.enable(12),
      S.vertexUv1s && a.enable(13),
      S.vertexUv2s && a.enable(14),
      S.vertexUv3s && a.enable(15),
      S.vertexTangents && a.enable(16),
      S.anisotropy && a.enable(17),
      S.alphaHash && a.enable(18),
      S.batching && a.enable(19),
      S.dispersion && a.enable(20),
      S.batchingColor && a.enable(21),
      y.push(a.mask),
      a.disableAll(),
      S.fog && a.enable(0),
      S.useFog && a.enable(1),
      S.flatShading && a.enable(2),
      S.logarithmicDepthBuffer && a.enable(3),
      S.reverseDepthBuffer && a.enable(4),
      S.skinning && a.enable(5),
      S.morphTargets && a.enable(6),
      S.morphNormals && a.enable(7),
      S.morphColors && a.enable(8),
      S.premultipliedAlpha && a.enable(9),
      S.shadowMapEnabled && a.enable(10),
      S.doubleSided && a.enable(11),
      S.flipSided && a.enable(12),
      S.useDepthPacking && a.enable(13),
      S.dithering && a.enable(14),
      S.transmission && a.enable(15),
      S.sheen && a.enable(16),
      S.opaque && a.enable(17),
      S.pointsUvs && a.enable(18),
      S.decodeVideoTexture && a.enable(19),
      S.decodeVideoTextureEmissive && a.enable(20),
      S.alphaToCoverage && a.enable(21),
      y.push(a.mask));
  }
  function _(y) {
    const S = g[y.type];
    let I;
    if (S) {
      const X = An[S];
      I = ud.clone(X.uniforms);
    } else I = y.uniforms;
    return I;
  }
  function C(y, S) {
    let I;
    for (let X = 0, W = h.length; X < W; X++) {
      const Z = h[X];
      if (Z.cacheKey === S) {
        ((I = Z), ++I.usedTimes);
        break;
      }
    }
    return (I === void 0 && ((I = new Mg(i, S, y, r)), h.push(I)), I);
  }
  function P(y) {
    if (--y.usedTimes === 0) {
      const S = h.indexOf(y);
      ((h[S] = h[h.length - 1]), h.pop(), y.destroy());
    }
  }
  function R(y) {
    l.remove(y);
  }
  function D() {
    l.dispose();
  }
  return {
    getParameters: m,
    getProgramCacheKey: f,
    getUniforms: _,
    acquireProgram: C,
    releaseProgram: P,
    releaseShaderCache: R,
    programs: h,
    dispose: D,
  };
}
function bg() {
  let i = new WeakMap();
  function t(o) {
    return i.has(o);
  }
  function e(o) {
    let a = i.get(o);
    return (a === void 0 && ((a = {}), i.set(o, a)), a);
  }
  function n(o) {
    i.delete(o);
  }
  function s(o, a, l) {
    i.get(o)[a] = l;
  }
  function r() {
    i = new WeakMap();
  }
  return { has: t, get: e, remove: n, update: s, dispose: r };
}
function Tg(i, t) {
  return i.groupOrder !== t.groupOrder
    ? i.groupOrder - t.groupOrder
    : i.renderOrder !== t.renderOrder
      ? i.renderOrder - t.renderOrder
      : i.material.id !== t.material.id
        ? i.material.id - t.material.id
        : i.z !== t.z
          ? i.z - t.z
          : i.id - t.id;
}
function Sc(i, t) {
  return i.groupOrder !== t.groupOrder
    ? i.groupOrder - t.groupOrder
    : i.renderOrder !== t.renderOrder
      ? i.renderOrder - t.renderOrder
      : i.z !== t.z
        ? t.z - i.z
        : i.id - t.id;
}
function yc() {
  const i = [];
  let t = 0;
  const e = [],
    n = [],
    s = [];
  function r() {
    ((t = 0), (e.length = 0), (n.length = 0), (s.length = 0));
  }
  function o(u, d, p, g, v, m) {
    let f = i[t];
    return (
      f === void 0
        ? ((f = {
            id: u.id,
            object: u,
            geometry: d,
            material: p,
            groupOrder: g,
            renderOrder: u.renderOrder,
            z: v,
            group: m,
          }),
          (i[t] = f))
        : ((f.id = u.id),
          (f.object = u),
          (f.geometry = d),
          (f.material = p),
          (f.groupOrder = g),
          (f.renderOrder = u.renderOrder),
          (f.z = v),
          (f.group = m)),
      t++,
      f
    );
  }
  function a(u, d, p, g, v, m) {
    const f = o(u, d, p, g, v, m);
    p.transmission > 0
      ? n.push(f)
      : p.transparent === !0
        ? s.push(f)
        : e.push(f);
  }
  function l(u, d, p, g, v, m) {
    const f = o(u, d, p, g, v, m);
    p.transmission > 0
      ? n.unshift(f)
      : p.transparent === !0
        ? s.unshift(f)
        : e.unshift(f);
  }
  function c(u, d) {
    (e.length > 1 && e.sort(u || Tg),
      n.length > 1 && n.sort(d || Sc),
      s.length > 1 && s.sort(d || Sc));
  }
  function h() {
    for (let u = t, d = i.length; u < d; u++) {
      const p = i[u];
      if (p.id === null) break;
      ((p.id = null),
        (p.object = null),
        (p.geometry = null),
        (p.material = null),
        (p.group = null));
    }
  }
  return {
    opaque: e,
    transmissive: n,
    transparent: s,
    init: r,
    push: a,
    unshift: l,
    finish: h,
    sort: c,
  };
}
function Ag() {
  let i = new WeakMap();
  function t(n, s) {
    const r = i.get(n);
    let o;
    return (
      r === void 0
        ? ((o = new yc()), i.set(n, [o]))
        : s >= r.length
          ? ((o = new yc()), r.push(o))
          : (o = r[s]),
      o
    );
  }
  function e() {
    i = new WeakMap();
  }
  return { get: t, dispose: e };
}
function Cg() {
  const i = {};
  return {
    get: function (t) {
      if (i[t.id] !== void 0) return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = { direction: new L(), color: new Mt() };
          break;
        case "SpotLight":
          e = {
            position: new L(),
            direction: new L(),
            color: new Mt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0,
          };
          break;
        case "PointLight":
          e = { position: new L(), color: new Mt(), distance: 0, decay: 0 };
          break;
        case "HemisphereLight":
          e = { direction: new L(), skyColor: new Mt(), groundColor: new Mt() };
          break;
        case "RectAreaLight":
          e = {
            color: new Mt(),
            position: new L(),
            halfWidth: new L(),
            halfHeight: new L(),
          };
          break;
      }
      return ((i[t.id] = e), e);
    },
  };
}
function Rg() {
  const i = {};
  return {
    get: function (t) {
      if (i[t.id] !== void 0) return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new At(),
          };
          break;
        case "SpotLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new At(),
          };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new At(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3,
          };
          break;
      }
      return ((i[t.id] = e), e);
    },
  };
}
let Pg = 0;
function Lg(i, t) {
  return (
    (t.castShadow ? 2 : 0) -
    (i.castShadow ? 2 : 0) +
    (t.map ? 1 : 0) -
    (i.map ? 1 : 0)
  );
}
function Dg(i) {
  const t = new Cg(),
    e = Rg(),
    n = {
      version: 0,
      hash: {
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1,
        numSpotMaps: -1,
        numLightProbes: -1,
      },
      ambient: [0, 0, 0],
      probe: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotLightMap: [],
      spotShadow: [],
      spotShadowMap: [],
      spotLightMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: [],
      numSpotLightShadowsWithMaps: 0,
      numLightProbes: 0,
    };
  for (let c = 0; c < 9; c++) n.probe.push(new L());
  const s = new L(),
    r = new ye(),
    o = new ye();
  function a(c) {
    let h = 0,
      u = 0,
      d = 0;
    for (let y = 0; y < 9; y++) n.probe[y].set(0, 0, 0);
    let p = 0,
      g = 0,
      v = 0,
      m = 0,
      f = 0,
      x = 0,
      M = 0,
      _ = 0,
      C = 0,
      P = 0,
      R = 0;
    c.sort(Lg);
    for (let y = 0, S = c.length; y < S; y++) {
      const I = c[y],
        X = I.color,
        W = I.intensity,
        Z = I.distance,
        $ = I.shadow && I.shadow.map ? I.shadow.map.texture : null;
      if (I.isAmbientLight) ((h += X.r * W), (u += X.g * W), (d += X.b * W));
      else if (I.isLightProbe) {
        for (let U = 0; U < 9; U++)
          n.probe[U].addScaledVector(I.sh.coefficients[U], W);
        R++;
      } else if (I.isDirectionalLight) {
        const U = t.get(I);
        if ((U.color.copy(I.color).multiplyScalar(I.intensity), I.castShadow)) {
          const K = I.shadow,
            G = e.get(I);
          ((G.shadowIntensity = K.intensity),
            (G.shadowBias = K.bias),
            (G.shadowNormalBias = K.normalBias),
            (G.shadowRadius = K.radius),
            (G.shadowMapSize = K.mapSize),
            (n.directionalShadow[p] = G),
            (n.directionalShadowMap[p] = $),
            (n.directionalShadowMatrix[p] = I.shadow.matrix),
            x++);
        }
        ((n.directional[p] = U), p++);
      } else if (I.isSpotLight) {
        const U = t.get(I);
        (U.position.setFromMatrixPosition(I.matrixWorld),
          U.color.copy(X).multiplyScalar(W),
          (U.distance = Z),
          (U.coneCos = Math.cos(I.angle)),
          (U.penumbraCos = Math.cos(I.angle * (1 - I.penumbra))),
          (U.decay = I.decay),
          (n.spot[v] = U));
        const K = I.shadow;
        if (
          (I.map &&
            ((n.spotLightMap[C] = I.map),
            C++,
            K.updateMatrices(I),
            I.castShadow && P++),
          (n.spotLightMatrix[v] = K.matrix),
          I.castShadow)
        ) {
          const G = e.get(I);
          ((G.shadowIntensity = K.intensity),
            (G.shadowBias = K.bias),
            (G.shadowNormalBias = K.normalBias),
            (G.shadowRadius = K.radius),
            (G.shadowMapSize = K.mapSize),
            (n.spotShadow[v] = G),
            (n.spotShadowMap[v] = $),
            _++);
        }
        v++;
      } else if (I.isRectAreaLight) {
        const U = t.get(I);
        (U.color.copy(X).multiplyScalar(W),
          U.halfWidth.set(I.width * 0.5, 0, 0),
          U.halfHeight.set(0, I.height * 0.5, 0),
          (n.rectArea[m] = U),
          m++);
      } else if (I.isPointLight) {
        const U = t.get(I);
        if (
          (U.color.copy(I.color).multiplyScalar(I.intensity),
          (U.distance = I.distance),
          (U.decay = I.decay),
          I.castShadow)
        ) {
          const K = I.shadow,
            G = e.get(I);
          ((G.shadowIntensity = K.intensity),
            (G.shadowBias = K.bias),
            (G.shadowNormalBias = K.normalBias),
            (G.shadowRadius = K.radius),
            (G.shadowMapSize = K.mapSize),
            (G.shadowCameraNear = K.camera.near),
            (G.shadowCameraFar = K.camera.far),
            (n.pointShadow[g] = G),
            (n.pointShadowMap[g] = $),
            (n.pointShadowMatrix[g] = I.shadow.matrix),
            M++);
        }
        ((n.point[g] = U), g++);
      } else if (I.isHemisphereLight) {
        const U = t.get(I);
        (U.skyColor.copy(I.color).multiplyScalar(W),
          U.groundColor.copy(I.groundColor).multiplyScalar(W),
          (n.hemi[f] = U),
          f++);
      }
    }
    (m > 0 &&
      (i.has("OES_texture_float_linear") === !0
        ? ((n.rectAreaLTC1 = Ht.LTC_FLOAT_1), (n.rectAreaLTC2 = Ht.LTC_FLOAT_2))
        : ((n.rectAreaLTC1 = Ht.LTC_HALF_1), (n.rectAreaLTC2 = Ht.LTC_HALF_2))),
      (n.ambient[0] = h),
      (n.ambient[1] = u),
      (n.ambient[2] = d));
    const D = n.hash;
    (D.directionalLength !== p ||
      D.pointLength !== g ||
      D.spotLength !== v ||
      D.rectAreaLength !== m ||
      D.hemiLength !== f ||
      D.numDirectionalShadows !== x ||
      D.numPointShadows !== M ||
      D.numSpotShadows !== _ ||
      D.numSpotMaps !== C ||
      D.numLightProbes !== R) &&
      ((n.directional.length = p),
      (n.spot.length = v),
      (n.rectArea.length = m),
      (n.point.length = g),
      (n.hemi.length = f),
      (n.directionalShadow.length = x),
      (n.directionalShadowMap.length = x),
      (n.pointShadow.length = M),
      (n.pointShadowMap.length = M),
      (n.spotShadow.length = _),
      (n.spotShadowMap.length = _),
      (n.directionalShadowMatrix.length = x),
      (n.pointShadowMatrix.length = M),
      (n.spotLightMatrix.length = _ + C - P),
      (n.spotLightMap.length = C),
      (n.numSpotLightShadowsWithMaps = P),
      (n.numLightProbes = R),
      (D.directionalLength = p),
      (D.pointLength = g),
      (D.spotLength = v),
      (D.rectAreaLength = m),
      (D.hemiLength = f),
      (D.numDirectionalShadows = x),
      (D.numPointShadows = M),
      (D.numSpotShadows = _),
      (D.numSpotMaps = C),
      (D.numLightProbes = R),
      (n.version = Pg++));
  }
  function l(c, h) {
    let u = 0,
      d = 0,
      p = 0,
      g = 0,
      v = 0;
    const m = h.matrixWorldInverse;
    for (let f = 0, x = c.length; f < x; f++) {
      const M = c[f];
      if (M.isDirectionalLight) {
        const _ = n.directional[u];
        (_.direction.setFromMatrixPosition(M.matrixWorld),
          s.setFromMatrixPosition(M.target.matrixWorld),
          _.direction.sub(s),
          _.direction.transformDirection(m),
          u++);
      } else if (M.isSpotLight) {
        const _ = n.spot[p];
        (_.position.setFromMatrixPosition(M.matrixWorld),
          _.position.applyMatrix4(m),
          _.direction.setFromMatrixPosition(M.matrixWorld),
          s.setFromMatrixPosition(M.target.matrixWorld),
          _.direction.sub(s),
          _.direction.transformDirection(m),
          p++);
      } else if (M.isRectAreaLight) {
        const _ = n.rectArea[g];
        (_.position.setFromMatrixPosition(M.matrixWorld),
          _.position.applyMatrix4(m),
          o.identity(),
          r.copy(M.matrixWorld),
          r.premultiply(m),
          o.extractRotation(r),
          _.halfWidth.set(M.width * 0.5, 0, 0),
          _.halfHeight.set(0, M.height * 0.5, 0),
          _.halfWidth.applyMatrix4(o),
          _.halfHeight.applyMatrix4(o),
          g++);
      } else if (M.isPointLight) {
        const _ = n.point[d];
        (_.position.setFromMatrixPosition(M.matrixWorld),
          _.position.applyMatrix4(m),
          d++);
      } else if (M.isHemisphereLight) {
        const _ = n.hemi[v];
        (_.direction.setFromMatrixPosition(M.matrixWorld),
          _.direction.transformDirection(m),
          v++);
      }
    }
  }
  return { setup: a, setupView: l, state: n };
}
function Ec(i) {
  const t = new Dg(i),
    e = [],
    n = [];
  function s(h) {
    ((c.camera = h), (e.length = 0), (n.length = 0));
  }
  function r(h) {
    e.push(h);
  }
  function o(h) {
    n.push(h);
  }
  function a() {
    t.setup(e);
  }
  function l(h) {
    t.setupView(e, h);
  }
  const c = {
    lightsArray: e,
    shadowsArray: n,
    camera: null,
    lights: t,
    transmissionRenderTarget: {},
  };
  return {
    init: s,
    state: c,
    setupLights: a,
    setupLightsView: l,
    pushLight: r,
    pushShadow: o,
  };
}
function Ig(i) {
  let t = new WeakMap();
  function e(s, r = 0) {
    const o = t.get(s);
    let a;
    return (
      o === void 0
        ? ((a = new Ec(i)), t.set(s, [a]))
        : r >= o.length
          ? ((a = new Ec(i)), o.push(a))
          : (a = o[r]),
      a
    );
  }
  function n() {
    t = new WeakMap();
  }
  return { get: e, dispose: n };
}
const Ng = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
  Ug = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function Fg(i, t, e) {
  let n = new nl();
  const s = new At(),
    r = new At(),
    o = new ke(),
    a = new ef({ depthPacking: xu }),
    l = new nf(),
    c = {},
    h = e.maxTextureSize,
    u = { [ci]: un, [un]: ci, [sn]: sn },
    d = new Ln({
      defines: { VSM_SAMPLES: 8 },
      uniforms: {
        shadow_pass: { value: null },
        resolution: { value: new At() },
        radius: { value: 4 },
      },
      vertexShader: Ng,
      fragmentShader: Ug,
    }),
    p = d.clone();
  p.defines.HORIZONTAL_PASS = 1;
  const g = new Ee();
  g.setAttribute(
    "position",
    new qe(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3),
  );
  const v = new Y(g, d),
    m = this;
  ((this.enabled = !1),
    (this.autoUpdate = !0),
    (this.needsUpdate = !1),
    (this.type = Yc));
  let f = this.type;
  this.render = function (P, R, D) {
    if (
      m.enabled === !1 ||
      (m.autoUpdate === !1 && m.needsUpdate === !1) ||
      P.length === 0
    )
      return;
    const y = i.getRenderTarget(),
      S = i.getActiveCubeFace(),
      I = i.getActiveMipmapLevel(),
      X = i.state;
    (X.setBlending(ai),
      X.buffers.color.setClear(1, 1, 1, 1),
      X.buffers.depth.setTest(!0),
      X.setScissorTest(!1));
    const W = f !== Gn && this.type === Gn,
      Z = f === Gn && this.type !== Gn;
    for (let $ = 0, U = P.length; $ < U; $++) {
      const K = P[$],
        G = K.shadow;
      if (G === void 0) {
        console.warn("THREE.WebGLShadowMap:", K, "has no shadow.");
        continue;
      }
      if (G.autoUpdate === !1 && G.needsUpdate === !1) continue;
      s.copy(G.mapSize);
      const ct = G.getFrameExtents();
      if (
        (s.multiply(ct),
        r.copy(G.mapSize),
        (s.x > h || s.y > h) &&
          (s.x > h &&
            ((r.x = Math.floor(h / ct.x)),
            (s.x = r.x * ct.x),
            (G.mapSize.x = r.x)),
          s.y > h &&
            ((r.y = Math.floor(h / ct.y)),
            (s.y = r.y * ct.y),
            (G.mapSize.y = r.y))),
        G.map === null || W === !0 || Z === !0)
      ) {
        const vt = this.type !== Gn ? { minFilter: pn, magFilter: pn } : {};
        (G.map !== null && G.map.dispose(),
          (G.map = new Ai(s.x, s.y, vt)),
          (G.map.texture.name = K.name + ".shadowMap"),
          G.camera.updateProjectionMatrix());
      }
      (i.setRenderTarget(G.map), i.clear());
      const mt = G.getViewportCount();
      for (let vt = 0; vt < mt; vt++) {
        const Ct = G.getViewport(vt);
        (o.set(r.x * Ct.x, r.y * Ct.y, r.x * Ct.z, r.y * Ct.w),
          X.viewport(o),
          G.updateMatrices(K, vt),
          (n = G.getFrustum()),
          _(R, D, G.camera, K, this.type));
      }
      (G.isPointLightShadow !== !0 && this.type === Gn && x(G, D),
        (G.needsUpdate = !1));
    }
    ((f = this.type), (m.needsUpdate = !1), i.setRenderTarget(y, S, I));
  };
  function x(P, R) {
    const D = t.update(v);
    (d.defines.VSM_SAMPLES !== P.blurSamples &&
      ((d.defines.VSM_SAMPLES = P.blurSamples),
      (p.defines.VSM_SAMPLES = P.blurSamples),
      (d.needsUpdate = !0),
      (p.needsUpdate = !0)),
      P.mapPass === null && (P.mapPass = new Ai(s.x, s.y)),
      (d.uniforms.shadow_pass.value = P.map.texture),
      (d.uniforms.resolution.value = P.mapSize),
      (d.uniforms.radius.value = P.radius),
      i.setRenderTarget(P.mapPass),
      i.clear(),
      i.renderBufferDirect(R, null, D, d, v, null),
      (p.uniforms.shadow_pass.value = P.mapPass.texture),
      (p.uniforms.resolution.value = P.mapSize),
      (p.uniforms.radius.value = P.radius),
      i.setRenderTarget(P.map),
      i.clear(),
      i.renderBufferDirect(R, null, D, p, v, null));
  }
  function M(P, R, D, y) {
    let S = null;
    const I =
      D.isPointLight === !0 ? P.customDistanceMaterial : P.customDepthMaterial;
    if (I !== void 0) S = I;
    else if (
      ((S = D.isPointLight === !0 ? l : a),
      (i.localClippingEnabled &&
        R.clipShadows === !0 &&
        Array.isArray(R.clippingPlanes) &&
        R.clippingPlanes.length !== 0) ||
        (R.displacementMap && R.displacementScale !== 0) ||
        (R.alphaMap && R.alphaTest > 0) ||
        (R.map && R.alphaTest > 0))
    ) {
      const X = S.uuid,
        W = R.uuid;
      let Z = c[X];
      Z === void 0 && ((Z = {}), (c[X] = Z));
      let $ = Z[W];
      ($ === void 0 &&
        (($ = S.clone()), (Z[W] = $), R.addEventListener("dispose", C)),
        (S = $));
    }
    if (
      ((S.visible = R.visible),
      (S.wireframe = R.wireframe),
      y === Gn
        ? (S.side = R.shadowSide !== null ? R.shadowSide : R.side)
        : (S.side = R.shadowSide !== null ? R.shadowSide : u[R.side]),
      (S.alphaMap = R.alphaMap),
      (S.alphaTest = R.alphaTest),
      (S.map = R.map),
      (S.clipShadows = R.clipShadows),
      (S.clippingPlanes = R.clippingPlanes),
      (S.clipIntersection = R.clipIntersection),
      (S.displacementMap = R.displacementMap),
      (S.displacementScale = R.displacementScale),
      (S.displacementBias = R.displacementBias),
      (S.wireframeLinewidth = R.wireframeLinewidth),
      (S.linewidth = R.linewidth),
      D.isPointLight === !0 && S.isMeshDistanceMaterial === !0)
    ) {
      const X = i.properties.get(S);
      X.light = D;
    }
    return S;
  }
  function _(P, R, D, y, S) {
    if (P.visible === !1) return;
    if (
      P.layers.test(R.layers) &&
      (P.isMesh || P.isLine || P.isPoints) &&
      (P.castShadow || (P.receiveShadow && S === Gn)) &&
      (!P.frustumCulled || n.intersectsObject(P))
    ) {
      P.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse, P.matrixWorld);
      const W = t.update(P),
        Z = P.material;
      if (Array.isArray(Z)) {
        const $ = W.groups;
        for (let U = 0, K = $.length; U < K; U++) {
          const G = $[U],
            ct = Z[G.materialIndex];
          if (ct && ct.visible) {
            const mt = M(P, ct, y, S);
            (P.onBeforeShadow(i, P, R, D, W, mt, G),
              i.renderBufferDirect(D, null, W, mt, P, G),
              P.onAfterShadow(i, P, R, D, W, mt, G));
          }
        }
      } else if (Z.visible) {
        const $ = M(P, Z, y, S);
        (P.onBeforeShadow(i, P, R, D, W, $, null),
          i.renderBufferDirect(D, null, W, $, P, null),
          P.onAfterShadow(i, P, R, D, W, $, null));
      }
    }
    const X = P.children;
    for (let W = 0, Z = X.length; W < Z; W++) _(X[W], R, D, y, S);
  }
  function C(P) {
    P.target.removeEventListener("dispose", C);
    for (const D in c) {
      const y = c[D],
        S = P.target.uuid;
      S in y && (y[S].dispose(), delete y[S]);
    }
  }
}
const Og = {
  [ia]: sa,
  [ra]: la,
  [oa]: ca,
  [cs]: aa,
  [sa]: ia,
  [la]: ra,
  [ca]: oa,
  [aa]: cs,
};
function Bg(i, t) {
  function e() {
    let z = !1;
    const Nt = new ke();
    let st = null;
    const pt = new ke(0, 0, 0, 0);
    return {
      setMask: function (Ft) {
        st !== Ft && !z && (i.colorMask(Ft, Ft, Ft, Ft), (st = Ft));
      },
      setLocked: function (Ft) {
        z = Ft;
      },
      setClear: function (Ft, Dt, ne, be, Ae) {
        (Ae === !0 && ((Ft *= be), (Dt *= be), (ne *= be)),
          Nt.set(Ft, Dt, ne, be),
          pt.equals(Nt) === !1 && (i.clearColor(Ft, Dt, ne, be), pt.copy(Nt)));
      },
      reset: function () {
        ((z = !1), (st = null), pt.set(-1, 0, 0, 0));
      },
    };
  }
  function n() {
    let z = !1,
      Nt = !1,
      st = null,
      pt = null,
      Ft = null;
    return {
      setReversed: function (Dt) {
        if (Nt !== Dt) {
          const ne = t.get("EXT_clip_control");
          Nt
            ? ne.clipControlEXT(ne.LOWER_LEFT_EXT, ne.ZERO_TO_ONE_EXT)
            : ne.clipControlEXT(ne.LOWER_LEFT_EXT, ne.NEGATIVE_ONE_TO_ONE_EXT);
          const be = Ft;
          ((Ft = null), this.setClear(be));
        }
        Nt = Dt;
      },
      getReversed: function () {
        return Nt;
      },
      setTest: function (Dt) {
        Dt ? ut(i.DEPTH_TEST) : Lt(i.DEPTH_TEST);
      },
      setMask: function (Dt) {
        st !== Dt && !z && (i.depthMask(Dt), (st = Dt));
      },
      setFunc: function (Dt) {
        if ((Nt && (Dt = Og[Dt]), pt !== Dt)) {
          switch (Dt) {
            case ia:
              i.depthFunc(i.NEVER);
              break;
            case sa:
              i.depthFunc(i.ALWAYS);
              break;
            case ra:
              i.depthFunc(i.LESS);
              break;
            case cs:
              i.depthFunc(i.LEQUAL);
              break;
            case oa:
              i.depthFunc(i.EQUAL);
              break;
            case aa:
              i.depthFunc(i.GEQUAL);
              break;
            case la:
              i.depthFunc(i.GREATER);
              break;
            case ca:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          pt = Dt;
        }
      },
      setLocked: function (Dt) {
        z = Dt;
      },
      setClear: function (Dt) {
        Ft !== Dt && (Nt && (Dt = 1 - Dt), i.clearDepth(Dt), (Ft = Dt));
      },
      reset: function () {
        ((z = !1), (st = null), (pt = null), (Ft = null), (Nt = !1));
      },
    };
  }
  function s() {
    let z = !1,
      Nt = null,
      st = null,
      pt = null,
      Ft = null,
      Dt = null,
      ne = null,
      be = null,
      Ae = null;
    return {
      setTest: function (pe) {
        z || (pe ? ut(i.STENCIL_TEST) : Lt(i.STENCIL_TEST));
      },
      setMask: function (pe) {
        Nt !== pe && !z && (i.stencilMask(pe), (Nt = pe));
      },
      setFunc: function (pe, Kt, $t) {
        (st !== pe || pt !== Kt || Ft !== $t) &&
          (i.stencilFunc(pe, Kt, $t), (st = pe), (pt = Kt), (Ft = $t));
      },
      setOp: function (pe, Kt, $t) {
        (Dt !== pe || ne !== Kt || be !== $t) &&
          (i.stencilOp(pe, Kt, $t), (Dt = pe), (ne = Kt), (be = $t));
      },
      setLocked: function (pe) {
        z = pe;
      },
      setClear: function (pe) {
        Ae !== pe && (i.clearStencil(pe), (Ae = pe));
      },
      reset: function () {
        ((z = !1),
          (Nt = null),
          (st = null),
          (pt = null),
          (Ft = null),
          (Dt = null),
          (ne = null),
          (be = null),
          (Ae = null));
      },
    };
  }
  const r = new e(),
    o = new n(),
    a = new s(),
    l = new WeakMap(),
    c = new WeakMap();
  let h = {},
    u = {},
    d = new WeakMap(),
    p = [],
    g = null,
    v = !1,
    m = null,
    f = null,
    x = null,
    M = null,
    _ = null,
    C = null,
    P = null,
    R = new Mt(0, 0, 0),
    D = 0,
    y = !1,
    S = null,
    I = null,
    X = null,
    W = null,
    Z = null;
  const $ = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let U = !1,
    K = 0;
  const G = i.getParameter(i.VERSION);
  G.indexOf("WebGL") !== -1
    ? ((K = parseFloat(/^WebGL (\d)/.exec(G)[1])), (U = K >= 1))
    : G.indexOf("OpenGL ES") !== -1 &&
      ((K = parseFloat(/^OpenGL ES (\d)/.exec(G)[1])), (U = K >= 2));
  let ct = null,
    mt = {};
  const vt = i.getParameter(i.SCISSOR_BOX),
    Ct = i.getParameter(i.VIEWPORT),
    kt = new ke().fromArray(vt),
    J = new ke().fromArray(Ct);
  function ft(z, Nt, st, pt) {
    const Ft = new Uint8Array(4),
      Dt = i.createTexture();
    (i.bindTexture(z, Dt),
      i.texParameteri(z, i.TEXTURE_MIN_FILTER, i.NEAREST),
      i.texParameteri(z, i.TEXTURE_MAG_FILTER, i.NEAREST));
    for (let ne = 0; ne < st; ne++)
      z === i.TEXTURE_3D || z === i.TEXTURE_2D_ARRAY
        ? i.texImage3D(Nt, 0, i.RGBA, 1, 1, pt, 0, i.RGBA, i.UNSIGNED_BYTE, Ft)
        : i.texImage2D(
            Nt + ne,
            0,
            i.RGBA,
            1,
            1,
            0,
            i.RGBA,
            i.UNSIGNED_BYTE,
            Ft,
          );
    return Dt;
  }
  const xt = {};
  ((xt[i.TEXTURE_2D] = ft(i.TEXTURE_2D, i.TEXTURE_2D, 1)),
    (xt[i.TEXTURE_CUBE_MAP] = ft(
      i.TEXTURE_CUBE_MAP,
      i.TEXTURE_CUBE_MAP_POSITIVE_X,
      6,
    )),
    (xt[i.TEXTURE_2D_ARRAY] = ft(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1)),
    (xt[i.TEXTURE_3D] = ft(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1)),
    r.setClear(0, 0, 0, 1),
    o.setClear(1),
    a.setClear(0),
    ut(i.DEPTH_TEST),
    o.setFunc(cs),
    lt(!1),
    Et(ul),
    ut(i.CULL_FACE),
    b(ai));
  function ut(z) {
    h[z] !== !0 && (i.enable(z), (h[z] = !0));
  }
  function Lt(z) {
    h[z] !== !1 && (i.disable(z), (h[z] = !1));
  }
  function Rt(z, Nt) {
    return u[z] !== Nt
      ? (i.bindFramebuffer(z, Nt),
        (u[z] = Nt),
        z === i.DRAW_FRAMEBUFFER && (u[i.FRAMEBUFFER] = Nt),
        z === i.FRAMEBUFFER && (u[i.DRAW_FRAMEBUFFER] = Nt),
        !0)
      : !1;
  }
  function _t(z, Nt) {
    let st = p,
      pt = !1;
    if (z) {
      ((st = d.get(Nt)), st === void 0 && ((st = []), d.set(Nt, st)));
      const Ft = z.textures;
      if (st.length !== Ft.length || st[0] !== i.COLOR_ATTACHMENT0) {
        for (let Dt = 0, ne = Ft.length; Dt < ne; Dt++)
          st[Dt] = i.COLOR_ATTACHMENT0 + Dt;
        ((st.length = Ft.length), (pt = !0));
      }
    } else st[0] !== i.BACK && ((st[0] = i.BACK), (pt = !0));
    pt && i.drawBuffers(st);
  }
  function Vt(z) {
    return g !== z ? (i.useProgram(z), (g = z), !0) : !1;
  }
  const et = {
    [Mi]: i.FUNC_ADD,
    [qh]: i.FUNC_SUBTRACT,
    [Yh]: i.FUNC_REVERSE_SUBTRACT,
  };
  ((et[Kh] = i.MIN), (et[$h] = i.MAX));
  const rt = {
    [Zh]: i.ZERO,
    [Jh]: i.ONE,
    [jh]: i.SRC_COLOR,
    [ea]: i.SRC_ALPHA,
    [su]: i.SRC_ALPHA_SATURATE,
    [nu]: i.DST_COLOR,
    [tu]: i.DST_ALPHA,
    [Qh]: i.ONE_MINUS_SRC_COLOR,
    [na]: i.ONE_MINUS_SRC_ALPHA,
    [iu]: i.ONE_MINUS_DST_COLOR,
    [eu]: i.ONE_MINUS_DST_ALPHA,
    [ru]: i.CONSTANT_COLOR,
    [ou]: i.ONE_MINUS_CONSTANT_COLOR,
    [au]: i.CONSTANT_ALPHA,
    [lu]: i.ONE_MINUS_CONSTANT_ALPHA,
  };
  function b(z, Nt, st, pt, Ft, Dt, ne, be, Ae, pe) {
    if (z === ai) {
      v === !0 && (Lt(i.BLEND), (v = !1));
      return;
    }
    if ((v === !1 && (ut(i.BLEND), (v = !0)), z !== Xh)) {
      if (z !== m || pe !== y) {
        if (
          ((f !== Mi || _ !== Mi) &&
            (i.blendEquation(i.FUNC_ADD), (f = Mi), (_ = Mi)),
          pe)
        )
          switch (z) {
            case wi:
              i.blendFuncSeparate(
                i.ONE,
                i.ONE_MINUS_SRC_ALPHA,
                i.ONE,
                i.ONE_MINUS_SRC_ALPHA,
              );
              break;
            case dl:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case fl:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case pl:
              i.blendFuncSeparate(i.ZERO, i.SRC_COLOR, i.ZERO, i.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", z);
              break;
          }
        else
          switch (z) {
            case wi:
              i.blendFuncSeparate(
                i.SRC_ALPHA,
                i.ONE_MINUS_SRC_ALPHA,
                i.ONE,
                i.ONE_MINUS_SRC_ALPHA,
              );
              break;
            case dl:
              i.blendFunc(i.SRC_ALPHA, i.ONE);
              break;
            case fl:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case pl:
              i.blendFunc(i.ZERO, i.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", z);
              break;
          }
        ((x = null),
          (M = null),
          (C = null),
          (P = null),
          R.set(0, 0, 0),
          (D = 0),
          (m = z),
          (y = pe));
      }
      return;
    }
    ((Ft = Ft || Nt),
      (Dt = Dt || st),
      (ne = ne || pt),
      (Nt !== f || Ft !== _) &&
        (i.blendEquationSeparate(et[Nt], et[Ft]), (f = Nt), (_ = Ft)),
      (st !== x || pt !== M || Dt !== C || ne !== P) &&
        (i.blendFuncSeparate(rt[st], rt[pt], rt[Dt], rt[ne]),
        (x = st),
        (M = pt),
        (C = Dt),
        (P = ne)),
      (be.equals(R) === !1 || Ae !== D) &&
        (i.blendColor(be.r, be.g, be.b, Ae), R.copy(be), (D = Ae)),
      (m = z),
      (y = !1));
  }
  function wt(z, Nt) {
    z.side === sn ? Lt(i.CULL_FACE) : ut(i.CULL_FACE);
    let st = z.side === un;
    (Nt && (st = !st),
      lt(st),
      z.blending === wi && z.transparent === !1
        ? b(ai)
        : b(
            z.blending,
            z.blendEquation,
            z.blendSrc,
            z.blendDst,
            z.blendEquationAlpha,
            z.blendSrcAlpha,
            z.blendDstAlpha,
            z.blendColor,
            z.blendAlpha,
            z.premultipliedAlpha,
          ),
      o.setFunc(z.depthFunc),
      o.setTest(z.depthTest),
      o.setMask(z.depthWrite),
      r.setMask(z.colorWrite));
    const pt = z.stencilWrite;
    (a.setTest(pt),
      pt &&
        (a.setMask(z.stencilWriteMask),
        a.setFunc(z.stencilFunc, z.stencilRef, z.stencilFuncMask),
        a.setOp(z.stencilFail, z.stencilZFail, z.stencilZPass)),
      Gt(z.polygonOffset, z.polygonOffsetFactor, z.polygonOffsetUnits),
      z.alphaToCoverage === !0
        ? ut(i.SAMPLE_ALPHA_TO_COVERAGE)
        : Lt(i.SAMPLE_ALPHA_TO_COVERAGE));
  }
  function lt(z) {
    S !== z && (z ? i.frontFace(i.CW) : i.frontFace(i.CCW), (S = z));
  }
  function Et(z) {
    (z !== Vh
      ? (ut(i.CULL_FACE),
        z !== I &&
          (z === ul
            ? i.cullFace(i.BACK)
            : z === Wh
              ? i.cullFace(i.FRONT)
              : i.cullFace(i.FRONT_AND_BACK)))
      : Lt(i.CULL_FACE),
      (I = z));
  }
  function dt(z) {
    z !== X && (U && i.lineWidth(z), (X = z));
  }
  function Gt(z, Nt, st) {
    z
      ? (ut(i.POLYGON_OFFSET_FILL),
        (W !== Nt || Z !== st) && (i.polygonOffset(Nt, st), (W = Nt), (Z = st)))
      : Lt(i.POLYGON_OFFSET_FILL);
  }
  function St(z) {
    z ? ut(i.SCISSOR_TEST) : Lt(i.SCISSOR_TEST);
  }
  function A(z) {
    (z === void 0 && (z = i.TEXTURE0 + $ - 1),
      ct !== z && (i.activeTexture(z), (ct = z)));
  }
  function E(z, Nt, st) {
    st === void 0 && (ct === null ? (st = i.TEXTURE0 + $ - 1) : (st = ct));
    let pt = mt[st];
    (pt === void 0 && ((pt = { type: void 0, texture: void 0 }), (mt[st] = pt)),
      (pt.type !== z || pt.texture !== Nt) &&
        (ct !== st && (i.activeTexture(st), (ct = st)),
        i.bindTexture(z, Nt || xt[z]),
        (pt.type = z),
        (pt.texture = Nt)));
  }
  function k() {
    const z = mt[ct];
    z !== void 0 &&
      z.type !== void 0 &&
      (i.bindTexture(z.type, null), (z.type = void 0), (z.texture = void 0));
  }
  function it() {
    try {
      i.compressedTexImage2D.apply(i, arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function at() {
    try {
      i.compressedTexImage3D.apply(i, arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function ot() {
    try {
      i.texSubImage2D.apply(i, arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function Wt() {
    try {
      i.texSubImage3D.apply(i, arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function Pt() {
    try {
      i.compressedTexSubImage2D.apply(i, arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function Bt() {
    try {
      i.compressedTexSubImage3D.apply(i, arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function re() {
    try {
      i.texStorage2D.apply(i, arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function gt() {
    try {
      i.texStorage3D.apply(i, arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function Ut() {
    try {
      i.texImage2D.apply(i, arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function Jt() {
    try {
      i.texImage3D.apply(i, arguments);
    } catch (z) {
      console.error("THREE.WebGLState:", z);
    }
  }
  function jt(z) {
    kt.equals(z) === !1 && (i.scissor(z.x, z.y, z.z, z.w), kt.copy(z));
  }
  function It(z) {
    J.equals(z) === !1 && (i.viewport(z.x, z.y, z.z, z.w), J.copy(z));
  }
  function oe(z, Nt) {
    let st = c.get(Nt);
    st === void 0 && ((st = new WeakMap()), c.set(Nt, st));
    let pt = st.get(z);
    pt === void 0 && ((pt = i.getUniformBlockIndex(Nt, z.name)), st.set(z, pt));
  }
  function te(z, Nt) {
    const pt = c.get(Nt).get(z);
    l.get(Nt) !== pt &&
      (i.uniformBlockBinding(Nt, pt, z.__bindingPointIndex), l.set(Nt, pt));
  }
  function fe() {
    (i.disable(i.BLEND),
      i.disable(i.CULL_FACE),
      i.disable(i.DEPTH_TEST),
      i.disable(i.POLYGON_OFFSET_FILL),
      i.disable(i.SCISSOR_TEST),
      i.disable(i.STENCIL_TEST),
      i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),
      i.blendEquation(i.FUNC_ADD),
      i.blendFunc(i.ONE, i.ZERO),
      i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO),
      i.blendColor(0, 0, 0, 0),
      i.colorMask(!0, !0, !0, !0),
      i.clearColor(0, 0, 0, 0),
      i.depthMask(!0),
      i.depthFunc(i.LESS),
      o.setReversed(!1),
      i.clearDepth(1),
      i.stencilMask(4294967295),
      i.stencilFunc(i.ALWAYS, 0, 4294967295),
      i.stencilOp(i.KEEP, i.KEEP, i.KEEP),
      i.clearStencil(0),
      i.cullFace(i.BACK),
      i.frontFace(i.CCW),
      i.polygonOffset(0, 0),
      i.activeTexture(i.TEXTURE0),
      i.bindFramebuffer(i.FRAMEBUFFER, null),
      i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
      i.bindFramebuffer(i.READ_FRAMEBUFFER, null),
      i.useProgram(null),
      i.lineWidth(1),
      i.scissor(0, 0, i.canvas.width, i.canvas.height),
      i.viewport(0, 0, i.canvas.width, i.canvas.height),
      (h = {}),
      (ct = null),
      (mt = {}),
      (u = {}),
      (d = new WeakMap()),
      (p = []),
      (g = null),
      (v = !1),
      (m = null),
      (f = null),
      (x = null),
      (M = null),
      (_ = null),
      (C = null),
      (P = null),
      (R = new Mt(0, 0, 0)),
      (D = 0),
      (y = !1),
      (S = null),
      (I = null),
      (X = null),
      (W = null),
      (Z = null),
      kt.set(0, 0, i.canvas.width, i.canvas.height),
      J.set(0, 0, i.canvas.width, i.canvas.height),
      r.reset(),
      o.reset(),
      a.reset());
  }
  return {
    buffers: { color: r, depth: o, stencil: a },
    enable: ut,
    disable: Lt,
    bindFramebuffer: Rt,
    drawBuffers: _t,
    useProgram: Vt,
    setBlending: b,
    setMaterial: wt,
    setFlipSided: lt,
    setCullFace: Et,
    setLineWidth: dt,
    setPolygonOffset: Gt,
    setScissorTest: St,
    activeTexture: A,
    bindTexture: E,
    unbindTexture: k,
    compressedTexImage2D: it,
    compressedTexImage3D: at,
    texImage2D: Ut,
    texImage3D: Jt,
    updateUBOMapping: oe,
    uniformBlockBinding: te,
    texStorage2D: re,
    texStorage3D: gt,
    texSubImage2D: ot,
    texSubImage3D: Wt,
    compressedTexSubImage2D: Pt,
    compressedTexSubImage3D: Bt,
    scissor: jt,
    viewport: It,
    reset: fe,
  };
}
function zg(i, t, e, n, s, r, o) {
  const a = t.has("WEBGL_multisampled_render_to_texture")
      ? t.get("WEBGL_multisampled_render_to_texture")
      : null,
    l =
      typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent),
    c = new At(),
    h = new WeakMap();
  let u;
  const d = new WeakMap();
  let p = !1;
  try {
    p =
      typeof OffscreenCanvas < "u" &&
      new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {}
  function g(A, E) {
    return p ? new OffscreenCanvas(A, E) : Xs("canvas");
  }
  function v(A, E, k) {
    let it = 1;
    const at = St(A);
    if (
      ((at.width > k || at.height > k) &&
        (it = k / Math.max(at.width, at.height)),
      it < 1)
    )
      if (
        (typeof HTMLImageElement < "u" && A instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < "u" && A instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < "u" && A instanceof ImageBitmap) ||
        (typeof VideoFrame < "u" && A instanceof VideoFrame)
      ) {
        const ot = Math.floor(it * at.width),
          Wt = Math.floor(it * at.height);
        u === void 0 && (u = g(ot, Wt));
        const Pt = E ? g(ot, Wt) : u;
        return (
          (Pt.width = ot),
          (Pt.height = Wt),
          Pt.getContext("2d").drawImage(A, 0, 0, ot, Wt),
          console.warn(
            "THREE.WebGLRenderer: Texture has been resized from (" +
              at.width +
              "x" +
              at.height +
              ") to (" +
              ot +
              "x" +
              Wt +
              ").",
          ),
          Pt
        );
      } else
        return (
          "data" in A &&
            console.warn(
              "THREE.WebGLRenderer: Image in DataTexture is too big (" +
                at.width +
                "x" +
                at.height +
                ").",
            ),
          A
        );
    return A;
  }
  function m(A) {
    return A.generateMipmaps;
  }
  function f(A) {
    i.generateMipmap(A);
  }
  function x(A) {
    return A.isWebGLCubeRenderTarget
      ? i.TEXTURE_CUBE_MAP
      : A.isWebGL3DRenderTarget
        ? i.TEXTURE_3D
        : A.isWebGLArrayRenderTarget || A.isCompressedArrayTexture
          ? i.TEXTURE_2D_ARRAY
          : i.TEXTURE_2D;
  }
  function M(A, E, k, it, at = !1) {
    if (A !== null) {
      if (i[A] !== void 0) return i[A];
      console.warn(
        "THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" +
          A +
          "'",
      );
    }
    let ot = E;
    if (
      (E === i.RED &&
        (k === i.FLOAT && (ot = i.R32F),
        k === i.HALF_FLOAT && (ot = i.R16F),
        k === i.UNSIGNED_BYTE && (ot = i.R8)),
      E === i.RED_INTEGER &&
        (k === i.UNSIGNED_BYTE && (ot = i.R8UI),
        k === i.UNSIGNED_SHORT && (ot = i.R16UI),
        k === i.UNSIGNED_INT && (ot = i.R32UI),
        k === i.BYTE && (ot = i.R8I),
        k === i.SHORT && (ot = i.R16I),
        k === i.INT && (ot = i.R32I)),
      E === i.RG &&
        (k === i.FLOAT && (ot = i.RG32F),
        k === i.HALF_FLOAT && (ot = i.RG16F),
        k === i.UNSIGNED_BYTE && (ot = i.RG8)),
      E === i.RG_INTEGER &&
        (k === i.UNSIGNED_BYTE && (ot = i.RG8UI),
        k === i.UNSIGNED_SHORT && (ot = i.RG16UI),
        k === i.UNSIGNED_INT && (ot = i.RG32UI),
        k === i.BYTE && (ot = i.RG8I),
        k === i.SHORT && (ot = i.RG16I),
        k === i.INT && (ot = i.RG32I)),
      E === i.RGB_INTEGER &&
        (k === i.UNSIGNED_BYTE && (ot = i.RGB8UI),
        k === i.UNSIGNED_SHORT && (ot = i.RGB16UI),
        k === i.UNSIGNED_INT && (ot = i.RGB32UI),
        k === i.BYTE && (ot = i.RGB8I),
        k === i.SHORT && (ot = i.RGB16I),
        k === i.INT && (ot = i.RGB32I)),
      E === i.RGBA_INTEGER &&
        (k === i.UNSIGNED_BYTE && (ot = i.RGBA8UI),
        k === i.UNSIGNED_SHORT && (ot = i.RGBA16UI),
        k === i.UNSIGNED_INT && (ot = i.RGBA32UI),
        k === i.BYTE && (ot = i.RGBA8I),
        k === i.SHORT && (ot = i.RGBA16I),
        k === i.INT && (ot = i.RGBA32I)),
      E === i.RGB && k === i.UNSIGNED_INT_5_9_9_9_REV && (ot = i.RGB9_E5),
      E === i.RGBA)
    ) {
      const Wt = at ? Hr : Se.getTransfer(it);
      (k === i.FLOAT && (ot = i.RGBA32F),
        k === i.HALF_FLOAT && (ot = i.RGBA16F),
        k === i.UNSIGNED_BYTE && (ot = Wt === De ? i.SRGB8_ALPHA8 : i.RGBA8),
        k === i.UNSIGNED_SHORT_4_4_4_4 && (ot = i.RGBA4),
        k === i.UNSIGNED_SHORT_5_5_5_1 && (ot = i.RGB5_A1));
    }
    return (
      (ot === i.R16F ||
        ot === i.R32F ||
        ot === i.RG16F ||
        ot === i.RG32F ||
        ot === i.RGBA16F ||
        ot === i.RGBA32F) &&
        t.get("EXT_color_buffer_float"),
      ot
    );
  }
  function _(A, E) {
    let k;
    return (
      A
        ? E === null || E === Ti || E === ds
          ? (k = i.DEPTH24_STENCIL8)
          : E === Rn
            ? (k = i.DEPTH32F_STENCIL8)
            : E === Vs &&
              ((k = i.DEPTH24_STENCIL8),
              console.warn(
                "DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.",
              ))
        : E === null || E === Ti || E === ds
          ? (k = i.DEPTH_COMPONENT24)
          : E === Rn
            ? (k = i.DEPTH_COMPONENT32F)
            : E === Vs && (k = i.DEPTH_COMPONENT16),
      k
    );
  }
  function C(A, E) {
    return m(A) === !0 ||
      (A.isFramebufferTexture && A.minFilter !== pn && A.minFilter !== Cn)
      ? Math.log2(Math.max(E.width, E.height)) + 1
      : A.mipmaps !== void 0 && A.mipmaps.length > 0
        ? A.mipmaps.length
        : A.isCompressedTexture && Array.isArray(A.image)
          ? E.mipmaps.length
          : 1;
  }
  function P(A) {
    const E = A.target;
    (E.removeEventListener("dispose", P),
      D(E),
      E.isVideoTexture && h.delete(E));
  }
  function R(A) {
    const E = A.target;
    (E.removeEventListener("dispose", R), S(E));
  }
  function D(A) {
    const E = n.get(A);
    if (E.__webglInit === void 0) return;
    const k = A.source,
      it = d.get(k);
    if (it) {
      const at = it[E.__cacheKey];
      (at.usedTimes--,
        at.usedTimes === 0 && y(A),
        Object.keys(it).length === 0 && d.delete(k));
    }
    n.remove(A);
  }
  function y(A) {
    const E = n.get(A);
    i.deleteTexture(E.__webglTexture);
    const k = A.source,
      it = d.get(k);
    (delete it[E.__cacheKey], o.memory.textures--);
  }
  function S(A) {
    const E = n.get(A);
    if (
      (A.depthTexture && (A.depthTexture.dispose(), n.remove(A.depthTexture)),
      A.isWebGLCubeRenderTarget)
    )
      for (let it = 0; it < 6; it++) {
        if (Array.isArray(E.__webglFramebuffer[it]))
          for (let at = 0; at < E.__webglFramebuffer[it].length; at++)
            i.deleteFramebuffer(E.__webglFramebuffer[it][at]);
        else i.deleteFramebuffer(E.__webglFramebuffer[it]);
        E.__webglDepthbuffer && i.deleteRenderbuffer(E.__webglDepthbuffer[it]);
      }
    else {
      if (Array.isArray(E.__webglFramebuffer))
        for (let it = 0; it < E.__webglFramebuffer.length; it++)
          i.deleteFramebuffer(E.__webglFramebuffer[it]);
      else i.deleteFramebuffer(E.__webglFramebuffer);
      if (
        (E.__webglDepthbuffer && i.deleteRenderbuffer(E.__webglDepthbuffer),
        E.__webglMultisampledFramebuffer &&
          i.deleteFramebuffer(E.__webglMultisampledFramebuffer),
        E.__webglColorRenderbuffer)
      )
        for (let it = 0; it < E.__webglColorRenderbuffer.length; it++)
          E.__webglColorRenderbuffer[it] &&
            i.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);
      E.__webglDepthRenderbuffer &&
        i.deleteRenderbuffer(E.__webglDepthRenderbuffer);
    }
    const k = A.textures;
    for (let it = 0, at = k.length; it < at; it++) {
      const ot = n.get(k[it]);
      (ot.__webglTexture &&
        (i.deleteTexture(ot.__webglTexture), o.memory.textures--),
        n.remove(k[it]));
    }
    n.remove(A);
  }
  let I = 0;
  function X() {
    I = 0;
  }
  function W() {
    const A = I;
    return (
      A >= s.maxTextures &&
        console.warn(
          "THREE.WebGLTextures: Trying to use " +
            A +
            " texture units while this GPU supports only " +
            s.maxTextures,
        ),
      (I += 1),
      A
    );
  }
  function Z(A) {
    const E = [];
    return (
      E.push(A.wrapS),
      E.push(A.wrapT),
      E.push(A.wrapR || 0),
      E.push(A.magFilter),
      E.push(A.minFilter),
      E.push(A.anisotropy),
      E.push(A.internalFormat),
      E.push(A.format),
      E.push(A.type),
      E.push(A.generateMipmaps),
      E.push(A.premultiplyAlpha),
      E.push(A.flipY),
      E.push(A.unpackAlignment),
      E.push(A.colorSpace),
      E.join()
    );
  }
  function $(A, E) {
    const k = n.get(A);
    if (
      (A.isVideoTexture && dt(A),
      A.isRenderTargetTexture === !1 &&
        A.version > 0 &&
        k.__version !== A.version)
    ) {
      const it = A.image;
      if (it === null)
        console.warn(
          "THREE.WebGLRenderer: Texture marked for update but no image data found.",
        );
      else if (it.complete === !1)
        console.warn(
          "THREE.WebGLRenderer: Texture marked for update but image is incomplete",
        );
      else {
        J(k, A, E);
        return;
      }
    }
    e.bindTexture(i.TEXTURE_2D, k.__webglTexture, i.TEXTURE0 + E);
  }
  function U(A, E) {
    const k = n.get(A);
    if (A.version > 0 && k.__version !== A.version) {
      J(k, A, E);
      return;
    }
    e.bindTexture(i.TEXTURE_2D_ARRAY, k.__webglTexture, i.TEXTURE0 + E);
  }
  function K(A, E) {
    const k = n.get(A);
    if (A.version > 0 && k.__version !== A.version) {
      J(k, A, E);
      return;
    }
    e.bindTexture(i.TEXTURE_3D, k.__webglTexture, i.TEXTURE0 + E);
  }
  function G(A, E) {
    const k = n.get(A);
    if (A.version > 0 && k.__version !== A.version) {
      ft(k, A, E);
      return;
    }
    e.bindTexture(i.TEXTURE_CUBE_MAP, k.__webglTexture, i.TEXTURE0 + E);
  }
  const ct = { [mn]: i.REPEAT, [Vn]: i.CLAMP_TO_EDGE, [da]: i.MIRRORED_REPEAT },
    mt = {
      [pn]: i.NEAREST,
      [vu]: i.NEAREST_MIPMAP_NEAREST,
      [nr]: i.NEAREST_MIPMAP_LINEAR,
      [Cn]: i.LINEAR,
      [eo]: i.LINEAR_MIPMAP_NEAREST,
      [yi]: i.LINEAR_MIPMAP_LINEAR,
    },
    vt = {
      [Su]: i.NEVER,
      [Au]: i.ALWAYS,
      [yu]: i.LESS,
      [lh]: i.LEQUAL,
      [Eu]: i.EQUAL,
      [Tu]: i.GEQUAL,
      [wu]: i.GREATER,
      [bu]: i.NOTEQUAL,
    };
  function Ct(A, E) {
    if (
      (E.type === Rn &&
        t.has("OES_texture_float_linear") === !1 &&
        (E.magFilter === Cn ||
          E.magFilter === eo ||
          E.magFilter === nr ||
          E.magFilter === yi ||
          E.minFilter === Cn ||
          E.minFilter === eo ||
          E.minFilter === nr ||
          E.minFilter === yi) &&
        console.warn(
          "THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.",
        ),
      i.texParameteri(A, i.TEXTURE_WRAP_S, ct[E.wrapS]),
      i.texParameteri(A, i.TEXTURE_WRAP_T, ct[E.wrapT]),
      (A === i.TEXTURE_3D || A === i.TEXTURE_2D_ARRAY) &&
        i.texParameteri(A, i.TEXTURE_WRAP_R, ct[E.wrapR]),
      i.texParameteri(A, i.TEXTURE_MAG_FILTER, mt[E.magFilter]),
      i.texParameteri(A, i.TEXTURE_MIN_FILTER, mt[E.minFilter]),
      E.compareFunction &&
        (i.texParameteri(A, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE),
        i.texParameteri(A, i.TEXTURE_COMPARE_FUNC, vt[E.compareFunction])),
      t.has("EXT_texture_filter_anisotropic") === !0)
    ) {
      if (
        E.magFilter === pn ||
        (E.minFilter !== nr && E.minFilter !== yi) ||
        (E.type === Rn && t.has("OES_texture_float_linear") === !1)
      )
        return;
      if (E.anisotropy > 1 || n.get(E).__currentAnisotropy) {
        const k = t.get("EXT_texture_filter_anisotropic");
        (i.texParameterf(
          A,
          k.TEXTURE_MAX_ANISOTROPY_EXT,
          Math.min(E.anisotropy, s.getMaxAnisotropy()),
        ),
          (n.get(E).__currentAnisotropy = E.anisotropy));
      }
    }
  }
  function kt(A, E) {
    let k = !1;
    A.__webglInit === void 0 &&
      ((A.__webglInit = !0), E.addEventListener("dispose", P));
    const it = E.source;
    let at = d.get(it);
    at === void 0 && ((at = {}), d.set(it, at));
    const ot = Z(E);
    if (ot !== A.__cacheKey) {
      (at[ot] === void 0 &&
        ((at[ot] = { texture: i.createTexture(), usedTimes: 0 }),
        o.memory.textures++,
        (k = !0)),
        at[ot].usedTimes++);
      const Wt = at[A.__cacheKey];
      (Wt !== void 0 &&
        (at[A.__cacheKey].usedTimes--, Wt.usedTimes === 0 && y(E)),
        (A.__cacheKey = ot),
        (A.__webglTexture = at[ot].texture));
    }
    return k;
  }
  function J(A, E, k) {
    let it = i.TEXTURE_2D;
    ((E.isDataArrayTexture || E.isCompressedArrayTexture) &&
      (it = i.TEXTURE_2D_ARRAY),
      E.isData3DTexture && (it = i.TEXTURE_3D));
    const at = kt(A, E),
      ot = E.source;
    e.bindTexture(it, A.__webglTexture, i.TEXTURE0 + k);
    const Wt = n.get(ot);
    if (ot.version !== Wt.__version || at === !0) {
      e.activeTexture(i.TEXTURE0 + k);
      const Pt = Se.getPrimaries(Se.workingColorSpace),
        Bt = E.colorSpace === oi ? null : Se.getPrimaries(E.colorSpace),
        re =
          E.colorSpace === oi || Pt === Bt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      (i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, E.flipY),
        i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, E.premultiplyAlpha),
        i.pixelStorei(i.UNPACK_ALIGNMENT, E.unpackAlignment),
        i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, re));
      let gt = v(E.image, !1, s.maxTextureSize);
      gt = Gt(E, gt);
      const Ut = r.convert(E.format, E.colorSpace),
        Jt = r.convert(E.type);
      let jt = M(E.internalFormat, Ut, Jt, E.colorSpace, E.isVideoTexture);
      Ct(it, E);
      let It;
      const oe = E.mipmaps,
        te = E.isVideoTexture !== !0,
        fe = Wt.__version === void 0 || at === !0,
        z = ot.dataReady,
        Nt = C(E, gt);
      if (E.isDepthTexture)
        ((jt = _(E.format === fs, E.type)),
          fe &&
            (te
              ? e.texStorage2D(i.TEXTURE_2D, 1, jt, gt.width, gt.height)
              : e.texImage2D(
                  i.TEXTURE_2D,
                  0,
                  jt,
                  gt.width,
                  gt.height,
                  0,
                  Ut,
                  Jt,
                  null,
                )));
      else if (E.isDataTexture)
        if (oe.length > 0) {
          te &&
            fe &&
            e.texStorage2D(i.TEXTURE_2D, Nt, jt, oe[0].width, oe[0].height);
          for (let st = 0, pt = oe.length; st < pt; st++)
            ((It = oe[st]),
              te
                ? z &&
                  e.texSubImage2D(
                    i.TEXTURE_2D,
                    st,
                    0,
                    0,
                    It.width,
                    It.height,
                    Ut,
                    Jt,
                    It.data,
                  )
                : e.texImage2D(
                    i.TEXTURE_2D,
                    st,
                    jt,
                    It.width,
                    It.height,
                    0,
                    Ut,
                    Jt,
                    It.data,
                  ));
          E.generateMipmaps = !1;
        } else
          te
            ? (fe && e.texStorage2D(i.TEXTURE_2D, Nt, jt, gt.width, gt.height),
              z &&
                e.texSubImage2D(
                  i.TEXTURE_2D,
                  0,
                  0,
                  0,
                  gt.width,
                  gt.height,
                  Ut,
                  Jt,
                  gt.data,
                ))
            : e.texImage2D(
                i.TEXTURE_2D,
                0,
                jt,
                gt.width,
                gt.height,
                0,
                Ut,
                Jt,
                gt.data,
              );
      else if (E.isCompressedTexture)
        if (E.isCompressedArrayTexture) {
          te &&
            fe &&
            e.texStorage3D(
              i.TEXTURE_2D_ARRAY,
              Nt,
              jt,
              oe[0].width,
              oe[0].height,
              gt.depth,
            );
          for (let st = 0, pt = oe.length; st < pt; st++)
            if (((It = oe[st]), E.format !== wn))
              if (Ut !== null)
                if (te) {
                  if (z)
                    if (E.layerUpdates.size > 0) {
                      const Ft = Ql(It.width, It.height, E.format, E.type);
                      for (const Dt of E.layerUpdates) {
                        const ne = It.data.subarray(
                          (Dt * Ft) / It.data.BYTES_PER_ELEMENT,
                          ((Dt + 1) * Ft) / It.data.BYTES_PER_ELEMENT,
                        );
                        e.compressedTexSubImage3D(
                          i.TEXTURE_2D_ARRAY,
                          st,
                          0,
                          0,
                          Dt,
                          It.width,
                          It.height,
                          1,
                          Ut,
                          ne,
                        );
                      }
                      E.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(
                        i.TEXTURE_2D_ARRAY,
                        st,
                        0,
                        0,
                        0,
                        It.width,
                        It.height,
                        gt.depth,
                        Ut,
                        It.data,
                      );
                } else
                  e.compressedTexImage3D(
                    i.TEXTURE_2D_ARRAY,
                    st,
                    jt,
                    It.width,
                    It.height,
                    gt.depth,
                    0,
                    It.data,
                    0,
                    0,
                  );
              else
                console.warn(
                  "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                );
            else
              te
                ? z &&
                  e.texSubImage3D(
                    i.TEXTURE_2D_ARRAY,
                    st,
                    0,
                    0,
                    0,
                    It.width,
                    It.height,
                    gt.depth,
                    Ut,
                    Jt,
                    It.data,
                  )
                : e.texImage3D(
                    i.TEXTURE_2D_ARRAY,
                    st,
                    jt,
                    It.width,
                    It.height,
                    gt.depth,
                    0,
                    Ut,
                    Jt,
                    It.data,
                  );
        } else {
          te &&
            fe &&
            e.texStorage2D(i.TEXTURE_2D, Nt, jt, oe[0].width, oe[0].height);
          for (let st = 0, pt = oe.length; st < pt; st++)
            ((It = oe[st]),
              E.format !== wn
                ? Ut !== null
                  ? te
                    ? z &&
                      e.compressedTexSubImage2D(
                        i.TEXTURE_2D,
                        st,
                        0,
                        0,
                        It.width,
                        It.height,
                        Ut,
                        It.data,
                      )
                    : e.compressedTexImage2D(
                        i.TEXTURE_2D,
                        st,
                        jt,
                        It.width,
                        It.height,
                        0,
                        It.data,
                      )
                  : console.warn(
                      "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                    )
                : te
                  ? z &&
                    e.texSubImage2D(
                      i.TEXTURE_2D,
                      st,
                      0,
                      0,
                      It.width,
                      It.height,
                      Ut,
                      Jt,
                      It.data,
                    )
                  : e.texImage2D(
                      i.TEXTURE_2D,
                      st,
                      jt,
                      It.width,
                      It.height,
                      0,
                      Ut,
                      Jt,
                      It.data,
                    ));
        }
      else if (E.isDataArrayTexture)
        if (te) {
          if (
            (fe &&
              e.texStorage3D(
                i.TEXTURE_2D_ARRAY,
                Nt,
                jt,
                gt.width,
                gt.height,
                gt.depth,
              ),
            z)
          )
            if (E.layerUpdates.size > 0) {
              const st = Ql(gt.width, gt.height, E.format, E.type);
              for (const pt of E.layerUpdates) {
                const Ft = gt.data.subarray(
                  (pt * st) / gt.data.BYTES_PER_ELEMENT,
                  ((pt + 1) * st) / gt.data.BYTES_PER_ELEMENT,
                );
                e.texSubImage3D(
                  i.TEXTURE_2D_ARRAY,
                  0,
                  0,
                  0,
                  pt,
                  gt.width,
                  gt.height,
                  1,
                  Ut,
                  Jt,
                  Ft,
                );
              }
              E.clearLayerUpdates();
            } else
              e.texSubImage3D(
                i.TEXTURE_2D_ARRAY,
                0,
                0,
                0,
                0,
                gt.width,
                gt.height,
                gt.depth,
                Ut,
                Jt,
                gt.data,
              );
        } else
          e.texImage3D(
            i.TEXTURE_2D_ARRAY,
            0,
            jt,
            gt.width,
            gt.height,
            gt.depth,
            0,
            Ut,
            Jt,
            gt.data,
          );
      else if (E.isData3DTexture)
        te
          ? (fe &&
              e.texStorage3D(
                i.TEXTURE_3D,
                Nt,
                jt,
                gt.width,
                gt.height,
                gt.depth,
              ),
            z &&
              e.texSubImage3D(
                i.TEXTURE_3D,
                0,
                0,
                0,
                0,
                gt.width,
                gt.height,
                gt.depth,
                Ut,
                Jt,
                gt.data,
              ))
          : e.texImage3D(
              i.TEXTURE_3D,
              0,
              jt,
              gt.width,
              gt.height,
              gt.depth,
              0,
              Ut,
              Jt,
              gt.data,
            );
      else if (E.isFramebufferTexture) {
        if (fe)
          if (te) e.texStorage2D(i.TEXTURE_2D, Nt, jt, gt.width, gt.height);
          else {
            let st = gt.width,
              pt = gt.height;
            for (let Ft = 0; Ft < Nt; Ft++)
              (e.texImage2D(i.TEXTURE_2D, Ft, jt, st, pt, 0, Ut, Jt, null),
                (st >>= 1),
                (pt >>= 1));
          }
      } else if (oe.length > 0) {
        if (te && fe) {
          const st = St(oe[0]);
          e.texStorage2D(i.TEXTURE_2D, Nt, jt, st.width, st.height);
        }
        for (let st = 0, pt = oe.length; st < pt; st++)
          ((It = oe[st]),
            te
              ? z && e.texSubImage2D(i.TEXTURE_2D, st, 0, 0, Ut, Jt, It)
              : e.texImage2D(i.TEXTURE_2D, st, jt, Ut, Jt, It));
        E.generateMipmaps = !1;
      } else if (te) {
        if (fe) {
          const st = St(gt);
          e.texStorage2D(i.TEXTURE_2D, Nt, jt, st.width, st.height);
        }
        z && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, Ut, Jt, gt);
      } else e.texImage2D(i.TEXTURE_2D, 0, jt, Ut, Jt, gt);
      (m(E) && f(it), (Wt.__version = ot.version), E.onUpdate && E.onUpdate(E));
    }
    A.__version = E.version;
  }
  function ft(A, E, k) {
    if (E.image.length !== 6) return;
    const it = kt(A, E),
      at = E.source;
    e.bindTexture(i.TEXTURE_CUBE_MAP, A.__webglTexture, i.TEXTURE0 + k);
    const ot = n.get(at);
    if (at.version !== ot.__version || it === !0) {
      e.activeTexture(i.TEXTURE0 + k);
      const Wt = Se.getPrimaries(Se.workingColorSpace),
        Pt = E.colorSpace === oi ? null : Se.getPrimaries(E.colorSpace),
        Bt =
          E.colorSpace === oi || Wt === Pt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      (i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, E.flipY),
        i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, E.premultiplyAlpha),
        i.pixelStorei(i.UNPACK_ALIGNMENT, E.unpackAlignment),
        i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Bt));
      const re = E.isCompressedTexture || E.image[0].isCompressedTexture,
        gt = E.image[0] && E.image[0].isDataTexture,
        Ut = [];
      for (let pt = 0; pt < 6; pt++)
        (!re && !gt
          ? (Ut[pt] = v(E.image[pt], !0, s.maxCubemapSize))
          : (Ut[pt] = gt ? E.image[pt].image : E.image[pt]),
          (Ut[pt] = Gt(E, Ut[pt])));
      const Jt = Ut[0],
        jt = r.convert(E.format, E.colorSpace),
        It = r.convert(E.type),
        oe = M(E.internalFormat, jt, It, E.colorSpace),
        te = E.isVideoTexture !== !0,
        fe = ot.__version === void 0 || it === !0,
        z = at.dataReady;
      let Nt = C(E, Jt);
      Ct(i.TEXTURE_CUBE_MAP, E);
      let st;
      if (re) {
        te &&
          fe &&
          e.texStorage2D(i.TEXTURE_CUBE_MAP, Nt, oe, Jt.width, Jt.height);
        for (let pt = 0; pt < 6; pt++) {
          st = Ut[pt].mipmaps;
          for (let Ft = 0; Ft < st.length; Ft++) {
            const Dt = st[Ft];
            E.format !== wn
              ? jt !== null
                ? te
                  ? z &&
                    e.compressedTexSubImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + pt,
                      Ft,
                      0,
                      0,
                      Dt.width,
                      Dt.height,
                      jt,
                      Dt.data,
                    )
                  : e.compressedTexImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + pt,
                      Ft,
                      oe,
                      Dt.width,
                      Dt.height,
                      0,
                      Dt.data,
                    )
                : console.warn(
                    "THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()",
                  )
              : te
                ? z &&
                  e.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + pt,
                    Ft,
                    0,
                    0,
                    Dt.width,
                    Dt.height,
                    jt,
                    It,
                    Dt.data,
                  )
                : e.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + pt,
                    Ft,
                    oe,
                    Dt.width,
                    Dt.height,
                    0,
                    jt,
                    It,
                    Dt.data,
                  );
          }
        }
      } else {
        if (((st = E.mipmaps), te && fe)) {
          st.length > 0 && Nt++;
          const pt = St(Ut[0]);
          e.texStorage2D(i.TEXTURE_CUBE_MAP, Nt, oe, pt.width, pt.height);
        }
        for (let pt = 0; pt < 6; pt++)
          if (gt) {
            te
              ? z &&
                e.texSubImage2D(
                  i.TEXTURE_CUBE_MAP_POSITIVE_X + pt,
                  0,
                  0,
                  0,
                  Ut[pt].width,
                  Ut[pt].height,
                  jt,
                  It,
                  Ut[pt].data,
                )
              : e.texImage2D(
                  i.TEXTURE_CUBE_MAP_POSITIVE_X + pt,
                  0,
                  oe,
                  Ut[pt].width,
                  Ut[pt].height,
                  0,
                  jt,
                  It,
                  Ut[pt].data,
                );
            for (let Ft = 0; Ft < st.length; Ft++) {
              const ne = st[Ft].image[pt].image;
              te
                ? z &&
                  e.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + pt,
                    Ft + 1,
                    0,
                    0,
                    ne.width,
                    ne.height,
                    jt,
                    It,
                    ne.data,
                  )
                : e.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + pt,
                    Ft + 1,
                    oe,
                    ne.width,
                    ne.height,
                    0,
                    jt,
                    It,
                    ne.data,
                  );
            }
          } else {
            te
              ? z &&
                e.texSubImage2D(
                  i.TEXTURE_CUBE_MAP_POSITIVE_X + pt,
                  0,
                  0,
                  0,
                  jt,
                  It,
                  Ut[pt],
                )
              : e.texImage2D(
                  i.TEXTURE_CUBE_MAP_POSITIVE_X + pt,
                  0,
                  oe,
                  jt,
                  It,
                  Ut[pt],
                );
            for (let Ft = 0; Ft < st.length; Ft++) {
              const Dt = st[Ft];
              te
                ? z &&
                  e.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + pt,
                    Ft + 1,
                    0,
                    0,
                    jt,
                    It,
                    Dt.image[pt],
                  )
                : e.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + pt,
                    Ft + 1,
                    oe,
                    jt,
                    It,
                    Dt.image[pt],
                  );
            }
          }
      }
      (m(E) && f(i.TEXTURE_CUBE_MAP),
        (ot.__version = at.version),
        E.onUpdate && E.onUpdate(E));
    }
    A.__version = E.version;
  }
  function xt(A, E, k, it, at, ot) {
    const Wt = r.convert(k.format, k.colorSpace),
      Pt = r.convert(k.type),
      Bt = M(k.internalFormat, Wt, Pt, k.colorSpace),
      re = n.get(E),
      gt = n.get(k);
    if (((gt.__renderTarget = E), !re.__hasExternalTextures)) {
      const Ut = Math.max(1, E.width >> ot),
        Jt = Math.max(1, E.height >> ot);
      at === i.TEXTURE_3D || at === i.TEXTURE_2D_ARRAY
        ? e.texImage3D(at, ot, Bt, Ut, Jt, E.depth, 0, Wt, Pt, null)
        : e.texImage2D(at, ot, Bt, Ut, Jt, 0, Wt, Pt, null);
    }
    (e.bindFramebuffer(i.FRAMEBUFFER, A),
      Et(E)
        ? a.framebufferTexture2DMultisampleEXT(
            i.FRAMEBUFFER,
            it,
            at,
            gt.__webglTexture,
            0,
            lt(E),
          )
        : (at === i.TEXTURE_2D ||
            (at >= i.TEXTURE_CUBE_MAP_POSITIVE_X &&
              at <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
          i.framebufferTexture2D(i.FRAMEBUFFER, it, at, gt.__webglTexture, ot),
      e.bindFramebuffer(i.FRAMEBUFFER, null));
  }
  function ut(A, E, k) {
    if ((i.bindRenderbuffer(i.RENDERBUFFER, A), E.depthBuffer)) {
      const it = E.depthTexture,
        at = it && it.isDepthTexture ? it.type : null,
        ot = _(E.stencilBuffer, at),
        Wt = E.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
        Pt = lt(E);
      (Et(E)
        ? a.renderbufferStorageMultisampleEXT(
            i.RENDERBUFFER,
            Pt,
            ot,
            E.width,
            E.height,
          )
        : k
          ? i.renderbufferStorageMultisample(
              i.RENDERBUFFER,
              Pt,
              ot,
              E.width,
              E.height,
            )
          : i.renderbufferStorage(i.RENDERBUFFER, ot, E.width, E.height),
        i.framebufferRenderbuffer(i.FRAMEBUFFER, Wt, i.RENDERBUFFER, A));
    } else {
      const it = E.textures;
      for (let at = 0; at < it.length; at++) {
        const ot = it[at],
          Wt = r.convert(ot.format, ot.colorSpace),
          Pt = r.convert(ot.type),
          Bt = M(ot.internalFormat, Wt, Pt, ot.colorSpace),
          re = lt(E);
        k && Et(E) === !1
          ? i.renderbufferStorageMultisample(
              i.RENDERBUFFER,
              re,
              Bt,
              E.width,
              E.height,
            )
          : Et(E)
            ? a.renderbufferStorageMultisampleEXT(
                i.RENDERBUFFER,
                re,
                Bt,
                E.width,
                E.height,
              )
            : i.renderbufferStorage(i.RENDERBUFFER, Bt, E.width, E.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function Lt(A, E) {
    if (E && E.isWebGLCubeRenderTarget)
      throw new Error(
        "Depth Texture with cube render targets is not supported",
      );
    if (
      (e.bindFramebuffer(i.FRAMEBUFFER, A),
      !(E.depthTexture && E.depthTexture.isDepthTexture))
    )
      throw new Error(
        "renderTarget.depthTexture must be an instance of THREE.DepthTexture",
      );
    const it = n.get(E.depthTexture);
    ((it.__renderTarget = E),
      (!it.__webglTexture ||
        E.depthTexture.image.width !== E.width ||
        E.depthTexture.image.height !== E.height) &&
        ((E.depthTexture.image.width = E.width),
        (E.depthTexture.image.height = E.height),
        (E.depthTexture.needsUpdate = !0)),
      $(E.depthTexture, 0));
    const at = it.__webglTexture,
      ot = lt(E);
    if (E.depthTexture.format === as)
      Et(E)
        ? a.framebufferTexture2DMultisampleEXT(
            i.FRAMEBUFFER,
            i.DEPTH_ATTACHMENT,
            i.TEXTURE_2D,
            at,
            0,
            ot,
          )
        : i.framebufferTexture2D(
            i.FRAMEBUFFER,
            i.DEPTH_ATTACHMENT,
            i.TEXTURE_2D,
            at,
            0,
          );
    else if (E.depthTexture.format === fs)
      Et(E)
        ? a.framebufferTexture2DMultisampleEXT(
            i.FRAMEBUFFER,
            i.DEPTH_STENCIL_ATTACHMENT,
            i.TEXTURE_2D,
            at,
            0,
            ot,
          )
        : i.framebufferTexture2D(
            i.FRAMEBUFFER,
            i.DEPTH_STENCIL_ATTACHMENT,
            i.TEXTURE_2D,
            at,
            0,
          );
    else throw new Error("Unknown depthTexture format");
  }
  function Rt(A) {
    const E = n.get(A),
      k = A.isWebGLCubeRenderTarget === !0;
    if (E.__boundDepthTexture !== A.depthTexture) {
      const it = A.depthTexture;
      if ((E.__depthDisposeCallback && E.__depthDisposeCallback(), it)) {
        const at = () => {
          (delete E.__boundDepthTexture,
            delete E.__depthDisposeCallback,
            it.removeEventListener("dispose", at));
        };
        (it.addEventListener("dispose", at), (E.__depthDisposeCallback = at));
      }
      E.__boundDepthTexture = it;
    }
    if (A.depthTexture && !E.__autoAllocateDepthBuffer) {
      if (k)
        throw new Error(
          "target.depthTexture not supported in Cube render targets",
        );
      Lt(E.__webglFramebuffer, A);
    } else if (k) {
      E.__webglDepthbuffer = [];
      for (let it = 0; it < 6; it++)
        if (
          (e.bindFramebuffer(i.FRAMEBUFFER, E.__webglFramebuffer[it]),
          E.__webglDepthbuffer[it] === void 0)
        )
          ((E.__webglDepthbuffer[it] = i.createRenderbuffer()),
            ut(E.__webglDepthbuffer[it], A, !1));
        else {
          const at = A.stencilBuffer
              ? i.DEPTH_STENCIL_ATTACHMENT
              : i.DEPTH_ATTACHMENT,
            ot = E.__webglDepthbuffer[it];
          (i.bindRenderbuffer(i.RENDERBUFFER, ot),
            i.framebufferRenderbuffer(i.FRAMEBUFFER, at, i.RENDERBUFFER, ot));
        }
    } else if (
      (e.bindFramebuffer(i.FRAMEBUFFER, E.__webglFramebuffer),
      E.__webglDepthbuffer === void 0)
    )
      ((E.__webglDepthbuffer = i.createRenderbuffer()),
        ut(E.__webglDepthbuffer, A, !1));
    else {
      const it = A.stencilBuffer
          ? i.DEPTH_STENCIL_ATTACHMENT
          : i.DEPTH_ATTACHMENT,
        at = E.__webglDepthbuffer;
      (i.bindRenderbuffer(i.RENDERBUFFER, at),
        i.framebufferRenderbuffer(i.FRAMEBUFFER, it, i.RENDERBUFFER, at));
    }
    e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function _t(A, E, k) {
    const it = n.get(A);
    (E !== void 0 &&
      xt(
        it.__webglFramebuffer,
        A,
        A.texture,
        i.COLOR_ATTACHMENT0,
        i.TEXTURE_2D,
        0,
      ),
      k !== void 0 && Rt(A));
  }
  function Vt(A) {
    const E = A.texture,
      k = n.get(A),
      it = n.get(E);
    A.addEventListener("dispose", R);
    const at = A.textures,
      ot = A.isWebGLCubeRenderTarget === !0,
      Wt = at.length > 1;
    if (
      (Wt ||
        (it.__webglTexture === void 0 &&
          (it.__webglTexture = i.createTexture()),
        (it.__version = E.version),
        o.memory.textures++),
      ot)
    ) {
      k.__webglFramebuffer = [];
      for (let Pt = 0; Pt < 6; Pt++)
        if (E.mipmaps && E.mipmaps.length > 0) {
          k.__webglFramebuffer[Pt] = [];
          for (let Bt = 0; Bt < E.mipmaps.length; Bt++)
            k.__webglFramebuffer[Pt][Bt] = i.createFramebuffer();
        } else k.__webglFramebuffer[Pt] = i.createFramebuffer();
    } else {
      if (E.mipmaps && E.mipmaps.length > 0) {
        k.__webglFramebuffer = [];
        for (let Pt = 0; Pt < E.mipmaps.length; Pt++)
          k.__webglFramebuffer[Pt] = i.createFramebuffer();
      } else k.__webglFramebuffer = i.createFramebuffer();
      if (Wt)
        for (let Pt = 0, Bt = at.length; Pt < Bt; Pt++) {
          const re = n.get(at[Pt]);
          re.__webglTexture === void 0 &&
            ((re.__webglTexture = i.createTexture()), o.memory.textures++);
        }
      if (A.samples > 0 && Et(A) === !1) {
        ((k.__webglMultisampledFramebuffer = i.createFramebuffer()),
          (k.__webglColorRenderbuffer = []),
          e.bindFramebuffer(i.FRAMEBUFFER, k.__webglMultisampledFramebuffer));
        for (let Pt = 0; Pt < at.length; Pt++) {
          const Bt = at[Pt];
          ((k.__webglColorRenderbuffer[Pt] = i.createRenderbuffer()),
            i.bindRenderbuffer(i.RENDERBUFFER, k.__webglColorRenderbuffer[Pt]));
          const re = r.convert(Bt.format, Bt.colorSpace),
            gt = r.convert(Bt.type),
            Ut = M(
              Bt.internalFormat,
              re,
              gt,
              Bt.colorSpace,
              A.isXRRenderTarget === !0,
            ),
            Jt = lt(A);
          (i.renderbufferStorageMultisample(
            i.RENDERBUFFER,
            Jt,
            Ut,
            A.width,
            A.height,
          ),
            i.framebufferRenderbuffer(
              i.FRAMEBUFFER,
              i.COLOR_ATTACHMENT0 + Pt,
              i.RENDERBUFFER,
              k.__webglColorRenderbuffer[Pt],
            ));
        }
        (i.bindRenderbuffer(i.RENDERBUFFER, null),
          A.depthBuffer &&
            ((k.__webglDepthRenderbuffer = i.createRenderbuffer()),
            ut(k.__webglDepthRenderbuffer, A, !0)),
          e.bindFramebuffer(i.FRAMEBUFFER, null));
      }
    }
    if (ot) {
      (e.bindTexture(i.TEXTURE_CUBE_MAP, it.__webglTexture),
        Ct(i.TEXTURE_CUBE_MAP, E));
      for (let Pt = 0; Pt < 6; Pt++)
        if (E.mipmaps && E.mipmaps.length > 0)
          for (let Bt = 0; Bt < E.mipmaps.length; Bt++)
            xt(
              k.__webglFramebuffer[Pt][Bt],
              A,
              E,
              i.COLOR_ATTACHMENT0,
              i.TEXTURE_CUBE_MAP_POSITIVE_X + Pt,
              Bt,
            );
        else
          xt(
            k.__webglFramebuffer[Pt],
            A,
            E,
            i.COLOR_ATTACHMENT0,
            i.TEXTURE_CUBE_MAP_POSITIVE_X + Pt,
            0,
          );
      (m(E) && f(i.TEXTURE_CUBE_MAP), e.unbindTexture());
    } else if (Wt) {
      for (let Pt = 0, Bt = at.length; Pt < Bt; Pt++) {
        const re = at[Pt],
          gt = n.get(re);
        (e.bindTexture(i.TEXTURE_2D, gt.__webglTexture),
          Ct(i.TEXTURE_2D, re),
          xt(
            k.__webglFramebuffer,
            A,
            re,
            i.COLOR_ATTACHMENT0 + Pt,
            i.TEXTURE_2D,
            0,
          ),
          m(re) && f(i.TEXTURE_2D));
      }
      e.unbindTexture();
    } else {
      let Pt = i.TEXTURE_2D;
      if (
        ((A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) &&
          (Pt = A.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY),
        e.bindTexture(Pt, it.__webglTexture),
        Ct(Pt, E),
        E.mipmaps && E.mipmaps.length > 0)
      )
        for (let Bt = 0; Bt < E.mipmaps.length; Bt++)
          xt(k.__webglFramebuffer[Bt], A, E, i.COLOR_ATTACHMENT0, Pt, Bt);
      else xt(k.__webglFramebuffer, A, E, i.COLOR_ATTACHMENT0, Pt, 0);
      (m(E) && f(Pt), e.unbindTexture());
    }
    A.depthBuffer && Rt(A);
  }
  function et(A) {
    const E = A.textures;
    for (let k = 0, it = E.length; k < it; k++) {
      const at = E[k];
      if (m(at)) {
        const ot = x(A),
          Wt = n.get(at).__webglTexture;
        (e.bindTexture(ot, Wt), f(ot), e.unbindTexture());
      }
    }
  }
  const rt = [],
    b = [];
  function wt(A) {
    if (A.samples > 0) {
      if (Et(A) === !1) {
        const E = A.textures,
          k = A.width,
          it = A.height;
        let at = i.COLOR_BUFFER_BIT;
        const ot = A.stencilBuffer
            ? i.DEPTH_STENCIL_ATTACHMENT
            : i.DEPTH_ATTACHMENT,
          Wt = n.get(A),
          Pt = E.length > 1;
        if (Pt)
          for (let Bt = 0; Bt < E.length; Bt++)
            (e.bindFramebuffer(
              i.FRAMEBUFFER,
              Wt.__webglMultisampledFramebuffer,
            ),
              i.framebufferRenderbuffer(
                i.FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + Bt,
                i.RENDERBUFFER,
                null,
              ),
              e.bindFramebuffer(i.FRAMEBUFFER, Wt.__webglFramebuffer),
              i.framebufferTexture2D(
                i.DRAW_FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + Bt,
                i.TEXTURE_2D,
                null,
                0,
              ));
        (e.bindFramebuffer(
          i.READ_FRAMEBUFFER,
          Wt.__webglMultisampledFramebuffer,
        ),
          e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Wt.__webglFramebuffer));
        for (let Bt = 0; Bt < E.length; Bt++) {
          if (
            (A.resolveDepthBuffer &&
              (A.depthBuffer && (at |= i.DEPTH_BUFFER_BIT),
              A.stencilBuffer &&
                A.resolveStencilBuffer &&
                (at |= i.STENCIL_BUFFER_BIT)),
            Pt)
          ) {
            i.framebufferRenderbuffer(
              i.READ_FRAMEBUFFER,
              i.COLOR_ATTACHMENT0,
              i.RENDERBUFFER,
              Wt.__webglColorRenderbuffer[Bt],
            );
            const re = n.get(E[Bt]).__webglTexture;
            i.framebufferTexture2D(
              i.DRAW_FRAMEBUFFER,
              i.COLOR_ATTACHMENT0,
              i.TEXTURE_2D,
              re,
              0,
            );
          }
          (i.blitFramebuffer(0, 0, k, it, 0, 0, k, it, at, i.NEAREST),
            l === !0 &&
              ((rt.length = 0),
              (b.length = 0),
              rt.push(i.COLOR_ATTACHMENT0 + Bt),
              A.depthBuffer &&
                A.resolveDepthBuffer === !1 &&
                (rt.push(ot),
                b.push(ot),
                i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, b)),
              i.invalidateFramebuffer(i.READ_FRAMEBUFFER, rt)));
        }
        if (
          (e.bindFramebuffer(i.READ_FRAMEBUFFER, null),
          e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
          Pt)
        )
          for (let Bt = 0; Bt < E.length; Bt++) {
            (e.bindFramebuffer(
              i.FRAMEBUFFER,
              Wt.__webglMultisampledFramebuffer,
            ),
              i.framebufferRenderbuffer(
                i.FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + Bt,
                i.RENDERBUFFER,
                Wt.__webglColorRenderbuffer[Bt],
              ));
            const re = n.get(E[Bt]).__webglTexture;
            (e.bindFramebuffer(i.FRAMEBUFFER, Wt.__webglFramebuffer),
              i.framebufferTexture2D(
                i.DRAW_FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + Bt,
                i.TEXTURE_2D,
                re,
                0,
              ));
          }
        e.bindFramebuffer(
          i.DRAW_FRAMEBUFFER,
          Wt.__webglMultisampledFramebuffer,
        );
      } else if (A.depthBuffer && A.resolveDepthBuffer === !1 && l) {
        const E = A.stencilBuffer
          ? i.DEPTH_STENCIL_ATTACHMENT
          : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [E]);
      }
    }
  }
  function lt(A) {
    return Math.min(s.maxSamples, A.samples);
  }
  function Et(A) {
    const E = n.get(A);
    return (
      A.samples > 0 &&
      t.has("WEBGL_multisampled_render_to_texture") === !0 &&
      E.__useRenderToTexture !== !1
    );
  }
  function dt(A) {
    const E = o.render.frame;
    h.get(A) !== E && (h.set(A, E), A.update());
  }
  function Gt(A, E) {
    const k = A.colorSpace,
      it = A.format,
      at = A.type;
    return (
      A.isCompressedTexture === !0 ||
        A.isVideoTexture === !0 ||
        (k !== ps &&
          k !== oi &&
          (Se.getTransfer(k) === De
            ? (it !== wn || at !== qn) &&
              console.warn(
                "THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.",
              )
            : console.error(
                "THREE.WebGLTextures: Unsupported texture color space:",
                k,
              ))),
      E
    );
  }
  function St(A) {
    return (
      typeof HTMLImageElement < "u" && A instanceof HTMLImageElement
        ? ((c.width = A.naturalWidth || A.width),
          (c.height = A.naturalHeight || A.height))
        : typeof VideoFrame < "u" && A instanceof VideoFrame
          ? ((c.width = A.displayWidth), (c.height = A.displayHeight))
          : ((c.width = A.width), (c.height = A.height)),
      c
    );
  }
  ((this.allocateTextureUnit = W),
    (this.resetTextureUnits = X),
    (this.setTexture2D = $),
    (this.setTexture2DArray = U),
    (this.setTexture3D = K),
    (this.setTextureCube = G),
    (this.rebindTextures = _t),
    (this.setupRenderTarget = Vt),
    (this.updateRenderTargetMipmap = et),
    (this.updateMultisampleRenderTarget = wt),
    (this.setupDepthRenderbuffer = Rt),
    (this.setupFrameBufferTexture = xt),
    (this.useMultisampledRTT = Et));
}
function kg(i, t) {
  function e(n, s = oi) {
    let r;
    const o = Se.getTransfer(s);
    if (n === qn) return i.UNSIGNED_BYTE;
    if (n === Ya) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === Ka) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === th) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === jc) return i.BYTE;
    if (n === Qc) return i.SHORT;
    if (n === Vs) return i.UNSIGNED_SHORT;
    if (n === qa) return i.INT;
    if (n === Ti) return i.UNSIGNED_INT;
    if (n === Rn) return i.FLOAT;
    if (n === js) return i.HALF_FLOAT;
    if (n === eh) return i.ALPHA;
    if (n === nh) return i.RGB;
    if (n === wn) return i.RGBA;
    if (n === ih) return i.LUMINANCE;
    if (n === sh) return i.LUMINANCE_ALPHA;
    if (n === as) return i.DEPTH_COMPONENT;
    if (n === fs) return i.DEPTH_STENCIL;
    if (n === $a) return i.RED;
    if (n === Za) return i.RED_INTEGER;
    if (n === rh) return i.RG;
    if (n === Ja) return i.RG_INTEGER;
    if (n === ja) return i.RGBA_INTEGER;
    if (n === Ur || n === Fr || n === Or || n === Br)
      if (o === De)
        if (((r = t.get("WEBGL_compressed_texture_s3tc_srgb")), r !== null)) {
          if (n === Ur) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === Fr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === Or) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === Br) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else return null;
      else if (((r = t.get("WEBGL_compressed_texture_s3tc")), r !== null)) {
        if (n === Ur) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === Fr) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === Or) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === Br) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
    if (n === fa || n === pa || n === ma || n === ga)
      if (((r = t.get("WEBGL_compressed_texture_pvrtc")), r !== null)) {
        if (n === fa) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === pa) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === ma) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === ga) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
    if (n === va || n === _a || n === xa)
      if (((r = t.get("WEBGL_compressed_texture_etc")), r !== null)) {
        if (n === va || n === _a)
          return o === De ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === xa)
          return o === De
            ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC
            : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else return null;
    if (
      n === Ma ||
      n === Sa ||
      n === ya ||
      n === Ea ||
      n === wa ||
      n === ba ||
      n === Ta ||
      n === Aa ||
      n === Ca ||
      n === Ra ||
      n === Pa ||
      n === La ||
      n === Da ||
      n === Ia
    )
      if (((r = t.get("WEBGL_compressed_texture_astc")), r !== null)) {
        if (n === Ma)
          return o === De
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR
            : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === Sa)
          return o === De
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR
            : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === ya)
          return o === De
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR
            : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === Ea)
          return o === De
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR
            : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === wa)
          return o === De
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR
            : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === ba)
          return o === De
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR
            : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === Ta)
          return o === De
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR
            : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === Aa)
          return o === De
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR
            : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === Ca)
          return o === De
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR
            : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === Ra)
          return o === De
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR
            : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === Pa)
          return o === De
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR
            : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === La)
          return o === De
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR
            : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === Da)
          return o === De
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR
            : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === Ia)
          return o === De
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR
            : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
    if (n === zr || n === Na || n === Ua)
      if (((r = t.get("EXT_texture_compression_bptc")), r !== null)) {
        if (n === zr)
          return o === De
            ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT
            : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === Na) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === Ua) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
    if (n === oh || n === Fa || n === Oa || n === Ba)
      if (((r = t.get("EXT_texture_compression_rgtc")), r !== null)) {
        if (n === zr) return r.COMPRESSED_RED_RGTC1_EXT;
        if (n === Fa) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === Oa) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === Ba) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
    return n === ds ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: e };
}
const Gg = { type: "move" };
class No {
  constructor() {
    ((this._targetRay = null), (this._grip = null), (this._hand = null));
  }
  getHandSpace() {
    return (
      this._hand === null &&
        ((this._hand = new Re()),
        (this._hand.matrixAutoUpdate = !1),
        (this._hand.visible = !1),
        (this._hand.joints = {}),
        (this._hand.inputState = { pinching: !1 })),
      this._hand
    );
  }
  getTargetRaySpace() {
    return (
      this._targetRay === null &&
        ((this._targetRay = new Re()),
        (this._targetRay.matrixAutoUpdate = !1),
        (this._targetRay.visible = !1),
        (this._targetRay.hasLinearVelocity = !1),
        (this._targetRay.linearVelocity = new L()),
        (this._targetRay.hasAngularVelocity = !1),
        (this._targetRay.angularVelocity = new L())),
      this._targetRay
    );
  }
  getGripSpace() {
    return (
      this._grip === null &&
        ((this._grip = new Re()),
        (this._grip.matrixAutoUpdate = !1),
        (this._grip.visible = !1),
        (this._grip.hasLinearVelocity = !1),
        (this._grip.linearVelocity = new L()),
        (this._grip.hasAngularVelocity = !1),
        (this._grip.angularVelocity = new L())),
      this._grip
    );
  }
  dispatchEvent(t) {
    return (
      this._targetRay !== null && this._targetRay.dispatchEvent(t),
      this._grip !== null && this._grip.dispatchEvent(t),
      this._hand !== null && this._hand.dispatchEvent(t),
      this
    );
  }
  connect(t) {
    if (t && t.hand) {
      const e = this._hand;
      if (e) for (const n of t.hand.values()) this._getHandJoint(e, n);
    }
    return (this.dispatchEvent({ type: "connected", data: t }), this);
  }
  disconnect(t) {
    return (
      this.dispatchEvent({ type: "disconnected", data: t }),
      this._targetRay !== null && (this._targetRay.visible = !1),
      this._grip !== null && (this._grip.visible = !1),
      this._hand !== null && (this._hand.visible = !1),
      this
    );
  }
  update(t, e, n) {
    let s = null,
      r = null,
      o = null;
    const a = this._targetRay,
      l = this._grip,
      c = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (c && t.hand) {
        o = !0;
        for (const v of t.hand.values()) {
          const m = e.getJointPose(v, n),
            f = this._getHandJoint(c, v);
          (m !== null &&
            (f.matrix.fromArray(m.transform.matrix),
            f.matrix.decompose(f.position, f.rotation, f.scale),
            (f.matrixWorldNeedsUpdate = !0),
            (f.jointRadius = m.radius)),
            (f.visible = m !== null));
        }
        const h = c.joints["index-finger-tip"],
          u = c.joints["thumb-tip"],
          d = h.position.distanceTo(u.position),
          p = 0.02,
          g = 0.005;
        c.inputState.pinching && d > p + g
          ? ((c.inputState.pinching = !1),
            this.dispatchEvent({
              type: "pinchend",
              handedness: t.handedness,
              target: this,
            }))
          : !c.inputState.pinching &&
            d <= p - g &&
            ((c.inputState.pinching = !0),
            this.dispatchEvent({
              type: "pinchstart",
              handedness: t.handedness,
              target: this,
            }));
      } else
        l !== null &&
          t.gripSpace &&
          ((r = e.getPose(t.gripSpace, n)),
          r !== null &&
            (l.matrix.fromArray(r.transform.matrix),
            l.matrix.decompose(l.position, l.rotation, l.scale),
            (l.matrixWorldNeedsUpdate = !0),
            r.linearVelocity
              ? ((l.hasLinearVelocity = !0),
                l.linearVelocity.copy(r.linearVelocity))
              : (l.hasLinearVelocity = !1),
            r.angularVelocity
              ? ((l.hasAngularVelocity = !0),
                l.angularVelocity.copy(r.angularVelocity))
              : (l.hasAngularVelocity = !1)));
      a !== null &&
        ((s = e.getPose(t.targetRaySpace, n)),
        s === null && r !== null && (s = r),
        s !== null &&
          (a.matrix.fromArray(s.transform.matrix),
          a.matrix.decompose(a.position, a.rotation, a.scale),
          (a.matrixWorldNeedsUpdate = !0),
          s.linearVelocity
            ? ((a.hasLinearVelocity = !0),
              a.linearVelocity.copy(s.linearVelocity))
            : (a.hasLinearVelocity = !1),
          s.angularVelocity
            ? ((a.hasAngularVelocity = !0),
              a.angularVelocity.copy(s.angularVelocity))
            : (a.hasAngularVelocity = !1),
          this.dispatchEvent(Gg)));
    }
    return (
      a !== null && (a.visible = s !== null),
      l !== null && (l.visible = r !== null),
      c !== null && (c.visible = o !== null),
      this
    );
  }
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      const n = new Re();
      ((n.matrixAutoUpdate = !1),
        (n.visible = !1),
        (t.joints[e.jointName] = n),
        t.add(n));
    }
    return t.joints[e.jointName];
  }
}
const Hg = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
  Vg = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class Wg {
  constructor() {
    ((this.texture = null),
      (this.mesh = null),
      (this.depthNear = 0),
      (this.depthFar = 0));
  }
  init(t, e, n) {
    if (this.texture === null) {
      const s = new Qe(),
        r = t.properties.get(s);
      ((r.__webglTexture = e.texture),
        (e.depthNear !== n.depthNear || e.depthFar !== n.depthFar) &&
          ((this.depthNear = e.depthNear), (this.depthFar = e.depthFar)),
        (this.texture = s));
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      const e = t.cameras[0].viewport,
        n = new Ln({
          vertexShader: Hg,
          fragmentShader: Vg,
          uniforms: {
            depthColor: { value: this.texture },
            depthWidth: { value: e.z },
            depthHeight: { value: e.w },
          },
        });
      this.mesh = new Y(new Je(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    ((this.texture = null), (this.mesh = null));
  }
  getDepthTexture() {
    return this.texture;
  }
}
class Xg extends _s {
  constructor(t, e) {
    super();
    const n = this;
    let s = null,
      r = 1,
      o = null,
      a = "local-floor",
      l = 1,
      c = null,
      h = null,
      u = null,
      d = null,
      p = null,
      g = null;
    const v = new Wg(),
      m = e.getContextAttributes();
    let f = null,
      x = null;
    const M = [],
      _ = [],
      C = new At();
    let P = null;
    const R = new vn();
    R.viewport = new ke();
    const D = new vn();
    D.viewport = new ke();
    const y = [R, D],
      S = new df();
    let I = null,
      X = null;
    ((this.cameraAutoUpdate = !0),
      (this.enabled = !1),
      (this.isPresenting = !1),
      (this.getController = function (J) {
        let ft = M[J];
        return (
          ft === void 0 && ((ft = new No()), (M[J] = ft)),
          ft.getTargetRaySpace()
        );
      }),
      (this.getControllerGrip = function (J) {
        let ft = M[J];
        return (
          ft === void 0 && ((ft = new No()), (M[J] = ft)),
          ft.getGripSpace()
        );
      }),
      (this.getHand = function (J) {
        let ft = M[J];
        return (
          ft === void 0 && ((ft = new No()), (M[J] = ft)),
          ft.getHandSpace()
        );
      }));
    function W(J) {
      const ft = _.indexOf(J.inputSource);
      if (ft === -1) return;
      const xt = M[ft];
      xt !== void 0 &&
        (xt.update(J.inputSource, J.frame, c || o),
        xt.dispatchEvent({ type: J.type, data: J.inputSource }));
    }
    function Z() {
      (s.removeEventListener("select", W),
        s.removeEventListener("selectstart", W),
        s.removeEventListener("selectend", W),
        s.removeEventListener("squeeze", W),
        s.removeEventListener("squeezestart", W),
        s.removeEventListener("squeezeend", W),
        s.removeEventListener("end", Z),
        s.removeEventListener("inputsourceschange", $));
      for (let J = 0; J < M.length; J++) {
        const ft = _[J];
        ft !== null && ((_[J] = null), M[J].disconnect(ft));
      }
      ((I = null),
        (X = null),
        v.reset(),
        t.setRenderTarget(f),
        (p = null),
        (d = null),
        (u = null),
        (s = null),
        (x = null),
        kt.stop(),
        (n.isPresenting = !1),
        t.setPixelRatio(P),
        t.setSize(C.width, C.height, !1),
        n.dispatchEvent({ type: "sessionend" }));
    }
    ((this.setFramebufferScaleFactor = function (J) {
      ((r = J),
        n.isPresenting === !0 &&
          console.warn(
            "THREE.WebXRManager: Cannot change framebuffer scale while presenting.",
          ));
    }),
      (this.setReferenceSpaceType = function (J) {
        ((a = J),
          n.isPresenting === !0 &&
            console.warn(
              "THREE.WebXRManager: Cannot change reference space type while presenting.",
            ));
      }),
      (this.getReferenceSpace = function () {
        return c || o;
      }),
      (this.setReferenceSpace = function (J) {
        c = J;
      }),
      (this.getBaseLayer = function () {
        return d !== null ? d : p;
      }),
      (this.getBinding = function () {
        return u;
      }),
      (this.getFrame = function () {
        return g;
      }),
      (this.getSession = function () {
        return s;
      }),
      (this.setSession = async function (J) {
        if (((s = J), s !== null)) {
          if (
            ((f = t.getRenderTarget()),
            s.addEventListener("select", W),
            s.addEventListener("selectstart", W),
            s.addEventListener("selectend", W),
            s.addEventListener("squeeze", W),
            s.addEventListener("squeezestart", W),
            s.addEventListener("squeezeend", W),
            s.addEventListener("end", Z),
            s.addEventListener("inputsourceschange", $),
            m.xrCompatible !== !0 && (await e.makeXRCompatible()),
            (P = t.getPixelRatio()),
            t.getSize(C),
            s.enabledFeatures !== void 0 &&
              s.enabledFeatures.includes("layers"))
          ) {
            let xt = null,
              ut = null,
              Lt = null;
            m.depth &&
              ((Lt = m.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24),
              (xt = m.stencil ? fs : as),
              (ut = m.stencil ? ds : Ti));
            const Rt = {
              colorFormat: e.RGBA8,
              depthFormat: Lt,
              scaleFactor: r,
            };
            ((u = new XRWebGLBinding(s, e)),
              (d = u.createProjectionLayer(Rt)),
              s.updateRenderState({ layers: [d] }),
              t.setPixelRatio(1),
              t.setSize(d.textureWidth, d.textureHeight, !1),
              (x = new Ai(d.textureWidth, d.textureHeight, {
                format: wn,
                type: qn,
                depthTexture: new Mh(
                  d.textureWidth,
                  d.textureHeight,
                  ut,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  void 0,
                  xt,
                ),
                stencilBuffer: m.stencil,
                colorSpace: t.outputColorSpace,
                samples: m.antialias ? 4 : 0,
                resolveDepthBuffer: d.ignoreDepthValues === !1,
              })));
          } else {
            const xt = {
              antialias: m.antialias,
              alpha: !0,
              depth: m.depth,
              stencil: m.stencil,
              framebufferScaleFactor: r,
            };
            ((p = new XRWebGLLayer(s, e, xt)),
              s.updateRenderState({ baseLayer: p }),
              t.setPixelRatio(1),
              t.setSize(p.framebufferWidth, p.framebufferHeight, !1),
              (x = new Ai(p.framebufferWidth, p.framebufferHeight, {
                format: wn,
                type: qn,
                colorSpace: t.outputColorSpace,
                stencilBuffer: m.stencil,
              })));
          }
          ((x.isXRRenderTarget = !0),
            this.setFoveation(l),
            (c = null),
            (o = await s.requestReferenceSpace(a)),
            kt.setContext(s),
            kt.start(),
            (n.isPresenting = !0),
            n.dispatchEvent({ type: "sessionstart" }));
        }
      }),
      (this.getEnvironmentBlendMode = function () {
        if (s !== null) return s.environmentBlendMode;
      }),
      (this.getDepthTexture = function () {
        return v.getDepthTexture();
      }));
    function $(J) {
      for (let ft = 0; ft < J.removed.length; ft++) {
        const xt = J.removed[ft],
          ut = _.indexOf(xt);
        ut >= 0 && ((_[ut] = null), M[ut].disconnect(xt));
      }
      for (let ft = 0; ft < J.added.length; ft++) {
        const xt = J.added[ft];
        let ut = _.indexOf(xt);
        if (ut === -1) {
          for (let Rt = 0; Rt < M.length; Rt++)
            if (Rt >= _.length) {
              (_.push(xt), (ut = Rt));
              break;
            } else if (_[Rt] === null) {
              ((_[Rt] = xt), (ut = Rt));
              break;
            }
          if (ut === -1) break;
        }
        const Lt = M[ut];
        Lt && Lt.connect(xt);
      }
    }
    const U = new L(),
      K = new L();
    function G(J, ft, xt) {
      (U.setFromMatrixPosition(ft.matrixWorld),
        K.setFromMatrixPosition(xt.matrixWorld));
      const ut = U.distanceTo(K),
        Lt = ft.projectionMatrix.elements,
        Rt = xt.projectionMatrix.elements,
        _t = Lt[14] / (Lt[10] - 1),
        Vt = Lt[14] / (Lt[10] + 1),
        et = (Lt[9] + 1) / Lt[5],
        rt = (Lt[9] - 1) / Lt[5],
        b = (Lt[8] - 1) / Lt[0],
        wt = (Rt[8] + 1) / Rt[0],
        lt = _t * b,
        Et = _t * wt,
        dt = ut / (-b + wt),
        Gt = dt * -b;
      if (
        (ft.matrixWorld.decompose(J.position, J.quaternion, J.scale),
        J.translateX(Gt),
        J.translateZ(dt),
        J.matrixWorld.compose(J.position, J.quaternion, J.scale),
        J.matrixWorldInverse.copy(J.matrixWorld).invert(),
        Lt[10] === -1)
      )
        (J.projectionMatrix.copy(ft.projectionMatrix),
          J.projectionMatrixInverse.copy(ft.projectionMatrixInverse));
      else {
        const St = _t + dt,
          A = Vt + dt,
          E = lt - Gt,
          k = Et + (ut - Gt),
          it = ((et * Vt) / A) * St,
          at = ((rt * Vt) / A) * St;
        (J.projectionMatrix.makePerspective(E, k, it, at, St, A),
          J.projectionMatrixInverse.copy(J.projectionMatrix).invert());
      }
    }
    function ct(J, ft) {
      (ft === null
        ? J.matrixWorld.copy(J.matrix)
        : J.matrixWorld.multiplyMatrices(ft.matrixWorld, J.matrix),
        J.matrixWorldInverse.copy(J.matrixWorld).invert());
    }
    this.updateCamera = function (J) {
      if (s === null) return;
      let ft = J.near,
        xt = J.far;
      (v.texture !== null &&
        (v.depthNear > 0 && (ft = v.depthNear),
        v.depthFar > 0 && (xt = v.depthFar)),
        (S.near = D.near = R.near = ft),
        (S.far = D.far = R.far = xt),
        (I !== S.near || X !== S.far) &&
          (s.updateRenderState({ depthNear: S.near, depthFar: S.far }),
          (I = S.near),
          (X = S.far)),
        (R.layers.mask = J.layers.mask | 2),
        (D.layers.mask = J.layers.mask | 4),
        (S.layers.mask = R.layers.mask | D.layers.mask));
      const ut = J.parent,
        Lt = S.cameras;
      ct(S, ut);
      for (let Rt = 0; Rt < Lt.length; Rt++) ct(Lt[Rt], ut);
      (Lt.length === 2
        ? G(S, R, D)
        : S.projectionMatrix.copy(R.projectionMatrix),
        mt(J, S, ut));
    };
    function mt(J, ft, xt) {
      (xt === null
        ? J.matrix.copy(ft.matrixWorld)
        : (J.matrix.copy(xt.matrixWorld),
          J.matrix.invert(),
          J.matrix.multiply(ft.matrixWorld)),
        J.matrix.decompose(J.position, J.quaternion, J.scale),
        J.updateMatrixWorld(!0),
        J.projectionMatrix.copy(ft.projectionMatrix),
        J.projectionMatrixInverse.copy(ft.projectionMatrixInverse),
        J.isPerspectiveCamera &&
          ((J.fov = Ws * 2 * Math.atan(1 / J.projectionMatrix.elements[5])),
          (J.zoom = 1)));
    }
    ((this.getCamera = function () {
      return S;
    }),
      (this.getFoveation = function () {
        if (!(d === null && p === null)) return l;
      }),
      (this.setFoveation = function (J) {
        ((l = J),
          d !== null && (d.fixedFoveation = J),
          p !== null && p.fixedFoveation !== void 0 && (p.fixedFoveation = J));
      }),
      (this.hasDepthSensing = function () {
        return v.texture !== null;
      }),
      (this.getDepthSensingMesh = function () {
        return v.getMesh(S);
      }));
    let vt = null;
    function Ct(J, ft) {
      if (((h = ft.getViewerPose(c || o)), (g = ft), h !== null)) {
        const xt = h.views;
        p !== null &&
          (t.setRenderTargetFramebuffer(x, p.framebuffer),
          t.setRenderTarget(x));
        let ut = !1;
        xt.length !== S.cameras.length && ((S.cameras.length = 0), (ut = !0));
        for (let Rt = 0; Rt < xt.length; Rt++) {
          const _t = xt[Rt];
          let Vt = null;
          if (p !== null) Vt = p.getViewport(_t);
          else {
            const rt = u.getViewSubImage(d, _t);
            ((Vt = rt.viewport),
              Rt === 0 &&
                (t.setRenderTargetTextures(
                  x,
                  rt.colorTexture,
                  d.ignoreDepthValues ? void 0 : rt.depthStencilTexture,
                ),
                t.setRenderTarget(x)));
          }
          let et = y[Rt];
          (et === void 0 &&
            ((et = new vn()),
            et.layers.enable(Rt),
            (et.viewport = new ke()),
            (y[Rt] = et)),
            et.matrix.fromArray(_t.transform.matrix),
            et.matrix.decompose(et.position, et.quaternion, et.scale),
            et.projectionMatrix.fromArray(_t.projectionMatrix),
            et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),
            et.viewport.set(Vt.x, Vt.y, Vt.width, Vt.height),
            Rt === 0 &&
              (S.matrix.copy(et.matrix),
              S.matrix.decompose(S.position, S.quaternion, S.scale)),
            ut === !0 && S.cameras.push(et));
        }
        const Lt = s.enabledFeatures;
        if (Lt && Lt.includes("depth-sensing")) {
          const Rt = u.getDepthInformation(xt[0]);
          Rt && Rt.isValid && Rt.texture && v.init(t, Rt, s.renderState);
        }
      }
      for (let xt = 0; xt < M.length; xt++) {
        const ut = _[xt],
          Lt = M[xt];
        ut !== null && Lt !== void 0 && Lt.update(ut, ft, c || o);
      }
      (vt && vt(J, ft),
        ft.detectedPlanes &&
          n.dispatchEvent({ type: "planesdetected", data: ft }),
        (g = null));
    }
    const kt = new Lh();
    (kt.setAnimationLoop(Ct),
      (this.setAnimationLoop = function (J) {
        vt = J;
      }),
      (this.dispose = function () {}));
  }
}
const vi = new Pn(),
  qg = new ye();
function Yg(i, t) {
  function e(m, f) {
    (m.matrixAutoUpdate === !0 && m.updateMatrix(), f.value.copy(m.matrix));
  }
  function n(m, f) {
    (f.color.getRGB(m.fogColor.value, gh(i)),
      f.isFog
        ? ((m.fogNear.value = f.near), (m.fogFar.value = f.far))
        : f.isFogExp2 && (m.fogDensity.value = f.density));
  }
  function s(m, f, x, M, _) {
    f.isMeshBasicMaterial || f.isMeshLambertMaterial
      ? r(m, f)
      : f.isMeshToonMaterial
        ? (r(m, f), u(m, f))
        : f.isMeshPhongMaterial
          ? (r(m, f), h(m, f))
          : f.isMeshStandardMaterial
            ? (r(m, f), d(m, f), f.isMeshPhysicalMaterial && p(m, f, _))
            : f.isMeshMatcapMaterial
              ? (r(m, f), g(m, f))
              : f.isMeshDepthMaterial
                ? r(m, f)
                : f.isMeshDistanceMaterial
                  ? (r(m, f), v(m, f))
                  : f.isMeshNormalMaterial
                    ? r(m, f)
                    : f.isLineBasicMaterial
                      ? (o(m, f), f.isLineDashedMaterial && a(m, f))
                      : f.isPointsMaterial
                        ? l(m, f, x, M)
                        : f.isSpriteMaterial
                          ? c(m, f)
                          : f.isShadowMaterial
                            ? (m.color.value.copy(f.color),
                              (m.opacity.value = f.opacity))
                            : f.isShaderMaterial && (f.uniformsNeedUpdate = !1);
  }
  function r(m, f) {
    ((m.opacity.value = f.opacity),
      f.color && m.diffuse.value.copy(f.color),
      f.emissive &&
        m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),
      f.map && ((m.map.value = f.map), e(f.map, m.mapTransform)),
      f.alphaMap &&
        ((m.alphaMap.value = f.alphaMap), e(f.alphaMap, m.alphaMapTransform)),
      f.bumpMap &&
        ((m.bumpMap.value = f.bumpMap),
        e(f.bumpMap, m.bumpMapTransform),
        (m.bumpScale.value = f.bumpScale),
        f.side === un && (m.bumpScale.value *= -1)),
      f.normalMap &&
        ((m.normalMap.value = f.normalMap),
        e(f.normalMap, m.normalMapTransform),
        m.normalScale.value.copy(f.normalScale),
        f.side === un && m.normalScale.value.negate()),
      f.displacementMap &&
        ((m.displacementMap.value = f.displacementMap),
        e(f.displacementMap, m.displacementMapTransform),
        (m.displacementScale.value = f.displacementScale),
        (m.displacementBias.value = f.displacementBias)),
      f.emissiveMap &&
        ((m.emissiveMap.value = f.emissiveMap),
        e(f.emissiveMap, m.emissiveMapTransform)),
      f.specularMap &&
        ((m.specularMap.value = f.specularMap),
        e(f.specularMap, m.specularMapTransform)),
      f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest));
    const x = t.get(f),
      M = x.envMap,
      _ = x.envMapRotation;
    (M &&
      ((m.envMap.value = M),
      vi.copy(_),
      (vi.x *= -1),
      (vi.y *= -1),
      (vi.z *= -1),
      M.isCubeTexture &&
        M.isRenderTargetTexture === !1 &&
        ((vi.y *= -1), (vi.z *= -1)),
      m.envMapRotation.value.setFromMatrix4(qg.makeRotationFromEuler(vi)),
      (m.flipEnvMap.value =
        M.isCubeTexture && M.isRenderTargetTexture === !1 ? -1 : 1),
      (m.reflectivity.value = f.reflectivity),
      (m.ior.value = f.ior),
      (m.refractionRatio.value = f.refractionRatio)),
      f.lightMap &&
        ((m.lightMap.value = f.lightMap),
        (m.lightMapIntensity.value = f.lightMapIntensity),
        e(f.lightMap, m.lightMapTransform)),
      f.aoMap &&
        ((m.aoMap.value = f.aoMap),
        (m.aoMapIntensity.value = f.aoMapIntensity),
        e(f.aoMap, m.aoMapTransform)));
  }
  function o(m, f) {
    (m.diffuse.value.copy(f.color),
      (m.opacity.value = f.opacity),
      f.map && ((m.map.value = f.map), e(f.map, m.mapTransform)));
  }
  function a(m, f) {
    ((m.dashSize.value = f.dashSize),
      (m.totalSize.value = f.dashSize + f.gapSize),
      (m.scale.value = f.scale));
  }
  function l(m, f, x, M) {
    (m.diffuse.value.copy(f.color),
      (m.opacity.value = f.opacity),
      (m.size.value = f.size * x),
      (m.scale.value = M * 0.5),
      f.map && ((m.map.value = f.map), e(f.map, m.uvTransform)),
      f.alphaMap &&
        ((m.alphaMap.value = f.alphaMap), e(f.alphaMap, m.alphaMapTransform)),
      f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest));
  }
  function c(m, f) {
    (m.diffuse.value.copy(f.color),
      (m.opacity.value = f.opacity),
      (m.rotation.value = f.rotation),
      f.map && ((m.map.value = f.map), e(f.map, m.mapTransform)),
      f.alphaMap &&
        ((m.alphaMap.value = f.alphaMap), e(f.alphaMap, m.alphaMapTransform)),
      f.alphaTest > 0 && (m.alphaTest.value = f.alphaTest));
  }
  function h(m, f) {
    (m.specular.value.copy(f.specular),
      (m.shininess.value = Math.max(f.shininess, 1e-4)));
  }
  function u(m, f) {
    f.gradientMap && (m.gradientMap.value = f.gradientMap);
  }
  function d(m, f) {
    ((m.metalness.value = f.metalness),
      f.metalnessMap &&
        ((m.metalnessMap.value = f.metalnessMap),
        e(f.metalnessMap, m.metalnessMapTransform)),
      (m.roughness.value = f.roughness),
      f.roughnessMap &&
        ((m.roughnessMap.value = f.roughnessMap),
        e(f.roughnessMap, m.roughnessMapTransform)),
      f.envMap && (m.envMapIntensity.value = f.envMapIntensity));
  }
  function p(m, f, x) {
    ((m.ior.value = f.ior),
      f.sheen > 0 &&
        (m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),
        (m.sheenRoughness.value = f.sheenRoughness),
        f.sheenColorMap &&
          ((m.sheenColorMap.value = f.sheenColorMap),
          e(f.sheenColorMap, m.sheenColorMapTransform)),
        f.sheenRoughnessMap &&
          ((m.sheenRoughnessMap.value = f.sheenRoughnessMap),
          e(f.sheenRoughnessMap, m.sheenRoughnessMapTransform))),
      f.clearcoat > 0 &&
        ((m.clearcoat.value = f.clearcoat),
        (m.clearcoatRoughness.value = f.clearcoatRoughness),
        f.clearcoatMap &&
          ((m.clearcoatMap.value = f.clearcoatMap),
          e(f.clearcoatMap, m.clearcoatMapTransform)),
        f.clearcoatRoughnessMap &&
          ((m.clearcoatRoughnessMap.value = f.clearcoatRoughnessMap),
          e(f.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)),
        f.clearcoatNormalMap &&
          ((m.clearcoatNormalMap.value = f.clearcoatNormalMap),
          e(f.clearcoatNormalMap, m.clearcoatNormalMapTransform),
          m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),
          f.side === un && m.clearcoatNormalScale.value.negate())),
      f.dispersion > 0 && (m.dispersion.value = f.dispersion),
      f.iridescence > 0 &&
        ((m.iridescence.value = f.iridescence),
        (m.iridescenceIOR.value = f.iridescenceIOR),
        (m.iridescenceThicknessMinimum.value = f.iridescenceThicknessRange[0]),
        (m.iridescenceThicknessMaximum.value = f.iridescenceThicknessRange[1]),
        f.iridescenceMap &&
          ((m.iridescenceMap.value = f.iridescenceMap),
          e(f.iridescenceMap, m.iridescenceMapTransform)),
        f.iridescenceThicknessMap &&
          ((m.iridescenceThicknessMap.value = f.iridescenceThicknessMap),
          e(f.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))),
      f.transmission > 0 &&
        ((m.transmission.value = f.transmission),
        (m.transmissionSamplerMap.value = x.texture),
        m.transmissionSamplerSize.value.set(x.width, x.height),
        f.transmissionMap &&
          ((m.transmissionMap.value = f.transmissionMap),
          e(f.transmissionMap, m.transmissionMapTransform)),
        (m.thickness.value = f.thickness),
        f.thicknessMap &&
          ((m.thicknessMap.value = f.thicknessMap),
          e(f.thicknessMap, m.thicknessMapTransform)),
        (m.attenuationDistance.value = f.attenuationDistance),
        m.attenuationColor.value.copy(f.attenuationColor)),
      f.anisotropy > 0 &&
        (m.anisotropyVector.value.set(
          f.anisotropy * Math.cos(f.anisotropyRotation),
          f.anisotropy * Math.sin(f.anisotropyRotation),
        ),
        f.anisotropyMap &&
          ((m.anisotropyMap.value = f.anisotropyMap),
          e(f.anisotropyMap, m.anisotropyMapTransform))),
      (m.specularIntensity.value = f.specularIntensity),
      m.specularColor.value.copy(f.specularColor),
      f.specularColorMap &&
        ((m.specularColorMap.value = f.specularColorMap),
        e(f.specularColorMap, m.specularColorMapTransform)),
      f.specularIntensityMap &&
        ((m.specularIntensityMap.value = f.specularIntensityMap),
        e(f.specularIntensityMap, m.specularIntensityMapTransform)));
  }
  function g(m, f) {
    f.matcap && (m.matcap.value = f.matcap);
  }
  function v(m, f) {
    const x = t.get(f).light;
    (m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),
      (m.nearDistance.value = x.shadow.camera.near),
      (m.farDistance.value = x.shadow.camera.far));
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: s };
}
function Kg(i, t, e, n) {
  let s = {},
    r = {},
    o = [];
  const a = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function l(x, M) {
    const _ = M.program;
    n.uniformBlockBinding(x, _);
  }
  function c(x, M) {
    let _ = s[x.id];
    _ === void 0 &&
      (g(x), (_ = h(x)), (s[x.id] = _), x.addEventListener("dispose", m));
    const C = M.program;
    n.updateUBOMapping(x, C);
    const P = t.render.frame;
    r[x.id] !== P && (d(x), (r[x.id] = P));
  }
  function h(x) {
    const M = u();
    x.__bindingPointIndex = M;
    const _ = i.createBuffer(),
      C = x.__size,
      P = x.usage;
    return (
      i.bindBuffer(i.UNIFORM_BUFFER, _),
      i.bufferData(i.UNIFORM_BUFFER, C, P),
      i.bindBuffer(i.UNIFORM_BUFFER, null),
      i.bindBufferBase(i.UNIFORM_BUFFER, M, _),
      _
    );
  }
  function u() {
    for (let x = 0; x < a; x++) if (o.indexOf(x) === -1) return (o.push(x), x);
    return (
      console.error(
        "THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.",
      ),
      0
    );
  }
  function d(x) {
    const M = s[x.id],
      _ = x.uniforms,
      C = x.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, M);
    for (let P = 0, R = _.length; P < R; P++) {
      const D = Array.isArray(_[P]) ? _[P] : [_[P]];
      for (let y = 0, S = D.length; y < S; y++) {
        const I = D[y];
        if (p(I, P, y, C) === !0) {
          const X = I.__offset,
            W = Array.isArray(I.value) ? I.value : [I.value];
          let Z = 0;
          for (let $ = 0; $ < W.length; $++) {
            const U = W[$],
              K = v(U);
            typeof U == "number" || typeof U == "boolean"
              ? ((I.__data[0] = U),
                i.bufferSubData(i.UNIFORM_BUFFER, X + Z, I.__data))
              : U.isMatrix3
                ? ((I.__data[0] = U.elements[0]),
                  (I.__data[1] = U.elements[1]),
                  (I.__data[2] = U.elements[2]),
                  (I.__data[3] = 0),
                  (I.__data[4] = U.elements[3]),
                  (I.__data[5] = U.elements[4]),
                  (I.__data[6] = U.elements[5]),
                  (I.__data[7] = 0),
                  (I.__data[8] = U.elements[6]),
                  (I.__data[9] = U.elements[7]),
                  (I.__data[10] = U.elements[8]),
                  (I.__data[11] = 0))
                : (U.toArray(I.__data, Z),
                  (Z += K.storage / Float32Array.BYTES_PER_ELEMENT));
          }
          i.bufferSubData(i.UNIFORM_BUFFER, X, I.__data);
        }
      }
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function p(x, M, _, C) {
    const P = x.value,
      R = M + "_" + _;
    if (C[R] === void 0)
      return (
        typeof P == "number" || typeof P == "boolean"
          ? (C[R] = P)
          : (C[R] = P.clone()),
        !0
      );
    {
      const D = C[R];
      if (typeof P == "number" || typeof P == "boolean") {
        if (D !== P) return ((C[R] = P), !0);
      } else if (D.equals(P) === !1) return (D.copy(P), !0);
    }
    return !1;
  }
  function g(x) {
    const M = x.uniforms;
    let _ = 0;
    const C = 16;
    for (let R = 0, D = M.length; R < D; R++) {
      const y = Array.isArray(M[R]) ? M[R] : [M[R]];
      for (let S = 0, I = y.length; S < I; S++) {
        const X = y[S],
          W = Array.isArray(X.value) ? X.value : [X.value];
        for (let Z = 0, $ = W.length; Z < $; Z++) {
          const U = W[Z],
            K = v(U),
            G = _ % C,
            ct = G % K.boundary,
            mt = G + ct;
          ((_ += ct),
            mt !== 0 && C - mt < K.storage && (_ += C - mt),
            (X.__data = new Float32Array(
              K.storage / Float32Array.BYTES_PER_ELEMENT,
            )),
            (X.__offset = _),
            (_ += K.storage));
        }
      }
    }
    const P = _ % C;
    return (P > 0 && (_ += C - P), (x.__size = _), (x.__cache = {}), this);
  }
  function v(x) {
    const M = { boundary: 0, storage: 0 };
    return (
      typeof x == "number" || typeof x == "boolean"
        ? ((M.boundary = 4), (M.storage = 4))
        : x.isVector2
          ? ((M.boundary = 8), (M.storage = 8))
          : x.isVector3 || x.isColor
            ? ((M.boundary = 16), (M.storage = 12))
            : x.isVector4
              ? ((M.boundary = 16), (M.storage = 16))
              : x.isMatrix3
                ? ((M.boundary = 48), (M.storage = 48))
                : x.isMatrix4
                  ? ((M.boundary = 64), (M.storage = 64))
                  : x.isTexture
                    ? console.warn(
                        "THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.",
                      )
                    : console.warn(
                        "THREE.WebGLRenderer: Unsupported uniform value type.",
                        x,
                      ),
      M
    );
  }
  function m(x) {
    const M = x.target;
    M.removeEventListener("dispose", m);
    const _ = o.indexOf(M.__bindingPointIndex);
    (o.splice(_, 1), i.deleteBuffer(s[M.id]), delete s[M.id], delete r[M.id]);
  }
  function f() {
    for (const x in s) i.deleteBuffer(s[x]);
    ((o = []), (s = {}), (r = {}));
  }
  return { bind: l, update: c, dispose: f };
}
class $g {
  constructor(t = {}) {
    const {
      canvas: e = Wu(),
      context: n = null,
      depth: s = !0,
      stencil: r = !1,
      alpha: o = !1,
      antialias: a = !1,
      premultipliedAlpha: l = !0,
      preserveDrawingBuffer: c = !1,
      powerPreference: h = "default",
      failIfMajorPerformanceCaveat: u = !1,
      reverseDepthBuffer: d = !1,
    } = t;
    this.isWebGLRenderer = !0;
    let p;
    if (n !== null) {
      if (
        typeof WebGLRenderingContext < "u" &&
        n instanceof WebGLRenderingContext
      )
        throw new Error(
          "THREE.WebGLRenderer: WebGL 1 is not supported since r163.",
        );
      p = n.getContextAttributes().alpha;
    } else p = o;
    const g = new Uint32Array(4),
      v = new Int32Array(4);
    let m = null,
      f = null;
    const x = [],
      M = [];
    ((this.domElement = e),
      (this.debug = { checkShaderErrors: !0, onShaderError: null }),
      (this.autoClear = !0),
      (this.autoClearColor = !0),
      (this.autoClearDepth = !0),
      (this.autoClearStencil = !0),
      (this.sortObjects = !0),
      (this.clippingPlanes = []),
      (this.localClippingEnabled = !1),
      (this._outputColorSpace = Oe),
      (this.toneMapping = li),
      (this.toneMappingExposure = 1));
    const _ = this;
    let C = !1,
      P = 0,
      R = 0,
      D = null,
      y = -1,
      S = null;
    const I = new ke(),
      X = new ke();
    let W = null;
    const Z = new Mt(0);
    let $ = 0,
      U = e.width,
      K = e.height,
      G = 1,
      ct = null,
      mt = null;
    const vt = new ke(0, 0, U, K),
      Ct = new ke(0, 0, U, K);
    let kt = !1;
    const J = new nl();
    let ft = !1,
      xt = !1;
    this.transmissionResolutionScale = 1;
    const ut = new ye(),
      Lt = new ye(),
      Rt = new L(),
      _t = new ke(),
      Vt = {
        background: null,
        fog: null,
        environment: null,
        overrideMaterial: null,
        isScene: !0,
      };
    let et = !1;
    function rt() {
      return D === null ? G : 1;
    }
    let b = n;
    function wt(w, V) {
      return e.getContext(w, V);
    }
    try {
      const w = {
        alpha: !0,
        depth: s,
        stencil: r,
        antialias: a,
        premultipliedAlpha: l,
        preserveDrawingBuffer: c,
        powerPreference: h,
        failIfMajorPerformanceCaveat: u,
      };
      if (
        ("setAttribute" in e &&
          e.setAttribute("data-engine", `three.js r${Xa}`),
        e.addEventListener("webglcontextlost", pt, !1),
        e.addEventListener("webglcontextrestored", Ft, !1),
        e.addEventListener("webglcontextcreationerror", Dt, !1),
        b === null)
      ) {
        const V = "webgl2";
        if (((b = wt(V, w)), b === null))
          throw wt(V)
            ? new Error(
                "Error creating WebGL context with your selected attributes.",
              )
            : new Error("Error creating WebGL context.");
      }
    } catch (w) {
      throw (console.error("THREE.WebGLRenderer: " + w.message), w);
    }
    let lt,
      Et,
      dt,
      Gt,
      St,
      A,
      E,
      k,
      it,
      at,
      ot,
      Wt,
      Pt,
      Bt,
      re,
      gt,
      Ut,
      Jt,
      jt,
      It,
      oe,
      te,
      fe,
      z;
    function Nt() {
      ((lt = new s0(b)),
        lt.init(),
        (te = new kg(b, lt)),
        (Et = new jm(b, lt, t, te)),
        (dt = new Bg(b, lt)),
        Et.reverseDepthBuffer && d && dt.buffers.depth.setReversed(!0),
        (Gt = new a0(b)),
        (St = new bg()),
        (A = new zg(b, lt, dt, St, Et, te, Gt)),
        (E = new t0(_)),
        (k = new i0(_)),
        (it = new pf(b)),
        (fe = new Zm(b, it)),
        (at = new r0(b, it, Gt, fe)),
        (ot = new c0(b, at, it, Gt)),
        (jt = new l0(b, Et, A)),
        (gt = new Qm(St)),
        (Wt = new wg(_, E, k, lt, Et, fe, gt)),
        (Pt = new Yg(_, St)),
        (Bt = new Ag()),
        (re = new Ig(lt)),
        (Jt = new $m(_, E, k, dt, ot, p, l)),
        (Ut = new Fg(_, ot, Et)),
        (z = new Kg(b, Gt, Et, dt)),
        (It = new Jm(b, lt, Gt)),
        (oe = new o0(b, lt, Gt)),
        (Gt.programs = Wt.programs),
        (_.capabilities = Et),
        (_.extensions = lt),
        (_.properties = St),
        (_.renderLists = Bt),
        (_.shadowMap = Ut),
        (_.state = dt),
        (_.info = Gt));
    }
    Nt();
    const st = new Xg(_, b);
    ((this.xr = st),
      (this.getContext = function () {
        return b;
      }),
      (this.getContextAttributes = function () {
        return b.getContextAttributes();
      }),
      (this.forceContextLoss = function () {
        const w = lt.get("WEBGL_lose_context");
        w && w.loseContext();
      }),
      (this.forceContextRestore = function () {
        const w = lt.get("WEBGL_lose_context");
        w && w.restoreContext();
      }),
      (this.getPixelRatio = function () {
        return G;
      }),
      (this.setPixelRatio = function (w) {
        w !== void 0 && ((G = w), this.setSize(U, K, !1));
      }),
      (this.getSize = function (w) {
        return w.set(U, K);
      }),
      (this.setSize = function (w, V, j = !0) {
        if (st.isPresenting) {
          console.warn(
            "THREE.WebGLRenderer: Can't change size while VR device is presenting.",
          );
          return;
        }
        ((U = w),
          (K = V),
          (e.width = Math.floor(w * G)),
          (e.height = Math.floor(V * G)),
          j === !0 && ((e.style.width = w + "px"), (e.style.height = V + "px")),
          this.setViewport(0, 0, w, V));
      }),
      (this.getDrawingBufferSize = function (w) {
        return w.set(U * G, K * G).floor();
      }),
      (this.setDrawingBufferSize = function (w, V, j) {
        ((U = w),
          (K = V),
          (G = j),
          (e.width = Math.floor(w * j)),
          (e.height = Math.floor(V * j)),
          this.setViewport(0, 0, w, V));
      }),
      (this.getCurrentViewport = function (w) {
        return w.copy(I);
      }),
      (this.getViewport = function (w) {
        return w.copy(vt);
      }),
      (this.setViewport = function (w, V, j, tt) {
        (w.isVector4 ? vt.set(w.x, w.y, w.z, w.w) : vt.set(w, V, j, tt),
          dt.viewport(I.copy(vt).multiplyScalar(G).round()));
      }),
      (this.getScissor = function (w) {
        return w.copy(Ct);
      }),
      (this.setScissor = function (w, V, j, tt) {
        (w.isVector4 ? Ct.set(w.x, w.y, w.z, w.w) : Ct.set(w, V, j, tt),
          dt.scissor(X.copy(Ct).multiplyScalar(G).round()));
      }),
      (this.getScissorTest = function () {
        return kt;
      }),
      (this.setScissorTest = function (w) {
        dt.setScissorTest((kt = w));
      }),
      (this.setOpaqueSort = function (w) {
        ct = w;
      }),
      (this.setTransparentSort = function (w) {
        mt = w;
      }),
      (this.getClearColor = function (w) {
        return w.copy(Jt.getClearColor());
      }),
      (this.setClearColor = function () {
        Jt.setClearColor.apply(Jt, arguments);
      }),
      (this.getClearAlpha = function () {
        return Jt.getClearAlpha();
      }),
      (this.setClearAlpha = function () {
        Jt.setClearAlpha.apply(Jt, arguments);
      }),
      (this.clear = function (w = !0, V = !0, j = !0) {
        let tt = 0;
        if (w) {
          let T = !1;
          if (D !== null) {
            const B = D.texture.format;
            T = B === ja || B === Ja || B === Za;
          }
          if (T) {
            const B = D.texture.type,
              q =
                B === qn ||
                B === Ti ||
                B === Vs ||
                B === ds ||
                B === Ya ||
                B === Ka,
              O = Jt.getClearColor(),
              F = Jt.getClearAlpha(),
              H = O.r,
              Q = O.g,
              ht = O.b;
            q
              ? ((g[0] = H),
                (g[1] = Q),
                (g[2] = ht),
                (g[3] = F),
                b.clearBufferuiv(b.COLOR, 0, g))
              : ((v[0] = H),
                (v[1] = Q),
                (v[2] = ht),
                (v[3] = F),
                b.clearBufferiv(b.COLOR, 0, v));
          } else tt |= b.COLOR_BUFFER_BIT;
        }
        (V && (tt |= b.DEPTH_BUFFER_BIT),
          j &&
            ((tt |= b.STENCIL_BUFFER_BIT),
            this.state.buffers.stencil.setMask(4294967295)),
          b.clear(tt));
      }),
      (this.clearColor = function () {
        this.clear(!0, !1, !1);
      }),
      (this.clearDepth = function () {
        this.clear(!1, !0, !1);
      }),
      (this.clearStencil = function () {
        this.clear(!1, !1, !0);
      }),
      (this.dispose = function () {
        (e.removeEventListener("webglcontextlost", pt, !1),
          e.removeEventListener("webglcontextrestored", Ft, !1),
          e.removeEventListener("webglcontextcreationerror", Dt, !1),
          Jt.dispose(),
          Bt.dispose(),
          re.dispose(),
          St.dispose(),
          E.dispose(),
          k.dispose(),
          ot.dispose(),
          fe.dispose(),
          z.dispose(),
          Wt.dispose(),
          st.dispose(),
          st.removeEventListener("sessionstart", xe),
          st.removeEventListener("sessionend", ze),
          Ue.stop());
      }));
    function pt(w) {
      (w.preventDefault(),
        console.log("THREE.WebGLRenderer: Context Lost."),
        (C = !0));
    }
    function Ft() {
      (console.log("THREE.WebGLRenderer: Context Restored."), (C = !1));
      const w = Gt.autoReset,
        V = Ut.enabled,
        j = Ut.autoUpdate,
        tt = Ut.needsUpdate,
        T = Ut.type;
      (Nt(),
        (Gt.autoReset = w),
        (Ut.enabled = V),
        (Ut.autoUpdate = j),
        (Ut.needsUpdate = tt),
        (Ut.type = T));
    }
    function Dt(w) {
      console.error(
        "THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",
        w.statusMessage,
      );
    }
    function ne(w) {
      const V = w.target;
      (V.removeEventListener("dispose", ne), be(V));
    }
    function be(w) {
      (Ae(w), St.remove(w));
    }
    function Ae(w) {
      const V = St.get(w).programs;
      V !== void 0 &&
        (V.forEach(function (j) {
          Wt.releaseProgram(j);
        }),
        w.isShaderMaterial && Wt.releaseShaderCache(w));
    }
    this.renderBufferDirect = function (w, V, j, tt, T, B) {
      V === null && (V = Vt);
      const q = T.isMesh && T.matrixWorld.determinant() < 0,
        O = Ii(w, V, j, tt, T);
      dt.setMaterial(tt, q);
      let F = j.index,
        H = 1;
      if (tt.wireframe === !0) {
        if (((F = at.getWireframeAttribute(j)), F === void 0)) return;
        H = 2;
      }
      const Q = j.drawRange,
        ht = j.attributes.position;
      let nt = Q.start * H,
        zt = (Q.start + Q.count) * H;
      (B !== null &&
        ((nt = Math.max(nt, B.start * H)),
        (zt = Math.min(zt, (B.start + B.count) * H))),
        F !== null
          ? ((nt = Math.max(nt, 0)), (zt = Math.min(zt, F.count)))
          : ht != null &&
            ((nt = Math.max(nt, 0)), (zt = Math.min(zt, ht.count))));
      const qt = zt - nt;
      if (qt < 0 || qt === 1 / 0) return;
      fe.setup(T, tt, O, j, F);
      let Xt,
        Ot = It;
      if (
        (F !== null && ((Xt = it.get(F)), (Ot = oe), Ot.setIndex(Xt)), T.isMesh)
      )
        tt.wireframe === !0
          ? (dt.setLineWidth(tt.wireframeLinewidth * rt()), Ot.setMode(b.LINES))
          : Ot.setMode(b.TRIANGLES);
      else if (T.isLine) {
        let bt = tt.linewidth;
        (bt === void 0 && (bt = 1),
          dt.setLineWidth(bt * rt()),
          T.isLineSegments
            ? Ot.setMode(b.LINES)
            : T.isLineLoop
              ? Ot.setMode(b.LINE_LOOP)
              : Ot.setMode(b.LINE_STRIP));
      } else
        T.isPoints
          ? Ot.setMode(b.POINTS)
          : T.isSprite && Ot.setMode(b.TRIANGLES);
      if (T.isBatchedMesh)
        if (T._multiDrawInstances !== null)
          Ot.renderMultiDrawInstances(
            T._multiDrawStarts,
            T._multiDrawCounts,
            T._multiDrawCount,
            T._multiDrawInstances,
          );
        else if (lt.get("WEBGL_multi_draw"))
          Ot.renderMultiDraw(
            T._multiDrawStarts,
            T._multiDrawCounts,
            T._multiDrawCount,
          );
        else {
          const bt = T._multiDrawStarts,
            ee = T._multiDrawCounts,
            ie = T._multiDrawCount,
            Te = F ? it.get(F).bytesPerElement : 1,
            Ce = St.get(tt).currentProgram.getUniforms();
          for (let we = 0; we < ie; we++)
            (Ce.setValue(b, "_gl_DrawID", we), Ot.render(bt[we] / Te, ee[we]));
        }
      else if (T.isInstancedMesh) Ot.renderInstances(nt, qt, T.count);
      else if (j.isInstancedBufferGeometry) {
        const bt = j._maxInstanceCount !== void 0 ? j._maxInstanceCount : 1 / 0,
          ee = Math.min(j.instanceCount, bt);
        Ot.renderInstances(nt, qt, ee);
      } else Ot.render(nt, qt);
    };
    function pe(w, V, j) {
      w.transparent === !0 && w.side === sn && w.forceSinglePass === !1
        ? ((w.side = un),
          (w.needsUpdate = !0),
          Fe(w, V, j),
          (w.side = ci),
          (w.needsUpdate = !0),
          Fe(w, V, j),
          (w.side = sn))
        : Fe(w, V, j);
    }
    ((this.compile = function (w, V, j = null) {
      (j === null && (j = w),
        (f = re.get(j)),
        f.init(V),
        M.push(f),
        j.traverseVisible(function (T) {
          T.isLight &&
            T.layers.test(V.layers) &&
            (f.pushLight(T), T.castShadow && f.pushShadow(T));
        }),
        w !== j &&
          w.traverseVisible(function (T) {
            T.isLight &&
              T.layers.test(V.layers) &&
              (f.pushLight(T), T.castShadow && f.pushShadow(T));
          }),
        f.setupLights());
      const tt = new Set();
      return (
        w.traverse(function (T) {
          if (!(T.isMesh || T.isPoints || T.isLine || T.isSprite)) return;
          const B = T.material;
          if (B)
            if (Array.isArray(B))
              for (let q = 0; q < B.length; q++) {
                const O = B[q];
                (pe(O, j, T), tt.add(O));
              }
            else (pe(B, j, T), tt.add(B));
        }),
        M.pop(),
        (f = null),
        tt
      );
    }),
      (this.compileAsync = function (w, V, j = null) {
        const tt = this.compile(w, V, j);
        return new Promise((T) => {
          function B() {
            if (
              (tt.forEach(function (q) {
                St.get(q).currentProgram.isReady() && tt.delete(q);
              }),
              tt.size === 0)
            ) {
              T(w);
              return;
            }
            setTimeout(B, 10);
          }
          lt.get("KHR_parallel_shader_compile") !== null
            ? B()
            : setTimeout(B, 10);
        });
      }));
    let Kt = null;
    function $t(w) {
      Kt && Kt(w);
    }
    function xe() {
      Ue.stop();
    }
    function ze() {
      Ue.start();
    }
    const Ue = new Lh();
    (Ue.setAnimationLoop($t),
      typeof self < "u" && Ue.setContext(self),
      (this.setAnimationLoop = function (w) {
        ((Kt = w), st.setAnimationLoop(w), w === null ? Ue.stop() : Ue.start());
      }),
      st.addEventListener("sessionstart", xe),
      st.addEventListener("sessionend", ze),
      (this.render = function (w, V) {
        if (V !== void 0 && V.isCamera !== !0) {
          console.error(
            "THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.",
          );
          return;
        }
        if (C === !0) return;
        if (
          (w.matrixWorldAutoUpdate === !0 && w.updateMatrixWorld(),
          V.parent === null &&
            V.matrixWorldAutoUpdate === !0 &&
            V.updateMatrixWorld(),
          st.enabled === !0 &&
            st.isPresenting === !0 &&
            (st.cameraAutoUpdate === !0 && st.updateCamera(V),
            (V = st.getCamera())),
          w.isScene === !0 && w.onBeforeRender(_, w, V, D),
          (f = re.get(w, M.length)),
          f.init(V),
          M.push(f),
          Lt.multiplyMatrices(V.projectionMatrix, V.matrixWorldInverse),
          J.setFromProjectionMatrix(Lt),
          (xt = this.localClippingEnabled),
          (ft = gt.init(this.clippingPlanes, xt)),
          (m = Bt.get(w, x.length)),
          m.init(),
          x.push(m),
          st.enabled === !0 && st.isPresenting === !0)
        ) {
          const B = _.xr.getDepthSensingMesh();
          B !== null && Tt(B, V, -1 / 0, _.sortObjects);
        }
        (Tt(w, V, 0, _.sortObjects),
          m.finish(),
          _.sortObjects === !0 && m.sort(ct, mt),
          (et =
            st.enabled === !1 ||
            st.isPresenting === !1 ||
            st.hasDepthSensing() === !1),
          et && Jt.addToRenderList(m, w),
          this.info.render.frame++,
          ft === !0 && gt.beginShadows());
        const j = f.state.shadowsArray;
        (Ut.render(j, w, V),
          ft === !0 && gt.endShadows(),
          this.info.autoReset === !0 && this.info.reset());
        const tt = m.opaque,
          T = m.transmissive;
        if ((f.setupLights(), V.isArrayCamera)) {
          const B = V.cameras;
          if (T.length > 0)
            for (let q = 0, O = B.length; q < O; q++) {
              const F = B[q];
              Me(tt, T, w, F);
            }
          et && Jt.render(w);
          for (let q = 0, O = B.length; q < O; q++) {
            const F = B[q];
            se(m, w, F, F.viewport);
          }
        } else
          (T.length > 0 && Me(tt, T, w, V), et && Jt.render(w), se(m, w, V));
        (D !== null &&
          R === 0 &&
          (A.updateMultisampleRenderTarget(D), A.updateRenderTargetMipmap(D)),
          w.isScene === !0 && w.onAfterRender(_, w, V),
          fe.resetDefaultState(),
          (y = -1),
          (S = null),
          M.pop(),
          M.length > 0
            ? ((f = M[M.length - 1]),
              ft === !0 && gt.setGlobalState(_.clippingPlanes, f.state.camera))
            : (f = null),
          x.pop(),
          x.length > 0 ? (m = x[x.length - 1]) : (m = null));
      }));
    function Tt(w, V, j, tt) {
      if (w.visible === !1) return;
      if (w.layers.test(V.layers)) {
        if (w.isGroup) j = w.renderOrder;
        else if (w.isLOD) w.autoUpdate === !0 && w.update(V);
        else if (w.isLight) (f.pushLight(w), w.castShadow && f.pushShadow(w));
        else if (w.isSprite) {
          if (!w.frustumCulled || J.intersectsSprite(w)) {
            tt && _t.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Lt);
            const q = ot.update(w),
              O = w.material;
            O.visible && m.push(w, q, O, j, _t.z, null);
          }
        } else if (
          (w.isMesh || w.isLine || w.isPoints) &&
          (!w.frustumCulled || J.intersectsObject(w))
        ) {
          const q = ot.update(w),
            O = w.material;
          if (
            (tt &&
              (w.boundingSphere !== void 0
                ? (w.boundingSphere === null && w.computeBoundingSphere(),
                  _t.copy(w.boundingSphere.center))
                : (q.boundingSphere === null && q.computeBoundingSphere(),
                  _t.copy(q.boundingSphere.center)),
              _t.applyMatrix4(w.matrixWorld).applyMatrix4(Lt)),
            Array.isArray(O))
          ) {
            const F = q.groups;
            for (let H = 0, Q = F.length; H < Q; H++) {
              const ht = F[H],
                nt = O[ht.materialIndex];
              nt && nt.visible && m.push(w, q, nt, j, _t.z, ht);
            }
          } else O.visible && m.push(w, q, O, j, _t.z, null);
        }
      }
      const B = w.children;
      for (let q = 0, O = B.length; q < O; q++) Tt(B[q], V, j, tt);
    }
    function se(w, V, j, tt) {
      const T = w.opaque,
        B = w.transmissive,
        q = w.transparent;
      (f.setupLightsView(j),
        ft === !0 && gt.setGlobalState(_.clippingPlanes, j),
        tt && dt.viewport(I.copy(tt)),
        T.length > 0 && ce(T, V, j),
        B.length > 0 && ce(B, V, j),
        q.length > 0 && ce(q, V, j),
        dt.buffers.depth.setTest(!0),
        dt.buffers.depth.setMask(!0),
        dt.buffers.color.setMask(!0),
        dt.setPolygonOffset(!1));
    }
    function Me(w, V, j, tt) {
      if ((j.isScene === !0 ? j.overrideMaterial : null) !== null) return;
      f.state.transmissionRenderTarget[tt.id] === void 0 &&
        (f.state.transmissionRenderTarget[tt.id] = new Ai(1, 1, {
          generateMipmaps: !0,
          type:
            lt.has("EXT_color_buffer_half_float") ||
            lt.has("EXT_color_buffer_float")
              ? js
              : qn,
          minFilter: yi,
          samples: 4,
          stencilBuffer: r,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          colorSpace: Se.workingColorSpace,
        }));
      const B = f.state.transmissionRenderTarget[tt.id],
        q = tt.viewport || I;
      B.setSize(
        q.z * _.transmissionResolutionScale,
        q.w * _.transmissionResolutionScale,
      );
      const O = _.getRenderTarget();
      (_.setRenderTarget(B),
        _.getClearColor(Z),
        ($ = _.getClearAlpha()),
        $ < 1 && _.setClearColor(16777215, 0.5),
        _.clear(),
        et && Jt.render(j));
      const F = _.toneMapping;
      _.toneMapping = li;
      const H = tt.viewport;
      if (
        (tt.viewport !== void 0 && (tt.viewport = void 0),
        f.setupLightsView(tt),
        ft === !0 && gt.setGlobalState(_.clippingPlanes, tt),
        ce(w, j, tt),
        A.updateMultisampleRenderTarget(B),
        A.updateRenderTargetMipmap(B),
        lt.has("WEBGL_multisampled_render_to_texture") === !1)
      ) {
        let Q = !1;
        for (let ht = 0, nt = V.length; ht < nt; ht++) {
          const zt = V[ht],
            qt = zt.object,
            Xt = zt.geometry,
            Ot = zt.material,
            bt = zt.group;
          if (Ot.side === sn && qt.layers.test(tt.layers)) {
            const ee = Ot.side;
            ((Ot.side = un),
              (Ot.needsUpdate = !0),
              ge(qt, j, tt, Xt, Ot, bt),
              (Ot.side = ee),
              (Ot.needsUpdate = !0),
              (Q = !0));
          }
        }
        Q === !0 &&
          (A.updateMultisampleRenderTarget(B), A.updateRenderTargetMipmap(B));
      }
      (_.setRenderTarget(O),
        _.setClearColor(Z, $),
        H !== void 0 && (tt.viewport = H),
        (_.toneMapping = F));
    }
    function ce(w, V, j) {
      const tt = V.isScene === !0 ? V.overrideMaterial : null;
      for (let T = 0, B = w.length; T < B; T++) {
        const q = w[T],
          O = q.object,
          F = q.geometry,
          H = tt === null ? q.material : tt,
          Q = q.group;
        O.layers.test(j.layers) && ge(O, V, j, F, H, Q);
      }
    }
    function ge(w, V, j, tt, T, B) {
      (w.onBeforeRender(_, V, j, tt, T, B),
        w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse, w.matrixWorld),
        w.normalMatrix.getNormalMatrix(w.modelViewMatrix),
        T.onBeforeRender(_, V, j, tt, w, B),
        T.transparent === !0 && T.side === sn && T.forceSinglePass === !1
          ? ((T.side = un),
            (T.needsUpdate = !0),
            _.renderBufferDirect(j, V, tt, T, w, B),
            (T.side = ci),
            (T.needsUpdate = !0),
            _.renderBufferDirect(j, V, tt, T, w, B),
            (T.side = sn))
          : _.renderBufferDirect(j, V, tt, T, w, B),
        w.onAfterRender(_, V, j, tt, T, B));
    }
    function Fe(w, V, j) {
      V.isScene !== !0 && (V = Vt);
      const tt = St.get(w),
        T = f.state.lights,
        B = f.state.shadowsArray,
        q = T.state.version,
        O = Wt.getParameters(w, T.state, B, V, j),
        F = Wt.getProgramCacheKey(O);
      let H = tt.programs;
      ((tt.environment = w.isMeshStandardMaterial ? V.environment : null),
        (tt.fog = V.fog),
        (tt.envMap = (w.isMeshStandardMaterial ? k : E).get(
          w.envMap || tt.environment,
        )),
        (tt.envMapRotation =
          tt.environment !== null && w.envMap === null
            ? V.environmentRotation
            : w.envMapRotation),
        H === void 0 &&
          (w.addEventListener("dispose", ne),
          (H = new Map()),
          (tt.programs = H)));
      let Q = H.get(F);
      if (Q !== void 0) {
        if (tt.currentProgram === Q && tt.lightsStateVersion === q)
          return (_n(w, O), Q);
      } else
        ((O.uniforms = Wt.getUniforms(w)),
          w.onBeforeCompile(O, _),
          (Q = Wt.acquireProgram(O, F)),
          H.set(F, Q),
          (tt.uniforms = O.uniforms));
      const ht = tt.uniforms;
      return (
        ((!w.isShaderMaterial && !w.isRawShaderMaterial) ||
          w.clipping === !0) &&
          (ht.clippingPlanes = gt.uniform),
        _n(w, O),
        (tt.needsLights = tr(w)),
        (tt.lightsStateVersion = q),
        tt.needsLights &&
          ((ht.ambientLightColor.value = T.state.ambient),
          (ht.lightProbe.value = T.state.probe),
          (ht.directionalLights.value = T.state.directional),
          (ht.directionalLightShadows.value = T.state.directionalShadow),
          (ht.spotLights.value = T.state.spot),
          (ht.spotLightShadows.value = T.state.spotShadow),
          (ht.rectAreaLights.value = T.state.rectArea),
          (ht.ltc_1.value = T.state.rectAreaLTC1),
          (ht.ltc_2.value = T.state.rectAreaLTC2),
          (ht.pointLights.value = T.state.point),
          (ht.pointLightShadows.value = T.state.pointShadow),
          (ht.hemisphereLights.value = T.state.hemi),
          (ht.directionalShadowMap.value = T.state.directionalShadowMap),
          (ht.directionalShadowMatrix.value = T.state.directionalShadowMatrix),
          (ht.spotShadowMap.value = T.state.spotShadowMap),
          (ht.spotLightMatrix.value = T.state.spotLightMatrix),
          (ht.spotLightMap.value = T.state.spotLightMap),
          (ht.pointShadowMap.value = T.state.pointShadowMap),
          (ht.pointShadowMatrix.value = T.state.pointShadowMatrix)),
        (tt.currentProgram = Q),
        (tt.uniformsList = null),
        Q
      );
    }
    function je(w) {
      if (w.uniformsList === null) {
        const V = w.currentProgram.getUniforms();
        w.uniformsList = Gr.seqWithValue(V.seq, w.uniforms);
      }
      return w.uniformsList;
    }
    function _n(w, V) {
      const j = St.get(w);
      ((j.outputColorSpace = V.outputColorSpace),
        (j.batching = V.batching),
        (j.batchingColor = V.batchingColor),
        (j.instancing = V.instancing),
        (j.instancingColor = V.instancingColor),
        (j.instancingMorph = V.instancingMorph),
        (j.skinning = V.skinning),
        (j.morphTargets = V.morphTargets),
        (j.morphNormals = V.morphNormals),
        (j.morphColors = V.morphColors),
        (j.morphTargetsCount = V.morphTargetsCount),
        (j.numClippingPlanes = V.numClippingPlanes),
        (j.numIntersection = V.numClipIntersection),
        (j.vertexAlphas = V.vertexAlphas),
        (j.vertexTangents = V.vertexTangents),
        (j.toneMapping = V.toneMapping));
    }
    function Ii(w, V, j, tt, T) {
      (V.isScene !== !0 && (V = Vt), A.resetTextureUnits());
      const B = V.fog,
        q = tt.isMeshStandardMaterial ? V.environment : null,
        O =
          D === null
            ? _.outputColorSpace
            : D.isXRRenderTarget === !0
              ? D.texture.colorSpace
              : ps,
        F = (tt.isMeshStandardMaterial ? k : E).get(tt.envMap || q),
        H =
          tt.vertexColors === !0 &&
          !!j.attributes.color &&
          j.attributes.color.itemSize === 4,
        Q = !!j.attributes.tangent && (!!tt.normalMap || tt.anisotropy > 0),
        ht = !!j.morphAttributes.position,
        nt = !!j.morphAttributes.normal,
        zt = !!j.morphAttributes.color;
      let qt = li;
      tt.toneMapped &&
        (D === null || D.isXRRenderTarget === !0) &&
        (qt = _.toneMapping);
      const Xt =
          j.morphAttributes.position ||
          j.morphAttributes.normal ||
          j.morphAttributes.color,
        Ot = Xt !== void 0 ? Xt.length : 0,
        bt = St.get(tt),
        ee = f.state.lights;
      if (ft === !0 && (xt === !0 || w !== S)) {
        const he = w === S && tt.id === y;
        gt.setState(tt, w, he);
      }
      let ie = !1;
      tt.version === bt.__version
        ? ((bt.needsLights && bt.lightsStateVersion !== ee.state.version) ||
            bt.outputColorSpace !== O ||
            (T.isBatchedMesh && bt.batching === !1) ||
            (!T.isBatchedMesh && bt.batching === !0) ||
            (T.isBatchedMesh &&
              bt.batchingColor === !0 &&
              T.colorTexture === null) ||
            (T.isBatchedMesh &&
              bt.batchingColor === !1 &&
              T.colorTexture !== null) ||
            (T.isInstancedMesh && bt.instancing === !1) ||
            (!T.isInstancedMesh && bt.instancing === !0) ||
            (T.isSkinnedMesh && bt.skinning === !1) ||
            (!T.isSkinnedMesh && bt.skinning === !0) ||
            (T.isInstancedMesh &&
              bt.instancingColor === !0 &&
              T.instanceColor === null) ||
            (T.isInstancedMesh &&
              bt.instancingColor === !1 &&
              T.instanceColor !== null) ||
            (T.isInstancedMesh &&
              bt.instancingMorph === !0 &&
              T.morphTexture === null) ||
            (T.isInstancedMesh &&
              bt.instancingMorph === !1 &&
              T.morphTexture !== null) ||
            bt.envMap !== F ||
            (tt.fog === !0 && bt.fog !== B) ||
            (bt.numClippingPlanes !== void 0 &&
              (bt.numClippingPlanes !== gt.numPlanes ||
                bt.numIntersection !== gt.numIntersection)) ||
            bt.vertexAlphas !== H ||
            bt.vertexTangents !== Q ||
            bt.morphTargets !== ht ||
            bt.morphNormals !== nt ||
            bt.morphColors !== zt ||
            bt.toneMapping !== qt ||
            bt.morphTargetsCount !== Ot) &&
          (ie = !0)
        : ((ie = !0), (bt.__version = tt.version));
      let Te = bt.currentProgram;
      ie === !0 && (Te = Fe(tt, V, T));
      let Ce = !1,
        we = !1,
        Ve = !1;
      const Zt = Te.getUniforms(),
        me = bt.uniforms;
      if (
        (dt.useProgram(Te.program) && ((Ce = !0), (we = !0), (Ve = !0)),
        tt.id !== y && ((y = tt.id), (we = !0)),
        Ce || S !== w)
      ) {
        (dt.buffers.depth.getReversed()
          ? (ut.copy(w.projectionMatrix),
            qu(ut),
            Yu(ut),
            Zt.setValue(b, "projectionMatrix", ut))
          : Zt.setValue(b, "projectionMatrix", w.projectionMatrix),
          Zt.setValue(b, "viewMatrix", w.matrixWorldInverse));
        const ae = Zt.map.cameraPosition;
        (ae !== void 0 &&
          ae.setValue(b, Rt.setFromMatrixPosition(w.matrixWorld)),
          Et.logarithmicDepthBuffer &&
            Zt.setValue(
              b,
              "logDepthBufFC",
              2 / (Math.log(w.far + 1) / Math.LN2),
            ),
          (tt.isMeshPhongMaterial ||
            tt.isMeshToonMaterial ||
            tt.isMeshLambertMaterial ||
            tt.isMeshBasicMaterial ||
            tt.isMeshStandardMaterial ||
            tt.isShaderMaterial) &&
            Zt.setValue(b, "isOrthographic", w.isOrthographicCamera === !0),
          S !== w && ((S = w), (we = !0), (Ve = !0)));
      }
      if (T.isSkinnedMesh) {
        (Zt.setOptional(b, T, "bindMatrix"),
          Zt.setOptional(b, T, "bindMatrixInverse"));
        const he = T.skeleton;
        he &&
          (he.boneTexture === null && he.computeBoneTexture(),
          Zt.setValue(b, "boneTexture", he.boneTexture, A));
      }
      T.isBatchedMesh &&
        (Zt.setOptional(b, T, "batchingTexture"),
        Zt.setValue(b, "batchingTexture", T._matricesTexture, A),
        Zt.setOptional(b, T, "batchingIdTexture"),
        Zt.setValue(b, "batchingIdTexture", T._indirectTexture, A),
        Zt.setOptional(b, T, "batchingColorTexture"),
        T._colorsTexture !== null &&
          Zt.setValue(b, "batchingColorTexture", T._colorsTexture, A));
      const ve = j.morphAttributes;
      if (
        ((ve.position !== void 0 ||
          ve.normal !== void 0 ||
          ve.color !== void 0) &&
          jt.update(T, j, Te),
        (we || bt.receiveShadow !== T.receiveShadow) &&
          ((bt.receiveShadow = T.receiveShadow),
          Zt.setValue(b, "receiveShadow", T.receiveShadow)),
        tt.isMeshGouraudMaterial &&
          tt.envMap !== null &&
          ((me.envMap.value = F),
          (me.flipEnvMap.value =
            F.isCubeTexture && F.isRenderTargetTexture === !1 ? -1 : 1)),
        tt.isMeshStandardMaterial &&
          tt.envMap === null &&
          V.environment !== null &&
          (me.envMapIntensity.value = V.environmentIntensity),
        we &&
          (Zt.setValue(b, "toneMappingExposure", _.toneMappingExposure),
          bt.needsLights && Ni(me, Ve),
          B && tt.fog === !0 && Pt.refreshFogUniforms(me, B),
          Pt.refreshMaterialUniforms(
            me,
            tt,
            G,
            K,
            f.state.transmissionRenderTarget[w.id],
          ),
          Gr.upload(b, je(bt), me, A)),
        tt.isShaderMaterial &&
          tt.uniformsNeedUpdate === !0 &&
          (Gr.upload(b, je(bt), me, A), (tt.uniformsNeedUpdate = !1)),
        tt.isSpriteMaterial && Zt.setValue(b, "center", T.center),
        Zt.setValue(b, "modelViewMatrix", T.modelViewMatrix),
        Zt.setValue(b, "normalMatrix", T.normalMatrix),
        Zt.setValue(b, "modelMatrix", T.matrixWorld),
        tt.isShaderMaterial || tt.isRawShaderMaterial)
      ) {
        const he = tt.uniformsGroups;
        for (let ae = 0, Ne = he.length; ae < Ne; ae++) {
          const Pe = he[ae];
          (z.update(Pe, Te), z.bind(Pe, Te));
        }
      }
      return Te;
    }
    function Ni(w, V) {
      ((w.ambientLightColor.needsUpdate = V),
        (w.lightProbe.needsUpdate = V),
        (w.directionalLights.needsUpdate = V),
        (w.directionalLightShadows.needsUpdate = V),
        (w.pointLights.needsUpdate = V),
        (w.pointLightShadows.needsUpdate = V),
        (w.spotLights.needsUpdate = V),
        (w.spotLightShadows.needsUpdate = V),
        (w.rectAreaLights.needsUpdate = V),
        (w.hemisphereLights.needsUpdate = V));
    }
    function tr(w) {
      return (
        w.isMeshLambertMaterial ||
        w.isMeshToonMaterial ||
        w.isMeshPhongMaterial ||
        w.isMeshStandardMaterial ||
        w.isShadowMaterial ||
        (w.isShaderMaterial && w.lights === !0)
      );
    }
    ((this.getActiveCubeFace = function () {
      return P;
    }),
      (this.getActiveMipmapLevel = function () {
        return R;
      }),
      (this.getRenderTarget = function () {
        return D;
      }),
      (this.setRenderTargetTextures = function (w, V, j) {
        ((St.get(w.texture).__webglTexture = V),
          (St.get(w.depthTexture).__webglTexture = j));
        const tt = St.get(w);
        ((tt.__hasExternalTextures = !0),
          (tt.__autoAllocateDepthBuffer = j === void 0),
          tt.__autoAllocateDepthBuffer ||
            (lt.has("WEBGL_multisampled_render_to_texture") === !0 &&
              (console.warn(
                "THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided",
              ),
              (tt.__useRenderToTexture = !1))));
      }),
      (this.setRenderTargetFramebuffer = function (w, V) {
        const j = St.get(w);
        ((j.__webglFramebuffer = V),
          (j.__useDefaultFramebuffer = V === void 0));
      }));
    const ys = b.createFramebuffer();
    ((this.setRenderTarget = function (w, V = 0, j = 0) {
      ((D = w), (P = V), (R = j));
      let tt = !0,
        T = null,
        B = !1,
        q = !1;
      if (w) {
        const F = St.get(w);
        if (F.__useDefaultFramebuffer !== void 0)
          (dt.bindFramebuffer(b.FRAMEBUFFER, null), (tt = !1));
        else if (F.__webglFramebuffer === void 0) A.setupRenderTarget(w);
        else if (F.__hasExternalTextures)
          A.rebindTextures(
            w,
            St.get(w.texture).__webglTexture,
            St.get(w.depthTexture).__webglTexture,
          );
        else if (w.depthBuffer) {
          const ht = w.depthTexture;
          if (F.__boundDepthTexture !== ht) {
            if (
              ht !== null &&
              St.has(ht) &&
              (w.width !== ht.image.width || w.height !== ht.image.height)
            )
              throw new Error(
                "WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.",
              );
            A.setupDepthRenderbuffer(w);
          }
        }
        const H = w.texture;
        (H.isData3DTexture ||
          H.isDataArrayTexture ||
          H.isCompressedArrayTexture) &&
          (q = !0);
        const Q = St.get(w).__webglFramebuffer;
        (w.isWebGLCubeRenderTarget
          ? (Array.isArray(Q[V]) ? (T = Q[V][j]) : (T = Q[V]), (B = !0))
          : w.samples > 0 && A.useMultisampledRTT(w) === !1
            ? (T = St.get(w).__webglMultisampledFramebuffer)
            : Array.isArray(Q)
              ? (T = Q[j])
              : (T = Q),
          I.copy(w.viewport),
          X.copy(w.scissor),
          (W = w.scissorTest));
      } else
        (I.copy(vt).multiplyScalar(G).floor(),
          X.copy(Ct).multiplyScalar(G).floor(),
          (W = kt));
      if (
        (j !== 0 && (T = ys),
        dt.bindFramebuffer(b.FRAMEBUFFER, T) && tt && dt.drawBuffers(w, T),
        dt.viewport(I),
        dt.scissor(X),
        dt.setScissorTest(W),
        B)
      ) {
        const F = St.get(w.texture);
        b.framebufferTexture2D(
          b.FRAMEBUFFER,
          b.COLOR_ATTACHMENT0,
          b.TEXTURE_CUBE_MAP_POSITIVE_X + V,
          F.__webglTexture,
          j,
        );
      } else if (q) {
        const F = St.get(w.texture),
          H = V;
        b.framebufferTextureLayer(
          b.FRAMEBUFFER,
          b.COLOR_ATTACHMENT0,
          F.__webglTexture,
          j,
          H,
        );
      } else if (w !== null && j !== 0) {
        const F = St.get(w.texture);
        b.framebufferTexture2D(
          b.FRAMEBUFFER,
          b.COLOR_ATTACHMENT0,
          b.TEXTURE_2D,
          F.__webglTexture,
          j,
        );
      }
      y = -1;
    }),
      (this.readRenderTargetPixels = function (w, V, j, tt, T, B, q) {
        if (!(w && w.isWebGLRenderTarget)) {
          console.error(
            "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
          );
          return;
        }
        let O = St.get(w).__webglFramebuffer;
        if ((w.isWebGLCubeRenderTarget && q !== void 0 && (O = O[q]), O)) {
          dt.bindFramebuffer(b.FRAMEBUFFER, O);
          try {
            const F = w.texture,
              H = F.format,
              Q = F.type;
            if (!Et.textureFormatReadable(H)) {
              console.error(
                "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.",
              );
              return;
            }
            if (!Et.textureTypeReadable(Q)) {
              console.error(
                "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.",
              );
              return;
            }
            V >= 0 &&
              V <= w.width - tt &&
              j >= 0 &&
              j <= w.height - T &&
              b.readPixels(V, j, tt, T, te.convert(H), te.convert(Q), B);
          } finally {
            const F = D !== null ? St.get(D).__webglFramebuffer : null;
            dt.bindFramebuffer(b.FRAMEBUFFER, F);
          }
        }
      }),
      (this.readRenderTargetPixelsAsync = async function (
        w,
        V,
        j,
        tt,
        T,
        B,
        q,
      ) {
        if (!(w && w.isWebGLRenderTarget))
          throw new Error(
            "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
          );
        let O = St.get(w).__webglFramebuffer;
        if ((w.isWebGLCubeRenderTarget && q !== void 0 && (O = O[q]), O)) {
          const F = w.texture,
            H = F.format,
            Q = F.type;
          if (!Et.textureFormatReadable(H))
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.",
            );
          if (!Et.textureTypeReadable(Q))
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.",
            );
          if (V >= 0 && V <= w.width - tt && j >= 0 && j <= w.height - T) {
            dt.bindFramebuffer(b.FRAMEBUFFER, O);
            const ht = b.createBuffer();
            (b.bindBuffer(b.PIXEL_PACK_BUFFER, ht),
              b.bufferData(b.PIXEL_PACK_BUFFER, B.byteLength, b.STREAM_READ),
              b.readPixels(V, j, tt, T, te.convert(H), te.convert(Q), 0));
            const nt = D !== null ? St.get(D).__webglFramebuffer : null;
            dt.bindFramebuffer(b.FRAMEBUFFER, nt);
            const zt = b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE, 0);
            return (
              b.flush(),
              await Xu(b, zt, 4),
              b.bindBuffer(b.PIXEL_PACK_BUFFER, ht),
              b.getBufferSubData(b.PIXEL_PACK_BUFFER, 0, B),
              b.deleteBuffer(ht),
              b.deleteSync(zt),
              B
            );
          } else
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.",
            );
        }
      }),
      (this.copyFramebufferToTexture = function (w, V = null, j = 0) {
        w.isTexture !== !0 &&
          (ss(
            "WebGLRenderer: copyFramebufferToTexture function signature has changed.",
          ),
          (V = arguments[0] || null),
          (w = arguments[1]));
        const tt = Math.pow(2, -j),
          T = Math.floor(w.image.width * tt),
          B = Math.floor(w.image.height * tt),
          q = V !== null ? V.x : 0,
          O = V !== null ? V.y : 0;
        (A.setTexture2D(w, 0),
          b.copyTexSubImage2D(b.TEXTURE_2D, j, 0, 0, q, O, T, B),
          dt.unbindTexture());
      }));
    const Es = b.createFramebuffer(),
      ws = b.createFramebuffer();
    ((this.copyTextureToTexture = function (
      w,
      V,
      j = null,
      tt = null,
      T = 0,
      B = null,
    ) {
      (w.isTexture !== !0 &&
        (ss(
          "WebGLRenderer: copyTextureToTexture function signature has changed.",
        ),
        (tt = arguments[0] || null),
        (w = arguments[1]),
        (V = arguments[2]),
        (B = arguments[3] || 0),
        (j = null)),
        B === null &&
          (T !== 0
            ? (ss(
                "WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.",
              ),
              (B = T),
              (T = 0))
            : (B = 0)));
      let q, O, F, H, Q, ht, nt, zt, qt;
      const Xt = w.isCompressedTexture ? w.mipmaps[B] : w.image;
      if (j !== null)
        ((q = j.max.x - j.min.x),
          (O = j.max.y - j.min.y),
          (F = j.isBox3 ? j.max.z - j.min.z : 1),
          (H = j.min.x),
          (Q = j.min.y),
          (ht = j.isBox3 ? j.min.z : 0));
      else {
        const ve = Math.pow(2, -T);
        ((q = Math.floor(Xt.width * ve)),
          (O = Math.floor(Xt.height * ve)),
          w.isDataArrayTexture
            ? (F = Xt.depth)
            : w.isData3DTexture
              ? (F = Math.floor(Xt.depth * ve))
              : (F = 1),
          (H = 0),
          (Q = 0),
          (ht = 0));
      }
      tt !== null
        ? ((nt = tt.x), (zt = tt.y), (qt = tt.z))
        : ((nt = 0), (zt = 0), (qt = 0));
      const Ot = te.convert(V.format),
        bt = te.convert(V.type);
      let ee;
      (V.isData3DTexture
        ? (A.setTexture3D(V, 0), (ee = b.TEXTURE_3D))
        : V.isDataArrayTexture || V.isCompressedArrayTexture
          ? (A.setTexture2DArray(V, 0), (ee = b.TEXTURE_2D_ARRAY))
          : (A.setTexture2D(V, 0), (ee = b.TEXTURE_2D)),
        b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL, V.flipY),
        b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL, V.premultiplyAlpha),
        b.pixelStorei(b.UNPACK_ALIGNMENT, V.unpackAlignment));
      const ie = b.getParameter(b.UNPACK_ROW_LENGTH),
        Te = b.getParameter(b.UNPACK_IMAGE_HEIGHT),
        Ce = b.getParameter(b.UNPACK_SKIP_PIXELS),
        we = b.getParameter(b.UNPACK_SKIP_ROWS),
        Ve = b.getParameter(b.UNPACK_SKIP_IMAGES);
      (b.pixelStorei(b.UNPACK_ROW_LENGTH, Xt.width),
        b.pixelStorei(b.UNPACK_IMAGE_HEIGHT, Xt.height),
        b.pixelStorei(b.UNPACK_SKIP_PIXELS, H),
        b.pixelStorei(b.UNPACK_SKIP_ROWS, Q),
        b.pixelStorei(b.UNPACK_SKIP_IMAGES, ht));
      const Zt = w.isDataArrayTexture || w.isData3DTexture,
        me = V.isDataArrayTexture || V.isData3DTexture;
      if (w.isDepthTexture) {
        const ve = St.get(w),
          he = St.get(V),
          ae = St.get(ve.__renderTarget),
          Ne = St.get(he.__renderTarget);
        (dt.bindFramebuffer(b.READ_FRAMEBUFFER, ae.__webglFramebuffer),
          dt.bindFramebuffer(b.DRAW_FRAMEBUFFER, Ne.__webglFramebuffer));
        for (let Pe = 0; Pe < F; Pe++)
          (Zt &&
            (b.framebufferTextureLayer(
              b.READ_FRAMEBUFFER,
              b.COLOR_ATTACHMENT0,
              St.get(w).__webglTexture,
              T,
              ht + Pe,
            ),
            b.framebufferTextureLayer(
              b.DRAW_FRAMEBUFFER,
              b.COLOR_ATTACHMENT0,
              St.get(V).__webglTexture,
              B,
              qt + Pe,
            )),
            b.blitFramebuffer(
              H,
              Q,
              q,
              O,
              nt,
              zt,
              q,
              O,
              b.DEPTH_BUFFER_BIT,
              b.NEAREST,
            ));
        (dt.bindFramebuffer(b.READ_FRAMEBUFFER, null),
          dt.bindFramebuffer(b.DRAW_FRAMEBUFFER, null));
      } else if (T !== 0 || w.isRenderTargetTexture || St.has(w)) {
        const ve = St.get(w),
          he = St.get(V);
        (dt.bindFramebuffer(b.READ_FRAMEBUFFER, Es),
          dt.bindFramebuffer(b.DRAW_FRAMEBUFFER, ws));
        for (let ae = 0; ae < F; ae++)
          (Zt
            ? b.framebufferTextureLayer(
                b.READ_FRAMEBUFFER,
                b.COLOR_ATTACHMENT0,
                ve.__webglTexture,
                T,
                ht + ae,
              )
            : b.framebufferTexture2D(
                b.READ_FRAMEBUFFER,
                b.COLOR_ATTACHMENT0,
                b.TEXTURE_2D,
                ve.__webglTexture,
                T,
              ),
            me
              ? b.framebufferTextureLayer(
                  b.DRAW_FRAMEBUFFER,
                  b.COLOR_ATTACHMENT0,
                  he.__webglTexture,
                  B,
                  qt + ae,
                )
              : b.framebufferTexture2D(
                  b.DRAW_FRAMEBUFFER,
                  b.COLOR_ATTACHMENT0,
                  b.TEXTURE_2D,
                  he.__webglTexture,
                  B,
                ),
            T !== 0
              ? b.blitFramebuffer(
                  H,
                  Q,
                  q,
                  O,
                  nt,
                  zt,
                  q,
                  O,
                  b.COLOR_BUFFER_BIT,
                  b.NEAREST,
                )
              : me
                ? b.copyTexSubImage3D(ee, B, nt, zt, qt + ae, H, Q, q, O)
                : b.copyTexSubImage2D(ee, B, nt, zt, H, Q, q, O));
        (dt.bindFramebuffer(b.READ_FRAMEBUFFER, null),
          dt.bindFramebuffer(b.DRAW_FRAMEBUFFER, null));
      } else
        me
          ? w.isDataTexture || w.isData3DTexture
            ? b.texSubImage3D(ee, B, nt, zt, qt, q, O, F, Ot, bt, Xt.data)
            : V.isCompressedArrayTexture
              ? b.compressedTexSubImage3D(
                  ee,
                  B,
                  nt,
                  zt,
                  qt,
                  q,
                  O,
                  F,
                  Ot,
                  Xt.data,
                )
              : b.texSubImage3D(ee, B, nt, zt, qt, q, O, F, Ot, bt, Xt)
          : w.isDataTexture
            ? b.texSubImage2D(b.TEXTURE_2D, B, nt, zt, q, O, Ot, bt, Xt.data)
            : w.isCompressedTexture
              ? b.compressedTexSubImage2D(
                  b.TEXTURE_2D,
                  B,
                  nt,
                  zt,
                  Xt.width,
                  Xt.height,
                  Ot,
                  Xt.data,
                )
              : b.texSubImage2D(b.TEXTURE_2D, B, nt, zt, q, O, Ot, bt, Xt);
      (b.pixelStorei(b.UNPACK_ROW_LENGTH, ie),
        b.pixelStorei(b.UNPACK_IMAGE_HEIGHT, Te),
        b.pixelStorei(b.UNPACK_SKIP_PIXELS, Ce),
        b.pixelStorei(b.UNPACK_SKIP_ROWS, we),
        b.pixelStorei(b.UNPACK_SKIP_IMAGES, Ve),
        B === 0 && V.generateMipmaps && b.generateMipmap(ee),
        dt.unbindTexture());
    }),
      (this.copyTextureToTexture3D = function (
        w,
        V,
        j = null,
        tt = null,
        T = 0,
      ) {
        return (
          w.isTexture !== !0 &&
            (ss(
              "WebGLRenderer: copyTextureToTexture3D function signature has changed.",
            ),
            (j = arguments[0] || null),
            (tt = arguments[1] || null),
            (w = arguments[2]),
            (V = arguments[3]),
            (T = arguments[4] || 0)),
          ss(
            'WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.',
          ),
          this.copyTextureToTexture(w, V, j, tt, T)
        );
      }),
      (this.initRenderTarget = function (w) {
        St.get(w).__webglFramebuffer === void 0 && A.setupRenderTarget(w);
      }),
      (this.initTexture = function (w) {
        (w.isCubeTexture
          ? A.setTextureCube(w, 0)
          : w.isData3DTexture
            ? A.setTexture3D(w, 0)
            : w.isDataArrayTexture || w.isCompressedArrayTexture
              ? A.setTexture2DArray(w, 0)
              : A.setTexture2D(w, 0),
          dt.unbindTexture());
      }),
      (this.resetState = function () {
        ((P = 0), (R = 0), (D = null), dt.reset(), fe.reset());
      }),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(
          new CustomEvent("observe", { detail: this }),
        ));
  }
  get coordinateSystem() {
    return Wn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    const e = this.getContext();
    ((e.drawingBufferColorspace = Se._getDrawingBufferColorSpace(t)),
      (e.unpackColorSpace = Se._getUnpackColorSpace()));
  }
}
