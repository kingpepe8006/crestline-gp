// Track spline sampling and width/runoff math (all tracks)
function ev(tid = "spa") {
  const _td = _TRK[tid] || _TRK.spa,
    _Ie = _td.Ie,
    _bc = _td.bc,
    i = _td.pts.map(([U, K, G]) => new L(U, K, G)),
    t = new Fs(i, !0, "centripetal", 0.5),
    e = t.getLength(),
    n = Math.round(e * _td.wc[0]),
    s = Math.round(e * _td.wc[1]),
    r = [n, s, e],
    o = _td.drs(e),
    a = _td.corners.map((U) => ({
      number: U.number,
      name: U.name,
      s: U.u * e,
      targetSpeedKmh: U.targetSpeedKmh,
      brakingMarker: U.brakingMarker,
      side: U.side,
    })),
    l = new Array(_Ie),
    c = new Array(_Ie),
    h = new Array(_Ie),
    u = new Array(_Ie);
  for (let U = 0; U < _Ie; U++) {
    const K = U / _Ie;
    ((l[U] = t.getPointAt(K)), (c[U] = t.getTangentAt(K).normalize()));
    const G = Math.hypot(c[U].x, c[U].z);
    h[U] = c[U].y / Math.max(G, 1e-6);
  }
  const d = (2 * e) / _Ie;
  for (let U = 0; U < _Ie; U++) {
    const K = c[(U - 1 + _Ie) % _Ie],
      G = c[(U + 1) % _Ie],
      ct = K.x,
      mt = K.z,
      vt = Math.hypot(ct, mt) || 1,
      Ct = G.x,
      kt = G.z,
      J = Math.hypot(Ct, kt) || 1,
      ft = c[U].x,
      xt = c[U].z,
      ut = Math.hypot(ft, xt) || 1,
      Lt = -xt / ut,
      Rt = ft / ut,
      _t = (Ct / J - ct / vt) / d,
      Vt = (kt / J - mt / vt) / d;
    u[U] = _t * Lt + Vt * Rt;
  }
  const g = Ac(u, 5).map((U, K) => _td.bankFn(U, K / _Ie)),
    v = Ac(g, 6),
    m = new L(0, 1, 0),
    f = new Array(_Ie);
  for (let U = 0; U < _Ie; U++) {
    const K = U / _Ie,
      G = K * e,
      ct = l[U],
      mt = c[U],
      vt = new L().crossVectors(mt, m).normalize(),
      Ct = new L().crossVectors(vt, mt).normalize(),
      kt = v[U],
      J = Math.cos(kt),
      ft = Math.sin(kt),
      xt = Ct.clone().multiplyScalar(J).addScaledVector(vt, ft).normalize(),
      ut = vt.clone().multiplyScalar(J).addScaledVector(Ct, -ft).normalize(),
      Lt = _td.widthFn(K),
      Rt = _td.runoffFn(K),
      _t = u[U],
      Vt = h[U],
      et = Tc(K, _td.kerbL) || _t < -0.011,
      rt = Tc(K, _td.kerbR) || _t > 0.011,
      b = o.some((dt) => G >= dt.startS && G <= dt.endS),
      wt = G < n ? 1 : G < s ? 2 : 3;
    let lt,
      Et = 1 / 0;
    for (let dt = 0; dt < _td.corners.length; dt++) {
      const Gt = _td.corners[dt],
        St = Math.abs(Fh(K, Gt.u));
      St <= Gt.halfSpanU && St < Et && ((Et = St), (lt = Gt.name));
    }
    f[U] = {
      u: K,
      s: G,
      pos: ct,
      tangent: mt,
      right: ut,
      up: xt,
      width: Lt,
      runoffLeft: Rt.left,
      runoffRight: Rt.right,
      curvature: _t,
      slope: Vt,
      bankAngle: kt,
      isKerbLeft: et,
      isKerbRight: rt,
      drsZone: b,
      sector: wt,
      cornerName: lt,
    };
  }
  let x = 1 / 0,
    M = -1 / 0,
    _ = 1 / 0,
    C = -1 / 0;
  for (let U = 0; U < _Ie; U++) {
    const K = f[U].pos;
    (K.x < x && (x = K.x),
      K.x > M && (M = K.x),
      K.z < _ && (_ = K.z),
      K.z > C && (C = K.z));
  }
  const P = Math.max(M - x, 1),
    R = Math.max(C - _, 1),
    D = 100 - Uo * 2,
    y = D / Math.max(P, R),
    S = Uo + (D - P * y) * 0.5,
    I = Uo + (D - R * y) * 0.5,
    X = (U, K) => ({ x: (U - x) * y + S, z: (K - _) * y + I }),
    W = [];
  for (let U = 0; U < _bc; U++) {
    const K = Math.floor((U / _bc) * _Ie) % _Ie,
      G = f[K].pos;
    W.push(X(G.x, G.z));
  }
  const _inZones = (zs, uv) => {
    for (let k = 0; k < zs.length; k++)
      if (uv >= zs[k][0] && uv <= zs[k][1]) return !0;
    return !1;
  };
  const _safeSpd = new Float32Array(_Ie);
  for (let _si = 0; _si < _Ie; _si++) {
    const _sp = f[_si],
      _cv = Math.abs(_sp.curvature);
    _safeSpd[_si] =
      _cv < 0.0024
        ? 106
        : Math.min(106, Math.sqrt(12.2 / Math.max(5e-4, _cv - 0.0026)));
  }
  const _sampInto = (U, out) => {
    const K = Hs(U, e),
      G = (K / e) * _Ie,
      ct = Math.floor(G) % _Ie,
      mt = (ct + 1) % _Ie,
      vt = G - Math.floor(G),
      Ct = f[ct],
      kt = f[mt],
      J = vt < 0.5 ? Ct : kt;
    out.u = K / e;
    out.s = K;
    out.pos.lerpVectors(Ct.pos, kt.pos, vt);
    out.tangent.lerpVectors(Ct.tangent, kt.tangent, vt).normalize();
    out.right.lerpVectors(Ct.right, kt.right, vt).normalize();
    out.up.lerpVectors(Ct.up, kt.up, vt).normalize();
    out.width = _e.lerp(Ct.width, kt.width, vt);
    out.runoffLeft = _e.lerp(Ct.runoffLeft, kt.runoffLeft, vt);
    out.runoffRight = _e.lerp(Ct.runoffRight, kt.runoffRight, vt);
    out.curvature = _e.lerp(Ct.curvature, kt.curvature, vt);
    out.slope = _e.lerp(Ct.slope, kt.slope, vt);
    out.bankAngle = _e.lerp(Ct.bankAngle, kt.bankAngle, vt);
    out.isKerbLeft = J.isKerbLeft;
    out.isKerbRight = J.isKerbRight;
    out.drsZone = J.drsZone;
    out.sector = J.sector;
    out.cornerName = J.cornerName;
    return out;
  };
  return {
    id: _td.id,
    def: _td,
    pitLane: _td.pitLane,
    startLineOffsetM: _td.startLineOffsetM,
    skyRadius: _td.skyRadius,
    cameraFar: _td.cameraFar,
    safeSpeeds: _safeSpd,
    sampleCount: _Ie,
    isSparkZone: (uv) => _inZones(_td.sparkZones, uv),
    isDipZone: (uv) => _inZones(_td.dipZones, uv),
    curve: t,
    length: e,
    samples: f,
    sampleAtSInto: _sampInto,
    sampleAtS: (U) => {
      const K = Hs(U, e),
        G = (K / e) * _Ie,
        ct = Math.floor(G) % _Ie,
        mt = (ct + 1) % _Ie,
        vt = G - Math.floor(G),
        Ct = f[ct],
        kt = f[mt],
        J = vt < 0.5 ? Ct : kt,
        ft = new L().lerpVectors(Ct.pos, kt.pos, vt),
        xt = new L().lerpVectors(Ct.tangent, kt.tangent, vt).normalize(),
        ut = new L().lerpVectors(Ct.right, kt.right, vt).normalize(),
        Lt = new L().lerpVectors(Ct.up, kt.up, vt).normalize();
      return {
        u: K / e,
        s: K,
        pos: ft,
        tangent: xt,
        right: ut,
        up: Lt,
        width: _e.lerp(Ct.width, kt.width, vt),
        runoffLeft: _e.lerp(Ct.runoffLeft, kt.runoffLeft, vt),
        runoffRight: _e.lerp(Ct.runoffRight, kt.runoffRight, vt),
        curvature: _e.lerp(Ct.curvature, kt.curvature, vt),
        slope: _e.lerp(Ct.slope, kt.slope, vt),
        bankAngle: _e.lerp(Ct.bankAngle, kt.bankAngle, vt),
        isKerbLeft: J.isKerbLeft,
        isKerbRight: J.isKerbRight,
        drsZone: J.drsZone,
        sector: J.sector,
        cornerName: J.cornerName,
      };
    },
    findNearestS: (U, K) => {
      let G = 0,
        ct = 1 / 0;
      if (K !== void 0 && Number.isFinite(K)) {
        const ut = Math.floor((Hs(K, e) / e) * _Ie) % _Ie,
          Lt = 32;
        for (let Rt = -Lt; Rt <= Lt; Rt++) {
          const _t = (ut + Rt + _Ie) % _Ie,
            Vt = f[_t].pos,
            et = U.x - Vt.x,
            rt = U.y - Vt.y,
            b = U.z - Vt.z,
            wt = et * et + b * b + rt * rt * 0.25;
          wt < ct && ((ct = wt), (G = _t));
        }
      }
      if (ct > 9025) {
        ct = 1 / 0;
        for (let ut = 0; ut < _Ie; ut++) {
          const Lt = f[ut].pos,
            Rt = U.x - Lt.x,
            _t = U.y - Lt.y,
            Vt = U.z - Lt.z,
            et = Rt * Rt + Vt * Vt + _t * _t * 0.25;
          et < ct && ((ct = et), (G = ut));
        }
      }
      const mt = f[G],
        vt = U.x - mt.pos.x,
        Ct = U.y - mt.pos.y,
        kt = U.z - mt.pos.z,
        J = vt * mt.tangent.x + Ct * mt.tangent.y + kt * mt.tangent.z,
        ft = e / _Ie,
        xt = _e.clamp(J, -ft, ft);
      return Hs(mt.s + xt, e);
    },
    minimapPoints: W,
    worldToMinimap: X,
    drsZones: o,
    corners: a,
    sectorSplits: r,
    totalLapsDefault: 3,
  };
}
const Bn = {
  dry: {
    roadColor: new Mt(13620186),
    roadRoughness: 0.76,
    roadMetalness: 0.1,
    roadEnv: 0.45,
    kerbRoughness: 0.6,
    runoffColor: new Mt(12107965),
    runoffRoughness: 0.84,
    gravelColor: new Mt(13155487),
    terrainColor: new Mt(16777215),
  },
  mist: {
    roadColor: new Mt(12108756),
    roadRoughness: 0.58,
    roadMetalness: 0.16,
    roadEnv: 0.68,
    kerbRoughness: 0.5,
    runoffColor: new Mt(11253438),
    runoffRoughness: 0.74,
    gravelColor: new Mt(12369084),
    terrainColor: new Mt(15398386),
  },
  golden: {
    roadColor: new Mt(14601141),
    roadRoughness: 0.58,
    roadMetalness: 0.18,
    roadEnv: 0.78,
    kerbRoughness: 0.52,
    runoffColor: new Mt(13287342),
    runoffRoughness: 0.75,
    gravelColor: new Mt(14271134),
    terrainColor: new Mt(16773338),
  },
  overcast: {
    roadColor: new Mt(10594480),
    roadRoughness: 0.68,
    roadMetalness: 0.12,
    roadEnv: 0.55,
    kerbRoughness: 0.56,
    runoffColor: new Mt(9805474),
    runoffRoughness: 0.78,
    gravelColor: new Mt(11184294),
    terrainColor: new Mt(14608354),
  },
  rain: {
    roadColor: new Mt(6846336),
    roadRoughness: 0.13,
    roadMetalness: 0.52,
    roadEnv: 1.45,
    kerbRoughness: 0.22,
    runoffColor: new Mt(7635088),
    runoffRoughness: 0.26,
    gravelColor: new Mt(9012872),
    terrainColor: new Mt(13622228),
  },
};
function Qs(i) {
  let t = i >>> 0;
  return () => ((t = (t * 1664525 + 1013904223) >>> 0), t / 4294967296);
}
const _BnB = {
  dry: {
    roadColor: new Mt(14474974),
    roadRoughness: 0.82,
    roadMetalness: 0.08,
    roadEnv: 0.48,
    kerbRoughness: 0.62,
    runoffColor: new Mt(12894910),
    runoffRoughness: 0.86,
    gravelColor: new Mt(14470826),
    terrainColor: new Mt(16774636),
  },
  mist: {
    roadColor: new Mt(13421772),
    roadRoughness: 0.62,
    roadMetalness: 0.14,
    roadEnv: 0.68,
    kerbRoughness: 0.52,
    runoffColor: new Mt(12106170),
    runoffRoughness: 0.76,
    gravelColor: new Mt(13944494),
    terrainColor: new Mt(16117474),
  },
  golden: {
    roadColor: new Mt(15390146),
    roadRoughness: 0.64,
    roadMetalness: 0.16,
    roadEnv: 0.78,
    kerbRoughness: 0.54,
    runoffColor: new Mt(14141880),
    runoffRoughness: 0.78,
    gravelColor: new Mt(15325352),
    terrainColor: new Mt(16770766),
  },
  overcast: {
    roadColor: new Mt(11580088),
    roadRoughness: 0.74,
    roadMetalness: 0.1,
    roadEnv: 0.52,
    kerbRoughness: 0.58,
    runoffColor: new Mt(10592674),
    runoffRoughness: 0.8,
    gravelColor: new Mt(12236464),
    terrainColor: new Mt(14802390),
  },
  rain: {
    roadColor: new Mt(7371148),
    roadRoughness: 0.14,
    roadMetalness: 0.5,
    roadEnv: 1.45,
    kerbRoughness: 0.24,
    runoffColor: new Mt(8093834),
    runoffRoughness: 0.28,
    gravelColor: new Mt(10392440),
    terrainColor: new Mt(13749446),
  },
};
const _BnM = {
  dry: {
    roadColor: new Mt(13817562),
    roadRoughness: 0.82,
    roadMetalness: 0.1,
    roadEnv: 0.62,
    kerbRoughness: 0.54,
    runoffColor: new Mt(13225938),
    runoffRoughness: 0.76,
    gravelColor: new Mt(13225938),
    terrainColor: new Mt(16578798),
  },
  mist: {
    roadColor: new Mt(12896972),
    roadRoughness: 0.56,
    roadMetalness: 0.16,
    roadEnv: 0.76,
    kerbRoughness: 0.48,
    runoffColor: new Mt(12370116),
    runoffRoughness: 0.68,
    gravelColor: new Mt(12370116),
    terrainColor: new Mt(15921646),
  },
  golden: {
    roadColor: new Mt(14734528),
    roadRoughness: 0.58,
    roadMetalness: 0.18,
    roadEnv: 0.88,
    kerbRoughness: 0.5,
    runoffColor: new Mt(13813698),
    runoffRoughness: 0.72,
    gravelColor: new Mt(13813698),
    terrainColor: new Mt(16576478),
  },
  overcast: {
    roadColor: new Mt(11252150),
    roadRoughness: 0.68,
    roadMetalness: 0.12,
    roadEnv: 0.56,
    kerbRoughness: 0.54,
    runoffColor: new Mt(10791604),
    runoffRoughness: 0.74,
    gravelColor: new Mt(10791604),
    terrainColor: new Mt(14541028),
  },
  rain: {
    roadColor: new Mt(6845562),
    roadRoughness: 0.12,
    roadMetalness: 0.55,
    roadEnv: 1.58,
    kerbRoughness: 0.22,
    runoffColor: new Mt(7371402),
    runoffRoughness: 0.24,
    gravelColor: new Mt(7371402),
    terrainColor: new Mt(13159894),
  },
};
const _getBn = (tid, w) =>
  (tid === "bathurst" ? _BnB : tid === "monaco" ? _BnM : Bn)[w] || Bn.dry;
function Yn(i, t, e, n = 1, s = 1, r = !0) {
  const o = document.createElement("canvas");
  ((o.width = i), (o.height = t));
  const a = o.getContext("2d");
  a && e(a, i, t);
  const l = new Ye(o);
  return (
    (l.wrapS = mn),
    (l.wrapT = mn),
    l.repeat.set(n, s),
    (l.anisotropy = 4),
    r && (l.colorSpace = Oe),
    (l.needsUpdate = !0),
    l
  );
}
function ji(i, t, e, n, s, r = !0) {
  i.load(
    t,
    (o) => {
      ((o.wrapS = mn),
        (o.wrapT = mn),
        o.repeat.set(n, s),
        (o.anisotropy = _gpuMaxAniso),
        r && (o.colorSpace = Oe),
        (o.needsUpdate = !0),
        (e.map = o),
        (e.needsUpdate = !0));
    },
    void 0,
    () => {},
  );
}
function nv(i, t) {
  return Yn(
    512,
    512,
    (e, n, s) => {
      ((e.fillStyle = "#33363d"), e.fillRect(0, 0, n, s));
      const r = Qs(1925);
      for (let o = 0; o < 42; o++) {
        const a = r() * n,
          l = 6 + r() * 24,
          c = 44 + Math.floor(r() * 18);
        ((e.fillStyle = `rgba(${c},${c + 2},${c + 6},0.22)`),
          e.fillRect(a, 0, l, s));
      }
      for (let o = 0; o < 18e3; o++) {
        const a = Math.floor(r() * n),
          l = Math.floor(r() * s),
          c = 30 + Math.floor(r() * 48),
          h = r() > 0.88 ? 2 : 1;
        ((e.fillStyle = `rgba(${c},${c + 1},${c + 3},0.48)`),
          e.fillRect(a, l, h, h));
      }
      for (let o = 0; o < 1400; o++) {
        const a = Math.floor(r() * n),
          l = Math.floor(r() * s),
          c = 90 + Math.floor(r() * 50);
        ((e.fillStyle = `rgba(${c},${c},${c - 2},0.22)`),
          e.fillRect(a, l, 1, 1));
      }
    },
    i,
    t,
  );
}
function iv() {
  return Yn(
    512,
    256,
    (i, t, e) => {
      const s = t / 14;
      for (let o = 0; o < 14; o++)
        ((i.fillStyle = o % 2 === 0 ? "#dc2620" : "#f4c521"),
          i.fillRect(o * s, 0, s, e),
          (i.fillStyle = "rgba(255,255,255,0.14)"),
          i.fillRect(o * s, 0, 3, e),
          (i.fillStyle = "rgba(0,0,0,0.22)"),
          i.fillRect((o + 1) * s - 3, 0, 3, e));
      ((i.fillStyle = "rgba(25,25,25,0.45)"), i.fillRect(0, e - 10, t, 10));
      const r = Qs(7004);
      for (let o = 0; o < 16; o++)
        ((i.fillStyle = `rgba(20,20,22,${0.08 + r() * 0.14})`),
          i.fillRect(
            r() * t,
            24 + r() * (e - 48),
            28 + r() * 90,
            5 + r() * 14,
          ));
    },
    1,
    1,
  );
}
function sv(i, t) {
  return Yn(
    512,
    512,
    (e, n, s) => {
      ((e.fillStyle = "#9c927d"), e.fillRect(0, 0, n, s));
      const r = Qs(4401);
      for (let o = 0; o < 9500; o++) {
        const a = r() * n,
          l = r() * s,
          c = 1 + r() * 2.8,
          h = 112 + Math.floor(r() * 76);
        ((e.fillStyle = `rgba(${h},${h - 7},${h - 18},0.62)`),
          e.beginPath(),
          e.arc(a, l, c, 0, Math.PI * 2),
          e.fill());
      }
      ((e.strokeStyle = "rgba(70,64,52,0.16)"), (e.lineWidth = 2));
      for (let o = 0; o < n; o += 18)
        (e.beginPath(), e.moveTo(o, 0), e.lineTo(o, s), e.stroke());
    },
    i,
    t,
  );
}
function rv(i, t) {
  return Yn(
    512,
    512,
    (e, n, s) => {
      ((e.fillStyle = "#3f6e33"), e.fillRect(0, 0, n, s));
      const r = Qs(3311);
      for (let o = 0; o < 2400; o++) {
        const a = r() * n,
          l = r() * s,
          c = 4 + r() * 14,
          h = 88 + Math.floor(r() * 44);
        ((e.fillStyle = `rgba(${Math.floor(h * 0.56)},${h},${Math.floor(h * 0.44)},0.25)`),
          e.beginPath(),
          e.arc(a, l, c, 0, Math.PI * 2),
          e.fill());
      }
      for (let o = 0; o < 12e3; o++) {
        const a = r() * n,
          l = r() * s,
          c = 50 + Math.floor(r() * 55);
        ((e.fillStyle = `rgba(${Math.floor(c * 0.65)},${c + 38},${Math.floor(c * 0.52)},0.45)`),
          e.fillRect(a, l, 2, 3));
      }
    },
    i,
    t,
  );
}
function ov(i, t) {
  return Yn(
    512,
    512,
    (e, n, s) => {
      ((e.fillStyle = "#5c5851"), e.fillRect(0, 0, n, s));
      const r = Qs(8842);
      for (let o = 0; o < s; o += 8) {
        const a = 70 + Math.floor(r() * 36);
        ((e.fillStyle = `rgba(${a},${a - 3},${a - 7},0.55)`),
          e.fillRect(0, o, n, 4 + r() * 8));
      }
      for (let o = 0; o < 1800; o++) {
        const a = r() * n,
          l = r() * s,
          c = 8 + r() * 28,
          h = 3 + r() * 10,
          u = 52 + Math.floor(r() * 58);
        ((e.fillStyle = `rgba(${u},${u - 2},${u - 6},0.36)`),
          e.fillRect(a, l, c, h));
      }
    },
    i,
    t,
  );
}
function av() {
  return Yn(
    256,
    128,
    (i, t, e) => {
      ((i.fillStyle = "#9aa2ab"), i.fillRect(0, 0, t, e));
      const n = [0, 0.36, 0.7];
      for (const s of n) {
        const r = s * e,
          o = i.createLinearGradient(0, r, 0, r + e * 0.28);
        (o.addColorStop(0, "#cfd6de"),
          o.addColorStop(0.5, "#7c858f"),
          o.addColorStop(1, "#bcc4cd"),
          (i.fillStyle = o),
          i.fillRect(0, r, t, e * 0.28));
      }
      ((i.fillStyle = "rgba(30,34,40,0.55)"),
        i.fillRect(0, e * 0.3, t, e * 0.06),
        i.fillRect(0, e * 0.64, t, e * 0.06),
        (i.fillStyle = "#4e555e"));
      for (let s = 20; s < t; s += 64)
        (i.beginPath(), i.arc(s, e * 0.5, 3, 0, Math.PI * 2), i.fill());
    },
    1,
    1,
  );
}
function lv() {
  return Yn(
    256,
    128,
    (i, t, e) => {
      const s = t / 2;
      for (let r = 0; r < 2; r++)
        ((i.fillStyle = r % 2 === 0 ? "#d8221e" : "#f1f2f0"),
          i.fillRect(r * s, 0, s, e),
          (i.fillStyle = "rgba(0,0,0,0.16)"),
          i.fillRect(r * s, 0, 5, e),
          i.fillRect(r * s + s - 5, 0, 5, e),
          (i.fillStyle = "rgba(255,255,255,0.15)"),
          i.fillRect(r * s + 12, 10, s - 24, 16),
          (i.fillStyle = "rgba(0,0,0,0.12)"),
          i.fillRect(r * s, e * 0.48, s, 6));
    },
    1,
    1,
  );
}
function cv() {
  return Yn(
    512,
    128,
    (i, t, e) => {
      i.clearRect(0, 0, t, e);
      const n = 18,
        s = 4,
        r = t / n,
        o = e / s;
      for (let a = 0; a < s; a++)
        for (let l = 0; l < n; l++)
          ((i.fillStyle = (a + l) % 2 === 0 ? "#f4f5f6" : "#14171c"),
            i.fillRect(l * r, a * o, r + 0.5, o + 0.5));
      ((i.fillStyle = "#ffffff"),
        i.fillRect(0, 0, t, 6),
        i.fillRect(0, e - 6, t, 6));
    },
    1,
    1,
  );
}
function hv(num = 0) {
  return Yn(
    128,
    128,
    (i, t, e) => {
      (i.clearRect(0, 0, t, e),
        (i.strokeStyle = "rgba(248,249,250,0.92)"),
        (i.lineWidth = 10),
        i.beginPath(),
        i.moveTo(14, e - 10),
        i.lineTo(14, 16),
        i.lineTo(t - 14, 16),
        i.lineTo(t - 14, e - 10),
        i.stroke());
      if (num > 0) {
        i.fillStyle = "rgba(242,193,46,0.85)";
        i.font = "900 42px sans-serif";
        i.textAlign = "center";
        i.textBaseline = "middle";
        i.fillText("P" + num, t * 0.5, e * 0.58);
      }
    },
    1,
    1,
  );
}
function $s(i, t) {
  for (let e = 0; e < t.length; e++) {
    const [n, s] = t[e];
    if (n <= s) {
      if (i >= n && i <= s) return !0;
    } else if (i >= n || i <= s) return !0;
  }
  return !1;
}
const Oh = [
    [0.068, 0.114],
    [0.205, 0.244],
    [0.346, 0.376],
    [0.422, 0.468],
    [0.692, 0.734],
    [0.942, 0.966],
  ],
  Bh = [
    [0.548, 0.606],
    [0.635, 0.664],
    [0.818, 0.858],
    [0.955, 0.98],
  ],
  uv = [
    [0.064, 0.118],
    [0.184, 0.248],
    [0.344, 0.378],
    [0.42, 0.47],
    [0.69, 0.736],
    [0.94, 0.968],
  ],
  dv = [
    [0.172, 0.198],
    [0.374, 0.398],
    [0.544, 0.612],
    [0.632, 0.668],
    [0.952, 0.982],
  ];
