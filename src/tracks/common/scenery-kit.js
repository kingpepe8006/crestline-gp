// Procedural textures and geometry for trackside scenery
function Ss(i) {
  let t = i >>> 0;
  return () => {
    ((t |= 0), (t = (t + 1831565813) | 0));
    let e = Math.imul(t ^ (t >>> 15), 1 | t);
    return (
      (e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e),
      ((e ^ (e >>> 14)) >>> 0) / 4294967296
    );
  };
}
function gs(i, t, e) {
  return i < t ? t : i > e ? e : i;
}
function zo(i, t, e) {
  const n = gs((e - i) / (t - i), 0, 1);
  return n * n * (3 - 2 * n);
}
function nn(i, t) {
  const e = i % t;
  return e < 0 ? e + t : e;
}
function vv(i, t, e) {
  const n = Math.abs(nn(i, e) - nn(t, e));
  return Math.min(n, e - n);
}
function Hn(i, t) {
  t.set(i.right.x, 0, i.right.z);
  const e = t.length();
  return (e > 1e-5 ? t.multiplyScalar(1 / e) : t.set(1, 0, 0), t);
}
function _v(i, t) {
  t.set(i.tangent.x, 0, i.tangent.z);
  const e = t.length();
  return (e > 1e-5 ? t.multiplyScalar(1 / e) : t.set(0, 0, 1), t);
}
function ti(i, t, e, n) {
  const s = Hn(i, new L());
  _v(i, new L());
  const r = new L(0, 1, 0),
    o = s.clone().multiplyScalar(-t).normalize(),
    a = new L().crossVectors(r, o).normalize(),
    l = new L(i.pos.x + s.x * t * e, n, i.pos.z + s.z * t * e),
    c = new ye().makeBasis(a, r, o);
  return (c.setPosition(l), c);
}
function Lr(i, t) {
  const e = Hn(i, new L()),
    n = new L(0, 1, 0),
    s = new L().crossVectors(e, n).normalize(),
    r = new ye().makeBasis(e, n, s);
  return (r.setPosition(i.pos.x, t, i.pos.z), r);
}
class xv {
  constructor(t) {
    N(this, "cellSize", 48);
    N(this, "buckets", new Map());
    N(this, "minX");
    N(this, "maxX");
    N(this, "minZ");
    N(this, "maxZ");
    this.track = t;
    let e = 1 / 0,
      n = -1 / 0,
      s = 1 / 0,
      r = -1 / 0;
    for (const o of t.samples) {
      (o.pos.x < e && (e = o.pos.x),
        o.pos.x > n && (n = o.pos.x),
        o.pos.z < s && (s = o.pos.z),
        o.pos.z > r && (r = o.pos.z));
      const a = Math.floor(o.pos.x / this.cellSize),
        l = Math.floor(o.pos.z / this.cellSize),
        c = `${a},${l}`;
      let h = this.buckets.get(c);
      (h || ((h = []), this.buckets.set(c, h)), h.push(o));
    }
    ((this.minX = e), (this.maxX = n), (this.minZ = s), (this.maxZ = r));
  }
  quickNearest(t, e, n = 3) {
    const s = Math.floor(t / this.cellSize),
      r = Math.floor(e / this.cellSize);
    let o = null,
      a = 1 / 0;
    for (let l = -n; l <= n; l++)
      for (let c = -n; c <= n; c++) {
        const h = this.buckets.get(`${s + l},${r + c}`);
        if (h)
          for (let u = 0; u < h.length; u++) {
            const d = h[u],
              p = t - d.pos.x,
              g = e - d.pos.z,
              v = p * p + g * g;
            v < a && ((a = v), (o = d));
          }
      }
    return { sample: o, distSq: a };
  }
  isRectClearOfTrack(t, e, n = 0, s = 2) {
    const r = Math.hypot(t.hx, t.hz) + s + 36,
      o = Math.ceil(r / this.cellSize),
      a = Math.floor(t.cx / this.cellSize),
      l = Math.floor(t.cz / this.cellSize);
    for (let c = -o; c <= o; c++)
      for (let h = -o; h <= o; h++) {
        const u = this.buckets.get(`${a + c},${l + h}`);
        if (u)
          for (let d = 0; d < u.length; d++) {
            const p = u[d];
            if (e !== void 0 && vv(p.s, e, this.track.length) <= n) continue;
            const g = p.pos.x - t.cx,
              v = p.pos.z - t.cz,
              m = Math.abs(g * t.xx + v * t.xz),
              f = Math.abs(g * t.zx + v * t.zz),
              x = p.width * 0.5 + Math.max(p.runoffLeft, p.runoffRight) + s;
            if (m < t.hx + x && f < t.hz + x) return !1;
          }
      }
    return !0;
  }
}
function Mv(i) {
  const t = [];
  for (let e = 0; e < i.samples.length; e += 6) t.push(i.samples[e]);
  return t;
}
function ko(i, t, e, isB = !1, isM = !1) {
  let n = 0,
    s = 0,
    r = 1 / 0,
    o = e[0];
  for (let m = 0; m < e.length; m++) {
    const f = e[m],
      x = i - f.pos.x,
      M = t - f.pos.z,
      _ = x * x + M * M,
      C = Math.sqrt(_);
    C < r && ((r = C), (o = f));
    const P = 1 / (_ + 4500);
    ((n += P), (s += P * f.pos.y));
  }
  const a = s / Math.max(n, 1e-9),
    l = o.width * 0.5 + Math.max(o.runoffLeft, o.runoffRight) + 8;
  if (isM) {
    if (_monIsSea(i, t) || _monInPoly(i, t, _TRK_MON_BEACH)) return -6.5;
    const _me = _monLandElev(i, t, e);
    return _me.ft;
  }
  if (isB) {
    const c = zo(l + 22, l + 260, r),
      h =
        Math.sin(i * 0.0052 + 0.3) * Math.cos(t * 0.0048 - 0.2) * 34 +
        Math.sin(i * 0.012 - t * 0.01) * 14,
      pd = zo(-550, -1400, t) * 35;
    let v = a - 1.8 + c * (h * 0.6 - pd);
    if (r < l + 48) {
      const m = zo(l + 10, l + 48, r),
        f = o.pos.y - 2.8;
      v = _e.lerp(Math.min(v, f), v, m);
    }
    return v;
  }
  const c = zo(l + 22, l + 230, r),
    h =
      Math.sin(i * 0.0068 + 0.4) * Math.cos(t * 0.0062 - 0.3) * 28 +
      Math.sin(i * 0.014 - t * 0.011) * 14 +
      Math.cos(i * 0.0031 + t * 0.0028) * 34,
    u = zo(220, 660, r) * 72,
    d = i - -112,
    p = t - -108,
    g = Math.exp(-(d * d + p * p) / 24025) * 11;
  let v = a - 1.4 + c * (h * 0.65 + u) - g * c;
  if (r < l + 42) {
    const m = zo(l + 8, l + 42, r),
      f = o.pos.y - 2.6;
    v = _e.lerp(Math.min(v, f), v, m);
  }
  return v;
}
function bn(i, t = 1, e = 1, n = !1) {
  return (
    (i.colorSpace = Oe),
    (i.anisotropy = Math.min(4, _gpuMaxAniso)),
    n
      ? ((i.wrapS = mn), (i.wrapT = mn), i.repeat.set(t, e))
      : ((i.wrapS = Vn), (i.wrapT = Vn)),
    (i.needsUpdate = !0),
    i
  );
}
const Sv = _sharedTexLoader;
function ei(i, t, e = !1, n = 1, s = 1) {
  Sv.load(
    i,
    (r) => {
      bn(r, n, s, e);
      for (const o of t) ((o.map = r), (o.needsUpdate = !0));
    },
    void 0,
    () => {},
  );
}
function yv() {
  const t = document.createElement("canvas");
  ((t.width = 512), (t.height = 512));
  const e = t.getContext("2d"),
    n = Ss(4109);
  e.clearRect(0, 0, 512, 512);
  const s = e.createLinearGradient(512 * 0.47, 0, 512 * 0.53, 0);
  (s.addColorStop(0, "#36261a"),
    s.addColorStop(0.5, "#59402d"),
    s.addColorStop(1, "#2b1e15"),
    (e.fillStyle = s),
    e.fillRect(512 * 0.482, 512 * 0.18, 512 * 0.036, 512 * 0.8));
  const r = 13;
  for (let o = r - 1; o >= 0; o--) {
    const a = o / (r - 1),
      l = 512 * (0.09 + a * 0.77),
      c = 512 * (0.055 + Math.pow(a, 0.82) * 0.36),
      h = 512 * (0.035 + a * 0.048),
      u = Math.round(32 + (1 - a) * 24 + n() * 12),
      d = Math.round(18 + (1 - a) * 14),
      p = Math.round(24 + (1 - a) * 12);
    ((e.fillStyle = `rgb(${d},${u},${p})`),
      e.beginPath(),
      e.moveTo(512 * 0.5, l - 512 * (0.07 + (1 - a) * 0.04)));
    const g = 7 + Math.floor(a * 8);
    for (let m = 0; m <= g; m++) {
      const f = m / g,
        x = 512 * 0.5 - c + f * c * 2,
        M = Math.abs(f - 0.5) * 2,
        _ = (m % 2 === 0 ? 1 : -0.45) * (8 + a * 18) + (n() - 0.5) * 10,
        C = l + h * M * M + _;
      e.lineTo(x, C);
    }
    (e.closePath(), e.fill());
    const v = 14 + Math.floor(a * 26);
    for (let m = 0; m < v; m++) {
      const f = (n() - 0.5) * 2,
        x = 512 * 0.5 + f * c * (0.15 + n() * 0.78),
        M =
          l -
          512 * 0.025 +
          Math.abs(f) * h * 0.7 +
          (n() - 0.35) * (14 + a * 20),
        _ = (1 - a) * 0.45 + (1 - Math.abs(f) * 0.4) * 0.35 + n() * 0.35,
        C = Math.round(22 + _ * 34),
        P = Math.round(52 + _ * 58),
        R = Math.round(28 + _ * 26);
      ((e.fillStyle = `rgb(${C},${P},${R})`),
        e.save(),
        e.translate(x, M),
        e.rotate(f * (0.45 + n() * 0.45)),
        e.beginPath(),
        e.ellipse(0, 0, 9 + n() * 14, 3.5 + n() * 5, 0, 0, Math.PI * 2),
        e.fill(),
        e.restore());
    }
  }
  return (
    (e.fillStyle = "#3d6938"),
    e.beginPath(),
    e.moveTo(512 * 0.5, 512 * 0.025),
    e.lineTo(512 * 0.465, 512 * 0.13),
    e.lineTo(512 * 0.535, 512 * 0.13),
    e.closePath(),
    e.fill(),
    bn(new Ye(t))
  );
}
function Ev() {
  const t = document.createElement("canvas");
  ((t.width = 512), (t.height = 512));
  const e = t.getContext("2d"),
    n = Ss(8213);
  (e.clearRect(0, 0, 512, 512),
    (e.strokeStyle = "#473322"),
    (e.lineCap = "round"),
    (e.lineWidth = 22),
    e.beginPath(),
    e.moveTo(512 * 0.5, 512 * 0.99),
    e.lineTo(512 * 0.5, 512 * 0.63),
    e.stroke(),
    (e.lineWidth = 10));
  for (const r of [-0.65, -0.25, 0.25, 0.68])
    (e.beginPath(),
      e.moveTo(512 * 0.5, 512 * 0.66),
      e.lineTo(512 * 0.5 + Math.sin(r) * 115, 512 * 0.66 - Math.cos(r) * 120),
      e.stroke());
  const s = [
    [0.5, 0.44, 0.28],
    [0.32, 0.49, 0.2],
    [0.68, 0.48, 0.21],
    [0.41, 0.29, 0.2],
    [0.6, 0.31, 0.19],
    [0.5, 0.23, 0.17],
    [0.25, 0.57, 0.14],
    [0.75, 0.56, 0.14],
  ];
  for (const [r, o, a] of s)
    ((e.fillStyle = "#1f4421"),
      e.beginPath(),
      e.arc(r * 512, o * 512, a * 512, 0, Math.PI * 2),
      e.fill());
  for (let r = 0; r < 420; r++) {
    const o = s[Math.floor(n() * s.length)],
      a = n() * Math.PI * 2,
      l = Math.sqrt(n()) * o[2] * 512 * 1.06,
      c = o[0] * 512 + Math.cos(a) * l,
      h = o[1] * 512 + Math.sin(a) * l,
      u = gs(1 - h / (512 * 0.72), 0, 1),
      d = gs(u * 0.72 + (1 - c / 512) * 0.16 + n() * 0.35 - 0.15, 0, 1),
      p = Math.round(28 + d * 62),
      g = Math.round(58 + d * 82),
      v = Math.round(22 + d * 28);
    ((e.fillStyle = `rgb(${p},${g},${v})`),
      e.save(),
      e.translate(c, h),
      e.rotate(n() * Math.PI));
    const m = 8 + n() * 16,
      f = 5 + n() * 11;
    (e.beginPath(),
      e.ellipse(0, 0, m, f, 0, 0, Math.PI * 2),
      e.fill(),
      e.restore());
  }
  return bn(new Ye(t));
}
function wv() {
  const e = document.createElement("canvas");
  ((e.width = 512), (e.height = 256));
  const n = e.getContext("2d"),
    s = Ss(3197);
  n.clearRect(0, 0, 512, 256);
  const r = [
    [0.5, 0.66, 0.25],
    [0.3, 0.72, 0.2],
    [0.7, 0.72, 0.2],
    [0.16, 0.8, 0.12],
    [0.84, 0.8, 0.12],
  ];
  for (const [o, a, l] of r)
    ((n.fillStyle = "#1b3a1d"),
      n.beginPath(),
      n.ellipse(
        o * 512,
        a * 256,
        l * 512 * 0.95,
        l * 256 * 1.15,
        0,
        0,
        Math.PI * 2,
      ),
      n.fill());
  for (let o = 0; o < 320; o++) {
    const a = r[Math.floor(s() * r.length)],
      l = s() * Math.PI * 2,
      c = Math.sqrt(s()) * a[2] * 512 * 0.95,
      h = Math.sqrt(s()) * a[2] * 256 * 1.15,
      u = a[0] * 512 + Math.cos(l) * c,
      d = a[1] * 256 + Math.sin(l) * h;
    if (d > 250) continue;
    const p = gs(1 - d / 256 + s() * 0.35 - 0.1, 0, 1),
      g = Math.round(24 + p * 50),
      v = Math.round(52 + p * 76),
      m = Math.round(20 + p * 22);
    ((n.fillStyle = `rgb(${g},${v},${m})`),
      n.beginPath(),
      n.ellipse(u, d, 7 + s() * 13, 5 + s() * 9, s() * Math.PI, 0, Math.PI * 2),
      n.fill());
  }
  return bn(new Ye(e));
}
function Uc(i) {
  const n = document.createElement("canvas");
  ((n.width = 1024), (n.height = 256));
  const s = n.getContext("2d"),
    r = Ss(i === 1 ? 7711 : 9931);
  s.clearRect(0, 0, 1024, 256);
  const o = [
      "#d62828",
      "#e8e8ea",
      "#f77f00",
      "#1d3557",
      "#2a9d8f",
      "#fcbf49",
      "#2b2d42",
      "#0077b6",
      "#c1121f",
      "#386641",
      "#e0e1dd",
      "#ff595e",
      "#457b9d",
      "#4a4e69",
    ],
    a = ["#f1c27d", "#e0ac69", "#c68642", "#ffdbac", "#8d5524"],
    l = ["#1b1b1b", "#3a2a1d", "#6f4e37", "#b58d3d", "#8c8c8c", "#4a2511"],
    c = 34;
  for (let h = 0; h < c; h++) {
    const u = (h + 0.5 + (r() - 0.5) * 0.35) * (1024 / c),
      d = 0.88 + r() * 0.24,
      p = 256,
      g = 24 * d,
      v = 102 * d,
      m = 12 * d,
      f = p - v,
      x = f - m - 3,
      M = o[Math.floor(r() * o.length)],
      _ = a[Math.floor(r() * a.length)],
      C = l[Math.floor(r() * l.length)];
    ((s.fillStyle = M),
      s.beginPath(),
      s.roundRect(u - g * 0.5, f, g, v + 10, [11, 11, 0, 0]),
      s.fill(),
      (s.fillStyle = "rgba(0,0,0,0.18)"),
      s.fillRect(u + g * 0.14, f + 6, g * 0.34, v));
    const P = r();
    if (
      (P > 0.42 &&
        ((s.strokeStyle = M),
        (s.lineWidth = 7 * d),
        (s.lineCap = "round"),
        s.beginPath(),
        s.moveTo(u - g * 0.42, f + 14),
        s.lineTo(u - g * 0.66 - r() * 6, f - 32 - r() * 22),
        s.stroke(),
        P > 0.72 &&
          (s.beginPath(),
          s.moveTo(u + g * 0.42, f + 14),
          s.lineTo(u + g * 0.66 + r() * 6, f - 30 - r() * 24),
          s.stroke()),
        (s.fillStyle = _),
        s.beginPath(),
        s.arc(u - g * 0.66, f - 34, 4 * d, 0, Math.PI * 2),
        s.fill()),
      (s.fillStyle = _),
      s.beginPath(),
      s.arc(u, x, m, 0, Math.PI * 2),
      s.fill(),
      r() > 0.45
        ? ((s.fillStyle = o[Math.floor(r() * o.length)]),
          s.beginPath(),
          s.arc(u, x - 2, m * 1.04, Math.PI, 0),
          s.fill(),
          s.fillRect(u - m * 1.05, x - 4, m * 2.1, 4))
        : ((s.fillStyle = C),
          s.beginPath(),
          s.arc(u, x - 2, m * 1.02, Math.PI * 0.92, Math.PI * 0.08),
          s.fill()),
      r() > (i === 1 ? 0.72 : 0.78))
    ) {
      const R = u + g * 0.55,
        D = x - 72 - r() * 24;
      ((s.strokeStyle = "#d4d4d4"),
        (s.lineWidth = 2.5),
        s.beginPath(),
        s.moveTo(R, f + 26),
        s.lineTo(R + (r() - 0.5) * 14, D),
        s.stroke());
      const y = 34,
        S = 22,
        I = R + 1;
      ((s.fillStyle = "#111111"),
        s.fillRect(I, D, y / 3, S),
        (s.fillStyle = "#f2c12e"),
        s.fillRect(I + y / 3, D, y / 3, S),
        (s.fillStyle = "#e03a2e"),
        s.fillRect(I + (y * 2) / 3, D, y / 3, S));
    }
    if (i === 2 && r() > 0.86) {
      const R = x - 48,
        D = 36 + r() * 14;
      ((s.strokeStyle = "#222"),
        (s.lineWidth = 2),
        s.beginPath(),
        s.moveTo(u, f + 10),
        s.lineTo(u, R),
        s.stroke(),
        (s.fillStyle = o[Math.floor(r() * o.length)]),
        s.beginPath(),
        s.arc(u, R + 14, D, Math.PI * 1.05, Math.PI * -0.05),
        s.closePath(),
        s.fill());
    }
  }
  return bn(new Ye(n), 1, 1, !1);
}
function bv() {
  const e = document.createElement("canvas");
  ((e.width = 1024), (e.height = 256));
  const n = e.getContext("2d");
  ((n.fillStyle = "#10141a"),
    n.fillRect(0, 0, 1024, 256),
    (n.strokeStyle = "rgba(255,255,255,0.04)"),
    (n.lineWidth = 3));
  for (let r = -256; r < 1280; r += 14)
    (n.beginPath(), n.moveTo(r, 0), n.lineTo(r + 256, 256), n.stroke());
  const s = 28;
  return (
    (n.fillStyle = "#111111"),
    n.fillRect(0, 0, s, 256),
    (n.fillStyle = "#f2c12e"),
    n.fillRect(s, 0, s, 256),
    (n.fillStyle = "#e03a2e"),
    n.fillRect(s * 2, 0, s, 256),
    (n.fillStyle = "#e03a2e"),
    n.fillRect(1024 - s * 3, 0, s, 256),
    (n.fillStyle = "#f2c12e"),
    n.fillRect(1024 - s * 2, 0, s, 256),
    (n.fillStyle = "#111111"),
    n.fillRect(1024 - s, 0, s, 256),
    (n.fillStyle = "#f2c12e"),
    n.fillRect(s * 3, 0, 1024 - s * 6, 10),
    (n.fillStyle = "#e03a2e"),
    n.fillRect(s * 3, 246, 1024 - s * 6, 10),
    (n.fillStyle = "#ffffff"),
    (n.font = '800 72px "Barlow Condensed", "Arial Narrow", sans-serif'),
    (n.textAlign = "center"),
    (n.textBaseline = "middle"),
    n.fillText("SPA-FRANCORCHAMPS", 1024 * 0.5, 256 * 0.44),
    (n.fillStyle = "#f2c12e"),
    (n.font = '700 28px "Inter", Arial, sans-serif'),
    n.fillText("ARDENNES GRAND PRIX  •  BELGIUM", 1024 * 0.5, 256 * 0.76),
    bn(new Ye(e))
  );
}
function Tv() {
  const e = document.createElement("canvas");
  ((e.width = 1024), (e.height = 256));
  const n = e.getContext("2d");
  return (
    (n.fillStyle = "#d6231d"),
    n.fillRect(0, 0, 1024, 256),
    (n.fillStyle = "#f2c12e"),
    n.beginPath(),
    n.moveTo(0, 0),
    n.lineTo(140, 0),
    n.lineTo(75, 256),
    n.lineTo(0, 256),
    n.closePath(),
    n.fill(),
    (n.fillStyle = "#15181f"),
    n.beginPath(),
    n.moveTo(869, 0),
    n.lineTo(1024, 0),
    n.lineTo(1024, 256),
    n.lineTo(804, 256),
    n.closePath(),
    n.fill(),
    (n.fillStyle = "#f2c12e"),
    n.fillRect(0, 0, 1024, 12),
    n.fillRect(0, 244, 1024, 12),
    (n.fillStyle = "#ffffff"),
    (n.font = '900 132px "Barlow Condensed", "Arial Narrow", sans-serif'),
    (n.textAlign = "center"),
    (n.textBaseline = "middle"),
    n.fillText("RAIDILLON", 1024 * 0.5, 256 * 0.52),
    bn(new Ye(e))
  );
}
function Av() {
  const e = document.createElement("canvas");
  ((e.width = 1024), (e.height = 128));
  const n = e.getContext("2d"),
    s = [
      {
        bg: "#11161d",
        fg: "#f2c12e",
        accent: "#e03a2e",
        label: "ARDENNES OIL",
      },
      { bg: "#f5f6f8", fg: "#121820", accent: "#0077b6", label: "KRONO GP" },
      { bg: "#c8201e", fg: "#ffffff", accent: "#f2c12e", label: "VELOCE TIRE" },
      {
        bg: "#0c2340",
        fg: "#ffffff",
        accent: "#00d97e",
        label: "BELGIAN AERO",
      },
    ],
    r = 1024 / s.length;
  return (
    s.forEach((o, a) => {
      const l = a * r;
      ((n.fillStyle = o.bg),
        n.fillRect(l, 0, r, 128),
        (n.fillStyle = o.accent),
        n.fillRect(l, 118, r, 10),
        n.fillRect(l, 0, 6, 128),
        (n.fillStyle = o.fg),
        (n.font = '800 34px "Barlow Condensed", Arial, sans-serif'),
        (n.textAlign = "center"),
        (n.textBaseline = "middle"),
        n.fillText(o.label, l + r * 0.5, 128 * 0.48));
    }),
    bn(new Ye(e), 1, 1, !0)
  );
}
function Go(i) {
  const n = document.createElement("canvas");
  ((n.width = 256), (n.height = 256));
  const s = n.getContext("2d");
  return (
    (s.fillStyle = "#0e1116"),
    s.fillRect(0, 0, 256, 256),
    (s.strokeStyle = "#ffffff"),
    (s.lineWidth = 14),
    s.strokeRect(10, 10, 236, 236),
    (s.fillStyle = "#e03a2e"),
    s.fillRect(17, 17, 222, 30),
    (s.fillStyle = "#ffffff"),
    (s.font = '900 124px "Barlow Condensed", Arial, sans-serif'),
    (s.textAlign = "center"),
    (s.textBaseline = "middle"),
    s.fillText(`${i}`, 256 * 0.5, 256 * 0.58),
    bn(new Ye(n))
  );
}
function Cv() {
  const e = document.createElement("canvas");
  ((e.width = 256), (e.height = 160));
  const n = e.getContext("2d");
  return (
    (n.fillStyle = "#0c1512"),
    n.fillRect(0, 0, 256, 160),
    (n.strokeStyle = "#00d97e"),
    (n.lineWidth = 12),
    n.strokeRect(8, 8, 240, 144),
    (n.fillStyle = "#00d97e"),
    (n.font = '900 92px "Barlow Condensed", Arial, sans-serif'),
    (n.textAlign = "center"),
    (n.textBaseline = "middle"),
    n.fillText("DRS", 256 * 0.5, 160 * 0.53),
    bn(new Ye(e))
  );
}
function Rv(i) {
  const e = document.createElement("canvas");
  ((e.width = 128), (e.height = 128));
  const n = e.getContext("2d");
  return (
    (n.fillStyle = "#141922"),
    n.fillRect(0, 0, 128, 128),
    (n.fillStyle = "#e03a2e"),
    n.fillRect(0, 0, 128, 12),
    (n.fillStyle = "#f2c12e"),
    n.fillRect(0, 120, 128, 8),
    (n.fillStyle = "#ffffff"),
    (n.font = '800 66px "Barlow Condensed", Arial, sans-serif'),
    (n.textAlign = "center"),
    (n.textBaseline = "middle"),
    n.fillText(String(i).padStart(2, "0"), 128 * 0.5, 128 * 0.53),
    bn(new Ye(e))
  );
}
function Ho(i, t, e) {
  const n = [],
    s = [],
    r = [],
    o = [];
  for (let l = 0; l < e; l++) {
    const c = (l * Math.PI) / e,
      h = Math.cos(c) * (i * 0.5),
      u = Math.sin(c) * (i * 0.5),
      d = -Math.sin(c),
      p = Math.cos(c),
      g = l * 6;
    n.push(
      -h * 0.56,
      0,
      -u * 0.56,
      h * 0.56,
      0,
      u * 0.56,
      h,
      t * 0.3,
      u,
      h * 0.64,
      t,
      u * 0.64,
      -h * 0.64,
      t,
      -u * 0.64,
      -h,
      t * 0.3,
      -u,
    );
    for (let v = 0; v < 6; v++) s.push(d * 0.35, 0.88, p * 0.35);
    r.push(0.22, 0, 0.78, 0, 1, 0.3, 0.82, 1, 0.18, 1, 0, 0.3);
    o.push(g, g + 1, g + 2, g, g + 2, g + 3, g, g + 3, g + 4, g, g + 4, g + 5);
  }
  const a = new Ee();
  return (
    a.setAttribute("position", new Qt(n, 3)),
    a.setAttribute("normal", new Qt(s, 3)),
    a.setAttribute("uv", new Qt(r, 2)),
    a.setIndex(o),
    a
  );
}
