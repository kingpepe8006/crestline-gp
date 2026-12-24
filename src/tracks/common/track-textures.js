// tracks/common/track-textures.js
function mv(i) {
  const _isB = i.id === "bathurst",
    _isM = i.id === "monaco",
    t = i.samples,
    e = 3,
    n = [];
  let s = 1 / 0,
    r = -1 / 0,
    o = 1 / 0,
    a = -1 / 0;
  for (let R = 0; R < t.length; R += e) {
    const D = t[R];
    (n.push(D),
      D.pos.x < s && (s = D.pos.x),
      D.pos.x > r && (r = D.pos.x),
      D.pos.z < o && (o = D.pos.z),
      D.pos.z > a && (a = D.pos.z));
  }
  const _mCx = (s + r) * 0.5,
    _mCz = (o + a) * 0.5,
    l = _isB ? 820 : 680,
    c = _isM ? _mCx - 900 : s - l,
    h = _isM ? _mCx + 900 : r + l,
    u = _isM ? _mCz - 900 : o - l,
    d = _isM ? _mCz + 900 : a + l,
    p = _isB || _isM ? 160 : 140,
    g = _isB || _isM ? 160 : 130,
    v = p + 1,
    m = g + 1,
    f = new Float32Array(v * m * 3),
    x = new Float32Array(v * m * 2),
    M = new Float32Array(v * m * 3),
    _ = [],
    _radSq = _isB ? 3600 : _isM ? 2400 : 2500,
    _dep = _isB ? 2.8 : _isM ? 2.45 : 2.6;
  for (let R = 0; R <= g; R++) {
    const D = R / g,
      y = _e.lerp(u, d, D);
    for (let S = 0; S <= p; S++) {
      const I = S / p,
        X = _e.lerp(c, h, I);
      let W = 0,
        Z = 0,
        $ = 1 / 0,
        U = n[0],
        _minY = 1 / 0;
      if (!_isM) {
        for (let et = 0; et < n.length; et++) {
          const rt = n[et],
            b = X - rt.pos.x,
            wt = y - rt.pos.z,
            lt = b * b + wt * wt;
          if (lt < _radSq && rt.pos.y < _minY) _minY = rt.pos.y;
          const Et = Math.sqrt(lt);
          Et < $ && (($ = Et), (U = rt));
          const dt = 1 / (lt + 4500);
          ((W += dt), (Z += dt * rt.pos.y));
        }
      }
      const K = Z / Math.max(W, 1e-9),
        G =
          U.width * 0.5 +
          Math.max(U.runoffLeft, U.runoffRight) +
          (_isM ? 6 : 8);
      let ft,
        _mG = G;
      if (_isM) {
        const _me = _monLandElev(X, y, n);
        ft = _me.ft;
        $ = _me.dist;
        _mG = _me.G;
        const _seaMask = _me._inHb || !_monInPoly(X, y, _TRK_MON_COAST) ? 1 : 0;
        if (_seaMask > 0.5)
          ft = Math.min(ft * (1 - _seaMask) - 6.5 * _seaMask, -5.5);
      } else if (_isB) {
        const ct = Qi(G + 22, G + 260, $),
          mt =
            Math.sin(X * 0.0052 + 0.3) * Math.cos(y * 0.0048 - 0.2) * 34 +
            Math.sin(X * 0.012 - y * 0.01) * 14,
          pd = Qi(-550, -1400, y) * 35;
        ft = K - 1.8 + ct * (mt * 0.6 - pd);
        if ($ < G + 48) {
          const et = Qi(G + 10, G + 48, $),
            rt = (_minY < 1e8 ? _minY : U.pos.y) - _dep;
          ft = _e.lerp(Math.min(ft, rt), ft, et);
        }
      } else {
        const ct = Qi(G + 22, G + 230, $),
          mt =
            Math.sin(X * 0.0068 + 0.4) * Math.cos(y * 0.0062 - 0.3) * 28 +
            Math.sin(X * 0.014 - y * 0.011) * 14 +
            Math.cos(X * 0.0031 + y * 0.0028) * 34,
          vt = Qi(220, 660, $) * 72,
          Ct = X - -112,
          kt = y - -108,
          J = Math.exp(-(Ct * Ct + kt * kt) / 24025) * 11;
        ft = K - 1.4 + ct * (mt * 0.65 + vt) - J * ct;
        if ($ < G + 42) {
          const et = Qi(G + 8, G + 42, $),
            rt = (_minY < 1e8 ? _minY : U.pos.y) - _dep;
          ft = _e.lerp(Math.min(ft, rt), ft, et);
        }
      }
      const xt = R * v + S;
      ((f[xt * 3 + 0] = X),
        (f[xt * 3 + 1] = ft),
        (f[xt * 3 + 2] = y),
        (x[xt * 2 + 0] = (X - c) / 36),
        (x[xt * 2 + 1] = (y - u) / 36));
      if (_isM) {
        const ut = Math.sin(X * 0.042) * Math.cos(y * 0.039) * 0.022,
          Lt = Qi(_mG + 6, _mG + 90, $);
        M[xt * 3 + 0] = _e.lerp(0.518, 0.384, Lt) + ut;
        M[xt * 3 + 1] = _e.lerp(0.494, 0.369, Lt) + ut * 0.95;
        M[xt * 3 + 2] = _e.lerp(0.451, 0.341, Lt) + ut * 0.85;
      } else if (_isB) {
        const ut = Qi(5, 174, ft),
          Lt = Qi(G + 10, G + 120, $);
        M[xt * 3 + 0] = _e.lerp(0.82, 0.64, Lt) + ut * 0.08;
        M[xt * 3 + 1] = _e.lerp(0.74, 0.62, Lt) - ut * 0.03;
        M[xt * 3 + 2] = _e.lerp(0.46, 0.38, Lt) + ut * 0.02;
      } else {
        const ut = Qi(8, 95, ft),
          Lt = Qi(G + 10, G + 95, $);
        M[xt * 3 + 0] = _e.lerp(0.56, 0.31, Lt) + ut * 0.06;
        M[xt * 3 + 1] = _e.lerp(0.76, 0.45, Lt) + ut * 0.04;
        M[xt * 3 + 2] = _e.lerp(0.42, 0.28, Lt) + ut * 0.07;
      }
    }
  }
  for (let R = 0; R < g; R++)
    for (let D = 0; D < p; D++) {
      const y = R * v + D,
        S = y + 1,
        I = y + v,
        X = I + 1;
      _.push(y, I, S, S, I, X);
    }
  const C = new Ee();
  (C.setAttribute("position", new qe(f, 3)),
    C.setAttribute("uv", new qe(x, 2)),
    C.setAttribute("color", new qe(M, 3)),
    C.setIndex(_),
    (C.userData.terrainGrid = { c, h, u, d, p, g, v }),
    C.computeVertexNormals());
  const P = C.getAttribute("normal");
  for (let R = 0; R < P.count; R++) {
    const D = P.getY(R),
      y = _isM ? Qi(0.76, 0.62, D) : Qi(0.91, 0.72, D);
    y > 0.01 &&
      ((M[R * 3 + 0] = _e.lerp(
        M[R * 3 + 0],
        _isM ? 0.659 : _isB ? 0.64 : 0.45,
        y,
      )),
      (M[R * 3 + 1] = _e.lerp(
        M[R * 3 + 1],
        _isM ? 0.624 : _isB ? 0.44 : 0.42,
        y,
      )),
      (M[R * 3 + 2] = _e.lerp(
        M[R * 3 + 2],
        _isM ? 0.565 : _isB ? 0.31 : 0.37,
        y,
      )));
  }
  return ((C.getAttribute("color").needsUpdate = !0), C);
}
function Oo(i, t, e, n, s) {
  const r = e * 0.5,
    o = n * 0.5,
    a = Ge(i, t, s),
    l = a.clone().addScaledVector(i.right, -r).addScaledVector(i.tangent, -o),
    c = a.clone().addScaledVector(i.right, r).addScaledVector(i.tangent, -o),
    h = a.clone().addScaledVector(i.right, -r).addScaledVector(i.tangent, o),
    u = a.clone().addScaledVector(i.right, r).addScaledVector(i.tangent, o),
    d = new Float32Array([
      l.x,
      l.y,
      l.z,
      c.x,
      c.y,
      c.z,
      h.x,
      h.y,
      h.z,
      u.x,
      u.y,
      u.z,
    ]),
    p = new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]),
    g = [0, 1, 2, 1, 3, 2],
    v = new Ee();
  return (
    v.setAttribute("position", new qe(d, 3)),
    v.setAttribute("uv", new qe(p, 2)),
    v.setIndex(g),
    v.computeVertexNormals(),
    v
  );
}
function _mkSpaStencilTex(txt = "SPA-FRANCORCHAMPS") {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const x = c.getContext("2d");
  x.clearRect(0, 0, 512, 128);
  x.fillStyle = "rgba(246,248,252,0.72)";
  x.font = "900 44px sans-serif";
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillText(txt, 256, 66);
  x.fillStyle = "rgba(242,193,46,0.68)";
  x.fillRect(42, 102, 428, 6);
  const t = new Ye(c);
  t.colorSpace = Oe;
  t.anisotropy = 4;
  return t;
}
function _mkTricolorTex(
  cols = [
    "rgba(16,18,24,0.86)",
    "rgba(242,193,46,0.88)",
    "rgba(220,38,38,0.88)",
  ],
) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 64;
  const x = c.getContext("2d");
  x.fillStyle = cols[0];
  x.fillRect(0, 0, 86, 64);
  x.fillStyle = cols[1];
  x.fillRect(86, 0, 84, 64);
  x.fillStyle = cols[2];
  x.fillRect(170, 0, 86, 64);
  const t = new Ye(c);
  t.colorSpace = Oe;
  t.anisotropy = 4;
  return t;
}
function _mkGrateTex() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const x = c.getContext("2d");
  x.fillStyle = "#24282e";
  x.fillRect(0, 0, 128, 128);
  x.strokeStyle = "#6a727c";
  x.lineWidth = 8;
  x.strokeRect(4, 4, 120, 120);
  x.fillStyle = "#0d1014";
  for (let k = 16; k < 112; k += 16) x.fillRect(14, k, 100, 8);
  const t = new Ye(c);
  t.colorSpace = Oe;
  return t;
}
function _mkDrsChevronTex() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const x = c.getContext("2d");
  x.clearRect(0, 0, 256, 128);
  x.strokeStyle = "rgba(16,245,152,0.92)";
  x.lineWidth = 14;
  x.lineCap = "round";
  x.lineJoin = "round";
  for (let k = 0; k < 3; k++) {
    const ox = 38 + k * 66;
    x.beginPath();
    x.moveTo(ox, 26);
    x.lineTo(ox + 34, 64);
    x.lineTo(ox, 102);
    x.stroke();
  }
  const t = new Ye(c);
  t.colorSpace = Oe;
  t.anisotropy = 4;
  return t;
}
