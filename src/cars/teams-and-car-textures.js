// cars/teams-and-car-textures.js
const Ds = [
  {
    id: "ardennes",
    name: "Scuderia Ardennes",
    shortName: "ARD",
    number: 16,
    primaryColor: "#d61f26",
    secondaryColor: "#1b1f27",
    accentColor: "#f2c12e",
    helmetColor: "#f5f5f5",
    texturePath: "./assets/liveries/livery_red.webp",
  },
  {
    id: "papaya",
    name: "Papaya Works",
    shortName: "PPY",
    number: 4,
    primaryColor: "#ff7800",
    secondaryColor: "#18202c",
    accentColor: "#22d3ee",
    helmetColor: "#f2b705",
    texturePath: "./assets/liveries/livery_papaya.webp",
  },
  {
    id: "silver",
    name: "Silver Arrow",
    shortName: "SLV",
    number: 44,
    primaryColor: "#cfd6de",
    secondaryColor: "#111820",
    accentColor: "#00d2be",
    helmetColor: "#a855f7",
    texturePath: "./assets/liveries/livery_silver.webp",
  },
  {
    id: "cobalt",
    name: "Cobalt Bull",
    shortName: "CBL",
    number: 1,
    primaryColor: "#132a6e",
    secondaryColor: "#0d1326",
    accentColor: "#e61c3d",
    helmetColor: "#facc15",
    texturePath: "./assets/liveries/livery_blue.webp",
  },
  {
    id: "emerald",
    name: "Emerald Racing",
    shortName: "EMR",
    number: 14,
    primaryColor: "#006847",
    secondaryColor: "#07261c",
    accentColor: "#c7f400",
    helmetColor: "#f97316",
  },
  {
    id: "alpine",
    name: "Alpine Electric",
    shortName: "ALP",
    number: 10,
    primaryColor: "#1280ff",
    secondaryColor: "#121b2e",
    accentColor: "#ff4da6",
    helmetColor: "#e0f2fe",
  },
  {
    id: "solar",
    name: "Solar Gold",
    shortName: "SLR",
    number: 27,
    primaryColor: "#f2b705",
    secondaryColor: "#191c22",
    accentColor: "#e03a2e",
    helmetColor: "#111827",
  },
  {
    id: "carbon",
    name: "Carbon Stealth",
    shortName: "CRB",
    number: 88,
    primaryColor: "#1f242c",
    secondaryColor: "#101318",
    accentColor: "#38f8a8",
    helmetColor: "#ff4757",
  },
];
let Wo = null,
  Xo = null,
  qo = null,
  Yo = null;
function Iv() {
  if (Wo) return Wo;
  const i = document.createElement("canvas");
  ((i.width = 128), (i.height = 128));
  const t = i.getContext("2d");
  ((t.fillStyle = "#181b20"), t.fillRect(0, 0, 128, 128));
  const e = 8;
  for (let s = 0; s < 128; s += e)
    for (let r = 0; r < 128; r += e) {
      const o = ((r + s) / e) % 2 === 0;
      ((t.fillStyle = o ? "#252a33" : "#14171c"),
        t.fillRect(r, s, e - 1, e - 1),
        (t.fillStyle = o ? "#2e3440" : "#1b1f26"),
        t.fillRect(r + 1, s + 1, e - 3, 2));
    }
  const n = new Ye(i);
  return (
    (n.wrapS = mn),
    (n.wrapT = mn),
    n.repeat.set(5, 5),
    (n.colorSpace = Oe),
    (Wo = n),
    n
  );
}
function Nv() {
  if (Xo) return Xo;
  const i = document.createElement("canvas");
  ((i.width = 256), (i.height = 256));
  const t = i.getContext("2d");
  ((t.fillStyle = "#1c1d20"), t.fillRect(0, 0, 256, 256));
  for (let n = 0; n < 64; n++)
    ((t.fillStyle =
      n % 2 === 0 ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.09)"),
      t.fillRect(0, n * 4, 256, 2));
  for (let n = 0; n < 360; n++) {
    const s = (n * 73) % 256,
      r = (n * 151) % 256;
    ((t.fillStyle = "rgba(255,255,255,0.03)"), t.fillRect(s, r, 2, 2));
  }
  const e = new Ye(i);
  return ((e.wrapS = mn), (e.wrapT = mn), (e.colorSpace = Oe), (Xo = e), e);
}
function Uv() {
  if (qo) return qo;
  const i = document.createElement("canvas");
  ((i.width = 256), (i.height = 512));
  const t = i.getContext("2d");
  t.clearRect(0, 0, 256, 512);
  const e = t.createRadialGradient(128, 256, 16, 128, 256, 128);
  (e.addColorStop(0, "rgba(0,0,0,0.72)"),
    e.addColorStop(0.55, "rgba(0,0,0,0.44)"),
    e.addColorStop(0.85, "rgba(0,0,0,0.14)"),
    e.addColorStop(1, "rgba(0,0,0,0.0)"),
    t.save(),
    t.scale(1, 2),
    (t.fillStyle = e),
    t.beginPath(),
    t.arc(128, 128, 126, 0, Math.PI * 2),
    t.fill(),
    t.restore());
  const n = [
    [38, 102, 26, 44],
    [218, 102, 26, 44],
    [42, 396, 30, 50],
    [214, 396, 30, 50],
  ];
  for (const [r, o, a, l] of n) {
    (t.save(), t.translate(r, o), t.scale(1, l / a));
    const c = t.createRadialGradient(0, 0, 2, 0, 0, a);
    (c.addColorStop(0, "rgba(0,0,0,0.58)"),
      c.addColorStop(1, "rgba(0,0,0,0)"),
      (t.fillStyle = c),
      t.beginPath(),
      t.arc(0, 0, a, 0, Math.PI * 2),
      t.fill(),
      t.restore());
  }
  const s = new Ye(i);
  return ((qo = s), s);
}
function Fv() {
  if (Yo) return Yo;
  const i = document.createElement("canvas");
  ((i.width = 64), (i.height = 64));
  const t = i.getContext("2d"),
    e = t.createRadialGradient(32, 32, 2, 32, 32, 30);
  (e.addColorStop(0, "rgba(255,255,255,0.95)"),
    e.addColorStop(0.45, "rgba(255,255,255,0.52)"),
    e.addColorStop(1, "rgba(255,255,255,0.0)"),
    (t.fillStyle = e),
    t.fillRect(0, 0, 64, 64));
  const n = new Ye(i);
  return ((Yo = n), n);
}
function Oc(i, t, e, n) {
  ((i.fillStyle = t.primaryColor),
    i.fillRect(0, 0, e, e),
    n &&
      n.naturalWidth > 0 &&
      (i.save(),
      (i.globalAlpha = 0.42),
      i.drawImage(n, 0, 0, e, e),
      i.restore()));
  const s = i.createLinearGradient(0, 0, e, e);
  (s.addColorStop(0, "rgba(255,255,255,0.16)"),
    s.addColorStop(0.42, "rgba(255,255,255,0.02)"),
    s.addColorStop(1, "rgba(0,0,0,0.22)"),
    (i.fillStyle = s),
    i.fillRect(0, 0, e, e),
    (i.fillStyle = t.secondaryColor),
    i.beginPath(),
    i.moveTo(0, e * 0.62),
    i.lineTo(e, e * 0.38),
    i.lineTo(e, e * 0.68),
    i.lineTo(0, e * 0.9),
    i.closePath(),
    i.fill(),
    (i.strokeStyle = t.accentColor),
    (i.lineWidth = Math.max(6, e * 0.024)),
    i.beginPath(),
    i.moveTo(0, e * 0.61),
    i.lineTo(e, e * 0.37),
    i.stroke(),
    (i.lineWidth = Math.max(4, e * 0.012)),
    i.beginPath(),
    i.moveTo(0, e * 0.91),
    i.lineTo(e, e * 0.69),
    i.stroke());
  const r = i.createLinearGradient(0, e * 0.86, 0, e);
  (r.addColorStop(0, "rgba(18,20,24,0)"),
    r.addColorStop(1, "rgba(18,20,24,0.88)"),
    (i.fillStyle = r),
    i.fillRect(0, e * 0.86, e, e * 0.14),
    (i.strokeStyle = "rgba(0,0,0,0.32)"),
    (i.lineWidth = 2),
    i.beginPath(),
    i.moveTo(e * 0.25, 0),
    i.lineTo(e * 0.25, e),
    i.moveTo(e * 0.72, 0),
    i.lineTo(e * 0.72, e),
    i.stroke()); /* clean livery without skewed ARD UV text */
}
function Ov(i) {
  const _ck = "ov_" + i.id;
  if (_carTexCache.has(_ck)) return _carTexCache.get(_ck);
  const e = document.createElement("canvas");
  ((e.width = 512), (e.height = 512));
  const n = e.getContext("2d");
  Oc(n, i, 512);
  const s = new Ye(e);
  if (((s.colorSpace = Oe), (s.anisotropy = 4), i.texturePath)) {
    const r = new Image();
    ((r.crossOrigin = "anonymous"),
      (r.onload = () => {
        (Oc(n, i, 512, r), (s.needsUpdate = !0));
      }),
      (r.src = i.texturePath));
  }
  return (_carTexCache.set(_ck, s), s);
}
function Bv(i, t, e = !0) {
  const _ck = `bv_${i.id}_${t}_${e}`;
  if (_carTexCache.has(_ck)) return _carTexCache.get(_ck);
  const n = document.createElement("canvas");
  ((n.width = 256), (n.height = 256));
  const s = n.getContext("2d");
  ((s.fillStyle = t),
    s.fillRect(0, 0, 256, 256),
    e &&
      ((s.fillStyle = i.accentColor),
      s.fillRect(0, 24, 256, 16),
      s.fillRect(0, 216, 256, 16)));
  const r = Zs(t) ? "#ffffff" : "#12151a";
  ((s.fillStyle = r),
    (s.font = '800 156px "Barlow Condensed", "Arial Narrow", sans-serif'),
    (s.textAlign = "center"),
    (s.textBaseline = "middle"),
    s.fillText(String(i.number), 128, 134));
  const o = new Ye(n);
  return (
    (o.colorSpace = Oe),
    (o.anisotropy = Math.min(4, _gpuMaxAniso)),
    _carTexCache.set(_ck, o),
    o
  );
}
function zv(i) {
  const _ck = "zv_" + i.id;
  if (_carTexCache.has(_ck)) return _carTexCache.get(_ck);
  const t = document.createElement("canvas");
  ((t.width = 512), (t.height = 192));
  const e = t.getContext("2d");
  ((e.fillStyle = i.primaryColor),
    e.fillRect(0, 0, 512, 192),
    (e.fillStyle = i.secondaryColor),
    e.beginPath(),
    e.moveTo(0, 122),
    e.lineTo(512, 86),
    e.lineTo(512, 192),
    e.lineTo(0, 192),
    e.closePath(),
    e.fill(),
    (e.strokeStyle = i.accentColor),
    (e.lineWidth = 10),
    e.beginPath(),
    e.moveTo(0, 120),
    e.lineTo(512, 84),
    e.stroke());
  const n = Zs(i.primaryColor) ? "#f8fafc" : "#10141a";
  ((e.fillStyle = n),
    (e.font = '800 58px "Barlow Condensed", "Arial Narrow", sans-serif'),
    (e.textAlign = "center"),
    (e.textBaseline = "middle"),
    e.fillText(i.shortName + " RACING", 228, 66),
    (e.fillStyle = i.accentColor),
    (e.font = '800 76px "Barlow Condensed", sans-serif'),
    e.fillText(String(i.number), 446, 134),
    (e.fillStyle = Zs(i.secondaryColor) ? "#d6dde8" : "#14181f"),
    (e.font = '700 28px "Inter", sans-serif'),
    e.fillText("VELOCE  ·  KRONO GP", 190, 152));
  const s = new Ye(t);
  return (
    (s.colorSpace = Oe),
    (s.anisotropy = Math.min(4, _gpuMaxAniso)),
    _carTexCache.set(_ck, s),
    s
  );
}
function kv(i) {
  const _ck = "kv_" + i.id;
  if (_carTexCache.has(_ck)) return _carTexCache.get(_ck);
  const t = document.createElement("canvas");
  ((t.width = 256), (t.height = 256));
  const e = t.getContext("2d");
  ((e.fillStyle = i.secondaryColor),
    e.fillRect(0, 0, 256, 256),
    (e.fillStyle = i.primaryColor),
    e.beginPath(),
    e.moveTo(0, 0),
    e.lineTo(256, 0),
    e.lineTo(256, 138),
    e.lineTo(0, 210),
    e.closePath(),
    e.fill(),
    (e.strokeStyle = i.accentColor),
    (e.lineWidth = 10),
    e.beginPath(),
    e.moveTo(0, 208),
    e.lineTo(256, 136),
    e.stroke(),
    (e.fillStyle = "rgba(0,0,0,0.68)"));
  for (let s = 0; s < 4; s++) e.fillRect(28, 178 + s * 16, 70, 5);
  ((e.fillStyle = Zs(i.primaryColor) ? "#ffffff" : "#11151b"),
    (e.font = '800 54px "Barlow Condensed", sans-serif'),
    (e.textAlign = "center"),
    (e.textBaseline = "middle"),
    e.fillText(i.shortName, 128, 76));
  const n = new Ye(t);
  return ((n.colorSpace = Oe), _carTexCache.set(_ck, n), n);
}
function Gv(i) {
  const _ck = "gv_" + i;
  if (_carTexCache.has(_ck)) return _carTexCache.get(_ck);
  const e = document.createElement("canvas");
  ((e.width = 256), (e.height = 256));
  const n = e.getContext("2d"),
    s = 256 / 2;
  ((n.fillStyle = "#18191c"),
    n.fillRect(0, 0, 256, 256),
    (n.strokeStyle = "rgba(255,255,255,0.05)"),
    (n.lineWidth = 3),
    n.beginPath(),
    n.arc(s, s, 94, 0, Math.PI * 2),
    n.stroke(),
    (n.strokeStyle = i),
    (n.lineWidth = 11),
    n.beginPath(),
    n.arc(s, s, 108, -0.35 * Math.PI, 0.35 * Math.PI),
    n.stroke(),
    n.beginPath(),
    n.arc(s, s, 108, 0.65 * Math.PI, 1.35 * Math.PI),
    n.stroke(),
    n.save(),
    n.translate(s, s),
    (n.fillStyle = "#e5e7eb"),
    (n.font = '800 18px "Barlow Condensed", sans-serif'),
    (n.textAlign = "center"),
    (n.textBaseline = "middle"),
    n.fillText("VELOCE", 0, -108),
    n.rotate(Math.PI),
    n.fillText("P-ZERO", 0, -108),
    n.restore());
  const r = new Ye(e);
  return (
    (r.colorSpace = Oe),
    (r.anisotropy = Math.min(2, _gpuMaxAniso)),
    _carTexCache.set(_ck, r),
    r
  );
}
function Zs(i) {
  const t = new Mt(i);
  return 0.2126 * t.r + 0.7152 * t.g + 0.0722 * t.b < 0.48;
}
function Ko(i, t = !0, e = !0) {
  const n = i.length,
    s = i[0].pts.length,
    r = [],
    o = [],
    a = [];
  for (let h = 0; h < n; h++) {
    const u = i[h],
      d = h / Math.max(1, n - 1);
    for (let p = 0; p <= s; p++) {
      const g = u.pts[p % s];
      (r.push(g[0], g[1], u.z), o.push(p / s, d));
    }
  }
  const l = s + 1;
  for (let h = 0; h < n - 1; h++)
    for (let u = 0; u < s; u++) {
      const d = h * l + u,
        p = (h + 1) * l + u,
        g = h * l + (u + 1),
        v = (h + 1) * l + (u + 1);
      (a.push(d, p, g), a.push(p, v, g));
    }
  if (t) {
    const h = i[0];
    let u = 0,
      d = 0;
    for (const g of h.pts) ((u += g[0]), (d += g[1]));
    ((u /= s), (d /= s));
    const p = r.length / 3;
    (r.push(u, d, h.z), o.push(0.5, 0.5));
    for (let g = 0; g < s; g++) {
      const v = g,
        m = (g + 1) % s;
      a.push(p, v, m);
    }
  }
  if (e) {
    const h = i[n - 1],
      u = (n - 1) * l;
    let d = 0,
      p = 0;
    for (const v of h.pts) ((d += v[0]), (p += v[1]));
    ((d /= s), (p /= s));
    const g = r.length / 3;
    (r.push(d, p, h.z), o.push(0.5, 0.5));
    for (let v = 0; v < s; v++) {
      const m = u + v,
        f = u + ((v + 1) % s);
      a.push(g, f, m);
    }
  }
  const c = new Ee();
  return (
    c.setAttribute("position", new Qt(r, 3)),
    c.setAttribute("uv", new Qt(o, 2)),
    c.setIndex(a),
    c.computeVertexNormals(),
    c
  );
}
function on(i, t, e, n = 0.86, s = 0.96, r = 16, o = 0) {
  const a = (t + e) * 0.5,
    l = Math.max(0.005, (e - t) * 0.5),
    c = Math.max(0.005, i),
    h = [];
  for (let u = 0; u < r; u++) {
    const d = (u / r) * Math.PI * 2,
      p = Math.cos(d),
      g = Math.sin(d),
      v = g >= 0 ? n : s,
      m = Math.sign(p) * Math.pow(Math.abs(p), 0.72) * c,
      f = Math.sign(g) * Math.pow(Math.abs(g), v) * l;
    h.push([o + m, a + f]);
  }
  return h;
}
function ts(i, t, e, n, s, r) {
  const o = Math.max(0.02, e - t),
    a = Math.max(0.02, s - n),
    l = [
      [t, n + a * 0.08],
      [t + o * 0.55, n],
      [e - o * 0.14, n + a * 0.16],
      [e, n + a * 0.44],
      [e - o * 0.06, s - a * 0.18],
      [e - o * 0.24, s - a * 0.02],
      [t + o * 0.34, s],
      [t, s - a * 0.08],
    ];
  if (r === 1) return { z: i, pts: l };
  const c = l.map(([h, u]) => [-h, u]).reverse();
  return { z: i, pts: c };
}
function Tn(i, t, e, n, s = 0.52) {
  const r = new L().subVectors(t, i),
    o = r.length(),
    a = new hn(e, e, o, 6, 1);
  a.scale(1, 1, 1 / Math.max(0.2, s));
  const l = new Y(a, n);
  return (
    l.position.copy(i).addScaledVector(r, 0.5),
    l.quaternion.setFromUnitVectors(new L(0, 1, 0), r.normalize()),
    (l.castShadow = !1),
    l
  );
}
function Dr(i, t, e, n, s, r) {
  const o = new Re(),
    a = t * 0.5,
    l = i * 0.62,
    c = [
      new At(l, -a * 0.9),
      new At(i * 0.78, -a * 0.99),
      new At(i * 0.93, -a * 0.98),
      new At(i * 0.99, -a * 0.84),
      new At(i, -a * 0.52),
      new At(i, a * 0.52),
      new At(i * 0.99, a * 0.84),
      new At(i * 0.93, a * 0.98),
      new At(i * 0.78, a * 0.99),
      new At(l, a * 0.9),
    ],
    h = new rl(c, 28);
  h.rotateZ(Math.PI / 2);
  const u = new Yt({
      color: 1974050,
      map: r,
      roughness: 0.76,
      metalness: 0.06,
    }),
    d = new Y(h, u);
  ((d.castShadow = !1), (d.receiveShadow = !0), o.add(d));
  const p = Gv(n),
    g = new Yt({ map: p, roughness: 0.55, metalness: 0.05 }),
    v = new al(l * 0.98, i * 0.95, 28),
    m = e ? 1 : -1,
    f = new Y(v, g);
  ((f.position.x = m * (a * 0.985)),
    (f.rotation.y = e ? Math.PI / 2 : -Math.PI / 2),
    o.add(f));
  const x = new Y(v, g);
  ((x.position.x = -m * (a * 0.96)),
    (x.rotation.y = e ? -Math.PI / 2 : Math.PI / 2),
    o.add(x));
  const M = new Yt({ color: 2501169, roughness: 0.28, metalness: 0.88 }),
    _ = new Y(new hn(l, l, t * 0.86, 20, 1, !0), M);
  ((_.rotation.z = Math.PI / 2), o.add(_));
  const C = new Y(new hn(l * 0.95, l * 0.95, 0.025, 20), M);
  ((C.rotation.z = Math.PI / 2), (C.position.x = m * (a * 0.14)), o.add(C));
  const P = new Yt({ color: 4541527, roughness: 0.22, metalness: 0.9 }),
    _spG = new Re();
  for (let I = 0; I < 10; I++) {
    const X = (I / 10) * Math.PI * 2,
      W = new Y(new yt(0.022, l * 0.86, 0.026), P),
      Z = l * 0.5;
    (W.position.set(m * (a * 0.72), Math.cos(X) * Z, Math.sin(X) * Z),
      (W.rotation.x = X),
      _spG.add(W));
  }
  const R = new Y(new Qr(l * 0.96, 0.015, 8, 20), P);
  ((R.rotation.y = Math.PI / 2), (R.position.x = m * (a * 0.85)), _spG.add(R));
  _mergeStaticGroup(_spG, new Set());
  o.add(_spG);
  const _bm = new Yt({
      color: 4540748,
      emissive: new Mt(16724480),
      emissiveIntensity: 0,
      roughness: 0.45,
      metalness: 0.82,
    }),
    D = new Y(new hn(l * 0.76, l * 0.76, 0.036, 16), _bm);
  ((D.rotation.z = Math.PI / 2), (D.position.x = -m * (a * 0.18)), o.add(D));
  const _blurM = new Jr({
      color: 5002325,
      transparent: !0,
      opacity: 0,
      depthWrite: !1,
      side: sn,
    }),
    _blurD = new Y(new al(l * 0.24, l * 0.95, 18), _blurM);
  ((_blurD.position.x = m * (a * 0.8)),
    (_blurD.rotation.y = e ? Math.PI / 2 : -Math.PI / 2),
    o.add(_blurD));
  const y = new Yt({
      color: e ? 14690350 : 1867478,
      roughness: 0.26,
      metalness: 0.82,
    }),
    S = new Y(new hn(0.048, 0.056, 0.09, 6), y);
  return (
    (S.rotation.z = Math.PI / 2),
    (S.position.x = m * (a * 0.78)),
    o.add(S),
    {
      spinGroup: o,
      compoundMat: g,
      brakeMat: _bm,
      blurMat: _blurM,
      treadMat: u,
    }
  );
}
