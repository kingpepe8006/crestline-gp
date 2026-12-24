// Road, kerb, runoff (Pc) and barrier (Ic) meshes (all tracks; _isM = Monaco)
function Ge(i, t, e = 0) {
  return i.pos.clone().addScaledVector(i.right, t).addScaledVector(i.up, e);
}
function fv(i) {
  const t = i.samples,
    e = t.length,
    n = [-0.5, -0.34, -0.14, 0, 0.14, 0.34, 0.5],
    s = n.length,
    r = [],
    o = [],
    a = [],
    l = [],
    c = new Mt();
  for (let u = 0; u <= e; u++) {
    const d = t[u % e],
      p = (u / e) * (i.length / 18),
      g = _e.clamp(d.curvature * 18, -0.28, 0.28);
    for (let v = 0; v < s; v++) {
      const m = n[v],
        f = Ge(d, m * d.width, 0);
      (r.push(f.x, f.y, f.z), o.push(m + 0.5, p));
      const _u = d.u,
        x = Math.abs(m - g),
        M = Math.exp(-x * x * 18) * 0.22,
        _ = Math.pow(Math.abs(m) * 2, 3) * 0.1,
        _bz =
          (() => {
            let _m = 0;
            const _bu = i.def?.brakingU || [0.076, 0.348, 0.432, 0.558, 0.946];
            for (let _bi = 0; _bi < _bu.length; _bi++)
              _m = Math.max(_m, Xe(_u, _bu[_bi], 0.022));
            return _m;
          })() *
          Math.exp(-x * x * 10) *
          (i.id === "monaco" ? 0.34 : 0.24),
        _mb =
          x > 0.16
            ? (Math.sin(_u * 1680 + m * 97) * 0.5 + 0.5) *
              0.085 *
              Math.min(1, (x - 0.16) * 4)
            : 0,
        C = Math.max(0.52, 1 - M - _ - _bz - _mb);
      (c.setRGB(C, C, C * 1.01), a.push(c.r, c.g, c.b));
    }
  }
  for (let u = 0; u < e; u++) {
    const d = u * s,
      p = (u + 1) * s;
    for (let g = 0; g < s - 1; g++) {
      const v = d + g,
        m = d + g + 1,
        f = p + g,
        x = p + g + 1;
      l.push(v, m, f, m, x, f);
    }
  }
  const h = new Ee();
  return (
    h.setAttribute("position", new Qt(r, 3)),
    h.setAttribute("uv", new Qt(o, 2)),
    h.setAttribute("color", new Qt(a, 3)),
    h.setIndex(l),
    h.computeVertexNormals(),
    h
  );
}
function Cc(i, t) {
  const e = i.samples,
    n = e.length,
    s = 0.24,
    r = 0.36,
    o = 0.028,
    a = [],
    l = [];
  for (let h = 0; h <= n; h++) {
    const u = e[h % n],
      d = t * (u.width * 0.5 - r),
      p = Ge(u, d - s * 0.5, o),
      g = Ge(u, d + s * 0.5, o);
    a.push(p.x, p.y, p.z, g.x, g.y, g.z);
  }
  for (let h = 0; h < n; h++) {
    const u = h * 2,
      d = u + 1,
      p = u + 2,
      g = u + 3;
    l.push(u, d, p, d, g, p);
  }
  const c = new Ee();
  return (
    c.setAttribute("position", new Qt(a, 3)),
    c.setIndex(l),
    c.computeVertexNormals(),
    c
  );
}
function Rc(i, t) {
  const e = i.samples,
    n = e.length,
    s = [],
    r = [],
    o = [],
    _kc = [];
  let a = 0;
  const l = [
      { d: -0.14, y: 0.014, u: 0 },
      { d: 0.14, y: 0.088, u: 0.25 },
      { d: 0.72, y: 0.095, u: 0.7 },
      { d: 1.18, y: 0.018, u: 1 },
    ],
    c = l.length,
    h = (p) => (t < 0 ? e[p % n].isKerbLeft : e[p % n].isKerbRight);
  let u = 0;
  for (; u < n;) {
    if (!h(u)) {
      u++;
      continue;
    }
    const p = u;
    for (; u < n && h(u);) u++;
    const v = u - p;
    if (!(v < 2)) {
      for (let m = 0; m <= v; m++) {
        const f = (p + m) % n,
          x = e[f],
          M = m === 0 || m === v ? 0.12 : 1,
          _ = (m * (i.length / n)) / 12,
          C = t < 0 ? [...l].reverse() : l,
          _hot = (() => {
            let _m = 0;
            const _hu = i.def?.hotKerbU || [0.215, 0.96, 0.089];
            for (let _hi = 0; _hi < _hu.length; _hi++)
              _m = Math.max(_m, Xe(x.u, _hu[_hi], 0.03));
            return _m;
          })(),
          _scuf = 0.5 + 0.5 * Math.sin(m * 1.7 + f * 0.3);
        for (let P = 0; P < c; P++) {
          const R = C[P],
            D = t * (x.width * 0.5 + R.d),
            y = Ge(x, D, R.y * M);
          (s.push(y.x, y.y, y.z), r.push(_, R.u));
          const _in = R.u <= 0.3 ? 1 : R.u <= 0.75 ? 0.45 : 0,
            _dk = 1 - _in * (0.18 + _hot * 0.22) * (0.65 + _scuf * 0.35);
          _kc.push(_dk, _dk * 0.98, _dk * 0.96);
        }
      }
      for (let m = 0; m < v; m++) {
        const f = a + m * c,
          x = a + (m + 1) * c;
        for (let M = 0; M < c - 1; M++)
          o.push(f + M, f + M + 1, x + M, f + M + 1, x + M + 1, x + M);
      }
      a += (v + 1) * c;
    }
  }
  const d = new Ee();
  return (
    d.setAttribute("position", new Qt(s, 3)),
    d.setAttribute("uv", new Qt(r, 2)),
    d.setAttribute("color", new Qt(_kc, 3)),
    d.setIndex(o),
    d.computeVertexNormals(),
    d
  );
}
function Pc(i, t) {
  const _isM = i.id === "monaco",
    e = i.samples,
    n = e.length,
    s = [],
    r = [],
    o = [],
    a = [],
    l = t < 0 ? Oh : Bh,
    c = new Mt();
  for (let u = 0; u <= n; u++) {
    const d = e[u % n],
      p = t < 0 ? d.runoffLeft : d.runoffRight,
      g = t * (d.width * 0.5 + (_isM ? 0.42 : 0.08)),
      v = t * (d.width * 0.5 + Math.max(2.5, p) + 0.5),
      m = Ge(d, g, _isM ? -0.065 : -0.025),
      f = Ge(d, v, _isM ? -0.12 : -0.14),
      x = (u / n) * (i.length / 12),
      M = !_isM && $s(d.u, l),
      _ = !_isM && d.u >= 0.16 && d.u <= 0.255 && !M;
    (_isM
      ? c.setHex(0x3a3f46)
      : M
        ? c.setHex(13155486)
        : _
          ? c.setHex(6128992)
          : d.u >= 0.96 || d.u <= 0.06
            ? c.setHex(6515568)
            : c.setHex(5600590),
      t < 0
        ? (s.push(f.x, f.y, f.z, m.x, m.y, m.z), r.push(p / 8, x, 0, x))
        : (s.push(m.x, m.y, m.z, f.x, f.y, f.z), r.push(0, x, p / 8, x)),
      o.push(c.r, c.g, c.b, c.r, c.g, c.b));
  }
  for (let u = 0; u < n; u++) {
    const d = u * 2,
      p = d + 1,
      g = d + 2,
      v = d + 3;
    a.push(d, p, g, p, v, g);
  }
  const h = new Ee();
  return (
    h.setAttribute("position", new Qt(s, 3)),
    h.setAttribute("uv", new Qt(r, 2)),
    h.setAttribute("color", new Qt(o, 3)),
    h.setIndex(a),
    h.computeVertexNormals(),
    h
  );
}
function Lc(i, t) {
  const e = i.samples,
    n = e.length,
    s = t < 0 ? Oh : Bh,
    r = [],
    o = [],
    a = [];
  let l = 0,
    c = 0;
  for (; c < n;) {
    if (!$s(e[c].u, s)) {
      c++;
      continue;
    }
    const u = c;
    for (; c < n && $s(e[c].u, s);) c++;
    const p = c - u;
    if (!(p < 2)) {
      for (let g = 0; g <= p; g++) {
        const v = e[(u + g) % n],
          m = t < 0 ? v.runoffLeft : v.runoffRight,
          f = t * (v.width * 0.5 + 1.8),
          x = t * (v.width * 0.5 + m + 0.15),
          M = g === 0 || g === p ? -0.02 : 0.012,
          _ = Ge(v, f, M),
          C = Ge(v, x, M - 0.09),
          P = (g * (i.length / n)) / 10;
        t < 0
          ? (r.push(C.x, C.y, C.z, _.x, _.y, _.z), o.push(m / 10, P, 0, P))
          : (r.push(_.x, _.y, _.z, C.x, C.y, C.z), o.push(0, P, m / 10, P));
      }
      for (let g = 0; g < p; g++) {
        const v = l + g * 2;
        a.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
      }
      l += (p + 1) * 2;
    }
  }
  const h = new Ee();
  return (
    h.setAttribute("position", new Qt(r, 3)),
    h.setAttribute("uv", new Qt(o, 2)),
    h.setIndex(a),
    h.computeVertexNormals(),
    h
  );
}
function Dc(i, t) {
  const e = i.samples,
    n = e.length,
    s = 0.98,
    r = 0.16,
    o = [],
    a = [],
    l = [],
    c = [],
    h = new He();
  for (let d = 0; d <= n; d++) {
    const p = e[d % n],
      g = Math.max(2.5, t < 0 ? p.runoffLeft : p.runoffRight),
      v = t * (p.width * 0.5 + g + 0.38),
      m = Ge(p, v, r - 0.18),
      f = Ge(p, v, s),
      x = (d / n) * (i.length / 6);
    if (
      (o.push(m.x, m.y, m.z, f.x, f.y, f.z),
      a.push(x, 0, x, 1),
      d < n && d % 2 === 0)
    ) {
      const M = Ge(p, v + t * 0.14, 0.38);
      (h.position.copy(M),
        h.lookAt(M.clone().add(p.tangent)),
        h.scale.set(1, 1, 1),
        h.updateMatrix(),
        c.push(h.matrix.clone()));
    }
  }
  for (let d = 0; d < n; d++) {
    const p = d * 2,
      g = p + 1,
      v = p + 2,
      m = p + 3;
    l.push(p, v, g, g, v, m);
  }
  const u = new Ee();
  return (
    u.setAttribute("position", new Qt(o, 3)),
    u.setAttribute("uv", new Qt(a, 2)),
    u.setIndex(l),
    u.computeVertexNormals(),
    { railGeo: u, postMatrices: c }
  );
}
function _monBarrCol(u, side, segIdx) {
  if (u < 0.06 || u >= 0.935) return [0.133, 0.145, 0.169];
  if (u < 0.108)
    return segIdx % 2 === 0 ? [0.85, 0.12, 0.16] : [0.95, 0.95, 0.93];
  if (u < 0.232) return [0.094, 0.231, 0.478];
  if (u < 0.292)
    return segIdx % 3 === 0 ? [0.078, 0.42, 0.227] : [0.722, 0.125, 0.157];
  if (u < 0.402)
    return u >= 0.348 && u < 0.392 && segIdx % 3 === 0
      ? [0.91, 0.769, 0.11]
      : [0.106, 0.114, 0.133];
  if (u < 0.485) return [0.173, 0.145, 0.349];
  if (u < 0.605) return [0.24, 0.26, 0.3];
  if (u < 0.675)
    return u < 0.635
      ? [0.722, 0.125, 0.157]
      : segIdx % 2 === 0
        ? [0.94, 0.94, 0.92]
        : [0.14, 0.15, 0.18];
  if (u < 0.845)
    return u >= 0.775
      ? segIdx % 2 === 0
        ? [0.82, 0.13, 0.16]
        : [0.95, 0.95, 0.93]
      : segIdx % 2 === 0
        ? [0.94, 0.94, 0.92]
        : [0.16, 0.18, 0.22];
  return [0.91, 0.769, 0.11];
}
function Ic(i, t) {
  const _isM = i.id === "monaco",
    e = i.samples,
    n = e.length,
    s = _isM ? [[0, 1]] : t < 0 ? uv : dv,
    r = 0.72,
    o = 1.18,
    a = [],
    l = [],
    c = [],
    col = [];
  let h = 0,
    u = 0;
  for (; u < n;) {
    if (!$s(e[u].u, s)) {
      u++;
      continue;
    }
    const p = u;
    for (; u < n && $s(e[u].u, s);) u++;
    const v = u - p;
    if (!(v < 2)) {
      for (let m = 0; m <= v; m++) {
        const f = e[(p + m) % n],
          x = Math.max(2.5, t < 0 ? f.runoffLeft : f.runoffRight),
          M = t * (f.width * 0.5 + x),
          _ = M - t * r,
          C = Ge(f, _, -0.05),
          P = Ge(f, _, o),
          R = Ge(f, M, o),
          D = Ge(f, M, -0.05),
          y = (m * (i.length / n)) / 4.2;
        (a.push(C.x, C.y, C.z, P.x, P.y, P.z, R.x, R.y, R.z, D.x, D.y, D.z),
          l.push(y, 0, y, 1, y, 1, y, 0));
        if (_isM) {
          const bc = _monBarrCol(f.u, t, Math.floor(m / 3));
          for (let q = 0; q < 4; q++) col.push(bc[0], bc[1], bc[2]);
        }
      }
      for (let m = 0; m < v; m++) {
        const f = h + m * 4,
          x = h + (m + 1) * 4;
        t < 0
          ? (c.push(f + 0, x + 0, f + 1, f + 1, x + 0, x + 1),
            c.push(f + 1, x + 1, f + 2, f + 2, x + 1, x + 2),
            c.push(f + 2, x + 2, f + 3, f + 3, x + 2, x + 3))
          : (c.push(f + 0, f + 1, x + 0, f + 1, x + 1, x + 0),
            c.push(f + 1, f + 2, x + 1, f + 2, x + 2, x + 1),
            c.push(f + 2, f + 3, x + 2, f + 3, x + 3, x + 2));
      }
      h += (v + 1) * 4;
    }
  }
  const d = new Ee();
  return (
    d.setAttribute("position", new Qt(a, 3)),
    d.setAttribute("uv", new Qt(l, 2)),
    _isM && d.setAttribute("color", new Qt(col, 3)),
    d.setIndex(c),
    d.computeVertexNormals(),
    d
  );
}
function Nc(i, t) {
  const _isM = i.id === "monaco",
    e = i.samples,
    n = e.length,
    s = [],
    r = [],
    o = [],
    a = [],
    l = new Mt();
  const _clMp = (pt, h) => {
    if (!_isM) return pt;
    for (let j = 0; j < n; j += 4) {
      const _dj = Math.abs(j - (h % n));
      if (_dj < 56 || _dj > n - 56) continue;
      const o = e[j],
        _dx = pt.x - o.pos.x,
        _dz = pt.z - o.pos.z,
        _mr = o.width * 0.5 + Math.max(o.runoffLeft, o.runoffRight) + 2.2;
      if (_dx * _dx + _dz * _dz < _mr * _mr && pt.y > o.pos.y - 0.9)
        pt.y = o.pos.y - 1.6;
    }
    return pt;
  };
  for (let h = 0; h <= n; h++) {
    const u = e[h % n],
      d = t < 0 ? u.runoffLeft : u.runoffRight,
      _isPitApron = _isM && t > 0 && (u.u >= 0.842 || u.u <= 0.112),
      p = t * (u.width * 0.5 + d + 0.1),
      g = t * (u.width * 0.5 + d + (_isPitApron ? 10.5 : _isM ? 4.2 : 10.5)),
      v = t * (u.width * 0.5 + d + (_isPitApron ? 12.5 : _isM ? 6.0 : 26)),
      m = _clMp(Ge(u, p, _isPitApron ? -0.04 : -0.14), h),
      f = _clMp(Ge(u, g, _isPitApron ? -0.04 : _isM ? -0.45 : -1.8), h),
      x = _clMp(Ge(u, v, _isM ? -4.8 : -6.2), h),
      M = (h / n) * (i.length / 22);
    (l.setHex(_isM ? 0x4a4e54 : 7117910),
      t < 0
        ? (s.push(x.x, x.y, x.z, f.x, f.y, f.z, m.x, m.y, m.z),
          r.push(2, M, 1, M, 0, M))
        : (s.push(m.x, m.y, m.z, f.x, f.y, f.z, x.x, x.y, x.z),
          r.push(0, M, 1, M, 2, M)),
      o.push(
        l.r,
        l.g,
        l.b,
        l.r * 0.9,
        l.g * 0.92,
        l.b * 0.9,
        l.r * 0.78,
        l.g * 0.8,
        l.b * 0.78,
      ));
  }
  for (let h = 0; h < n; h++) {
    const u = h * 3,
      d = (h + 1) * 3;
    (a.push(u + 0, u + 1, d + 0, u + 1, d + 1, d + 0),
      a.push(u + 1, u + 2, d + 1, u + 2, d + 2, d + 1));
  }
  const c = new Ee();
  return (
    c.setAttribute("position", new Qt(s, 3)),
    c.setAttribute("uv", new Qt(r, 2)),
    c.setAttribute("color", new Qt(o, 3)),
    c.setIndex(a),
    c.computeVertexNormals(),
    c
  );
}
function pv(i) {
  const _rc = i.def?.rockCut || { u0: 0.145, u1: 0.258, side: 1 },
    _sd = _rc.side,
    t = i.samples,
    e = t.length,
    n = Math.floor(_rc.u0 * e),
    r = Math.ceil(_rc.u1 * e) - n,
    o = [],
    a = [],
    l = [];
  for (let h = 0; h <= r; h++) {
    const u = t[(n + h) % e],
      d = h / r,
      p = Math.sin(d * Math.PI),
      g = u.width * 0.5 + (_sd > 0 ? u.runoffRight : u.runoffLeft) + 2.2,
      v = Ge(u, _sd * g, -0.45),
      m = Ge(u, _sd * (g + 8.5), 0.6 + (i.id === "bathurst" ? 9.5 : 5.8) * p),
      f = Ge(u, _sd * (g + 24), -2.5 + (i.id === "bathurst" ? 16.5 : 11.5) * p),
      x = (h * (i.length / e)) / 18;
    if (_sd > 0) o.push(v.x, v.y, v.z, m.x, m.y, m.z, f.x, f.y, f.z);
    else o.push(f.x, f.y, f.z, m.x, m.y, m.z, v.x, v.y, v.z);
    a.push(0, x, 0.9, x, 1.8, x);
  }
  for (let h = 0; h < r; h++) {
    const u = h * 3,
      d = (h + 1) * 3;
    (l.push(u + 0, u + 1, d + 0, u + 1, d + 1, d + 0),
      l.push(u + 1, u + 2, d + 1, u + 2, d + 2, d + 1));
  }
  const c = new Ee();
  return (
    c.setAttribute("position", new Qt(o, 3)),
    c.setAttribute("uv", new Qt(a, 2)),
    c.setIndex(l),
    c.computeVertexNormals(),
    c
  );
}
function Qi(i, t, e) {
  const n = _e.clamp((e - i) / (t - i), 0, 1);
  return n * n * (3 - 2 * n);
}
function _monLandElev(X, y, n) {
  let W = 0,
    Z = 0,
    $ = 1 / 0,
    U = n[0],
    _minY = 1 / 0;
  for (let et = 0; et < n.length; et++) {
    const rt = n[et],
      b = X - rt.pos.x,
      wt = y - rt.pos.z,
      lt = b * b + wt * wt;
    if (lt < 2400 && rt.pos.y < _minY) _minY = rt.pos.y;
    const Et = Math.sqrt(lt);
    Et < $ && (($ = Et), (U = rt));
    const dt = 1 / (lt * lt + 8e4);
    ((W += dt), (Z += dt * rt.pos.y));
  }
  const K0 = Z / Math.max(W, 1e-9),
    K = _e.lerp(U.pos.y, K0, Qi(10, 45, $)),
    G = U.width * 0.5 + Math.max(U.runoffLeft, U.runoffRight) + 6,
    _inHb = _monInPoly(X, y, _TRK_MON_HB),
    _nw =
      Qi(-210, -820, y - Math.max(0, X - 520) * 0.32) * 135 +
      Qi(-120, -750, X * 0.75 + y * 0.55) * 55,
    _roc = Math.exp(-((X - 52) * (X - 52) + (y - 465) * (y - 465)) / 36e3) * 42,
    ct = Qi(G + 14, G + 185, $),
    rd = Math.sin(X * 0.0075 + 0.5) * Math.cos(y * 0.0068 - 0.3) * 12;
  let ft = K - 2.35 + ct * (_nw + _roc + rd);
  if ($ < G + 38 && !_inHb) {
    const et = Qi(G + 6, G + 38, $),
      rt = (_minY < 1e8 ? _minY : U.pos.y) - 2.45;
    ft = _e.lerp(Math.min(ft, rt), ft, et);
  }
  return { ft, dist: $, G, _inHb };
}
