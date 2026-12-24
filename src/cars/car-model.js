// Car geometry and visuals
function Hv() {
  const _N = 144,
    t = new Float32Array(_N * 3),
    e = new Float32Array(_N * 3),
    n = new Float32Array(_N * 3),
    s = new Float32Array(_N),
    r = new Float32Array(_N),
    _gr = new Float32Array(_N);
  for (let v = 0; v < _N; v++)
    ((t[v * 3 + 1] = -20), (s[v] = 1), (r[v] = 1), (_gr[v] = 0.45));
  const o = new Ee();
  (o.setAttribute("position", new qe(t, 3)),
    o.setAttribute("color", new qe(e, 3)));
  const a = new xh({
      size: 0.58,
      map: Fv(),
      vertexColors: !0,
      transparent: !0,
      opacity: 0.78,
      depthWrite: !1,
      blending: wi,
      sizeAttenuation: !0,
    }),
    l = new wd(o, a);
  l.frustumCulled = !1;
  let c = 0,
    h = 0,
    _wasGr = !1,
    _wasAlive = !1;
  const u = (v, m, f, x, M, _, C, P, R, D, G = 0.45) => {
      const y = c;
      ((c = (c + 1) % _N),
        (t[y * 3] = v),
        (t[y * 3 + 1] = m),
        (t[y * 3 + 2] = f),
        (n[y * 3] = x),
        (n[y * 3 + 1] = M),
        (n[y * 3 + 2] = _),
        (e[y * 3] = C),
        (e[y * 3 + 1] = P),
        (e[y * 3 + 2] = R),
        (s[y] = 0),
        (r[y] = D),
        (_gr[y] = G));
    },
    d = [0.79, -0.79],
    p = [0.83, -0.83];
  return {
    points: l,
    update: (v, m, f, far = !1) => {
      if (far) {
        l.visible = !1;
        return;
      }
      l.visible = !0;
      const x = Math.min(Math.max(m, 0), 0.05),
        M = Math.max(0, v.speed),
        _isGr = v.surface === "gravel";
      let _any = !1;
      for (let C = 0; C < _N; C++) {
        if (s[C] >= r[C]) {
          t[C * 3 + 1] = -20;
          continue;
        }
        s[C] += x;
        const P = s[C] / r[C];
        if (P >= 1) {
          t[C * 3 + 1] = -20;
          continue;
        }
        _any = !0;
        ((t[C * 3] += n[C * 3] * x),
          (t[C * 3 + 1] += n[C * 3 + 1] * x),
          (t[C * 3 + 2] += (n[C * 3 + 2] - M * 0.44) * x),
          (n[C * 3 + 1] -= _gr[C] * x),
          t[C * 3 + 1] < 0.04 &&
            ((t[C * 3 + 1] = 0.04), (n[C * 3 + 1] *= -0.25)));
        const R = 1 - P * 0.62;
        ((e[C * 3] *= 1 - (1 - R) * 0.045),
          (e[C * 3 + 1] *= 1 - (1 - R) * 0.045),
          (e[C * 3 + 2] *= 1 - (1 - R) * 0.045));
      }
      if (_isGr && !_wasGr && M > 8) {
        for (let _bi = 0; _bi < 8; _bi++) {
          const _sx =
              (_bi % 2 === 0 ? 0.82 : -0.82) + (Math.random() - 0.5) * 0.4,
            _sz = _bi < 4 ? -1.85 : 1.15;
          u(
            _sx,
            0.16 + Math.random() * 0.18,
            _sz,
            (Math.random() - 0.5) * 2.8 + v.slipAngle * 2.5,
            1.6 + Math.random() * 1.8,
            -2.2 - M * 0.1,
            0.86,
            0.76,
            0.56,
            0.62 + Math.random() * 0.28,
            0.65,
          );
        }
      }
      _wasGr = _isGr;
      const _iv = _isGr ? 0.022 : f ? 0.028 : 0.036;
      if (((h += x), h >= _iv && M > (_isGr ? 4 : 10))) {
        h = 0;
        const C = Math.abs(v.slipAngle) > 0.14,
          P = v.brake > 0.68 && M > 22;
        if (f && M > 16) {
          for (const y of d)
            u(
              y + (Math.random() - 0.5) * 0.25,
              0.18 + Math.random() * 0.18,
              -1.92,
              (Math.random() - 0.5) * 0.8 + v.slipAngle * 1.4,
              1.15 + Math.random() * 1.15,
              -M * 0.18,
              0.84,
              0.9,
              0.96,
              0.34 + Math.random() * 0.18,
              0.45,
            );
          const D = p[Math.random() < 0.5 ? 0 : 1];
          u(
            D + (Math.random() - 0.5) * 0.2,
            0.16,
            1.22,
            (Math.random() - 0.5) * 0.7,
            0.65 + Math.random() * 0.5,
            -M * 0.12,
            0.8,
            0.88,
            0.95,
            0.26,
            0.45,
          );
        }
        if (_isGr && M > 4) {
          const _sp = Math.min(1.4, M / 26);
          for (const X of d) {
            u(
              X + (Math.random() - 0.5) * 0.34,
              0.18 + Math.random() * 0.16,
              -1.92,
              (Math.random() - 0.5) * 2.1 + v.slipAngle * 2.2,
              (1.25 + Math.random() * 1.35) * _sp,
              -2.4 - M * 0.14,
              0.87,
              0.78,
              0.58,
              0.58 + Math.random() * 0.28,
              0.45,
            );
            u(
              X + (Math.random() - 0.5) * 0.28,
              0.14,
              -1.84,
              (Math.random() - 0.5) * 2.9 + X * 0.9,
              (2.1 + Math.random() * 1.65) * _sp,
              -1.6 - M * 0.1,
              0.56,
              0.49,
              0.39,
              0.38 + Math.random() * 0.2,
              6.2,
            );
          }
          if (M > 12) {
            const _fp = p[Math.random() < 0.5 ? 0 : 1];
            u(
              _fp + (Math.random() - 0.5) * 0.24,
              0.15,
              1.28,
              (Math.random() - 0.5) * 1.8 + v.slipAngle * 1.6,
              1.05 + Math.random() * 0.95,
              -1.8,
              0.83,
              0.74,
              0.55,
              0.52,
              0.55,
            );
          }
        } else if (v.offTrack && M > 8) {
          for (const X of d)
            u(
              X + (Math.random() - 0.5) * 0.26,
              0.15,
              -1.88,
              (Math.random() - 0.5) * 1.7,
              1.05 + Math.random() * 0.9,
              -2.8,
              0.45,
              0.55,
              0.32,
              0.46,
              0.9,
            );
        } else if (P || (C && !f)) {
          const D = P
              ? p[Math.random() < 0.5 ? 0 : 1]
              : d[Math.random() < 0.5 ? 0 : 1],
            y = P ? 1.24 : -1.85;
          u(
            D + (Math.random() - 0.5) * 0.18,
            0.14,
            y,
            (Math.random() - 0.5) * 0.6,
            0.65 + Math.random() * 0.55,
            -1.8,
            0.92,
            0.92,
            0.94,
            0.32,
            0.35,
          );
        }
        ((M > 66 && (v.onKerb || v.inEauRouge || Math.random() < 0.22)) ||
          v.lastCollisionImpulse > 2.2) &&
          !f &&
          u(
            (Math.random() - 0.5) * 0.38,
            0.08,
            -1.82,
            (Math.random() - 0.5) * 2.8,
            0.48 + Math.random() * 0.95,
            -M * 0.32,
            1,
            0.78,
            0.28,
            0.22,
            0.6,
          );
      }
      if (_any || _wasAlive || _isGr || (f && M > 16)) {
        ((o.attributes.position.needsUpdate = !0),
          (o.attributes.color.needsUpdate = !0));
      }
      _wasAlive = _any;
    },
  };
}
let _blobTex = null;
function _getBlobTex() {
  if (_blobTex) return _blobTex;
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 256;
  const x = c.getContext("2d");
  const g = x.createRadialGradient(64, 128, 12, 64, 128, 62);
  g.addColorStop(0, "rgba(4,6,10,0.78)");
  g.addColorStop(0.62, "rgba(4,6,10,0.44)");
  g.addColorStop(1, "rgba(4,6,10,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 256);
  _blobTex = new Ye(c);
  return _blobTex;
}
function _pCapGeo(rad, len, cSeg = 6, rSeg = 14) {
  const pts = [],
    hh = len * 0.5;
  pts.push(new At(0, -hh - rad));
  for (let j = 1; j <= cSeg; j++) {
    const a = -Math.PI * 0.5 + (j / cSeg) * (Math.PI * 0.5);
    pts.push(new At(Math.cos(a) * rad, -hh + Math.sin(a) * rad));
  }
  for (let j = 0; j <= cSeg; j++) {
    const a = (j / cSeg) * (Math.PI * 0.5);
    pts.push(new At(Math.cos(a) * rad, hh + Math.sin(a) * rad));
  }
  pts.push(new At(0, hh + rad));
  return new rl(pts, rSeg);
}
function _pLoft(rings, closed = !0, cap = !0) {
  const nR = rings.length,
    nP = rings[0].length,
    pos = [],
    uv = [],
    idx = [];
  for (let i = 0; i < nR; i++) {
    const rg = rings[i],
      v = i / (nR - 1);
    for (let j = 0; j < nP; j++) {
      const p = rg[j];
      (pos.push(p[0], p[1], p[2]), uv.push(j / (closed ? nP : nP - 1), v));
    }
  }
  const jLim = closed ? nP : nP - 1;
  for (let i = 0; i < nR - 1; i++) {
    const a0 = i * nP,
      b0 = (i + 1) * nP;
    for (let j = 0; j < jLim; j++) {
      const jn = (j + 1) % nP,
        a = a0 + j,
        b = a0 + jn,
        c = b0 + jn,
        d = b0 + j;
      idx.push(a, c, b, a, d, c);
    }
  }
  if (cap && closed) {
    const c0 = [0, 0, 0];
    for (const p of rings[0])
      ((c0[0] += p[0]), (c0[1] += p[1]), (c0[2] += p[2]));
    ((c0[0] /= nP), (c0[1] /= nP), (c0[2] /= nP));
    const i0 = pos.length / 3;
    (pos.push(c0[0], c0[1], c0[2]), uv.push(0.5, 0));
    for (let j = 0; j < nP; j++) idx.push(i0, j, (j + 1) % nP);
    const last = nR - 1,
      c1 = [0, 0, 0];
    for (const p of rings[last])
      ((c1[0] += p[0]), (c1[1] += p[1]), (c1[2] += p[2]));
    ((c1[0] /= nP), (c1[1] /= nP), (c1[2] /= nP));
    const i1 = pos.length / 3;
    (pos.push(c1[0], c1[1], c1[2]), uv.push(0.5, 1));
    const rL = last * nP;
    for (let j = 0; j < nP; j++) idx.push(i1, rL + ((j + 1) % nP), rL + j);
  }
  const g = new Ee();
  return (
    g.setAttribute("position", new Qt(pos, 3)),
    g.setAttribute("uv", new Qt(uv, 2)),
    g.setIndex(idx),
    g.computeVertexNormals(),
    g
  );
}
function _pRing(z, cy, hw, ht, hb, nE = 2.4, seg = 28, cx = 0, tp = 1) {
  const rg = [];
  for (let j = 0; j < seg; j++) {
    const th = (j / seg) * Math.PI * 2,
      ct = Math.cos(th),
      st = Math.sin(th),
      sx = ct >= 0 ? 1 : -1,
      sy = st >= 0 ? 1 : -1,
      px = Math.pow(Math.abs(ct), 2 / nE),
      py = Math.pow(Math.abs(st), 2 / nE),
      h = st >= 0 ? ht : hb,
      pn = st > 0 ? _e.lerp(1, tp, st) : 1;
    rg.push([cx + sx * hw * pn * px, cy + sy * h * py, z]);
  }
  return rg;
}
function _pAirfoil(span, chord, thick, camber, bevel = 0.004) {
  const sh = new kr(),
    st = 14;
  for (let i = 0; i <= st; i++) {
    const t = i / st,
      x = t * chord,
      yt =
        5 *
        thick *
        (0.2969 * Math.sqrt(t) -
          0.126 * t -
          0.3516 * t * t +
          0.2843 * t * t * t -
          0.1015 * t * t * t * t),
      yc = camber * 4 * t * (1 - t);
    i === 0
      ? sh.moveTo(x - chord * 0.5, yc + yt)
      : sh.lineTo(x - chord * 0.5, yc + yt);
  }
  for (let i = st; i >= 0; i--) {
    const t = i / st,
      x = t * chord,
      yt =
        5 *
        thick *
        (0.2969 * Math.sqrt(t) -
          0.126 * t -
          0.3516 * t * t +
          0.2843 * t * t * t -
          0.1015 * t * t * t * t),
      yc = camber * 4 * t * (1 - t);
    sh.lineTo(x - chord * 0.5, yc - yt);
  }
  sh.closePath();
  const g = new ks(sh, {
    depth: span,
    curveSegments: 14,
    bevelEnabled: !0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
  });
  return (
    g.translate(0, 0, -span * 0.5),
    g.rotateY(Math.PI * 0.5),
    g.computeVertexNormals(),
    g
  );
}
function _pEndplate(pts, thick = 0.018, bevel = 0.007, normUV = !1) {
  const sh = new kr();
  sh.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i];
    p.length === 4
      ? sh.quadraticCurveTo(p[0], p[1], p[2], p[3])
      : sh.lineTo(p[0], p[1]);
  }
  sh.closePath();
  const g = new ks(sh, {
    depth: thick,
    curveSegments: 16,
    bevelEnabled: !0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
  });
  if ((g.translate(0, 0, -thick * 0.5), g.rotateY(Math.PI * 0.5), normUV)) {
    const uv = g.attributes.uv;
    let mnX = 1e9,
      mxX = -1e9,
      mnY = 1e9,
      mxY = -1e9;
    for (let i = 0; i < uv.count; i++) {
      const u = uv.getX(i),
        v = uv.getY(i);
      (u < mnX && (mnX = u),
        u > mxX && (mxX = u),
        v < mnY && (mnY = v),
        v > mxY && (mxY = v));
    }
    const rx = mxX - mnX || 1,
      ry = mxY - mnY || 1;
    for (let i = 0; i < uv.count; i++)
      uv.setXY(i, (uv.getX(i) - mnX) / rx, (uv.getY(i) - mnY) / ry);
    uv.needsUpdate = !0;
  }
  return (g.computeVertexNormals(), g);
}
const _pUp = new L(0, 1, 0),
  _pDir = new L(),
  _pMid = new L();
function _pAlignStrut(m, pA, pB) {
  _pDir.subVectors(pB, pA);
  const ln = _pDir.length();
  if (ln < 0.0005) return;
  (_pMid.addVectors(pA, pB).multiplyScalar(0.5),
    m.position.copy(_pMid),
    m.scale.set(1, ln, 1),
    m.quaternion.setFromUnitVectors(_pUp, _pDir.normalize()));
}
const _PROTO_DEFS = {
  proto1: {
    id: "proto1",
    name: "APEX-R1",
    frontLayout: "pushrod",
    rearLayout: "pullrod",
    primaryClearcoat: 0.96,
    primaryRoughness: 0.18,
    primaryMetalness: 0.45,
    sidepodStyle: "downwash",
    sidepodMaxW: 0.31,
    fenderScale: 1,
    finLength: 1.18,
    asymmetricChevron: !1,
    carbonRwEp: !1,
  },
  proto2: {
    id: "proto2",
    name: "VORTEX-B2",
    frontLayout: "pullrod",
    rearLayout: "pushrod",
    primaryClearcoat: 0.98,
    primaryRoughness: 0.16,
    primaryMetalness: 0.55,
    sidepodStyle: "waterslide",
    sidepodMaxW: 0.355,
    fenderScale: 1.24,
    finLength: 1.24,
    asymmetricChevron: !1,
    carbonRwEp: !1,
  },
  proto3: {
    id: "proto3",
    name: "CARBON-X3",
    frontLayout: "pushrod",
    rearLayout: "pushrod",
    primaryClearcoat: 0.22,
    primaryRoughness: 0.54,
    primaryMetalness: 0.3,
    sidepodStyle: "teardrop",
    sidepodMaxW: 0.33,
    fenderScale: 1.32,
    finLength: 1.48,
    asymmetricChevron: !0,
    carbonRwEp: !1,
  },
};
const _TEAM_PROTO_MAP = {
  ardennes: "proto1",
  papaya: "proto2",
  silver: "proto3",
  cobalt: "proto1",
  emerald: "proto2",
  alpine: "proto1",
  solar: "proto2",
  carbon: "proto3",
};
function Vv(i) {
  const _pk = _TEAM_PROTO_MAP[i.id] || "proto1",
    _sp = _PROTO_DEFS[_pk],
    t = new Re();
  ((t.name = `car_${i.id}_${_sp.id}`),
    (t.userData.protoId = _sp.id),
    (t.userData.protoName = _sp.name));
  const e = Ov(i),
    n = Iv(),
    s = Nv(),
    _primCol = new Mt(i.primaryColor),
    _secCol = new Mt(i.secondaryColor),
    _accCol = new Mt(i.accentColor),
    _helCol = new Mt(i.helmetColor || i.accentColor);
  const _primaryMat = new Yt({
    map: e,
    color: 16777215,
    roughness: _sp.primaryRoughness,
    metalness: _sp.primaryMetalness,
  });
  const _solidPrimMat = new Yt({
    color: _primCol,
    roughness: _sp.primaryRoughness,
    metalness: _sp.primaryMetalness,
  });
  const _accMat = new Yt({ color: _accCol, roughness: 0.2, metalness: 0.46 });
  const _accAltMat = new Yt({
    color: _secCol,
    roughness: 0.24,
    metalness: 0.42,
  });
  const _carbMat = new Yt({
    map: n,
    color: 16777215,
    roughness: 0.46,
    metalness: 0.3,
  });
  _hookCarClearcoat(_primaryMat, "car-v81-pm");
  _hookCarClearcoat(_solidPrimMat, "car-v81-sp");
  _hookCarClearcoat(_accMat, "car-v81-ac");
  const _floorMat = new Yt({
    map: n,
    color: 10134450,
    roughness: 0.58,
    metalness: 0.24,
  });
  const _brktMat = new Yt({ color: 9147813, roughness: 0.28, metalness: 0.9 });
  const _jointMat = new Yt({
    color: 14870768,
    roughness: 0.14,
    metalness: 0.96,
  });
  const _armMat = new Yt({
    color: _pk === "proto3" ? 6333946 : _pk === "proto2" ? 3686994 : 2896962,
    roughness: 0.28,
    metalness: 0.82,
  });
  const _rodMat = new Yt({
    color: _pk === "proto3" ? 15082537 : 13358561,
    roughness: 0.2,
    metalness: 0.92,
  });
  const _tieMat = new Yt({ color: 9741240, roughness: 0.18, metalness: 0.94 });
  const _rimMat = new Yt({ color: 2238256, roughness: 0.24, metalness: 0.88 });
  const _haloMat = new Yt({
    color: _pk === "proto1" ? 1448482 : _accCol,
    roughness: 0.22,
    metalness: 0.72,
  });
  const _caliperMat = new Yt({
    color: _accCol,
    roughness: 0.28,
    metalness: 0.5,
  });
  const p = new Yt({
    color: 16720418,
    emissive: 16716049,
    emissiveIntensity: 0.65,
    roughness: 0.2,
  });
  const _darkHoleMat = new Yt({ color: 329224, roughness: 0.92 });
  const _body = new Re();
  t.add(_body);
  const _innerTub = new Y(
    _pCapGeo(0.19, 2.3, 6, 14),
    new Yt({ color: 1777705, roughness: 0.5, metalness: 0.65 }),
  );
  ((_innerTub.rotation.x = Math.PI * 0.5),
    _innerTub.scale.set(1, 1, 0.85),
    _innerTub.position.set(0, 0.34, 0.15),
    _body.add(_innerTub));
  const _bSt = [
    [2.66, 0.175, 0.088, 0.036, 0.022, 2.1, 0.88],
    [2.48, 0.195, 0.118, 0.048, 0.028, 2.2, 0.88],
    [2.22, 0.232, 0.148, 0.068, 0.038, 2.3, 0.9],
    [1.9, 0.278, 0.185, 0.095, 0.055, 2.4, 0.9],
    [1.5, 0.33, 0.232, 0.132, 0.092, 2.6, 0.88],
    [1.05, 0.375, 0.275, 0.165, 0.135, 2.7, 0.86],
    [0.68, 0.398, 0.295, 0.182, 0.168, 2.6, 0.84],
    [0.28, 0.405, 0.305, 0.178, 0.185, 2.5, 0.82],
    [-0.12, 0.455, 0.295, 0.235, 0.215, 2.4, 0.72],
    [-0.42, 0.515, 0.275, 0.315, 0.235, 2.2, 0.52],
    [-0.78, 0.475, 0.242, 0.265, 0.215, 2.1, 0.5],
    [-1.18, 0.415, 0.195, 0.195, 0.185, 2, 0.52],
    [-1.56, 0.355, 0.138, 0.125, 0.135, 2, 0.58],
    [-1.92, 0.31, 0.088, 0.072, 0.088, 2, 0.68],
  ];
  const _fuse = _pLoft(
    _bSt.map((a) => _pRing(a[0], a[1], a[2], a[3], a[4], a[5], 28, 0, a[6])),
    !0,
    !0,
  );
  const _fuseM = new Y(_fuse, _primaryMat);
  ((_fuseM.castShadow = !1), (_fuseM.receiveShadow = !0), _body.add(_fuseM));
  const _nsCurve = new Fs([
    new L(0, 0.213, 2.63),
    new L(0, 0.302, 2.2),
    new L(0, 0.426, 1.5),
    new L(0, 0.562, 0.85),
    new L(0, 0.585, 0.52),
  ]);
  const _nsGeo = new Gs(_nsCurve, 20, 0.036, 8, !1);
  (_nsGeo.scale(1.45, 0.26, 1), _body.add(new Y(_nsGeo, _accMat)));
  const _noseTex = Bv(i, i.primaryColor),
    _noseDecal = new Y(
      new Je(0.22, 0.28),
      new Yt({
        map: _noseTex,
        color: 16777215,
        roughness: 0.26,
        metalness: 0.2,
        polygonOffset: !0,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      }),
    );
  (_noseDecal.position.set(0, 0.435, 1.72),
    (_noseDecal.rotation.x = -Math.PI * 0.5 + 0.145),
    _body.add(_noseDecal));
  const _spTex = zv(i),
    _spDecalMat = new Yt({
      map: _spTex,
      color: 16777215,
      roughness: 0.26,
      metalness: 0.3,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
  for (const sd of [1, -1]) {
    const wm = _sp.sidepodMaxW,
      db =
        _sp.sidepodStyle === "waterslide"
          ? 0.045
          : _sp.sidepodStyle === "teardrop"
            ? 0.025
            : 0,
      pSt = [
        [0.62, sd * 0.52, 0.385, wm * 0.72, 0.115, 0.075, 2.8],
        [0.44, sd * 0.56, 0.415, wm * 0.96, 0.155, 0.115, 2.7],
        [0.12, sd * 0.57, 0.412, wm, 1 * 0.162, 0.145, 2.6],
        [-0.25, sd * 0.54, 0.395 - db * 0.3, wm * 0.94, 0.155, 0.152, 2.5],
        [-0.68, sd * 0.47, 0.352 - db * 0.7, wm * 0.78, 0.132, 0.138, 2.4],
        [-1.08, sd * 0.37, 0.295 - db * 0.8, wm * 0.54, 0.102, 0.112, 2.2],
        [-1.45, sd * 0.25, 0.245, wm * 0.3, 0.072, 0.082, 2.1],
        [-1.72, sd * 0.17, 0.22, wm * 0.14, 0.042, 0.052, 2],
      ];
    const pM = new Y(
      _pLoft(
        pSt.map((a) =>
          _pRing(a[0], a[2], a[3], a[4], a[5], a[6], 24, a[1], 0.88),
        ),
        !0,
        !0,
      ),
      _primaryMat,
    );
    ((pM.castShadow = !1), (pM.receiveShadow = !0), _body.add(pM));
    const iR = new Y(new Qr(0.115, 0.024, 10, 22), _carbMat);
    (iR.scale.set(1.38, 0.62, 1),
      iR.position.set(sd * 0.535, 0.415, 0.6),
      (iR.rotation.y = sd * -0.14),
      _body.add(iR));
    const iH = new Y(new ol(0.108, 18), _darkHoleMat);
    (iH.scale.set(1.34, 0.58, 1),
      iH.position.set(sd * 0.535, 0.415, 0.592),
      (iH.rotation.y = sd * -0.14),
      _body.add(iH));
    const sCv = new Fs([
      new L(sd * (0.55 + wm * 0.72), 0.43, 0.44),
      new L(sd * (0.57 + wm * 0.76), 0.42, 0.05),
      new L(sd * (0.51 + wm * 0.66), 0.37, -0.55),
      new L(sd * (0.34 + wm * 0.32), 0.28, -1.25),
    ]);
    const sRib = new Y(
      new Gs(sCv, 20, 0.022, 8, !1),
      _sp.asymmetricChevron && sd === -1 ? _accAltMat : _accMat,
    );
    (sRib.scale.set(0.65, 1.35, 1), _body.add(sRib));
    const spPan = new Y(new Je(0.72, 0.27), _spDecalMat);
    (spPan.position.set(sd * (0.57 + wm * 0.975), 0.405, -0.02),
      (spPan.rotation.y = sd > 0 ? Math.PI * 0.5 : -Math.PI * 0.5),
      _body.add(spPan));
    for (let g = 0; g < 5; g++) {
      const gl = new Y(_pCapGeo(0.008, 0.075, 4, 8), _darkHoleMat);
      ((gl.rotation.z = Math.PI * 0.5),
        (gl.rotation.y = sd * 0.22),
        gl.position.set(sd * 0.49, 0.545 - g * 0.012, -0.05 - g * 0.11),
        _body.add(gl));
    }
  }
  const _flSh = new kr();
  (_flSh.moveTo(-0.34, 1.32),
    _flSh.quadraticCurveTo(-0.78, 1.18, -0.78, 0.85),
    _flSh.lineTo(-0.78, -0.95),
    _flSh.quadraticCurveTo(-0.78, -1.55, -0.56, -1.78),
    _flSh.lineTo(0.56, -1.78),
    _flSh.quadraticCurveTo(0.78, -1.55, 0.78, -0.95),
    _flSh.lineTo(0.78, 0.85),
    _flSh.quadraticCurveTo(0.78, 1.18, 0.34, 1.32),
    _flSh.closePath());
  const _flGeo = new ks(_flSh, {
    depth: 0.022,
    curveSegments: 16,
    bevelEnabled: !0,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  (_flGeo.rotateX(Math.PI * 0.5), _flGeo.computeVertexNormals());
  const _flM = new Y(_flGeo, _floorMat);
  ((_flM.position.y = 0.12), (_flM.receiveShadow = !0), _body.add(_flM));
  for (const sd of [1, -1]) {
    const eCv = new Fs([
      new L(sd * 0.79, 0.135, 0.82),
      new L(sd * 0.81, 0.145, -0.15),
      new L(sd * 0.76, 0.135, -1.18),
    ]);
    const eB = new Y(new Gs(eCv, 18, 0.016, 8, !1), _accMat);
    (eB.scale.set(1, 2.2, 1), _body.add(eB));
  }
  const _diff = new Y(
    new hn(0.52, 0.56, 1.02, 16, 1, !0, 0, Math.PI * 0.42),
    _carbMat,
  );
  ((_diff.rotation.z = Math.PI * 0.5),
    (_diff.rotation.x = -0.35),
    _diff.position.set(0, -0.16, -1.68),
    _body.add(_diff));
  const _finG = _pEndplate(
    [
      [-0.26, -0.11],
      [0.28, -0.02],
      [0.28, 0.14],
      [-0.18, 0.11],
    ],
    0.012,
    0.005,
  );
  for (let f = -3; f <= 3; f++) {
    const fm = new Y(_finG, _accMat);
    (fm.position.set(f * 0.155, 0.21, -1.78), _body.add(fm));
  }
  const _ab = new Y(new ol(0.095, 16), _darkHoleMat);
  (_ab.position.set(0, 0.71, -0.22), _body.add(_ab));
  const _tCam = new Y(
    new Gs(
      new Fs([
        new L(-0.14, 0.92, -0.38),
        new L(0, 0.935, -0.38),
        new L(0.14, 0.92, -0.38),
      ]),
      10,
      0.022,
      8,
      !1,
    ),
    new Yt({ color: 16436245, roughness: 0.3 }),
  );
  _body.add(_tCam);
  const _tStalk = new Y(_pCapGeo(0.02, 0.08, 4, 8), _carbMat);
  (_tStalk.position.set(0, 0.87, -0.38), _body.add(_tStalk));
  const _fL = _sp.finLength,
    _fnSh = new kr();
  (_fnSh.moveTo(0, 0.04),
    _fnSh.quadraticCurveTo(_fL * 0.55, 0.08, _fL, 0.14),
    _fnSh.quadraticCurveTo(_fL * 0.94, 0.32, _fL * 0.72, 0.37),
    _fnSh.quadraticCurveTo(_fL * 0.32, 0.42, 0, 0.44),
    _fnSh.closePath());
  const _fnG = new ks(_fnSh, {
    depth: 0.014,
    curveSegments: 16,
    bevelEnabled: !0,
    bevelThickness: 0.007,
    bevelSize: 0.005,
    bevelSegments: 3,
  });
  (_fnG.translate(0, 0, -0.007),
    _fnG.rotateY(Math.PI * 0.5),
    _fnG.computeVertexNormals());
  const _shFin = new Y(_fnG, _pk === "proto3" ? _accMat : _solidPrimMat);
  (_shFin.position.set(0, 0.46, -0.45), _body.add(_shFin));
  const _ckRim = new Y(new Qr(0.24, 0.042, 10, 24), _carbMat);
  ((_ckRim.rotation.x = Math.PI * 0.5),
    _ckRim.scale.set(0.95, 1.55, 0.8),
    _ckRim.position.set(0, 0.56, 0.14),
    _body.add(_ckRim));
  const _sw = new Re();
  (_sw.position.set(0, 0.535, 0.46),
    _sw.add(new Y(new yt(0.22, 0.115, 0.025), _carbMat)));
  const _lCol = [1096065, 1096065, 15082537, 15082537, 1997055, 1997055];
  for (let j = 0; j < 6; j++) {
    const ld = new Y(new yt(0.02, 0.012, 0.028), new Jr({ color: _lCol[j] }));
    (ld.position.set(-0.07 + j * 0.028, 0.042, 0), _sw.add(ld));
  }
  _body.add(_sw);
  const Ct = new Re();
  Ct.position.set(0, 0.655, 0.02);
  const _hlm = new Y(
    new bi(0.142, 20, 14),
    new Yt({ color: _helCol, roughness: 0.14, metalness: 0.42 }),
  );
  (_hlm.scale.set(0.94, 0.96, 1.15), Ct.add(_hlm));
  const _vsr = new Y(
    new bi(0.144, 16, 10, -0.72, 1.44, 1.12, 0.52),
    new Yt({ color: 594726, roughness: 0.04, metalness: 0.96 }),
  );
  (_vsr.scale.set(0.95, 0.97, 1.16), Ct.add(_vsr));
  const _hStr = new Y(
    new bi(0.145, 12, 8, -0.16, 0.32, 0.2, 1.08),
    new Yt({ color: _accCol, roughness: 0.2, metalness: 0.35 }),
  );
  (_hStr.scale.set(0.94, 0.96, 1.15), Ct.add(_hStr), _body.add(Ct));
  const _hlCv = new Fs([
    new L(-0.25, 0.58, -0.1),
    new L(-0.275, 0.755, 0.25),
    new L(0, 0.785, 0.59),
    new L(0.275, 0.755, 0.25),
    new L(0.25, 0.58, -0.1),
  ]);
  _body.add(new Y(new Gs(_hlCv, 26, 0.028, 10, !1), _haloMat));
  const _hlP = new Y(
    new Gs(
      new Fs([
        new L(0, 0.54, 0.68),
        new L(0, 0.66, 0.63),
        new L(0, 0.785, 0.58),
      ]),
      10,
      0.028,
      8,
      !1,
    ),
    _haloMat,
  );
  (_hlP.scale.set(0.7, 1, 1.35), _body.add(_hlP));
  for (const sd of [1, -1]) {
    _body.add(
      new Y(
        new Gs(
          new Fs([
            new L(sd * 0.29, 0.55, 0.45),
            new L(sd * 0.44, 0.6, 0.45),
            new L(sd * 0.52, 0.615, 0.45),
          ]),
          10,
          0.011,
          8,
          !1,
        ),
        _carbMat,
      ),
    );
    const mp = new Y(_pCapGeo(0.032, 0.085, 5, 10), _solidPrimMat);
    ((mp.rotation.z = Math.PI * 0.5),
      mp.scale.set(1, 1, 0.85),
      mp.position.set(sd * 0.54, 0.615, 0.45),
      _body.add(mp));
  }
  const _exh = new Y(
    new hn(0.058, 0.068, 0.34, 16),
    new Yt({ color: 5660269, roughness: 0.25, metalness: 0.94 }),
  );
  ((_exh.rotation.x = Math.PI * 0.5),
    _exh.position.set(0, 0.36, -1.9),
    _body.add(_exh));
  const _rLt = new Y(_pCapGeo(0.022, 0.095, 5, 10), p);
  (_rLt.position.set(0, 0.24, -2.02), _body.add(_rLt));
  const _fw = new Re();
  (_fw.position.set(0, 0.135, 2.48),
    _body.add(_fw),
    _fw.add(new Y(_pAirfoil(1.94, 0.36, 0.042, 0.035, 0.004), _carbMat)));
  for (let j = 0; j < 3; j++) {
    const fm =
        j === 2
          ? _accMat
          : j === 1 && _sp.asymmetricChevron
            ? _accAltMat
            : _solidPrimMat,
      fl = new Y(_pAirfoil(1.9 - j * 0.06, 0.15, 0.024, 0.028, 0.003), fm);
    (fl.position.set(0, 0.042 + j * 0.04, -0.1 - j * 0.11),
      (fl.rotation.x = -0.15 - j * 0.09),
      _fw.add(fl));
  }
  const _fwEpG = _pEndplate(
      [
        [-0.32, -0.02],
        [0.28, -0.02],
        [0.34, 0.06, 0.22, 0.22],
        [-0.14, 0.28, -0.34, 0.18],
        [-0.38, 0.04, -0.32, -0.02],
      ],
      0.02,
      0.008,
    ),
    _fwPylG = _pEndplate(
      [
        [-0.12, -0.02],
        [0.12, -0.02],
        [0.08, 0.18],
        [-0.08, 0.18],
      ],
      0.018,
      0.005,
    );
  for (const sd of [1, -1]) {
    const ep = new Y(_fwEpG, _accMat);
    (ep.position.set(sd * 0.98, 0.03, -0.06),
      (ep.rotation.y = sd * 0.06),
      _fw.add(ep));
    const py = new Y(_fwPylG, _carbMat);
    (py.position.set(sd * 0.095, 0.02, -0.06), _fw.add(py));
  }
  const _rw = new Re();
  (_rw.position.set(0, 0.42, -2.02), _body.add(_rw));
  const _rwEpTex = kv(i),
    _rwEpMat = new Yt({
      map: _rwEpTex,
      color: 16777215,
      roughness: 0.28,
      metalness: 0.36,
    }),
    _rwEpG = _pEndplate(
      [
        [-0.28, 0.02],
        [0.24, 0.06],
        [0.34, 0.34, 0.24, 0.64],
        [-0.18, 0.66, -0.28, 0.58],
        [-0.36, 0.28, -0.28, 0.02],
      ],
      0.022,
      0.008,
      !0,
    );
  for (const sd of [1, -1]) {
    const py = new Y(
      new Gs(
        new Fs([
          new L(sd * 0.14, -0.02, 0.22),
          new L(sd * 0.16, 0.32, 0.1),
          new L(sd * 0.16, 0.56, -0.02),
          new L(sd * 0.16, 0.52, -0.1),
        ]),
        14,
        0.02,
        8,
        !1,
      ),
      _carbMat,
    );
    (py.scale.set(0.55, 1, 1.45), _rw.add(py));
    const rep = new Y(_rwEpG, _rwEpMat);
    (rep.position.set(sd * 0.55, -0.01, -0.04), _rw.add(rep));
    const led = new Y(new yt(0.028, 0.3, 0.022), p);
    (led.position.set(sd * 0.55, 0.26, -0.28), _rw.add(led));
  }
  const _bw = new Y(_pAirfoil(0.96, 0.22, 0.028, 0.032, 0.003), _carbMat);
  (_bw.position.set(0, -0.02, 0.04), (_bw.rotation.x = 0.22), _rw.add(_bw));
  const _rwM = new Y(_pAirfoil(1.09, 0.32, 0.042, 0.048, 0.004), _carbMat);
  (_rwM.position.set(0, 0.44, -0.02), (_rwM.rotation.x = 0.16), _rw.add(_rwM));
  const k = new Re();
  ((k.name = "drs_flap"), k.position.set(0, 0.57, -0.06));
  const _drsF = new Y(_pAirfoil(1.07, 0.23, 0.028, 0.038, 0.004), _accMat);
  (_drsF.position.set(0, 0.02, 0.08),
    (_drsF.rotation.x = 0.38),
    k.add(_drsF),
    _rw.add(k));
  const _flmM = new Jr({
      color: 16748604,
      transparent: !0,
      opacity: 0,
      blending: dl,
      depthWrite: !1,
      side: sn,
    }),
    _flmInM = new Jr({
      color: 6008831,
      transparent: !0,
      opacity: 0,
      blending: dl,
      depthWrite: !1,
      side: sn,
    }),
    _flmG = new Re();
  _flmG.position.set(0, 0.36, -2.06);
  const _flmOut = new Y(new Yr(0.068, 0.46, 4, 1, !0), _flmM);
  ((_flmOut.rotation.x = -Math.PI * 0.5), (_flmOut.position.z = -0.22));
  const _flmIn = new Y(new Yr(0.038, 0.26, 4, 1, !0), _flmInM);
  ((_flmIn.rotation.x = -Math.PI * 0.5), (_flmIn.position.z = -0.12));
  (_flmG.add(_flmOut, _flmIn), (_flmG.visible = !1), _body.add(_flmG));
  const _vortM = new Jr({
      color: 15792639,
      transparent: !0,
      opacity: 0,
      blending: dl,
      depthWrite: !1,
      side: sn,
    }),
    _vortG = new Yr(0.038, 3.1, 4, 1, !0),
    _vorts = [];
  for (const vs of [1, -1]) {
    const vm = new Y(_vortG, _vortM);
    ((vm.rotation.x = -Math.PI * 0.5),
      vm.position.set(vs * 0.55, 0.94, -3.56),
      (vm.visible = !1),
      _body.add(vm),
      _vorts.push(vm));
  }
  const te =
      {
        ardennes: "#e03131",
        papaya: "#f59f00",
        silver: "#f1f3f5",
        cobalt: "#e03131",
        emerald: "#f59f00",
        alpine: "#e03131",
        solar: "#f59f00",
        carbon: "#f1f3f5",
      }[i.id] ?? "#e03131",
    _swTex = Gv(te),
    _swMat = new Yt({
      map: _swTex,
      color: 16777215,
      roughness: 0.55,
      metalness: 0.05,
    }),
    _wCfgs = [
      {
        key: "fl",
        isFront: !0,
        side: 1,
        x: 0.88,
        y: 0.34,
        z: 1.68,
        r: 0.34,
        w: 0.32,
      },
      {
        key: "fr",
        isFront: !0,
        side: -1,
        x: -0.88,
        y: 0.34,
        z: 1.68,
        r: 0.34,
        w: 0.32,
      },
      {
        key: "rl",
        isFront: !1,
        side: 1,
        x: 0.86,
        y: 0.365,
        z: -1.52,
        r: 0.365,
        w: 0.41,
      },
      {
        key: "rr",
        isFront: !1,
        side: -1,
        x: -0.86,
        y: 0.365,
        z: -1.52,
        r: 0.365,
        w: 0.41,
      },
    ],
    _corners = {},
    _wArr = [],
    _cleanCol = new Mt(1974050),
    _dirtyCol = new Mt(7692616),
    _strutG = new hn(1, 1, 1, 8),
    _bjG = new bi(0.024, 8, 6),
    _brkG = new bi(0.032, 8, 6);
  for (const wc of _wCfgs) {
    const up = new Re();
    (up.position.set(wc.x, wc.y, wc.z), t.add(up));
    const bd = new Y(_pCapGeo(0.085, 0.14, 5, 10), _carbMat);
    (bd.scale.set(0.55, 1, 1.25),
      bd.position.set(-wc.side * (wc.w * 0.52), 0.01, 0.01),
      up.add(bd));
    const bMat = new Yt({
        color: 3882822,
        emissive: 16726784,
        emissiveIntensity: 0,
        roughness: 0.36,
        metalness: 0.84,
      }),
      bDisc = new Y(new hn(wc.r * 0.52, wc.r * 0.52, 0.04, 18), bMat);
    ((bDisc.rotation.z = Math.PI * 0.5),
      bDisc.position.set(-wc.side * (wc.w * 0.35), 0, 0),
      up.add(bDisc));
    const cal = new Y(_pCapGeo(0.042, 0.08, 4, 8), _caliperMat);
    (cal.position.set(-wc.side * (wc.w * 0.35), 0.06, -0.14), up.add(cal));
    if (wc.isFront) {
      const brG = new Qr(wc.r + 0.022, 0.012, 10, 22, Math.PI * 0.54);
      brG.rotateY(Math.PI * 0.5);
      const br = new Y(brG, _pk === "proto2" ? _accMat : _carbMat);
      ((br.rotation.x = -0.26),
        br.scale.set(_sp.fenderScale * 1.12, 1, 1),
        br.position.set(-wc.side * 0.016, 0.004, 0.008),
        up.add(br));
    }
    const sg = new Re();
    up.add(sg);
    const hw = wc.w * 0.5,
      r = wc.r,
      rIn = r * 0.58,
      tPts = [
        new At(rIn, -hw * 0.86),
        new At(r * 0.8, -hw * 0.99),
        new At(r * 0.94, -hw * 0.97),
        new At(r * 0.995, -hw * 0.78),
        new At(r, -hw * 0.45),
        new At(r, hw * 0.45),
        new At(r * 0.995, hw * 0.78),
        new At(r * 0.94, hw * 0.97),
        new At(r * 0.8, hw * 0.99),
        new At(rIn, hw * 0.86),
      ],
      tGeo = new rl(tPts, 32);
    (tGeo.rotateZ(Math.PI * 0.5), tGeo.computeVertexNormals());
    const tMat = new Yt({
        color: 1974050,
        map: s,
        roughness: 0.78,
        metalness: 0.06,
      }),
      tM = new Y(tGeo, tMat);
    ((tM.receiveShadow = !0), sg.add(tM));
    const swG = new al(rIn * 0.98, r * 0.96, 28),
      swO = new Y(swG, _swMat);
    ((swO.position.x = wc.side * (hw * 0.99)),
      (swO.rotation.y = wc.side > 0 ? Math.PI * 0.5 : -Math.PI * 0.5),
      sg.add(swO));
    const swI = new Y(swG, _swMat);
    ((swI.position.x = -wc.side * (hw * 0.975)),
      (swI.rotation.y = wc.side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5),
      sg.add(swI));
    const blMat = new Yt({
        color: new Mt(te),
        emissive: new Mt(te),
        emissiveIntensity: 0.35,
        transparent: !0,
        opacity: 0,
        depthWrite: !1,
        roughness: 0.4,
        side: sn,
      }),
      blR = new Y(new al(r * 0.72, r * 0.84, 28), blMat);
    ((blR.position.x = wc.side * (hw * 1.005)),
      (blR.rotation.y = wc.side > 0 ? Math.PI * 0.5 : -Math.PI * 0.5),
      sg.add(blR));
    const rimB = new Y(new hn(r * 0.56, r * 0.56, wc.w * 0.9, 20), _rimMat);
    ((rimB.rotation.z = Math.PI * 0.5), sg.add(rimB));
    for (let sp = 0; sp < 8; sp++) {
      const an = (sp / 8) * Math.PI * 2,
        spk = new Y(_pCapGeo(0.013, r * 0.44, 3, 6), _rimMat);
      (spk.position.set(
        wc.side * (hw * 0.84),
        Math.sin(an) * r * 0.27,
        Math.cos(an) * r * 0.27,
      ),
        (spk.rotation.x = -an + Math.PI * 0.5),
        sg.add(spk));
    }
    const nut = new Y(
      new hn(0.052, 0.058, 0.055, 12),
      new Yt({
        color: wc.side > 0 ? 15082537 : 1997055,
        metalness: 0.92,
        roughness: 0.18,
      }),
    );
    ((nut.rotation.z = Math.PI * 0.5),
      (nut.position.x = wc.side * (hw * 0.94)),
      sg.add(nut));
    const lay = wc.isFront ? _sp.frontLayout : _sp.rearLayout,
      iUF = new L(wc.side * 0.19, 0.44, wc.z + (wc.isFront ? 0.24 : 0.34)),
      iUR = new L(wc.side * 0.21, 0.42, wc.z - (wc.isFront ? 0.26 : 0.22)),
      iLF = new L(wc.side * 0.18, 0.21, wc.z + (wc.isFront ? 0.22 : 0.32)),
      iLR = new L(wc.side * 0.2, 0.2, wc.z - (wc.isFront ? 0.28 : 0.24)),
      iRd =
        lay === "pushrod"
          ? new L(wc.side * 0.18, 0.49, wc.z + (wc.isFront ? -0.1 : 0.06))
          : new L(wc.side * 0.18, 0.18, wc.z + (wc.isFront ? -0.1 : 0.06)),
      iTr = new L(wc.side * 0.18, 0.27, wc.z + 0.08);
    for (const pt of wc.isFront
      ? [iUF, iUR, iLF, iLR, iRd, iTr]
      : [iUF, iUR, iLF, iLR, iRd]) {
      const bm = new Y(_brkG, _brktMat);
      (bm.position.copy(pt), _body.add(bm));
    }
    const oUL = new L(-wc.side * (wc.w * 0.56), 0.115, 0),
      oLL = new L(-wc.side * (wc.w * 0.56), -0.115, 0),
      oRL = lay === "pushrod" ? oLL.clone() : oUL.clone(),
      oTL = new L(-wc.side * (wc.w * 0.58), -0.04, 0.11),
      sUF = new Y(_strutG, _armMat);
    sUF.scale.set(0.015, 1, 0.015);
    const sUR = new Y(_strutG, _armMat);
    sUR.scale.set(0.015, 1, 0.015);
    const sLF = new Y(_strutG, _armMat);
    sLF.scale.set(0.017, 1, 0.017);
    const sLR = new Y(_strutG, _armMat);
    sLR.scale.set(0.017, 1, 0.017);
    const sRd = new Y(_strutG, _rodMat);
    sRd.scale.set(0.012, 1, 0.012);
    const sTr = wc.isFront ? new Y(_strutG, _tieMat) : null;
    (sTr && sTr.scale.set(0.011, 1, 0.011),
      t.add(sUF, sUR, sLF, sLR, sRd),
      sTr && t.add(sTr));
    const bjU = new Y(_bjG, _jointMat),
      bjL = new Y(_bjG, _jointMat);
    t.add(bjU, bjL);
    const co = {
      wc,
      up,
      sg,
      bMat,
      blMat,
      tMat,
      iUF,
      iUR,
      iLF,
      iLR,
      iRd,
      iTr,
      oUL,
      oLL,
      oRL,
      oTL,
      sUF,
      sUR,
      sLF,
      sLR,
      sRd,
      sTr,
      bjU,
      bjL,
    };
    ((_corners[wc.key] = co),
      _wArr.push({
        spinGroup: sg,
        brakeMat: bMat,
        blurMat: blMat,
        treadMat: tMat,
      }));
  }
  const _pIn = new L(),
    _pOU = new L(),
    _pOL = new L(),
    _pOR = new L(),
    _pOT = new L();
  const _alignCorner = (c) => {
    const bq = _body.quaternion,
      bp = _body.position,
      uq = c.up.quaternion,
      up = c.up.position;
    (_pOU.copy(c.oUL).applyQuaternion(uq).add(up),
      _pOL.copy(c.oLL).applyQuaternion(uq).add(up),
      _pOR.copy(c.oRL).applyQuaternion(uq).add(up),
      c.bjU.position.copy(_pOU),
      c.bjL.position.copy(_pOL),
      _pIn.copy(c.iUF).applyQuaternion(bq).add(bp),
      _pAlignStrut(c.sUF, _pIn, _pOU),
      (c.sUF.scale.x = c.sUF.scale.z = 0.015),
      _pIn.copy(c.iUR).applyQuaternion(bq).add(bp),
      _pAlignStrut(c.sUR, _pIn, _pOU),
      (c.sUR.scale.x = c.sUR.scale.z = 0.015),
      _pIn.copy(c.iLF).applyQuaternion(bq).add(bp),
      _pAlignStrut(c.sLF, _pIn, _pOL),
      (c.sLF.scale.x = c.sLF.scale.z = 0.017),
      _pIn.copy(c.iLR).applyQuaternion(bq).add(bp),
      _pAlignStrut(c.sLR, _pIn, _pOL),
      (c.sLR.scale.x = c.sLR.scale.z = 0.017),
      _pIn.copy(c.iRd).applyQuaternion(bq).add(bp),
      _pAlignStrut(c.sRd, _pIn, _pOR),
      (c.sRd.scale.x = c.sRd.scale.z = 0.012),
      c.sTr &&
        (_pIn.copy(c.iTr).applyQuaternion(bq).add(bp),
        _pOT.copy(c.oTL).applyQuaternion(uq).add(up),
        _pAlignStrut(c.sTr, _pIn, _pOT),
        (c.sTr.scale.x = c.sTr.scale.z = 0.011)));
  };
  for (const ck of ["fl", "fr", "rl", "rr"]) _alignCorner(_corners[ck]);
  const _shProxy = new Y(
    new yt(1.85, 0.68, 4.85),
    new Jr({ colorWrite: !1, depthWrite: !1 }),
  );
  (_shProxy.position.set(0, 0.46, 0.12),
    (_shProxy.castShadow = !1),
    t.add(_shProxy));
  const _blobU = {
      uOp: { value: 0.84 },
      uBrk: { value: 0 },
      uSpk: { value: 0 },
    },
    _blobM = new Ln({
      transparent: !0,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      uniforms: _blobU,
      vertexShader:
        "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
      fragmentShader:
        "uniform float uOp;uniform float uBrk;uniform float uSpk;varying vec2 vUv;float _ov(vec2 p,vec2 c,vec2 r){vec2 q=(p-c)/r;return smoothstep(1.0,0.18,length(q));}void main(){vec2 d=(vUv-0.5)*2.0;float core=smoothstep(1.0,0.22,length(d*vec2(1.25,1.02)))*uOp*0.84;float tw=_ov(vUv,vec2(0.17,0.80),vec2(0.14,0.12))+_ov(vUv,vec2(0.83,0.80),vec2(0.14,0.12))+_ov(vUv,vec2(0.18,0.23),vec2(0.16,0.13))+_ov(vUv,vec2(0.82,0.23),vec2(0.16,0.13));float ao=clamp(core+tw*uOp*0.58,0.0,0.94);float rear=smoothstep(0.62,0.06,vUv.y)*smoothstep(0.95,0.25,abs(d.x));vec3 col=vec3(0.012,0.016,0.028);col+=vec3(0.75,0.08,0.04)*rear*uBrk*0.65;col+=vec3(0.95,0.62,0.14)*rear*uSpk*0.75;float a=clamp(ao+rear*(uBrk*0.22+uSpk*0.26),0.0,0.94);if(a<0.01)discard;gl_FragColor=vec4(col,a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}",
    }),
    _blob = new Y(new Je(2.6, 5.85), _blobM);
  ((_blob.rotation.x = -Math.PI * 0.5),
    _blob.position.set(0, 0.046, 0.12),
    t.add(_blob));
  const $t = Hv();
  t.add($t.points);
  let xe = 0,
    ze = Math.random() * 10,
    _bHeat = 0,
    _pitch = 0,
    _roll = 0,
    _dirt = 0;
  const _fl = _corners.fl,
    _fr = _corners.fr,
    _rl = _corners.rl,
    _rr = _corners.rr,
    Ue = (Tt, se, Me, wk, dSq = 0) => {
      const ce = Math.min(Math.max(se, 0), 0.05);
      ze += ce;
      const ge = Tt.wheelSpin;
      ((_fl.sg.rotation.x = ge),
        (_fr.sg.rotation.x = ge),
        (_rl.sg.rotation.x = ge),
        (_rr.sg.rotation.x = ge));
      const Fe = -Tt.steerAngle;
      ((_fl.up.rotation.y = Fe),
        (_fr.up.rotation.y = Fe),
        (Ct.rotation.z = Fe * 0.34),
        (_sw.rotation.z = -Fe * 1.4));
      const _far = !Tt.isPlayer && dSq > 3025,
        _spd = Math.max(0, Tt.speed);
      if (!_far) {
        const _brT =
          Tt.brake > 0.12 && _spd > 14
            ? Math.min(1, Tt.brake * (_spd / 52))
            : 0;
        _bHeat +=
          (_brT - _bHeat) * (1 - Math.exp(-ce * (_brT > _bHeat ? 8 : 1.8)));
        const _blO = _spd > 19 ? Math.min(0.55, (_spd - 19) / 42) : 0,
          _dT = Tt.surface === "gravel" ? 1 : 0;
        _dirt +=
          (_dT - _dirt) *
          (1 -
            Math.exp(
              -ce * (_dT ? (_spd > 3 ? 5 : 0.8) : 0.32 + (_spd / 75) * 0.55),
            ));
        for (let wi = 0; wi < 4; wi++)
          ((_wArr[wi].brakeMat.emissiveIntensity = _bHeat * 4.2),
            (_wArr[wi].blurMat.opacity = _blO),
            _wArr[wi].treadMat.color.copy(_cleanCol).lerp(_dirtyCol, _dirt));
        const _tPitch =
            Tt.brake * 0.028 -
            Tt.throttle *
              (Tt.ersActive ? 0.025 : 0.018) *
              (1 - Math.min(1, _spd / 85) * 0.45),
          _tRoll = Fe * Math.min(1, _spd / 55) * 0.085;
        ((_pitch += (_tPitch - _pitch) * (1 - Math.exp(-ce * 11))),
          (_roll += (_tRoll - _roll) * (1 - Math.exp(-ce * 10))),
          (_body.rotation.x = _pitch),
          (_body.rotation.z = _roll),
          (_body.position.y = -Math.abs(_pitch) * 0.12));
        (_alignCorner(_fl),
          _alignCorner(_fr),
          _alignCorner(_rl),
          _alignCorner(_rr));
        const _ef = Tt.exhaustFlash || 0;
        if (_ef > 0) {
          _flmG.visible = !0;
          const _fk = 0.65 + 0.35 * Math.sin(ze * 160);
          (_flmG.scale.set(_fk, _fk, 0.75 + _fk * 0.55),
            (_flmM.opacity = Math.min(1, _ef * 14) * _fk),
            (_flmInM.opacity = _flmM.opacity * 0.92));
        } else _flmG.visible = !1;
        const _humid = wk === "rain" || wk === "mist" || wk === "overcast",
          _vOp =
            _humid && _spd > 72.2
              ? Math.min(0.26, ((_spd - 72.2) / 18) * 0.26) *
                (0.85 + 0.15 * Math.sin(ze * 24))
              : 0;
        _vortM.opacity = _vOp;
        const _vVis = _vOp > 0.01;
        for (let vi = 0; vi < 2; vi++) _vorts[vi].visible = _vVis;
        _blobU.uBrk.value = _e.lerp(
          _blobU.uBrk.value,
          Tt.brake > 0.1 ? Math.min(1, Tt.brake * 1.1) : 0,
          1 - Math.exp(-ce * 14),
        );
        const _spkT = _spd > 66 && (Tt.onKerb || Tt.inEauRouge) && !Me ? 1 : 0;
        _blobU.uSpk.value = _e.lerp(
          _blobU.uSpk.value,
          _spkT,
          1 - Math.exp(-ce * 18),
        );
      } else {
        _flmG.visible = !1;
        for (let vi = 0; vi < 2; vi++) _vorts[vi].visible = !1;
      }
      const je = Tt.drsActive ? 1 : 0,
        _n = 1 - Math.exp(-ce * 12);
      ((xe += (je - xe) * _n),
        (k.rotation.x = -xe * 0.5),
        Tt.brake > 0.08
          ? ((p.emissiveIntensity = 3.4), p.color.setHex(16726056))
          : Me || Tt.ersHarvesting
            ? ((p.emissiveIntensity =
                Math.sin(ze * Math.PI * (Me ? 8 : 12)) > 0 ? 2.6 : 0.22),
              p.color.setHex(p.emissiveIntensity > 1 ? 16722458 : 5507080))
            : ((p.emissiveIntensity = 0.32), p.color.setHex(7015179)),
        $t.update(Tt, ce, Me, !Tt.isPlayer && dSq > 5625));
    },
    _setShadowMode = (sh) => {
      ((_shProxy.castShadow = sh), (_blobU.uOp.value = sh ? 0.48 : 0.84));
    };
  return {
    root: t,
    wheels: {
      fl: _fl.sg,
      fr: _fr.sg,
      rl: _rl.sg,
      rr: _rr.sg,
      flSteer: _fl.up,
      frSteer: _fr.up,
    },
    drsFlap: k,
    brakeLightMat: p,
    setShadowMode: _setShadowMode,
    updateVisuals: Ue,
  };
}
function Le(i, t, e) {
  return i < t ? t : i > e ? e : i;
}
