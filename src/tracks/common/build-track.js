// tracks/common/build-track.js
function gv(i, _gpPreset = "balanced") {
  const _td = i.def || _TRK.spa,
    _tx = _td.textures,
    _b0 = _getBn(i.id, "dry"),
    t = new Re();
  t.name = `${i.id}-track-group`;
  const e = _sharedTexLoader,
    n = nv(1, 1),
    s = new Yt({
      map: n,
      color: _b0.roadColor.clone(),
      vertexColors: !0,
      roughness: _b0.roadRoughness,
      metalness: _b0.roadMetalness,
    });
  ji(e, _tx.tarmac, s, 1, 1);
  const r = new Y(fv(i), s);
  ((r.name = "track-asphalt"), (r.receiveShadow = !0), t.add(r));
  const o = new Yt({
      color: 15856629,
      roughness: 0.72,
      metalness: 0.02,
      polygonOffset: !0,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
    }),
    a = new Y(Cc(i, -1), o),
    l = new Y(Cc(i, 1), o);
  ((a.receiveShadow = !0), (l.receiveShadow = !0), t.add(a, l));
  const c = i.sampleAtS(0),
    h = new Yt({
      map: cv(),
      transparent: !0,
      roughness: 0.65,
      metalness: 0.05,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -4,
    }),
    u = new Y(Oo(c, 0, c.width - 0.6, 3.2, 0.036), h);
  ((u.name = "start-finish-line"), (u.receiveShadow = !0), t.add(u));
  const _go = i.startLineOffsetM || 0;
  for (let _t = 0; _t < 8; _t++) {
    const _pm = new Yt({
        map: hv(_t + 1),
        transparent: !0,
        roughness: 0.75,
        metalness: 0.02,
        depthWrite: !1,
        polygonOffset: !0,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      }),
      Vt = _go - 10.5 - _t * 8,
      et = _t % 2 === 0 ? -2.8 : 2.8,
      rt = i.sampleAtS(Vt),
      b = new Y(Oo(rt, et, 2.6, 5.0, 0.026), _pm);
    ((b.receiveShadow = !0), t.add(b));
  }
  const g = new Yt({
    color: 55678,
    roughness: 0.55,
    metalness: 0.1,
    emissive: 19754,
    emissiveIntensity: 0.35,
    polygonOffset: !0,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -3,
  });
  for (const _t of i.drsZones) {
    const Vt = i.sampleAtS(_t.startS),
      et = new Y(Oo(Vt, 0, Vt.width - 1.2, 0.85, 0.035), g);
    t.add(et);
  }
  const v = new Yt({
    map: iv(),
    color: 16777215,
    vertexColors: !0,
    roughness: _b0.kerbRoughness,
    metalness: 0.05,
    polygonOffset: !0,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  ji(e, _tx.kerb, v, 1, 1);
  const m = new Y(Rc(i, -1), v),
    f = new Y(Rc(i, 1), v);
  ((m.receiveShadow = !0), (f.receiveShadow = !0), t.add(m, f));
  const x = new Yt({
    map: n,
    color: _b0.runoffColor.clone(),
    vertexColors: !0,
    roughness: _b0.runoffRoughness,
    metalness: 0.04,
  });
  ji(e, _tx.tarmac, x, 1, 1);
  const M = new Y(Pc(i, -1), x),
    _ = new Y(Pc(i, 1), x);
  ((M.receiveShadow = !0), (_.receiveShadow = !0), t.add(M, _));
  const C = new Yt({
    map: sv(1, 1),
    color: _b0.gravelColor.clone(),
    roughness: 0.96,
    metalness: 0,
    polygonOffset: !0,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  if (i.id !== "monaco") {
    ji(e, _tx.gravel, C, 1, 1);
    const P = new Y(Lc(i, -1), C),
      R = new Y(Lc(i, 1), C);
    ((P.receiveShadow = !0), (R.receiveShadow = !0), t.add(P, R));
  }
  const D = new Yt({
      map: av(),
      color: 13686494,
      roughness: 0.42,
      metalness: 0.65,
      side: sn,
    }),
    y = Dc(i, -1),
    S = Dc(i, 1),
    I = new Y(y.railGeo, D),
    X = new Y(S.railGeo, D);
  ((I.castShadow = !1),
    (X.castShadow = !1),
    (I.receiveShadow = !0),
    (X.receiveShadow = !0),
    t.add(I, X));
  const W = new yt(0.14, 1.15, 0.14),
    Z = new Yt({ color: 7305090, roughness: 0.55, metalness: 0.7 }),
    $ = y.postMatrices.concat(S.postMatrices),
    U = new ii(W, Z, $.length);
  U.name = "guardrail-posts";
  for (let _t = 0; _t < $.length; _t++) U.setMatrixAt(_t, $[_t]);
  ((U.instanceMatrix.needsUpdate = !0), t.add(U));
  const K = new Yt({
    map: lv(),
    color: 16777215,
    vertexColors: i.id === "monaco",
    roughness: _tx.wall ? 0.82 : 0.68,
    metalness: 0.06,
  });
  _tx.wall && ji(e, _tx.wall, K, 1, 1);
  const G = new Y(Ic(i, -1), K),
    ct = new Y(Ic(i, 1), K);
  ((G.castShadow = !1),
    (ct.castShadow = !1),
    (G.receiveShadow = !0),
    (ct.receiveShadow = !0),
    t.add(G, ct));
  if (i.id === "monaco") {
    const _tGrp = new Re();
    _tGrp.name = "MonacoTunnelLouisII";
    const _wM = new Yt({ color: "#52565e", roughness: 0.88, metalness: 0.08 }),
      _rM = new Yt({ color: "#262a32", roughness: 0.92, metalness: 0.05 }),
      _lM = new Yt({
        color: "#fff2d6",
        emissive: new Mt("#ffd588"),
        emissiveIntensity: 2.1,
        roughness: 0.3,
      });
    const _i0 = Math.floor(0.485 * i.samples.length),
      _i1 = Math.ceil(0.605 * i.samples.length),
      _step = 2;
    for (let _k = _i0; _k < _i1; _k += _step) {
      const _sA = i.samples[_k % i.samples.length],
        _sB = i.samples[(_k + _step) % i.samples.length],
        _len = _sA.pos.distanceTo(_sB.pos) + 0.45,
        _mid = _sA.pos.clone().lerp(_sB.pos, 0.5),
        _fw = _sB.pos.clone().sub(_sA.pos).normalize(),
        _up = new L(0, 1, 0),
        _rg = new L().crossVectors(_fw, _up).normalize(),
        _mx = new ye().makeBasis(_rg, _up, _fw.clone().negate());
      _mx.setPosition(_mid);
      const _hw = _sA.width * 0.5 + 3.0,
        _th = 6.1;
      const _ceil = new Y(new yt(_hw * 2 + 1.6, 0.9, _len), _rM);
      _ceil.position.set(0, _th, 0);
      _ceil.applyMatrix4(_mx);
      _tGrp.add(_ceil);
      const _lw2 = new Y(new yt(0.9, _th + 0.8, _len), _wM);
      _lw2.position.set(_hw + 0.35, _th * 0.5 - 0.2, 0);
      _lw2.applyMatrix4(_mx);
      _tGrp.add(_lw2);
      if ((_k - _i0) % 6 === 0) {
        const _pil = new Y(new yt(1.1, _th + 0.8, 2.2), _wM);
        _pil.position.set(-_hw - 0.35, _th * 0.5 - 0.2, 0);
        _pil.applyMatrix4(_mx);
        _tGrp.add(_pil);
      } else {
        const _low = new Y(new yt(0.8, 1.5, _len), _wM);
        _low.position.set(-_hw - 0.35, 0.75, 0);
        _low.applyMatrix4(_mx);
        _tGrp.add(_low);
      }
      for (const _lx of [-3.6, 3.6]) {
        const _lt = new Y(new yt(0.36, 0.16, _len), _lM);
        _lt.position.set(_lx, _th - 0.48, 0);
        _lt.applyMatrix4(_mx);
        _tGrp.add(_lt);
      }
      if ((_k - _i0) % 18 === 0) {
        const _jf = new Y(new hn(0.48, 0.48, 2.0, 8), _rM);
        _jf.rotation.x = Math.PI * 0.5;
        _jf.position.set(0, _th - 0.78, 0);
        _jf.applyMatrix4(_mx);
        _tGrp.add(_jf);
      }
    }
    _mergeStaticGroup(_tGrp, new Set());
    t.add(_tGrp);
  }
  if (i.id === "monaco") {
    const _fTex = Yn(
      64,
      64,
      (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(165,175,188,0.88)";
        ctx.lineWidth = 2;
        for (let k = -w; k < w * 2; k += 12) {
          ctx.beginPath();
          ctx.moveTo(k, 0);
          ctx.lineTo(k + h, h);
          ctx.moveTo(k + h, 0);
          ctx.lineTo(k, h);
          ctx.stroke();
        }
        ctx.fillStyle = "rgba(45,52,60,0.9)";
        ctx.fillRect(0, 0, w, 4);
        ctx.fillRect(0, h - 4, w, 4);
      },
      1,
      1,
      !0,
    );
    const _fMat = new Yt({
      map: _fTex,
      transparent: !0,
      alphaTest: 0.12,
      opacity: 0.72,
      side: sn,
      depthWrite: !1,
      roughness: 0.45,
      metalness: 0.72,
    });
    const _smp = i.samples,
      _sn = i.samples.length,
      _pMats = [];
    const _fPos = [],
      _fUv = [],
      _fIdx = [];
    let _fV = 0;
    const _mxPost = new He();
    const _isOpenFence = (u, sd) => {
      if (u >= 0.485 && u <= 0.605) return !0;
      if (sd === 1 && (u >= 0.842 || u <= 0.112)) return !0;
      if (sd === -1 && u >= 0.605 && u <= 0.845) return !0;
      if (sd === -1 && u >= 0.435 && u <= 0.485) return !0;
      return !1;
    };
    for (const _sd of [-1, 1]) {
      let _k = 0;
      while (_k < _sn) {
        if (_isOpenFence((_k + 0.5) / _sn, _sd)) {
          _k++;
          continue;
        }
        const _s0 = _k;
        while (_k < _sn && !_isOpenFence((_k + 0.5) / _sn, _sd)) _k++;
        const _cnt = _k - _s0;
        if (_cnt < 1) continue;
        const _vOff = _fV;
        for (let _m = 0; _m <= _cnt; _m++) {
          const _sp = _smp[(_s0 + _m) % _sn],
            _xo = Math.max(2.5, _sd < 0 ? _sp.runoffLeft : _sp.runoffRight),
            _lat = _sd * (_sp.width * 0.5 + _xo),
            _p0 = Ge(_sp, _lat, 1.18),
            _p1 = Ge(_sp, _lat, 4.78),
            _uu = ((_s0 + _m) * (i.length / _sn)) / 2.4;
          _fPos.push(_p0.x, _p0.y, _p0.z, _p1.x, _p1.y, _p1.z);
          _fUv.push(_uu, 0, _uu, 1);
          if (_m < _cnt && (_s0 + _m) % 2 === 0) {
            const _pm = Ge(_sp, _lat + _sd * 0.06, 2.98);
            _mxPost.position.copy(_pm);
            _mxPost.lookAt(_pm.clone().add(_sp.tangent));
            _mxPost.scale.set(1, 1, 1);
            _mxPost.updateMatrix();
            _pMats.push(_mxPost.matrix.clone());
          }
        }
        for (let _m = 0; _m < _cnt; _m++) {
          const a = _vOff + _m * 2,
            b = a + 1,
            c = a + 2,
            d = a + 3;
          _sd < 0 ? _fIdx.push(a, c, b, b, c, d) : _fIdx.push(a, b, c, b, d, c);
        }
        _fV += (_cnt + 1) * 2;
      }
    }
    const _fGeo = new Ee();
    _fGeo.setAttribute("position", new Qt(_fPos, 3));
    _fGeo.setAttribute("uv", new Qt(_fUv, 2));
    _fGeo.setIndex(_fIdx);
    _fGeo.computeVertexNormals();
    const _fMesh = new Y(_fGeo, _fMat);
    _fMesh.name = "monaco-catch-fence";
    _fMesh.castShadow = !1;
    _fMesh.receiveShadow = !1;
    t.add(_fMesh);
    const _pGeo = new yt(0.1, 3.65, 0.1),
      _pMat = new Yt({ color: 4212812, roughness: 0.5, metalness: 0.75 });
    const _pInst = new ii(_pGeo, _pMat, _pMats.length);
    _pInst.name = "monaco-fence-posts";
    _pInst.castShadow = !1;
    _pInst.receiveShadow = !1;
    for (let _pi = 0; _pi < _pMats.length; _pi++)
      _pInst.setMatrixAt(_pi, _pMats[_pi]);
    _pInst.instanceMatrix.needsUpdate = !0;
    t.add(_pInst);
    const _plN = 140,
      _plP = [],
      _plU = [],
      _plI = [],
      _lnP = [],
      _lnI = [];
    const _uStart = 0.842,
      _uEnd = 1.112;
    for (let _k = 0; _k <= _plN; _k++) {
      const _t = _k / _plN,
        _uw = _uStart + _t * (_uEnd - _uStart),
        _u = _uw >= 1 ? _uw - 1 : _uw,
        _sp = i.sampleAtS(_u * i.length);
      let _blend = 1;
      if (_uw < 0.945) _blend = Qi(0.842, 0.945, _uw);
      else if (_uw > 1.045) _blend = 1 - Qi(1.045, 1.112, _uw);
      const _hw = Math.max(
        0.02,
        2.4 *
          Math.min(1, Math.min((_uw - _uStart) / 0.022, (_uEnd - _uw) / 0.022)),
      );
      const _cOff =
        _sp.width * 0.5 +
        Math.max(0.8, _sp.runoffRight * 0.25) +
        _hw +
        0.35 +
        _blend * 4.6;
      const _pL = Ge(_sp, _cOff - _hw, 0.016),
        _pR = Ge(_sp, _cOff + _hw, 0.016);
      _plP.push(_pL.x, _pL.y, _pL.z, _pR.x, _pR.y, _pR.z);
      _plU.push(0, _t * 38, 1, _t * 38);
      const _lA = Ge(_sp, _cOff - _hw - 0.12, 0.024),
        _lB = Ge(_sp, _cOff - _hw + 0.12, 0.024);
      _lnP.push(_lA.x, _lA.y, _lA.z, _lB.x, _lB.y, _lB.z);
    }
    for (let _k = 0; _k < _plN; _k++) {
      const a = _k * 2;
      _plI.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      _lnI.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    const _plG = new Ee();
    _plG.setAttribute("position", new Qt(_plP, 3));
    _plG.setAttribute("uv", new Qt(_plU, 2));
    _plG.setIndex(_plI);
    _plG.computeVertexNormals();
    const _plM = new Yt({
      map: n,
      color: new Mt(0x3a3e46),
      roughness: 0.84,
      metalness: 0.06,
      polygonOffset: !0,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const _plMesh = new Y(_plG, _plM);
    _plMesh.name = "monaco-pit-lane";
    _plMesh.receiveShadow = !0;
    t.add(_plMesh);
    const _lnG = new Ee();
    _lnG.setAttribute("position", new Qt(_lnP, 3));
    _lnG.setIndex(_lnI);
    _lnG.computeVertexNormals();
    const _lnMesh = new Y(
      _lnG,
      new Yt({
        color: 0xf8fafc,
        roughness: 0.6,
        polygonOffset: !0,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -3,
      }),
    );
    _lnMesh.name = "monaco-pit-blend-line";
    t.add(_lnMesh);
  }
  const mt = new Yt({
    map: i.id === "monaco" ? ov(1, 1) : rv(1, 1),
    color: _b0.terrainColor.clone(),
    vertexColors: !0,
    roughness: 0.95,
    metalness: 0,
  });
  ji(
    e,
    i.id === "monaco"
      ? "./assets/tracks/monaco/textures/monaco_limestone.webp"
      : _tx.grass,
    mt,
    1,
    1,
  );
  const _swMt =
    i.id === "monaco"
      ? new Yt({
          map: n,
          color: new Mt(0xffffff),
          vertexColors: !0,
          roughness: 0.88,
          metalness: 0.04,
        })
      : mt;
  i.id === "monaco" &&
    ji(
      e,
      "./assets/tracks/monaco/textures/monaco_stone_wall.webp",
      _swMt,
      1,
      1,
    );
  const vt = new Y(Nc(i, -1), _swMt),
    Ct = new Y(Nc(i, 1), _swMt);
  ((vt.receiveShadow = !0), (Ct.receiveShadow = !0), t.add(vt, Ct));
  if (i.id === "monaco") {
    const _vp = [],
      _vu = [],
      _vi = [],
      _es = i.samples,
      _en = _es.length;
    let _vo = 0;
    for (const _sd of [-1, 1]) {
      for (let _h = 0; _h <= _en; _h++) {
        const _u = _es[_h % _en],
          _r = Math.max(2.5, _sd < 0 ? _u.runoffLeft : _u.runoffRight),
          _off = _sd * (_u.width * 0.5 + _r + 0.12),
          _top = Ge(_u, _off, -0.08),
          _bot = Ge(_u, _off, -Math.max(4.5, _u.pos.y - 1.0)),
          _tv = (_h / _en) * (i.length / 14);
        _vp.push(_top.x, _top.y, _top.z, _bot.x, _bot.y, _bot.z);
        _vu.push(_tv, 1, _tv, 0);
      }
      for (let _h = 0; _h < _en; _h++) {
        const _a = _vo + _h * 2;
        _sd < 0
          ? _vi.push(_a, _a + 1, _a + 2, _a + 1, _a + 3, _a + 2)
          : _vi.push(_a, _a + 2, _a + 1, _a + 1, _a + 2, _a + 3);
      }
      _vo += (_en + 1) * 2;
    }
    const _vg = new Ee();
    _vg.setAttribute("position", new Qt(_vp, 3));
    _vg.setAttribute("uv", new Qt(_vu, 2));
    _vg.setIndex(_vi);
    _vg.computeVertexNormals();
    const _vm = new Y(
      _vg,
      new Yt({
        map: n,
        color: new Mt(0x9e978b),
        roughness: 0.9,
        metalness: 0.03,
        side: sn,
      }),
    );
    _vm.name = "monaco-road-viaduct";
    _vm.castShadow = !1;
    _vm.receiveShadow = !0;
    ji(
      e,
      "./assets/tracks/monaco/textures/monaco_stone_wall.webp",
      _vm.material,
      1,
      1,
    );
    t.add(_vm);
  }
  const kt = new Yt({
    map: ov(1, 1),
    color: 11841446,
    roughness: 0.93,
    metalness: 0.04,
  });
  ji(e, _tx.rock, kt, 1, 1);
  const J = new Y(pv(i), kt);
  ((J.name = "eau-rouge-rock-cutting"), (J.receiveShadow = !0), t.add(J));
  const ft = new Y(mv(i), mt);
  ((ft.name = "ardennes-terrain"), (ft.receiveShadow = !0), t.add(ft));
  const _uCT = { value: 0 },
    _uCS = { value: 0.55 },
    _uWT = { value: 0 };
  if (_gpPreset !== "saver") {
    if (_gpPreset !== "saver") _hookCloudPuddle(s, _uCT, _uCS, _uWT, "spa-road-cp", !0);
    if (_gpPreset !== "saver") _hookCloudPuddle(mt, _uCT, _uCS, _uWT, "spa-terr-cp", !1);
  }
  const _stM = new Yt({
      map: _mkSpaStencilTex(_td.stencilText),
      transparent: !0,
      roughness: 0.72,
      metalness: 0.04,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -4,
    }),
    _trM = new Yt({
      map: _mkTricolorTex(_td.stencilColors),
      transparent: !0,
      roughness: 0.68,
      metalness: 0.04,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -4,
    }),
    _chM = new Yt({
      map: _mkDrsChevronTex(),
      color: 16777215,
      emissive: new Mt(65382),
      emissiveIntensity: 0.75,
      transparent: !0,
      roughness: 0.4,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -4,
    });
  const _s1 = i.sampleAtS(16),
    _stMesh = new Y(Oo(_s1, 0, _s1.width * 0.72, 3.4, 0.035), _stM);
  t.add(_stMesh);
  for (const _ts of i.id === "monaco"
    ? [-4.8]
    : [-4.8, i.length * (i.id === "bathurst" ? 0.448 : 0.22)]) {
    const _sp = i.sampleAtS(_ts);
    t.add(new Y(Oo(_sp, 0, _sp.width - 0.8, 1.5, 0.034), _trM));
  }
  if (i.id === "bathurst") {
    const _gSp = i.sampleAtS(i.length * 0.41),
      _grM = new Yt({
        map: _mkGrateTex(),
        roughness: 0.55,
        metalness: 0.65,
        polygonOffset: !0,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -4,
      });
    t.add(new Y(Oo(_gSp, -(_gSp.width * 0.5 - 0.65), 1.1, 1.6, 0.035), _grM));
  }
  for (const _dz of i.drsZones) {
    for (const _off of [-14, 6, 18]) {
      const _sp = i.sampleAtS(_dz.startS + _off);
      const _cm = new Y(Oo(_sp, 0, 5.2, 2.6, 0.035), _chM);
      t.add(_cm);
    }
  }
  const _SKN = 150,
    _skP = new Float32Array(_SKN * 12),
    _skC = new Float32Array(_SKN * 12),
    _skI = [];
  for (let _k = 0; _k < _SKN; _k++) {
    const _b = _k * 4;
    _skI.push(_b, _b + 1, _b + 2, _b + 1, _b + 3, _b + 2);
    for (let _j = 0; _j < 4; _j++) _skP[(_b + _j) * 3 + 1] = -999;
  }
  const _skG = new Ee();
  _skG.setAttribute("position", new qe(_skP, 3));
  _skG.setAttribute("color", new qe(_skC, 3));
  _skG.setIndex(_skI);
  const _skMesh = new Y(
    _skG,
    new Jr({
      vertexColors: !0,
      transparent: !0,
      opacity: 0.54,
      depthWrite: !1,
      polygonOffset: !0,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  ((_skMesh.frustumCulled = !1), t.add(_skMesh));
  let _skIdx = 0;
  const _stampSkid = (pos, rgt, fwd, up, len, shade) => {
    const _hw = 0.19,
      _hl = Math.max(0.35, Math.min(1.6, len * 0.58));
    for (let _side = -1; _side <= 1; _side += 2) {
      const _q = _skIdx;
      _skIdx = (_skIdx + 1) % _SKN;
      const _cx = pos.x + rgt.x * (_side * 0.78) - fwd.x * 1.25 + up.x * 0.036,
        _cy = pos.y + rgt.y * (_side * 0.78) - fwd.y * 1.25 + up.y * 0.036,
        _cz = pos.z + rgt.z * (_side * 0.78) - fwd.z * 1.25 + up.z * 0.036,
        _b = _q * 12;
      _skP[_b] = _cx - rgt.x * _hw - fwd.x * _hl;
      _skP[_b + 1] = _cy - rgt.y * _hw - fwd.y * _hl;
      _skP[_b + 2] = _cz - rgt.z * _hw - fwd.z * _hl;
      _skP[_b + 3] = _cx + rgt.x * _hw - fwd.x * _hl;
      _skP[_b + 4] = _cy + rgt.y * _hw - fwd.y * _hl;
      _skP[_b + 5] = _cz + rgt.z * _hw - fwd.z * _hl;
      _skP[_b + 6] = _cx - rgt.x * _hw + fwd.x * _hl;
      _skP[_b + 7] = _cy - rgt.y * _hw + fwd.y * _hl;
      _skP[_b + 8] = _cz - rgt.z * _hw + fwd.z * _hl;
      _skP[_b + 9] = _cx + rgt.x * _hw + fwd.x * _hl;
      _skP[_b + 10] = _cy + rgt.y * _hw + fwd.y * _hl;
      _skP[_b + 11] = _cz + rgt.z * _hw + fwd.z * _hl;
      for (let _j = 0; _j < 12; _j++) _skC[_b + _j] = shade;
    }
    _skG.attributes.position.needsUpdate = !0;
    _skG.attributes.color.needsUpdate = !0;
  };
  let xt = "dry",
    ut = -1;
  return {
    group: t,
    roadMaterial: s,
    stampSkid: _stampSkid,
    update: (_t) => {
      const Vt = ut < 0,
        et = Vt ? 1 : Math.min(0.1, Math.max(0, _t - ut));
      ut = _t;
      const rt = Vt ? 1 : 1 - Math.exp(-et * 3.5),
        b = _getBn(i.id, xt);
      _uCT.value = _t;
      _uCS.value = _e.lerp(
        _uCS.value,
        xt === "rain" || xt === "overcast"
          ? 0.22
          : xt === "golden"
            ? 0.62
            : 0.55,
        rt,
      );
      _uWT.value = _e.lerp(_uWT.value, xt === "rain" ? 1 : 0, rt);
      (s.color.lerp(b.roadColor, rt),
        (s.roughness = _e.lerp(s.roughness, b.roadRoughness, rt)),
        (s.metalness = _e.lerp(s.metalness, b.roadMetalness, rt)),
        (s.envMapIntensity = _e.lerp(
          s.envMapIntensity ?? 0.5,
          b.roadEnv ?? 0.5,
          rt,
        )),
        (v.roughness = _e.lerp(v.roughness, b.kerbRoughness, rt)),
        x.color.lerp(b.runoffColor, rt),
        (x.roughness = _e.lerp(x.roughness, b.runoffRoughness, rt)),
        C.color.lerp(b.gravelColor, rt),
        mt.color.lerp(b.terrainColor, rt));
    },
    setWeather: (_t) => {
      xt = _t;
    },
  };
}
