// tracks/environment.js
function Dv(i, t) {
  const _isB = t.id === "bathurst",
    _isM = t.id === "monaco",
    e = new Re();
  let _envMonPack = null,
    _monSeaMesh = null;
  const _terrGeo = (() => {
    let _f = null;
    i.traverse((o) => {
      if (!_f && o.isMesh && o.geometry && o.geometry.userData && o.geometry.userData.terrainGrid) _f = o.geometry;
    });
    return _f;
  })();
  const _gy = (x, z) => {
    const _tg = _terrGeo && !_isM ? _terrGeo.userData.terrainGrid : null;
    if (!_tg) return ko(x, z, r, _isB, _isM);
    const _pos = _terrGeo.getAttribute("position");
    const fx = ((x - _tg.c) / (_tg.h - _tg.c)) * _tg.p,
      fz = ((z - _tg.u) / (_tg.d - _tg.u)) * _tg.g;
    if (fx < 0 || fz < 0 || fx > _tg.p || fz > _tg.g) return ko(x, z, r, _isB, _isM);
    const i0 = Math.min(_tg.p - 1, Math.floor(fx)),
      j0 = Math.min(_tg.g - 1, Math.floor(fz)),
      tx = fx - i0,
      tz = fz - j0;
    const hAt = (a, b) => _pos.getY(b * _tg.v + a);
    return (
      (hAt(i0, j0) * (1 - tx) + hAt(i0 + 1, j0) * tx) * (1 - tz) +
      (hAt(i0, j0 + 1) * (1 - tx) + hAt(i0 + 1, j0 + 1) * tx) * tz
    );
  };
  const _cullSectors = Array.from({ length: 20 }, (_, si) => {
    const g = new Re();
    g.name = `Sector_${si}`;
    return g;
  });
  for (let _si = 0; _si < 20; _si++) e.add(_cullSectors[_si]);
  ((e.name = _isB
    ? "BathurstEnvironment"
    : _isM
      ? "MonacoEnvironment"
      : "SpaEnvironment"),
    i.add(e));
  const n = Ss(_isB ? 193804 : _isM ? 192904 : 192107),
    s = new xv(t),
    r = Mv(t),
    o = [],
    a = [],
    l = (T, B, q, O = 0) => {
      const F = T.elements,
        H = {
          cx: F[12],
          cz: F[14],
          hx: B + O,
          hz: q + O,
          xx: F[0],
          xz: F[2],
          zx: F[8],
          zz: F[10],
        };
      return (a.push(H), H);
    },
    c = { value: 0 },
    h = { value: 1 },
    u = { value: 0.25 };
  let d = _getBo(t.id, "dry");
  const p = d.sunDir.clone(),
    g = Pv(d, t.skyRadius || 880);
  e.add(g.mesh);
  const v = new el(d.fogColor.getHex(), d.fogDensity);
  ((i.fog = v), (i.background = d.horizon.clone()));
  const m = new hf(d.sunColor.getHex(), d.sunIntensity);
  ((m.castShadow = !1), m.shadow.mapSize.set(512, 512));
  const f = 42;
  ((m.shadow.camera.left = -f),
    (m.shadow.camera.right = f),
    (m.shadow.camera.top = f),
    (m.shadow.camera.bottom = -f),
    (m.shadow.camera.near = 10),
    (m.shadow.camera.far = 220),
    (m.shadow.bias = -5e-4),
    (m.shadow.normalBias = 0.04),
    m.position.copy(p).multiplyScalar(120),
    e.add(m),
    e.add(m.target));
  const x = new af(d.hemiSky.getHex(), d.hemiGround.getHex(), d.hemiIntensity);
  e.add(x);
  const M = new uf(d.ambientColor.getHex(), d.ambientIntensity);
  e.add(M);
  const _ = Lv(2500);
  e.add(_.lines);
  const C = yv(),
    P = Ev(),
    R = wv(),
    D = Uc(1),
    y = Uc(2),
    S = bv(),
    I = Tv(),
    X = Av(),
    W = new Yt({ color: "#9a9d9e", roughness: 0.9, metalness: 0.04 }),
    Z = new Yt({ color: "#454a50", roughness: 0.88, metalness: 0.05 }),
    $ = new Yt({ color: "#585c60", roughness: 0.95, metalness: 0.02 }),
    U = new Yt({ color: "#1c2128", roughness: 0.48, metalness: 0.72 }),
    K = new Yt({ color: "#cfd4da", roughness: 0.52, metalness: 0.32 }),
    G = new Yt({ color: "#2b313a", roughness: 0.78, metalness: 0.3 }),
    ct = new Yt({
      color: "#203c52",
      roughness: 0.14,
      metalness: 0.85,
      envMapIntensity: 1.2,
    }),
    mt = new Yt({ color: "#d62822", roughness: 0.45, metalness: 0.25 }),
    vt = new Yt({ color: "#f2c12e", roughness: 0.45, metalness: 0.35 }),
    Ct = new Yt({ color: "#5b636d", roughness: 0.86, metalness: 0.08 }),
    kt = new Yt({ color: "#282d34", roughness: 0.75, metalness: 0.1 }),
    J = new Yt({ color: "#141920", roughness: 0.9, metalness: 0.08 }),
    ft = new Yt({ map: S, roughness: 0.5, metalness: 0.15 }),
    xt = new Yt({ map: I, roughness: 0.45, metalness: 0.1 }),
    ut = new Yt({ map: X, roughness: 0.55, metalness: 0.08 }),
    Lt = new Yt({
      color: "#ffffff",
      emissive: new Mt("#fff1d2"),
      emissiveIntensity: 0.25,
      roughness: 0.2,
    }),
    _flHaloM = new Jr({
      map: _mkRadialGlowTex("rgba(255,244,210,0.85)", "rgba(255,210,140,0.28)"),
      transparent: !0,
      opacity: 0.22,
      blending: dl,
      depthWrite: !1,
      side: sn,
    }),
    _flHalos = [],
    _uHillHor = { value: d.horizon.clone() },
    _archLedM = new Yt({
      color: "#261012",
      emissive: new Mt("#ff3b30"),
      emissiveIntensity: 0.15,
      roughness: 0.25,
    }),
    _seaU = {
      uTime: { value: 0 },
      uSunDir: { value: p.clone() },
      uSunCol: { value: d.sunColor.clone() },
      uHor: { value: d.horizon.clone() },
    },
    _yachtsGrp = new Re(),
    Rt = [],
    _t = [],
    Vt = [],
    et = [],
    rt = (T, B, q, O, F, H) => {
      const ht = Math.max(1, Math.round(F / 11.5)),
        nt = F / ht,
        zt = B - F * 0.5 + nt * 0.5;
      for (let qt = 0; qt < ht; qt++) {
        const Xt = new ye();
        (Xt.makeRotationX(-0.05),
          Xt.scale(new L(nt * 1.03, H, 1)),
          Xt.setPosition(zt + qt * nt, q, O));
        const bt = T.clone().multiply(Xt),
          ee = 0.88 + n() * 0.2,
          ie = new Mt(ee, ee * (0.97 + n() * 0.06), ee * (0.96 + n() * 0.08));
        (qt + Math.floor(q)) % 2 === 0
          ? (Rt.push(bt), Vt.push(ie))
          : (_t.push(bt), et.push(ie));
      }
    },
    _eEnv = (() => {
      const _mkEnvCanv = (w, h, fn) => {
        const c = document.createElement("canvas");
        ((c.width = w), (c.height = h));
        const x = c.getContext("2d");
        return (fn(x, w, h), c);
      };
      const _mkRepTex = (c, rx, ry) => {
        const tx = new Ye(c);
        return (
          (tx.wrapS = mn),
          (tx.wrapT = mn),
          tx.repeat.set(rx, ry),
          (tx.colorSpace = Oe),
          tx
        );
      };
      const _eConcTex = _mkRepTex(
        _mkEnvCanv(256, 256, (x, w, h) => {
          ((x.fillStyle = "#5f6670"), x.fillRect(0, 0, w, h));
          for (let i = 0; i < 900; i++) {
            const v = 88 + ((i * 29) % 34);
            ((x.fillStyle = `rgba(${v},${v + 2},${v + 5},0.16)`),
              x.fillRect((i * 73) % w, (i * 41) % h, 3, 3));
          }
          ((x.strokeStyle = "rgba(20,24,30,0.28)"), (x.lineWidth = 2));
          for (let p = 0; p < w; p += 64)
            (x.beginPath(), x.moveTo(p, 0), x.lineTo(p, h), x.stroke());
          for (let q = 0; q < h; q += 64)
            (x.beginPath(), x.moveTo(0, q), x.lineTo(w, q), x.stroke());
        }),
        8,
        2,
      );
      const _eRoofTex = _mkRepTex(
        _mkEnvCanv(256, 128, (x, w, h) => {
          ((x.fillStyle = "#2a313c"), x.fillRect(0, 0, w, h));
          for (let p = 0; p < w; p += 16)
            ((x.fillStyle = "#3a4352"),
              x.fillRect(p, 0, 6, h),
              (x.fillStyle = "#1a2029"),
              x.fillRect(p + 12, 0, 4, h));
        }),
        14,
        2,
      );
      const _eSponTex = _mkRepTex(
        _mkEnvCanv(512, 64, (x, w, h) => {
          ((x.fillStyle = "#111722"),
            x.fillRect(0, 0, w, h),
            (x.fillStyle = "#c91f28"),
            x.fillRect(0, 0, w, 8),
            (x.fillStyle = "#f2c12e"),
            x.fillRect(0, h - 6, w, 6),
            (x.font = "900 28px sans-serif"),
            (x.textAlign = "center"),
            (x.textBaseline = "middle"),
            (x.fillStyle = "#f4f7fb"),
            x.fillText(
              "CRESTLINE GP  ·  VELOCE  ·  KRONO  ·  APEX",
              w * 0.5,
              h * 0.52,
            ));
        }),
        3.2,
        1,
      );
      const _eCrowdTex = _mkRepTex(
        _mkEnvCanv(512, 64, (x, w, h) => {
          x.clearRect(0, 0, w, h);
          const cols = [
            "#d61f26",
            "#1e78ff",
            "#f2c12e",
            "#e2e8f0",
            "#00a878",
            "#ff7800",
            "#94a3b8",
            "#ef4444",
          ];
          for (let i = 0; i < 64; i++) {
            const px = i * 8 + 2,
              ph = 22 + ((i * 13) % 22),
              c = cols[(i * 7) % cols.length];
            ((x.fillStyle = c),
              x.fillRect(px, h - ph, 6, ph),
              (x.fillStyle = "#e2c2a2"),
              x.beginPath(),
              x.arc(px + 3, h - ph - 5, 3.2, 0, Math.PI * 2),
              x.fill());
          }
        }),
        16,
        1,
      );
      const _eGrateTex = _mkRepTex(
        _mkEnvCanv(128, 128, (x, w, h) => {
          ((x.fillStyle = "#1e242e"),
            x.fillRect(0, 0, w, h),
            (x.fillStyle = "#0b0e14"));
          for (let i = 8; i < w; i += 16)
            for (let j = 8; j < h; j += 16) x.fillRect(i - 4, j - 4, 8, 8);
        }),
        3,
        1.5,
      );
      const _eStrutUp = new L(0, 1, 0),
        _eStrutDir = new L(),
        _eStrutMid = new L();
      const _eMkStrut = (pA, pB, r, m, seg = 6) => {
        _eStrutDir.subVectors(pB, pA);
        const ln = _eStrutDir.length();
        if (ln < 0.001) return null;
        const g = new hn(r, r, ln, seg),
          ms = new Y(g, m);
        return (
          _eStrutMid.addVectors(pA, pB).multiplyScalar(0.5),
          ms.position.copy(_eStrutMid),
          ms.quaternion.setFromUnitVectors(_eStrutUp, _eStrutDir.normalize()),
          ms
        );
      };
      const _eSteelMat = new Yt({
        color: "#2e3542",
        roughness: 0.42,
        metalness: 0.78,
      });
      const _eSteelLightMat = new Yt({
        color: "#525c6e",
        roughness: 0.36,
        metalness: 0.82,
      });
      const _eConcMat = new Yt({
        map: _eConcTex,
        color: "#d2d7de",
        roughness: 0.88,
        metalness: 0.06,
      });
      const _eRoofMat = new Yt({
        map: _eRoofTex,
        color: "#cfd6e0",
        roughness: 0.45,
        metalness: 0.68,
        side: sn,
      });
      const _eDarkBackMat = new Yt({
        color: "#151a22",
        roughness: 0.85,
        metalness: 0.18,
      });
      const _eGlassMat = new Yt({
        color: "#1c3148",
        roughness: 0.08,
        metalness: 0.55,
        transparent: !0,
        opacity: 0.62,
      });
      _hookCarClearcoat(_eGlassMat, "env-glass-cc");
      const _eWarmIntMat = new Yt({
        color: "#3b2d1b",
        emissive: new Mt("#ffcf87"),
        emissiveIntensity: 1.1,
        roughness: 0.5,
      });
      const _eLedStripMat = new Yt({
        color: "#ffffff",
        emissive: new Mt("#dceeff"),
        emissiveIntensity: 1.35,
        roughness: 0.2,
      });
      const _eSponMat = new Yt({
        map: _eSponTex,
        roughness: 0.45,
        metalness: 0.18,
      });
      const _eCrowdMat = new Yt({
        map: _eCrowdTex,
        alphaTest: 0.45,
        side: sn,
        roughness: 0.88,
      });
      const _eSeatMat = new Yt({
        color: "#ffffff",
        roughness: 0.62,
        metalness: 0.08,
      });
      const _eRedAccentMat = new Yt({
        color: "#c91f28",
        roughness: 0.38,
        metalness: 0.35,
      });
      const _eShutterMat = new Yt({
        color: "#1f2633",
        roughness: 0.48,
        metalness: 0.62,
      });
      const _eMonGlowMat = new Jr({ color: "#38bdf8" });
      const _eBayLightMat = new Yt({
        color: "#f8fbff",
        emissive: new Mt("#dbeafe"),
        emissiveIntensity: 0.95,
        roughness: 0.2,
      });
      const _eHvacMat = new Yt({
        color: "#464e5c",
        roughness: 0.55,
        metalness: 0.55,
      });
      const _eGrateMat = new Yt({
        map: _eGrateTex,
        roughness: 0.5,
        metalness: 0.75,
      });
      const _eBeaconMat = new Jr({ color: "#ff2222" });
      const _eFlBeamU = {
        uOp: { value: 0.06 },
        uCol: { value: new Mt("#fff4dc") },
      };
      const _eFlBeamMat = new Ln({
        transparent: !0,
        depthWrite: !1,
        blending: dl,
        side: sn,
        uniforms: _eFlBeamU,
        vertexShader:
          "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
        fragmentShader:
          "uniform float uOp;uniform vec3 uCol;varying vec2 vUv;void main(){float f=pow(1.0-vUv.y,1.8)*smoothstep(0.0,0.22,vUv.y);float a=f*uOp;if(a<0.004)discard;gl_FragColor=vec4(uCol,a);}",
      });
      const _eMkPitHdr = (num, name, acc) => {
        const c = _mkEnvCanv(256, 64, (x, w, h) => {
            ((x.fillStyle = "#11161f"),
              x.fillRect(0, 0, w, h),
              (x.fillStyle = acc),
              x.fillRect(0, 0, 10, h),
              x.fillRect(0, h - 5, w, 5),
              (x.font = "900 30px sans-serif"),
              (x.fillStyle = "#f4f7fb"),
              (x.textAlign = "left"),
              (x.textBaseline = "middle"),
              x.fillText(String(num).padStart(2, "0"), 18, h * 0.5),
              (x.font = "800 18px sans-serif"),
              (x.fillStyle = "#e2e8f0"),
              x.fillText(name, 64, h * 0.5));
          }),
          tx = new Ye(c);
        return (
          (tx.colorSpace = Oe),
          new Yt({
            map: tx,
            emissive: new Mt("#222834"),
            emissiveIntensity: 0.35,
            roughness: 0.38,
            metalness: 0.25,
          })
        );
      };
      const _eBayTeams = [
        ["ARDENNES", "#d61f26"],
        ["PAPAYA", "#ff7800"],
        ["SILVER", "#00d2be"],
        ["COBALT", "#1e40af"],
        ["EMERALD", "#00a878"],
        ["ALPINE", "#1280ff"],
        ["SOLAR", "#f2b705"],
        ["CARBON", "#38f8a8"],
        ["FIA TECH", "#94a3b8"],
        ["MEDICAL", "#ef4444"],
      ];
      return {
        _eConcMat,
        _eRoofMat,
        _eDarkBackMat,
        _eGlassMat,
        _eWarmIntMat,
        _eLedStripMat,
        _eSponMat,
        _eCrowdMat,
        _eSeatMat,
        _eRedAccentMat,
        _eShutterMat,
        _eMonGlowMat,
        _eBayLightMat,
        _eHvacMat,
        _eGrateMat,
        _eSteelMat,
        _eSteelLightMat,
        _eBeaconMat,
        _eFlBeamU,
        _eFlBeamMat,
        _eMkStrut,
        _eMkPitHdr,
        _eBayTeams,
      };
    })(),
    b = (T) => {
      const B = t.sampleAtS(T.s),
        q = T.tiers * T.tierDepth + 3.2,
        F =
          B.width * 0.5 +
          Math.max(B.runoffLeft, B.runoffRight) +
          T.extraOffset +
          q * 0.5,
        H = B.pos.y + (T.baseElevLift ?? 0.4),
        Q = ti(B, T.side, F, H),
        ht = {
          cx: Q.elements[12],
          cz: Q.elements[14],
          hx: T.length * 0.5 + 1.5,
          hz: q * 0.5 + 1.5,
          xx: Q.elements[0],
          xz: Q.elements[2],
          zx: Q.elements[8],
          zz: Q.elements[10],
        };
      if (!s.isRectClearOfTrack(ht, T.s, T.length * 0.58 + 18, 1.5)) {
        const Zt = ti(B, T.side, F + 8, H + 1.4);
        Q.copy(Zt);
      }
      const nt = new Re();
      ((nt.name = T.name),
        nt.applyMatrix4(Q),
        e.add(nt),
        l(Q, T.length * 0.5, q * 0.5, 4.5));
      const gs = new Re(),
        sx = T.length / 140,
        sz = q / 22.9;
      (gs.scale.set(sx, 1, sz), gs.position.set(0, 0, 19.8 * sz), nt.add(gs));
      const plinth = new Y(new yt(140, 18, 22.9), $);
      (plinth.position.set(0, -9, -21.45),
        (plinth.receiveShadow = !0),
        gs.add(plinth));
      const wall = new Y(new yt(140, 2.2, 0.8), _eEnv._eConcMat);
      (wall.position.set(0, 1.1, -11.5), gs.add(wall));
      const spon = new Y(new Je(138, 1.6), _eEnv._eSponMat);
      (spon.position.set(0, 1.15, -11.06), gs.add(spon));
      const bal = new Y(new yt(140, 1.05, 0.12), _eEnv._eGlassMat);
      (bal.position.set(0, 2.7, -11.2), gs.add(bal));
      const rail = new Y(new yt(140, 0.14, 0.16), _eEnv._eSteelLightMat);
      (rail.position.set(0, 3.26, -11.2), gs.add(rail));
      const nT = 8,
        seatCols = [
          new Mt("#c91f28"),
          new Mt("#1e40af"),
          new Mt("#f2c12e"),
          new Mt("#d2d7de"),
          new Mt("#0f766e"),
        ],
        sGeo = new yt(0.52, 0.42, 0.48),
        sRows = 8,
        sPerRow = 76,
        sTot = sRows * sPerRow,
        sInst = new ii(sGeo, _eEnv._eSeatMat, sTot),
        dm = new Re(),
        crGrp = new Re();
      let sIdx = 0;
      for (let r = 0; r < nT; r++) {
        const ry = 2.2 + r * 1.02,
          rz = -12.6 - r * 1.82;
        const ris = new Y(
          new yt(140, 1.04, 1.92),
          r % 2 === 0 ? _eEnv._eConcMat : Ct,
        );
        (ris.position.set(0, ry + 0.52, rz - 0.92), gs.add(ris));
        const nos = new Y(new yt(140, 0.08, 0.18), _eEnv._eRedAccentMat);
        (nos.position.set(0, ry + 1.04, rz + 0.02), gs.add(nos));
        const cr = new Y(new Je(136, 1.35), _eEnv._eCrowdMat);
        (cr.position.set(0, ry + 1.65, rz - 0.82), crGrp.add(cr));
        for (let k = 0; k < sPerRow; k++) {
          const px = -66.5 + (k / (sPerRow - 1)) * 133;
          (dm.position.set(px, ry + 1.22, rz - 0.78),
            dm.rotation.set(0, 0, 0),
            dm.scale.set(1, 1, 1),
            dm.updateMatrix(),
            sInst.setMatrixAt(sIdx, dm.matrix),
            sInst.setColorAt(
              sIdx,
              seatCols[Math.floor(k / 16) % seatCols.length],
            ),
            sIdx++);
        }
      }
      ((sInst.instanceMatrix.needsUpdate = !0),
        sInst.instanceColor && (sInst.instanceColor.needsUpdate = !0),
        gs.add(sInst),
        gs.add(crGrp));
      const topY = 2.2 + nT * 1.02;
      const rearW = new Y(
        new yt(140, topY + (T.vipSuites ? 5.8 : 2.8), 0.8),
        _eEnv._eDarkBackMat,
      );
      (rearW.position.set(0, (topY + (T.vipSuites ? 5.8 : 2.8)) * 0.5, -30.55),
        gs.add(rearW));
      for (const sd of [-1, 1]) {
        const sw = new Y(new yt(0.9, topY + 2.4, 19.4), _eEnv._eDarkBackMat);
        (sw.position.set(sd * 69.55, (topY + 2.4) * 0.5, -21.2), gs.add(sw));
      }
      if (T.vipSuites) {
        const vy = topY + 0.1,
          vh = 4.2,
          vz = -27.2;
        const vipB = new Y(new yt(138, vh, 5.8), _eEnv._eWarmIntMat);
        (vipB.position.set(0, vy + vh * 0.5, vz - 0.4), gs.add(vipB));
        const vipG = new Y(new yt(138, vh, 0.18), _eEnv._eGlassMat);
        (vipG.position.set(0, vy + vh * 0.5, vz + 2.5), gs.add(vipG));
        for (let m = 0; m <= 20; m++) {
          const mx = -69 + m * 6.9,
            mu = new Y(new yt(0.28, vh + 0.2, 0.35), _eEnv._eSteelLightMat);
          (mu.position.set(mx, vy + vh * 0.5, vz + 2.55), gs.add(mu));
        }
      }
      if (T.covered) {
        const ry = topY + (T.vipSuites ? 5.8 : 3.4);
        const rf = new Y(new yt(143, 0.36, 22.4), _eEnv._eRoofMat);
        (rf.position.set(0, ry, -20.1), (rf.rotation.x = -0.085), gs.add(rf));
        const fs = new Y(new yt(143, 0.95, 0.36), _eEnv._eRedAccentMat);
        (fs.position.set(0, ry + 0.95, -9.1), gs.add(fs));
        const ld = new Y(new yt(142.8, 0.2, 0.38), _eEnv._eLedStripMat);
        (ld.position.set(0, ry + 0.52, -9.05), gs.add(ld));
        for (let tI = 0; tI <= 10; tI++) {
          const tx = -66 + tI * 13.2;
          const col = new Y(new yt(0.52, ry + 1.6, 0.58), _eEnv._eSteelMat);
          (col.position.set(tx, (ry + 1.6) * 0.5, -30.1), gs.add(col));
          const pA = new L(tx, ry + 0.45, -30.1),
            pB = new L(tx, ry + 1.15, -9.3),
            pC = new L(tx, ry - 0.7, -26.5),
            pD = new L(tx, ry - 0.1, -12.5);
          const bm1 = _eEnv._eMkStrut(pA, pB, 0.16, _eEnv._eSteelLightMat, 6),
            bm2 = _eEnv._eMkStrut(pC, pD, 0.12, _eEnv._eSteelLightMat, 6),
            tb = _eEnv._eMkStrut(
              new L(tx, 0, -35.8),
              pA,
              0.14,
              _eEnv._eSteelMat,
              6,
            );
          (bm1 && gs.add(bm1), bm2 && gs.add(bm2), tb && gs.add(tb));
        }
      }
      const keepGS = new Set([sInst, crGrp]);
      _mergeStaticGroup(gs, keepGS);
    },
    wt = (T) => {
      const B = t.sampleAtS(T),
        q = 1,
        O = 112,
        F = 15,
        Q = B.width * 0.5 + B.runoffRight + 8.5 + F * 0.5,
        ht = ti(B, q, Q, B.pos.y),
        nt = new Re();
      ((nt.name = "PitGarages"),
        nt.applyMatrix4(ht),
        e.add(nt),
        l(ht, O * 0.5, F * 0.5 + 4.5, 4));
      const pit = new Re();
      ((pit.rotation.y = Math.PI),
        pit.scale.set(O / 126, 1, 1),
        pit.position.set(0, 0, 18.2),
        nt.add(pit));
      const pl = new Y(new yt(134, 16, 24), $);
      (pl.position.set(0, -8, 22.5), (pl.receiveShadow = !0), pit.add(pl));
      const apr = new Y(
        new yt(140, 0.14, 14),
        new Yt({ color: "#282d36", roughness: 0.85, metalness: 0.05 }),
      );
      (apr.position.set(0, 0.07, 13.2), (apr.receiveShadow = !0), pit.add(apr));
      const pw = new Y(new yt(138, 1.35, 0.55), _eEnv._eConcMat);
      (pw.position.set(0, 0.67, 7), pit.add(pw));
      const pfg = new Y(new yt(138, 1.6, 0.08), _eEnv._eGlassMat);
      (pfg.position.set(0, 2.1, 7), pit.add(pfg));
      for (let p = 0; p < 11; p++) {
        const fp = new Y(new yt(0.16, 2.8, 0.16), _eEnv._eSteelLightMat);
        (fp.position.set(-65 + p * 13, 1.5, 7), pit.add(fp));
      }
      for (const tx of [-46, -23, 0, 23, 46]) {
        const st = new Y(new yt(3.2, 2.2, 1.6), _eEnv._eSteelMat);
        (st.position.set(tx, 1.2, 8.2), pit.add(st));
        const sc = new Y(new yt(2.7, 0.9, 0.12), _eEnv._eMonGlowMat);
        (sc.position.set(tx, 1.55, 9.02), pit.add(sc));
      }
      const bk = new Y(new yt(126, 5.2, 1.2), _eEnv._eDarkBackMat);
      (bk.position.set(0, 2.6, 30.3), pit.add(bk));
      const keepPit = new Set(),
        bayW = 12.6;
      for (let bI = 0; bI < 10; bI++) {
        const bx = -63 + (bI + 0.5) * bayW;
        const pr = new Y(new yt(0.7, 5.2, 11.2), _eEnv._eConcMat);
        (pr.position.set(-63 + bI * bayW, 2.6, 25.3), pit.add(pr));
        const sh = new Y(new yt(bayW - 1.1, 2.9, 0.22), _eEnv._eShutterMat);
        (sh.position.set(bx, 3.6, 19.9), pit.add(sh));
        const bl = new Y(new yt(bayW - 2.4, 0.18, 2.2), _eEnv._eBayLightMat);
        (bl.position.set(bx, 4.85, 23.5), pit.add(bl));
        const [tn, ta] = _eEnv._eBayTeams[bI % _eEnv._eBayTeams.length],
          hd = new Y(new Je(bayW - 0.9, 1.8), _eEnv._eMkPitHdr(bI + 1, tn, ta));
        (hd.position.set(bx, 5.9, 19.52),
          (hd.rotation.y = Math.PI),
          pit.add(hd),
          keepPit.add(hd));
      }
      const endP = new Y(new yt(0.7, 5.2, 11.2), _eEnv._eConcMat);
      (endP.position.set(63, 2.6, 25.3), pit.add(endP));
      const cpy = new Y(new yt(129, 0.42, 10.5), _eEnv._eRoofMat);
      (cpy.position.set(0, 5.2, 17.2), pit.add(cpy));
      const pLed = new Y(new yt(128.6, 0.22, 0.28), _eEnv._eLedStripMat);
      (pLed.position.set(0, 5.12, 12.05), pit.add(pLed));
      const pDeck = new Y(new yt(128, 0.5, 12.5), _eEnv._eConcMat);
      (pDeck.position.set(0, 5.4, 24.8), pit.add(pDeck));
      const pWarm = new Y(new yt(124, 3.8, 6.2), _eEnv._eWarmIntMat);
      (pWarm.position.set(0, 7.55, 26.6), pit.add(pWarm));
      const pGls = new Y(new yt(125, 3.8, 0.18), _eEnv._eGlassMat);
      (pGls.position.set(0, 7.55, 19.6), pit.add(pGls));
      for (let m = 0; m <= 16; m++) {
        const mu = new Y(new yt(0.24, 4, 0.3), _eEnv._eSteelLightMat);
        (mu.position.set(-62 + m * 7.75, 7.55, 19.55), pit.add(mu));
      }
      const pRf = new Y(new yt(129, 0.55, 13.6), _eEnv._eSteelMat);
      (pRf.position.set(0, 9.65, 24.5), pit.add(pRf));
      for (let h = 0; h < 5; h++) {
        const hv = new Y(new yt(4.4, 1.35, 2.6), _eEnv._eHvacMat);
        (hv.position.set(-48 + h * 24, 10.6, 25.5), pit.add(hv));
      }
      _mergeStaticGroup(pit, keepPit);
    },
    lt = (T) => {
      const B = t.sampleAtS(T),
        q = B.width * 0.5 + B.runoffRight + (_isM ? 19.5 : 14),
        O = ti(B, 1, q, B.pos.y),
        F = new Re();
      ((F.name = "TimingTower"),
        F.applyMatrix4(O),
        e.add(F),
        l(O, 5.5, 5.5, 4));
      const H = new Y(new yt(9.6, 16, 9.6), $);
      (H.position.set(0, -8 + 0.1, 0), F.add(H));
      const Q = new Y(new yt(5.6, 26, 5.6), U);
      (Q.position.set(0, 13, 0), (Q.castShadow = !1), F.add(Q));
      const ht = 6;
      for (let Ot = 0; Ot < ht; Ot++) {
        const bt = 4.2 + Ot * 3.8,
          ee = Ot === ht - 1 ? 8.2 : 6.9,
          ie = new Y(new yt(ee, 2.45, ee), ct);
        (ie.position.set(0, bt, 0), F.add(ie));
        const Te = new Y(new yt(ee + 0.45, 0.42, ee + 0.45), K);
        (Te.position.set(0, bt - 1.38, 0), (Te.castShadow = !1), F.add(Te));
      }
      const nt = new Y(new yt(9, 0.65, 9), U);
      (nt.position.set(0, 26.2, 0), F.add(nt));
      const zt = new Y(new yt(9.1, 0.35, 9.1), mt);
      (zt.position.set(0, 26.7, 0), F.add(zt));
      const qt = new Y(new hn(0.14, 0.32, 9.5, 8), K);
      (qt.position.set(0, 31.2, 0), F.add(qt));
      const Xt = new Y(new bi(0.32, 8, 8), new Jr({ color: "#ff3b30" }));
      (Xt.position.set(0, 36.1, 0), F.add(Xt));
    },
    Et = [],
    dt = [],
    Gt = (T) => {
      const B = t.sampleAtS(T),
        q = Lr(B, B.pos.y),
        O = new Re();
      ((O.name = "StartFinishGantry"), O.applyMatrix4(q), e.add(O));
      const F = B.width * 0.5 + 4.8,
        H = 8.4;
      for (const bt of [-1, 1]) {
        const ee = new Y(new yt(1.4, H + 10, 1.8), U);
        (ee.position.set(bt * F, (H + 10) * 0.5 - 8.5, 0),
          (ee.castShadow = !1),
          O.add(ee));
      }
      const Q = F * 2 + 1.4,
        ht = new Y(new yt(Q, 2.15, 2.1), U);
      (ht.position.set(0, H, 0), (ht.castShadow = !1), O.add(ht));
      const nt = new Y(new Je(Q - 2.6, 1.92), ft);
      (nt.position.set(0, H, 1.08), O.add(nt));
      const _ledBar = new Y(new yt(Q - 1.8, 0.22, 2.24), _archLedM);
      (_ledBar.position.set(0, H + 1.16, 0), O.add(_ledBar));
      const zt = new Y(new Je(Q - 2.6, 1.92), ft);
      (zt.position.set(0, H, -1.08), (zt.rotation.y = Math.PI), O.add(zt));
      const qt = 1.1,
        Xt = 2.05,
        Ot = 1.75;
      for (let bt = 0; bt < 5; bt++) {
        const ee = (bt - 2) * Ot,
          ie = new Y(new yt(qt, Xt, 0.72), U);
        (ie.position.set(ee, H - 2.05, 0.55), (ie.castShadow = !1), O.add(ie));
        const Te = new Y(new yt(0.18, 0.6, 0.3), U);
        (Te.position.set(ee, H - 1.05, 0.55), O.add(Te));
        const Ce = new Yt({
            color: "#260808",
            emissive: new Mt("#ff1818"),
            emissiveIntensity: 0,
            roughness: 0.25,
          }),
          we = new Yt({
            color: "#260808",
            emissive: new Mt("#ff1818"),
            emissiveIntensity: 0,
            roughness: 0.25,
          }),
          Ve = new Yt({
            color: "#062412",
            emissive: new Mt("#00ff77"),
            emissiveIntensity: 0,
            roughness: 0.25,
          }),
          Zt = new ol(0.28, 16),
          me = new Y(Zt, Ce);
        (me.position.set(ee, H - 1.48, 0.93), O.add(me));
        const ve = new Y(Zt, we);
        (ve.position.set(ee, H - 2.08, 0.93), O.add(ve));
        const he = new Y(Zt, Ve);
        (he.position.set(ee, H - 2.68, 0.93), O.add(he));
        const ae = new Y(Zt, Ce);
        (ae.position.set(ee, H - 1.78, 0.17),
          (ae.rotation.y = Math.PI),
          O.add(ae));
        const Ne = new Y(Zt, Ve);
        (Ne.position.set(ee, H - 2.68, 0.17),
          (Ne.rotation.y = Math.PI),
          O.add(Ne),
          Et.push([Ce, we]),
          dt.push(Ve));
      }
    },
    St = (T, B) => {
      const q = t.sampleAtS(T),
        O = Lr(q, q.pos.y),
        F = new Re();
      ((F.name = `Gantry_${B}`), F.applyMatrix4(O), e.add(F));
      const H = q.width * 0.5 + 4.4,
        Q = 7.9,
        ht = H * 2 + 1.2;
      for (const Ot of [-1, 1]) {
        const bt = new Y(new yt(1.1, Q + 9, 1.3), U);
        (bt.position.set(Ot * H, (Q + 9) * 0.5 - 8, 0),
          (bt.castShadow = !1),
          F.add(bt));
      }
      const nt = new Y(new yt(ht, 2, 1.65), U);
      (nt.position.set(0, Q, 0), (nt.castShadow = !1), F.add(nt));
      const zt = B === "raidillon" ? xt : B === "sponsor" ? ut : ft,
        qt = new Y(new Je(ht - 2.2, 1.85), zt);
      (qt.position.set(0, Q, 0.85), F.add(qt));
      const Xt = new Y(new Je(ht - 2.2, 1.85), zt);
      (Xt.position.set(0, Q, -0.85), (Xt.rotation.y = Math.PI), F.add(Xt));
    },
    _buildMergedFlProto = () => {
      const pg = new Re(),
        keep = new Set();
      const skirt = new Y(new yt(2.7, 3.5, 2.7), _eEnv._eConcMat);
      (skirt.position.set(0, -1.75, 0), pg.add(skirt));
      const foot = new Y(new yt(2.65, 1.2, 2.65), _eEnv._eConcMat);
      (foot.position.set(0, 0.6, 0), pg.add(foot));
      const cap = new Y(new hn(1.15, 1.35, 0.35, 8), _eEnv._eConcMat);
      (cap.position.set(0, 1.35, 0), pg.add(cap));
      const core = new Y(new hn(0.18, 0.42, 20.8, 8), _eEnv._eSteelMat);
      (core.position.set(0, 11.6, 0), pg.add(core));
      const nB = 7;
      for (let bi2 = 0; bi2 < nB; bi2++) {
        const y0 = 1.6 + bi2 * 2.65,
          y1 = y0 + 2.65,
          r0 = 0.82 - bi2 * 0.065,
          r1 = 0.82 - (bi2 + 1) * 0.065;
        const c0 = [
            [-r0, -r0],
            [r0, -r0],
            [r0, r0],
            [-r0, r0],
          ],
          c1 = [
            [-r1, -r1],
            [r1, -r1],
            [r1, r1],
            [-r1, r1],
          ];
        for (let k = 0; k < 4; k++) {
          const kn = (k + 1) % 4,
            pA = new L(c0[k][0], y0, c0[k][1]),
            pB = new L(c1[k][0], y1, c1[k][1]),
            pC = new L(c0[kn][0], y0, c0[kn][1]),
            pD = new L(c1[kn][0], y1, c1[kn][1]);
          const l1 = _eEnv._eMkStrut(pA, pB, 0.055, _eEnv._eSteelMat, 5),
            l2 = _eEnv._eMkStrut(pA, pD, 0.032, _eEnv._eSteelLightMat, 4),
            l3 = _eEnv._eMkStrut(pC, pB, 0.032, _eEnv._eSteelLightMat, 4),
            l4 = _eEnv._eMkStrut(pB, pD, 0.036, _eEnv._eSteelMat, 4);
          (l1 && pg.add(l1),
            l2 && pg.add(l2),
            l3 && pg.add(l3),
            l4 && pg.add(l4));
        }
      }
      for (const sx of [-0.96, -0.58]) {
        const lr = new Y(new hn(0.025, 0.025, 18.8, 5), _eEnv._eSteelLightMat);
        (lr.position.set(sx, 10.9, 0), pg.add(lr));
      }
      for (let rg = 0; rg < 18; rg++) {
        const rn = new Y(new yt(0.38, 0.03, 0.03), _eEnv._eSteelLightMat);
        (rn.position.set(-0.77, 2.1 + rg * 1.02, 0), pg.add(rn));
      }
      const plat = new Y(new yt(2.6, 0.12, 1.55), _eEnv._eGrateMat);
      (plat.position.set(0, 20.45, 0), pg.add(plat));
      for (const sd of [-1, 1]) {
        const rl = new Y(new yt(2.6, 0.05, 0.05), _eEnv._eSteelLightMat);
        (rl.position.set(0, 21.45, sd * 0.76), pg.add(rl));
        const p1 = new Y(new yt(0.05, 1, 0.05), _eEnv._eSteelLightMat);
        (p1.position.set(sd * 1.26, 20.95, 0.76), pg.add(p1));
        const p2 = new Y(new yt(0.05, 1, 0.05), _eEnv._eSteelLightMat);
        (p2.position.set(sd * 1.26, 20.95, -0.76), pg.add(p2));
      }
      const hp = new Re();
      (hp.position.set(0, 22, 0.55), (hp.rotation.x = 0.45), pg.add(hp));
      const xb = new Y(new yt(4.85, 0.24, 0.24), _eEnv._eSteelMat);
      hp.add(xb);
      for (const by of [0.92, -0.82]) {
        const hs = new Y(new yt(4.6, 1.5, 0.55), _eEnv._eSteelMat);
        (hs.position.set(0, by, 0), hp.add(hs));
        const hd = new Y(new yt(4.7, 0.12, 0.45), _eEnv._eSteelLightMat);
        (hd.position.set(0, by + 0.78, 0.28), hp.add(hd));
        const lp = new Y(new Je(4.3, 1.25), Lt);
        (lp.position.set(0, by, 0.29), hp.add(lp));
      }
      const bc = new Y(new bi(0.18, 8, 6), _eEnv._eBeaconMat);
      (bc.position.set(0, 23.35, 0), pg.add(bc), keep.add(bc));
      const bmG = new Yr(4.8, 19, 8, 1, !0);
      bmG.translate(0, -9.5, 0);
      const bm = new Y(bmG, _eEnv._eFlBeamMat);
      (bm.position.set(0, 21.8, 4.6),
        (bm.rotation.x = -0.45),
        pg.add(bm),
        keep.add(bm));
      _mergeStaticGroup(pg, keep);
      return pg;
    },
    _flProto = _buildMergedFlProto(),
    A = (T, B, q) => {
      for (let O = 0; O < q; O++) {
        const F = q > 1 ? O / (q - 1) : 0.5,
          H = nn(T + F * (B - T), t.length),
          Q = t.sampleAtS(H),
          ht = O % 2 === 0 ? -1 : 1,
          nt =
            Q.width * 0.5 +
            Math.max(Q.runoffLeft, Q.runoffRight) +
            (ht === -1 ? 4.2 : 5.5),
          zt = ti(Q, ht, nt, Q.pos.y),
          qt = _flProto.clone();
        ((qt.name = `Floodlight_${O}`), qt.applyMatrix4(zt), e.add(qt));
        const _hl = new Y(new Je(12, 12), _flHaloM);
        (_hl.position.set(0, 21.9, 1.2), qt.add(_hl), _flHalos.push(_hl));
      }
    },
    E = ni(t, ["la source", "source"], 0.068),
    k = ni(t, ["eau rouge"], 0.145),
    it = ni(t, ["raidillon"], 0.178),
    at = ni(t, ["kemmel", "les combes", "combes"], 0.295),
    ot = ni(t, ["bruxelles", "rivage"], 0.43),
    Wt = ni(t, ["pouhon"], 0.585),
    Pt = ni(t, ["campus", "fagnes"], 0.7),
    Bt = ni(t, ["bus stop", "chicane"], 0.915);
  if (!_isM) Gt(0);
  const re = nn(t.length * 0.02, t.length);
  if (!_isB && !_isM) {
    (b({
      name: "PitMainGrandstand",
      s: re,
      side: -1,
      extraOffset: 6.5,
      length: 140,
      tiers: 8,
      tierRise: 1.05,
      tierDepth: 1.65,
      covered: !0,
      vipSuites: !0,
      accentBanner: "sponsor",
    }),
      wt(nn(t.length * 0.025, t.length)),
      lt(nn(24, t.length)),
      A(t.length * 0.003, t.length * 0.056, 6),
      A(nn(it.s - 36, t.length), nn(it.s + 36, t.length), 2),
      b({
        name: "LaSourceGrandstand",
        s: nn(E.s - 18, t.length),
        side: -1,
        extraOffset: 8.5,
        length: 68,
        tiers: 6,
        tierRise: 1,
        tierDepth: 1.55,
        covered: !0,
        accentBanner: "sponsor",
      }),
      b({
        name: "EauRougeRaidillonStand",
        s: nn((k.s + it.s) * 0.5, t.length),
        side: -1,
        extraOffset: 10.5,
        length: 92,
        tiers: 9,
        tierRise: 1.25,
        tierDepth: 1.7,
        baseElevLift: 3.5,
        covered: !0,
        vipSuites: !1,
        accentBanner: "raidillon",
      }),
      b({
        name: "BusStopGrandstand",
        s: nn(Bt.s - 12, t.length),
        side: -1,
        extraOffset: 8.5,
        length: 76,
        tiers: 6,
        tierRise: 1,
        tierDepth: 1.55,
        covered: !0,
        accentBanner: "sponsor",
      }));
    {
      const T = t.sampleAtS(it.s),
        B = T.width * 0.5 + T.runoffRight + 10.5,
        q = ti(T, 1, B, T.pos.y + 5.6),
        O = new Re();
      ((O.name = "RaidillonBillboard"),
        O.applyMatrix4(q),
        e.add(O),
        l(q, 14, 2.5, 3));
      const F = new Y(new yt(26, 6.2, 1), U);
      (F.position.set(0, 3, 0), (F.castShadow = !1), O.add(F));
      const H = new Y(new yt(26, 16, 1.2), $);
      (H.position.set(0, -8, 0), O.add(H));
      const Q = new Y(new Je(25.2, 5.6), xt);
      (Q.position.set(0, 3.05, 0.53), O.add(Q));
      const ht = new Y(new Je(25.2, 5.6), xt);
      (ht.position.set(0, 3.05, -0.53), (ht.rotation.y = Math.PI), O.add(ht));
    }
    const gt =
        t.drsZones.find((T) => T.name.toLowerCase().includes("kemmel")) ??
        t.drsZones[0],
      Ut = nn(
        gt ? gt.startS + (gt.endS - gt.startS) * 0.42 : at.s - 120,
        t.length,
      );
    (St(Ut, "spa"),
      St(nn(Wt.s - 35, t.length), "sponsor"),
      St(nn(Bt.s - 85, t.length), "raidillon"));
  } else if (_isB) {
    /* === MOUNT PANORAMA BATHURST LANDMARKS (LOW-POLY, MERGED, CASTSHADOW=FALSE) === */
    wt(nn(t.length * 0.015, t.length));
    lt(nn(38, t.length));
    A(t.length * 0.002, t.length * 0.038, 6);
    A(t.length * 0.878, t.length * 0.955, 3);
    b({
      name: "BathurstPitStand",
      s: nn(t.length * 0.014, t.length),
      side: 1,
      extraOffset: 6.5,
      length: 128,
      tiers: 7,
      tierRise: 1.0,
      tierDepth: 1.55,
      covered: !0,
      vipSuites: !0,
      accentBanner: "sponsor",
    });
    b({
      name: "HellCornerStand",
      s: nn(t.length * 0.044, t.length),
      side: 1,
      extraOffset: 9.5,
      length: 62,
      tiers: 5,
      tierRise: 0.95,
      tierDepth: 1.45,
      covered: !0,
      accentBanner: "sponsor",
    });
    b({
      name: "ChaseClubStand",
      s: nn(t.length * 0.892, t.length),
      side: -1,
      extraOffset: 11,
      length: 74,
      tiers: 6,
      tierRise: 1.05,
      tierDepth: 1.55,
      covered: !1,
      accentBanner: "sponsor",
    });
    b({
      name: "MurraysStand",
      s: nn(t.length * 0.964, t.length),
      side: 1,
      extraOffset: 10.5,
      length: 64,
      tiers: 5,
      tierRise: 0.95,
      tierDepth: 1.45,
      covered: !0,
      accentBanner: "sponsor",
    });
    St(nn(t.length * 0.946, t.length), "raidillon");
    /* Rydges Mount Panorama Hotel (6-storey reflective glass facade on Lower Conrod left/outside) */
    {
      const _sp = t.sampleAtS(t.length * 0.944),
        _q = ti(_sp, 1, _sp.width * 0.5 + _sp.runoffRight + 20, _sp.pos.y),
        _rh = new Re();
      ((_rh.name = "RydgesHotel"),
        _rh.applyMatrix4(_q),
        e.add(_rh),
        l(_q, 34, 12, 4));
      const _wM = new Yt({
          color: "#d8d2c5",
          roughness: 0.78,
          metalness: 0.06,
        }),
        _gM = new Yt({
          color: "#1a2c3e",
          roughness: 0.12,
          metalness: 0.85,
          envMapIntensity: 1.4,
        });
      const _b1 = new Y(new yt(58, 21, 15), _wM);
      _b1.position.set(0, 10.5, 0);
      _rh.add(_b1);
      for (let _fl = 0; _fl < 5; _fl++) {
        const _gl = new Y(new yt(54, 1.9, 15.3), _gM);
        _gl.position.set(0, 3.6 + _fl * 3.6, 0);
        _rh.add(_gl);
      }
      const _rf = new Y(new yt(60, 1.2, 16.5), U);
      _rf.position.set(0, 21.5, 0);
      _rh.add(_rf);
    }
    /* National Motor Racing Museum + Peter Brock Memorial behind Murray's / Pit entry */
    {
      const _sp = t.sampleAtS(t.length * 0.978),
        _q = ti(_sp, 1, _sp.width * 0.5 + _sp.runoffRight + 19, _sp.pos.y),
        _mu = new Re();
      ((_mu.name = "RacingMuseum"),
        _mu.applyMatrix4(_q),
        e.add(_mu),
        l(_q, 18, 12, 4));
      const _mM = new Yt({ color: "#c9bfb0", roughness: 0.84 }),
        _brM = new Yt({ color: "#8c6b3f", roughness: 0.38, metalness: 0.65 });
      const _mb = new Y(new yt(30, 6.5, 18), _mM);
      _mb.position.set(0, 3.25, 0);
      _mu.add(_mb);
      const _mr = new Y(new yt(32, 0.8, 19.5), U);
      _mr.position.set(0, 6.8, 0);
      _mu.add(_mr);
      const _pb = new Y(new hn(0.42, 0.55, 3.8, 8), _brM);
      _pb.position.set(-18, 1.9, 6);
      _mu.add(_pb);
    }
    /* Coates Tower at Brock's Skyline */
    {
      const _sp = t.sampleAtS(t.length * 0.481),
        _q = ti(_sp, 1, _sp.width * 0.5 + _sp.runoffRight + 8.5, _sp.pos.y),
        _ct = new Re();
      ((_ct.name = "CoatesTower"),
        _ct.applyMatrix4(_q),
        e.add(_ct),
        l(_q, 4.5, 4.5, 3));
      const _cM = new Yt({
          color: "#d67a22",
          roughness: 0.45,
          metalness: 0.35,
        }),
        _glM = new Yt({ color: "#142433", roughness: 0.12, metalness: 0.85 });
      const _leg = new Y(new yt(3.2, 14, 3.2), U);
      _leg.position.set(0, 7, 0);
      _ct.add(_leg);
      const _cab = new Y(new yt(5.4, 3.6, 4.6), _cM);
      _cab.position.set(0, 15.5, 0);
      _ct.add(_cab);
      const _win = new Y(new yt(5.55, 1.5, 4.75), _glM);
      _win.position.set(0, 15.7, 0);
      _ct.add(_win);
    }
    /* Iconic Giant White Hillside Sign: MOUNT PANORAMA BATHURST (visible from Conrod, Chase & Pit Straight!) */
    {
      const _hsM = new Yt({
        color: "#ffffff",
        transparent: !0,
        alphaTest: 0.25,
        roughness: 0.92,
        metalness: 0,
        side: sn,
        polygonOffset: !0,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -4,
      });
      ei("./assets/tracks/bathurst/signs/mount_panorama_hill_sign.webp", [
        _hsM,
      ]);
      const _spC = t.sampleAtS(t.length * 0.78),
        _spM = t.sampleAtS(t.length * 0.448);
      const _hx = _spC.pos.x * 0.55 + _spM.pos.x * 0.45,
        _hz = _spC.pos.z * 0.55 + _spM.pos.z * 0.45,
        _hy = ko(_hx, _hz, r, !0) + 14;
      const _hs = new Y(new Je(148, 37), _hsM);
      _hs.position.set(_hx, _hy, _hz);
      _hs.lookAt(_spC.pos.x + 240, _hy - 22, _spC.pos.z - 160);
      _hs.renderOrder = 1;
      e.add(_hs);
    }
    /* Chase Tunnel Portal (infield embankment at The Chase) */
    {
      const _sp = t.sampleAtS(t.length * 0.896),
        _q = ti(_sp, -1, _sp.width * 0.5 + _sp.runoffLeft + 6, _sp.pos.y),
        _tn = new Re();
      ((_tn.name = "ChaseTunnel"), _tn.applyMatrix4(_q), e.add(_tn));
      const _fr = new Y(new yt(5.4, 3.6, 2.2), $);
      _fr.position.set(0, 1.6, 0);
      _tn.add(_fr);
      const _in = new Y(new yt(3.6, 2.7, 2.4), new Jr({ color: "#07090c" }));
      _in.position.set(0, 1.35, 0);
      _tn.add(_in);
    }
    /* Hillside Campgrounds (tents, gazebos & caravans at Reid, Sulman, McPhillamy & Chase Outer) */
    {
      const _cpM = new Yt({
        color: "#ffffff",
        alphaTest: 0.4,
        side: sn,
        roughness: 0.88,
        metalness: 0,
      });
      ei("./assets/tracks/bathurst/crowd/camp_tents_strip.webp", [_cpM]);
      const _cpG = new Je(26, 6.5);
      _cpG.translate(0, 3.25, 0);
      const _cpSpots = [
        [0.352, 1, 11],
        [0.368, 1, 12],
        [0.396, 1, 11],
        [0.414, 1, 12],
        [0.444, 1, 13],
        [0.462, 1, 12],
        [0.882, 1, 16],
        [0.896, 1, 18],
        [0.912, 1, 15],
        [0.148, -1, 16],
        [0.172, -1, 15],
      ];
      const _cpI = new ii(_cpG, _cpM, _cpSpots.length);
      _cpI.name = "BathurstCampgrounds";
      const _cm = new ye();
      for (let _ci = 0; _ci < _cpSpots.length; _ci++) {
        const [_cu, _cs, _co] = _cpSpots[_ci],
          _sp = t.sampleAtS(t.length * _cu),
          _q = ti(
            _sp,
            _cs,
            _sp.width * 0.5 +
              (_cs > 0 ? _sp.runoffRight : _sp.runoffLeft) +
              _co,
            _sp.pos.y + 0.4,
          );
        _cpI.setMatrixAt(_ci, _q);
      }
      _cpI.instanceMatrix.needsUpdate = !0;
      e.add(_cpI);
    }
    /* V17: Distant Bathurst Plains Town Horizon Silhouette */ {
      const _tc = document.createElement("canvas");
      _tc.width = 256;
      _tc.height = 32;
      const _tx = _tc.getContext("2d");
      _tx.clearRect(0, 0, 256, 32);
      _tx.fillStyle = "rgba(34,42,56,0.55)";
      _tx.fillRect(0, 18, 256, 14);
      for (let _k = 0; _k < 56; _k++) {
        _tx.fillStyle =
          _k % 3 === 0 ? "rgba(255,214,142,0.8)" : "rgba(235,240,250,0.5)";
        _tx.fillRect((_k * 19) % 252, 16 + (_k % 5) * 2.5, 2, 2);
      }
      const _ttx = new Ye(_tc);
      _ttx.colorSpace = Oe;
      const _twM = new Jr({
        map: _ttx,
        transparent: !0,
        opacity: 0.65,
        depthWrite: !1,
        fog: !0,
      });
      const _tw = new Y(new Je(980, 48), _twM);
      _tw.position.set(160, -4, -1420);
      _tw.lookAt(0, 90, 400);
      e.add(_tw);
    } /* Easter Egg: 3 Tiny Low-Poly Kangaroo Silhouettes behind outer catch fence near Conrod & McPhillamy */
    {
      const _kM = new Yt({ color: "#8f6b47", roughness: 0.92 });
      for (const [_ku, _ks, _ko] of [
        [0.72, 1, 24],
        [0.745, 1, 28],
        [0.435, 1, 22],
      ]) {
        const _sp = t.sampleAtS(t.length * _ku),
          _q = ti(
            _sp,
            _ks,
            _sp.width * 0.5 +
              (_ks > 0 ? _sp.runoffRight : _sp.runoffLeft) +
              _ko,
            _sp.pos.y,
          );
        const _kg = new Re();
        _kg.applyMatrix4(_q);
        const _kx = _q.elements[12],
          _kz = _q.elements[14];
        _kg.position.y = ko(_kx, _kz, r, !0);
        const _kb = new Y(new yt(0.42, 0.95, 0.65), _kM);
        _kb.position.set(0, 0.78, 0);
        _kb.rotation.x = 0.32;
        _kg.add(_kb);
        const _kh = new Y(new yt(0.24, 0.32, 0.36), _kM);
        _kh.position.set(0, 1.38, 0.28);
        _kg.add(_kh);
        const _kt = new Y(new yt(0.14, 0.16, 1.05), _kM);
        _kt.position.set(0, 0.36, -0.52);
        _kt.rotation.x = -0.35;
        _kg.add(_kt);
        e.add(_kg);
      }
    }
  } else if (_isM) {
    /* === 1:1 CIRCUIT DE MONACO: 500 BUILDINGS, 13 LANDMARKS, 54 YACHTS, LARVOTTO BEACH === */
    const _monT = {
      AdditiveBlending: 2,
      Box3: Pi,
      BoxGeometry: yt,
      BufferGeometry: Ee,
      CanvasTexture: Ye,
      CatmullRomCurve3: Fs,
      CircleGeometry: ol,
      Color: Mt,
      ConeGeometry: Yr,
      CylinderGeometry: hn,
      DoubleSide: sn,
      ExtrudeGeometry: ks,
      Float32BufferAttribute: Qt,
      Group: Re,
      InstancedMesh: ii,
      LatheGeometry: rl,
      LineBasicMaterial: Sd,
      LineSegments: Ed,
      Mesh: Y,
      MeshStandardMaterial: Yt,
      Object3D: He,
      PlaneGeometry: Je,
      RepeatWrapping: mn,
      SRGBColorSpace: Oe,
      ShaderMaterial: Ln,
      Shape: kr,
      SphereGeometry: bi,
      TorusGeometry: Qr,
      TubeGeometry: Gs,
      Vector2: At,
      Vector3: L,
    };
    const _loadMonTex = (p) => {
      const tx = _sharedTexLoader.load(
        "./assets/tracks/monaco/textures/" + p,
        (t0) => {
          t0.wrapS = mn;
          t0.wrapT = mn;
          t0.colorSpace = Oe;
          t0.anisotropy = _gpuMaxAniso;
          t0.needsUpdate = !0;
        },
      );
      tx.wrapS = mn;
      tx.wrapT = mn;
      tx.colorSpace = Oe;
      return tx;
    };
    const _monFacTex = _loadMonTex("monaco_facade.webp");
    const _monTowerTex = _loadMonTex("monaco_tower_facade.webp");
    const _monTownTex = _loadMonTex("monaco_townhouse_facade.webp");
    const _monRoofTex = _loadMonTex("monaco_roof_tiles.webp");
    const _monStoneTex = _loadMonTex("monaco_stone_wall.webp");
    const _monLimeTex = _loadMonTex("monaco_limestone.webp");
    const _monPack = _createMonacoAssetPack(_monT, _mergeStaticGroup, {
      facadeTex: _monFacTex,
      towerTex: _monTowerTex,
      townhouseTex: _monTownTex,
      roofTex: _monRoofTex,
      stoneTex: _monStoneTex,
      limestoneTex: _monLimeTex,
    });
    _envMonPack = _monPack;
    const _monTexList = [
      _monFacTex,
      _monTowerTex,
      _monTownTex,
      _monRoofTex,
      _monStoneTex,
      _monLimeTex,
    ];
    _monPack.dispose = () => {
      for (const _tx of _monTexList) {
        try {
          _tx && _tx.dispose && _tx.dispose();
        } catch {}
      }
    };
    const _mb = _monPack.builders,
      _pog = _monPack.placeOnGround;
    const _monGroundY = (gx, gz) => _monLandElev(gx, gz, r).ft;
    const _isClearOfRoad = (obj, mrg = 1.5) => {
      const _sPos = obj.position.clone(),
        _sRot = obj.rotation.clone();
      obj.position.set(0, 0, 0);
      obj.rotation.set(0, 0, 0);
      obj.updateMatrixWorld(!0);
      const lbx = new Pi().setFromObject(obj);
      obj.position.copy(_sPos);
      obj.rotation.copy(_sRot);
      obj.updateMatrixWorld(!0);
      const mnX = lbx.min.x - mrg,
        mxX = lbx.max.x + mrg,
        mnZ = lbx.min.z - mrg,
        mxZ = lbx.max.z + mrg;
      const mnY = lbx.min.y + _sPos.y,
        mxY = lbx.max.y + _sPos.y;
      const ry = obj.rotation.y,
        cs = Math.cos(ry),
        sn0 = Math.sin(ry),
        smp = t.samples;
      for (let k = 0; k < smp.length; k += 2) {
        const sp = smp[k];
        if (mxY < sp.pos.y - 0.5 || mnY > sp.pos.y + 5.8) continue;
        const hw = sp.width * 0.5;
        for (const sgn of [-0.85, 0, 0.85]) {
          const dx = sp.pos.x + sp.right.x * hw * sgn - _sPos.x,
            dz = sp.pos.z + sp.right.z * hw * sgn - _sPos.z;
          const lx = dx * cs - dz * sn0,
            lz = dx * sn0 + dz * cs;
          if (lx >= mnX && lx <= mxX && lz >= mnZ && lz <= mxZ) return !1;
        }
      }
      return !0;
    };
    const _lmSpots = [];
    const _placeAtU = (obj, u, side, extraOff, sinkM, rotYOff = 0) => {
      const sp = t.sampleAtS(nn(u * t.length, t.length));
      let ex = extraOff;
      for (let _try = 0; _try < 4; _try++) {
        const off =
            sp.width * 0.5 + (side > 0 ? sp.runoffRight : sp.runoffLeft) + ex,
          px = sp.pos.x + sp.right.x * (side * off),
          pz = sp.pos.z + sp.right.z * (side * off),
          hd = Math.atan2(sp.tangent.x, sp.tangent.z);
        obj.rotation.y = hd + rotYOff;
        _pog(obj, _monGroundY, px, pz, sinkM);
        if (_isClearOfRoad(obj, 1.5)) {
          e.add(obj);
          const _bx = new Pi().setFromObject(obj);
          _lmSpots.push({
            x: (_bx.min.x + _bx.max.x) * 0.5,
            z: (_bx.min.z + _bx.max.z) * 0.5,
            r: Math.hypot(_bx.max.x - _bx.min.x, _bx.max.z - _bx.min.z) * 0.5,
          });
          return { x: px, z: pz, hd };
        }
        ex += 5.5;
      }
      return null;
    };
    const _placeExactLM = (lmName, obj, lx, lz, lry, sinkM, gFn, lsc = 1) => {
      obj.name = lmName;
      if (lsc !== 1) obj.scale.setScalar(lsc);
      obj.rotation.y = lry;
      _pog(obj, gFn, lx, lz, sinkM);
      if (_isClearOfRoad(obj, 1.5)) {
        e.add(obj);
        const _bx = new Pi().setFromObject(obj);
        _lmSpots.push({
          x: (_bx.min.x + _bx.max.x) * 0.5,
          z: (_bx.min.z + _bx.max.z) * 0.5,
          r: Math.hypot(_bx.max.x - _bx.min.x, _bx.max.z - _bx.min.z) * 0.5,
        });
        return !0;
      }
      return !1;
    };
    // Start/Finish Gantry at s=0
    {
      const sf = _mb.buildStartFinishGantry();
      const sp0 = t.sampleAtS(0);
      sf.position.set(sp0.pos.x, sp0.pos.y, sp0.pos.z);
      sf.rotation.y = Math.atan2(sp0.tangent.x, sp0.tangent.z);
      e.add(sf);
    }
    // Timing Tower
    lt(nn(32, t.length));
    // All 13 exact Landmarks from monaco_v82_layout.json
    _placeExactLM(
      "FairmontMonteCarlo",
      _mb.buildFairmontMonteCarlo(),
      829.0,
      -32.0,
      0.3491,
      2.5,
      _monGroundY,
      0.78,
    );
    _placeExactLM(
      "MonacoPitComplex",
      _mb.buildMonacoPitComplex(),
      0.8,
      57.1,
      5.7944,
      0.3,
      _monGroundY,
    );
    _placeExactLM(
      "MonacoGrandstand_PitWest",
      _mb.buildMonacoGrandstand45m(),
      2.7,
      -55.1,
      5.7945,
      0.3,
      _monGroundY,
    );
    _placeExactLM(
      "MonacoGrandstand_Tabac",
      _mb.buildMonacoGrandstand45m(),
      256.2,
      -34.1,
      -2.2923,
      0.3,
      _monGroundY,
    );
    _placeExactLM(
      "MonacoGrandstand_Pool",
      _mb.buildMonacoGrandstand45m(),
      127.6,
      130.2,
      -0.1429,
      0.3,
      _monGroundY,
    );
    _placeExactLM(
      "MonacoGrandstand_Casino",
      _mb.buildMonacoGrandstand45m(),
      602.7,
      -173.5,
      0.015,
      0.3,
      _monGroundY,
    );
    _placeExactLM(
      "StadeNautiquePool",
      _mb.buildStadeNautiquePool(),
      180.2,
      123.0,
      1.4401,
      5.2,
      () => 2.8,
    );
    _placeExactLM(
      "CasinoDeMonteCarlo",
      _mb.buildCasinoDeMonteCarlo(),
      572.0,
      -188.8,
      6.2202,
      2.0,
      _monGroundY,
    );
    _placeExactLM(
      "HotelDeParisAndCafe",
      _mb.buildHotelDeParisAndCafe(),
      648.2,
      -264.2,
      4.9826,
      2.0,
      _monGroundY,
    );
    _placeExactLM(
      "SainteDevoteAndViaduct",
      _mb.buildSainteDevoteAndViaduct(),
      113.6,
      -283.9,
      2.252,
      1.5,
      _monGroundY,
    );
    _placeExactLM(
      "LaRascassePavilion",
      _mb.buildLaRascassePavilion(),
      67.0,
      315.9,
      2.4117,
      0.3,
      _monGroundY,
    );
    _placeExactLM(
      "PalaisPrincierLeRocher",
      _mb.buildPalaisPrincierLeRocher(),
      52.0,
      465.0,
      0.35,
      4.0,
      _monGroundY,
      0.7,
    );
    _placeExactLM(
      "YachtClubDeMonaco",
      _mb.buildYachtClubDeMonaco(),
      586.3,
      135.0,
      -1.6056,
      5.2,
      () => 0.4,
    );
    // Animated Mediterranean Sea (radius 2,600m centered at [950, -0.15, 220])
    {
      const _seaM = new Ln({
        transparent: !1,
        depthWrite: !0,
        uniforms: _seaU,
        vertexShader:
          "varying vec3 vWp;void main(){vec4 wp=modelMatrix*vec4(position,1.0);vWp=wp.xyz;gl_Position=projectionMatrix*viewMatrix*wp;}",
        fragmentShader:
          "uniform float uTime;uniform vec3 uSunDir;uniform vec3 uSunCol;uniform vec3 uHor;varying vec3 vWp;void main(){vec2 p=vWp.xz*0.045;float w1=sin(p.x*1.7+uTime*1.35)+cos(p.y*1.4-uTime*1.1);float w2=sin(p.x*3.4-p.y*2.8+uTime*2.1)*0.5;vec3 nrm=normalize(vec3((w1+w2)*0.048,1.0,(w1-w2)*0.048));vec3 vd=normalize(cameraPosition-vWp);float fr=pow(max(1.0-max(dot(nrm,vd),0.0),0.0001),3.0);vec3 deep=vec3(0.039,0.294,0.471);vec3 turq=vec3(0.118,0.498,0.659);float shallow=exp(-length(vWp.xz-vec2(450.0,140.0))*0.0018);vec3 col=mix(deep,turq,shallow*0.75+fr*0.45);col=mix(col,uHor*0.88,fr*0.52);vec3 hlf=normalize(normalize(uSunDir)+vd);float sp=pow(max(dot(nrm,hlf),0.0001),76.0)*1.45;col+=uSunCol*sp;float dist=length(cameraPosition-vWp);col=mix(col,uHor,smoothstep(700.0,2500.0,dist)*0.90);gl_FragColor=vec4(col,1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}",
      });
      const _sea = new Y(new ol(2600, 64), _seaM);
      _sea.name = "MonacoSeaPlane";
      _sea.rotation.x = -Math.PI / 2;
      _sea.position.set(950, -0.15, 220);
      _monSeaMesh = _sea;
      e.add(_sea);
    }
    // Port Hercule Stone Quays along _hbPoly + 54 Instanced Yachts
    {
      const _qM = new Yt({
        map: _monStoneTex,
        color: "#ddd6c8",
        roughness: 0.88,
        metalness: 0.04,
      });
      const _qG = new Re();
      _qG.name = "PortHerculeQuays";
      const _hb = _TRK_MON_HB;
      let _qCx = 0,
        _qCz = 0;
      for (const [hx, hz] of _hb) {
        _qCx += hx;
        _qCz += hz;
      }
      _qCx /= _hb.length;
      _qCz /= _hb.length;
      for (let _qi = 0; _qi < _hb.length; _qi++) {
        if (_qi === 17) continue; // leave harbor entrance mouth [685,195]->[665,120] open
        const _a = _hb[_qi],
          _b = _hb[(_qi + 1) % _hb.length],
          _dx = _b[0] - _a[0],
          _dz = _b[1] - _a[1],
          _ln = Math.hypot(_dx, _dz);
        if (_ln < 1) continue;
        const _mx = (_a[0] + _b[0]) * 0.5,
          _mz = (_a[1] + _b[1]) * 0.5;
        let _nx = -_dz / _ln,
          _nz = _dx / _ln;
        if (_nx * (_qCx - _mx) + _nz * (_qCz - _mz) > 0) {
          _nx = -_nx;
          _nz = -_nz;
        }
        const _isBr = _qi >= 14 && _qi <= 16,
          _kw = _isBr ? 11.0 : 7.0,
          _kh = 5.2,
          _off = _kw * 0.5;
        const _qm = new Y(new yt(_ln + 1.8, _kh, _kw), _qM);
        _qm.position.set(
          _mx + _nx * _off,
          _isBr ? -1.15 : -1.05,
          _mz + _nz * _off,
        );
        _qm.rotation.y = -Math.atan2(_dz, _dx);
        _qG.add(_qm);
      }
      _mergeStaticGroup(_qG, new Set());
      e.add(_qG);
      // 54 Yachts using 4 shared archetypes batched via InstancedMesh
      const _ySpecs = [
        [529.8, 185.1, -0.163, 1],
        [509.3, 181.1, -0.215, 1],
        [486.8, 175.7, -0.258, 0],
        [469.1, 170.8, -0.279, 1],
        [452.2, 165.8, -0.287, 1],
        [416, 155.2, -0.309, 1],
        [398.6, 149.4, -0.33, 1],
        [374.1, 141.7, -0.225, 1],
        [345.6, 162.9, 0.144, 1],
        [267.4, 145.7, -0.619, 0],
        [229.5, 91.9, -1.027, 1],
        [210, 65.8, -0.789, 1],
        [197.9, 5.3, 0.464, 1],
        [235.5, 127.8, 1.436, 1],
        [207.5, 215.9, 0.923, 0],
        [189.1, 235.4, 0.8, 1],
        [199.7, 270.4, 1.423, 0],
        [196.6, 289.6, 1.392, 1],
        [192.1, 311.1, 1.339, 0],
        [253.3, 327.5, -2.731, 1],
        [271.3, 320, -2.731, 2],
        [289.2, 312.5, -2.731, 1],
        [250, 222.3, -2.731, 1],
        [307.2, 305, -2.731, 2],
        [288.8, 262.6, -2.731, 1],
        [325.1, 297.5, -2.731, 1],
        [285.9, 207.3, -2.731, 1],
        [343.1, 290, -2.731, 2],
        [324.7, 247.6, -2.731, 3],
        [361.1, 282.5, -2.731, 1],
        [321.9, 192.3, -2.731, 1],
        [379, 275, -2.731, 2],
        [360.6, 232.6, -2.731, 1],
        [397, 267.5, -2.731, 1],
        [414.9, 260, -2.731, 2],
        [396.5, 217.6, -2.731, 1],
        [432.9, 252.5, -2.731, 1],
        [450.8, 245, -2.731, 2],
        [468.8, 237.5, -2.731, 1],
        [558.6, 200, -2.731, 2],
        [576.5, 192.5, -2.731, 1],
        [594.5, 185, -2.731, 2],
        [210, 164, -0.35, 1],
        [230, 164, -0.35, 2],
        [270, 92, -0.35, 2],
        [430, 164, -0.35, 2],
        [510, 236, -0.35, 2],
        [530, 254, -0.35, 3],
        [610, 218, -0.35, 2],
        [372.1, 212.1, 0.78, 2],
        [428.5, 111.9, 0.78, 2],
        [456.7, 295.1, -1.15, 1],
        [341, 123.4, -1.15, 2],
        [309.1, 154.1, 1.25, 2],
      ];
      const _yArch = [
        _mb.buildMegaYacht90m(),
        _mb.buildSuperyacht55m(),
        _mb.buildSailingYacht35m(),
        _mb.buildFloatingVipBarges(),
      ];
      const _byT = [[], [], [], []];
      for (let _yi = 0; _yi < _ySpecs.length; _yi++)
        _byT[_ySpecs[_yi][3]].push(_ySpecs[_yi]);
      _yachtsGrp.name = "PortHerculeYachts54";
      _yachtsGrp.userData.yachtCount = _ySpecs.length;
      const _mY = new ye(),
        _mC = new ye(),
        _dmy = new He();
      for (let _yt = 0; _yt < 4; _yt++) {
        const _list = _byT[_yt];
        if (_list.length === 0) continue;
        const _arch = _yArch[_yt];
        _arch.updateMatrixWorld(!0);
        const _parts = [];
        _arch.traverse((ch) => {
          if (ch.isMesh || ch.isLineSegments) _parts.push(ch);
        });
        for (let _pi = 0; _pi < _parts.length; _pi++) {
          const _ch = _parts[_pi];
          if (_ch.isLineSegments) {
            for (const [_yx, _yz, _yr] of _list) {
              const _cl = _ch.clone();
              _dmy.position.set(_yx, 0, _yz);
              _dmy.rotation.set(0, _yr, 0);
              _dmy.scale.setScalar(0.85);
              _dmy.updateMatrix();
              _cl.applyMatrix4(_dmy.matrix);
              _yachtsGrp.add(_cl);
            }
          } else {
            const _inst = new ii(_ch.geometry, _ch.material, _list.length);
            _inst.name =
              _pi === 0 ? "YachtHull_" + _yt : "YachtPart_" + _yt + "_" + _pi;
            _inst.castShadow = !1;
            _inst.receiveShadow = !!_ch.receiveShadow;
            for (let _li = 0; _li < _list.length; _li++) {
              const [_yx, _yz, _yr] = _list[_li];
              _dmy.position.set(_yx, 0, _yz);
              _dmy.rotation.set(0, _yr, 0);
              _dmy.scale.setScalar(0.85);
              _dmy.updateMatrix();
              _mC.copy(_dmy.matrix).multiply(_ch.matrixWorld);
              _inst.setMatrixAt(_li, _mC);
            }
            _inst.instanceMatrix.needsUpdate = !0;
            _yachtsGrp.add(_inst);
          }
        }
      }
      e.add(_yachtsGrp);
    }
    // Larvotto Sandy Beach Cove outside Portier (larvottoBeachPoly)
    {
      const _lbGrp = new Re();
      _lbGrp.name = "LarvottoBeach";
      const _lb = _TRK_MON_BEACH,
        _sPos = [],
        _sCol = [],
        _sUv = [],
        _sIdx = [];
      let _cx = 0,
        _cz = 0;
      for (const [bx, bz] of _lb) {
        _cx += bx;
        _cz += bz;
      }
      _cx /= _lb.length;
      _cz /= _lb.length;
      _sPos.push(_cx, 0.48, _cz);
      _sUv.push(_cx * 0.04, _cz * 0.04);
      _sCol.push(0.886, 0.804, 0.647);
      for (let _i = 0; _i < _lb.length; _i++) {
        const [bx, bz] = _lb[_i],
          _isSeaEdge = _i >= 6,
          _y = _isSeaEdge ? -0.28 : 1.35;
        _sPos.push(bx, _y, bz);
        _sUv.push(bx * 0.04, bz * 0.04);
        if (_isSeaEdge) _sCol.push(0.78, 0.69, 0.52);
        else _sCol.push(0.91, 0.84, 0.7);
      }
      for (let _i = 0; _i < _lb.length; _i++)
        _sIdx.push(0, _i + 1, ((_i + 1) % _lb.length) + 1);
      const _sGeo = new Ee();
      _sGeo.setAttribute("position", new qe(new Float32Array(_sPos), 3));
      _sGeo.setAttribute("uv", new qe(new Float32Array(_sUv), 2));
      _sGeo.setAttribute("color", new qe(new Float32Array(_sCol), 3));
      _sGeo.setIndex(_sIdx);
      _sGeo.computeVertexNormals();
      const _sandM = new Yt({
        color: "#ffffff",
        vertexColors: !0,
        roughness: 0.92,
        metalness: 0.02,
      });
      const _sandMesh = new Y(_sGeo, _sandM);
      _sandMesh.name = "LarvottoSand";
      _sandMesh.receiveShadow = !0;
      _lbGrp.add(_sandMesh);
      // Shallow turquoise water lip along seaward shoreline
      const _wPos = [],
        _wIdx = [];
      for (let _i = 6; _i <= 9; _i++) {
        const [bx, bz] = _lb[_i],
          dx = bx - _cx,
          dz = bz - _cz,
          ln = Math.hypot(dx, dz) || 1;
        _wPos.push(
          bx - (dx / ln) * 6,
          -0.08,
          bz - (dz / ln) * 6,
          bx + (dx / ln) * 18,
          -0.11,
          bz + (dz / ln) * 18,
        );
      }
      for (let _i = 0; _i < 3; _i++) {
        const a = _i * 2;
        _wIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
      const _wGeo = new Ee();
      _wGeo.setAttribute("position", new qe(new Float32Array(_wPos), 3));
      _wGeo.setIndex(_wIdx);
      _wGeo.computeVertexNormals();
      _lbGrp.add(
        new Y(
          _wGeo,
          new Yt({
            color: "#2dd4cf",
            roughness: 0.18,
            metalness: 0.1,
            transparent: !0,
            opacity: 0.45,
            depthWrite: !1,
          }),
        ),
      );
      // Landward stone promenade retaining wall
      const _swM = new Yt({
        map: _monStoneTex,
        color: "#dcd4c6",
        roughness: 0.88,
        metalness: 0.04,
      });
      for (let _i = 0; _i < 5; _i++) {
        const [ax, az] = _lb[_i],
          [bx, bz] = _lb[_i + 1],
          dx = bx - ax,
          dz = bz - az,
          ln = Math.hypot(dx, dz);
        const _w = new Y(new yt(ln + 1, 3.4, 2.8), _swM);
        _w.position.set((ax + bx) * 0.5, 0.7, (az + bz) * 0.5);
        _w.rotation.y = -Math.atan2(dz, dx);
        _lbGrp.add(_w);
      }
      // Beach umbrellas & loungers on upper sand
      const _uCols = ["#d9534f", "#2b7de9", "#f0ad4e", "#ffffff", "#10b981"],
        _uPoleM = new Yt({ color: "#e2e8f0", roughness: 0.4, metalness: 0.6 }),
        _loungM = new Yt({ color: "#f8fafc", roughness: 0.75 });
      for (let _ui = 0; _ui < 14; _ui++) {
        const _t0 = (_ui + 0.5) / 14,
          _ux = _e.lerp(908, 972, _t0) + Math.sin(_ui * 2.3) * 12,
          _uz = _e.lerp(-88, 36, _t0) + Math.cos(_ui * 1.9) * 12;
        if (!_monInPoly(_ux, _uz, _lb)) continue;
        const _pl = new Y(new hn(0.06, 0.06, 2.3, 6), _uPoleM);
        _pl.position.set(_ux, 1.55, _uz);
        _lbGrp.add(_pl);
        const _cn = new Y(
          new Yr(1.75, 0.72, 8),
          new Yt({ color: _uCols[_ui % _uCols.length], roughness: 0.78 }),
        );
        _cn.position.set(_ux, 2.75, _uz);
        _lbGrp.add(_cn);
        const _lg = new Y(new yt(0.8, 0.26, 1.95), _loungM);
        _lg.position.set(_ux + 1.1, 0.58, _uz);
        _lg.rotation.y = 0.4;
        _lbGrp.add(_lg);
      }
      _mergeStaticGroup(_lbGrp, new Set());
      _lbGrp.traverse((o) => {
        if (o.isMesh) o.castShadow = !1;
      });
      e.add(_lbGrp);
      // Palm trees along Larvotto promenade
      const _palmProto = _mb.buildRivieraDatePalm();
      for (let _pi = 0; _pi < 6; _pi++) {
        const [ax, az] = _lb[_pi],
          [bx, bz] = _lb[Math.min(_pi + 1, 5)];
        const _pm = _palmProto.clone();
        _pm.position.set(ax * 0.6 + bx * 0.4, 1.3, az * 0.6 + bz * 0.4);
        _pm.rotation.y = _pi * 1.1;
        e.add(_pm);
      }
    }
    // Exact 500 Zero-Clip Buildings from monaco_v82_layout.json, textured with 6 WebPs & merged
    {
      const _boxUV = (geo, sc = 0.08) => {
        const p = geo.attributes.position,
          nm = geo.attributes.normal;
        if (!p || !nm) return geo;
        const u = new Float32Array(p.count * 2);
        for (let k = 0; k < p.count; k++) {
          const x = p.getX(k),
            y = p.getY(k),
            z = p.getZ(k),
            ax = Math.abs(nm.getX(k)),
            ay = Math.abs(nm.getY(k)),
            az = Math.abs(nm.getZ(k));
          if (ax >= ay && ax >= az) {
            u[k * 2] = z * sc;
            u[k * 2 + 1] = y * sc;
          } else if (ay >= ax && ay >= az) {
            u[k * 2] = x * sc;
            u[k * 2 + 1] = z * sc;
          } else {
            u[k * 2] = x * sc;
            u[k * 2 + 1] = y * sc;
          }
        }
        geo.setAttribute("uv", new qe(u, 2));
        return geo;
      };
      const _colGeo = (geo, hex) => {
        const c = new Mt(hex),
          cnt = geo.attributes.position.count,
          a = new Float32Array(cnt * 3);
        for (let k = 0; k < cnt; k++) {
          a[k * 3] = c.r;
          a[k * 3 + 1] = c.g;
          a[k * 3 + 2] = c.b;
        }
        geo.setAttribute("color", new qe(a, 3));
        return geo;
      };
      const _mFac = new Yt({
        map: _monFacTex,
        vertexColors: !0,
        roughness: 0.74,
        metalness: 0.05,
      });
      const _mTwr = new Yt({
        map: _monTowerTex,
        vertexColors: !0,
        roughness: 0.36,
        metalness: 0.28,
      });
      const _mTwn = new Yt({
        map: _monTownTex,
        vertexColors: !0,
        roughness: 0.78,
        metalness: 0.04,
      });
      const _mRof = new Yt({
        map: _monRoofTex,
        vertexColors: !0,
        roughness: 0.82,
        metalness: 0.04,
      });
      const _mStn = new Yt({
        map: _monStoneTex,
        vertexColors: !0,
        roughness: 0.9,
        metalness: 0.04,
      });
      const _mLim = new Yt({
        map: _monLimeTex,
        vertexColors: !0,
        roughness: 0.84,
        metalness: 0.04,
      });
      const _bSpecs500 = [
        [391.5, -205.4, 14, 15.7, 22.6, 1.2, 0],
        [-119.9, 188.4, 13.3, 26, 23, 2.913, 1],
        [-86.4, 276, 13.7, 25, 23.9, -2.117, 1],
        [-78.1, 91.1, 15.4, 17.7, 15.3, 2.672, 1],
        [502.8, -166, 19.1, 27.4, 16.1, 1.214, 1],
        [32.5, -125.4, 14.7, 20.6, 21.6, 2.653, 0],
        [733.1, -243.9, 13.3, 16.3, 17.9, 1.552, 1],
        [828.1, -186.3, 17.8, 22.1, 17.2, -0.142, 0],
        [705.7, -243, 17.1, 26.7, 23.9, 1.469, 1],
        [321.6, -224, 18.9, 17.9, 17.7, 1.206, 0],
        [-43.7, 314.1, 12, 26.7, 23.4, -2.184, 1],
        [416.6, -185.5, 18.7, 22.9, 21.7, 1.204, 1],
        [-131.8, 221.4, 19.1, 27.2, 17.1, -3.119, 0],
        [-51.4, 15.9, 12.1, 26.7, 15.3, 2.653, 0],
        [162.8, -284, 16.1, 16.6, 19.1, 1.483, 1],
        [-12.7, 321.4, 13.1, 21.8, 18.2, -2.174, 0],
        [50, 370.3, 12.3, 25.6, 21.1, -1.925, 0],
        [58.1, -178.3, 15.9, 20.4, 22.4, 2.653, 1],
        [112.9, 339.8, 15.4, 27.6, 21.7, -0.588, 0],
        [8.8, 337.4, 17.4, 19.9, 16, -2.146, 1],
        [221.4, -277.9, 15.5, 19.8, 20, 1.202, 1],
        [368.8, -214.8, 18, 23.8, 19.6, 1.199, 0],
        [44.9, -144.5, 17.3, 27, 16.5, 2.653, 1],
        [-42.7, 41.7, 12.9, 17.6, 18.4, 2.653, 1],
        [-108.1, 117.2, 16, 17.1, 23.8, 2.69, 1],
        [-121.8, 244, 14.1, 22.1, 16.6, -2.788, 0],
        [875.9, -140.8, 14.3, 27.6, 15.4, 0.886, 1],
        [478.9, -178.7, 19.5, 25.3, 20.8, 1.209, 0],
        [-19, -7.1, 14.1, 19.4, 19.4, 2.653, 1],
        [-66, 49.8, 13.9, 23.2, 18.7, 2.638, 1],
        [584.2, -128.8, 17.1, 17.3, 20.6, 1.273, 1],
        [73.6, -206.9, 17.1, 18.8, 15.5, 2.653, 0],
        [237.7, -258.5, 16.6, 25.2, 19.1, 1.212, 0],
        [807.1, -232.4, 19.1, 24.2, 15.8, 0.672, 1],
        [78.3, 368.6, 15.2, 16.5, 18.4, -1.523, 1],
        [765.7, -253.2, 15.4, 23.4, 15.1, 1.58, 1],
        [290.2, -232.1, 18, 24.4, 16.3, 1.214, 0],
        [902.2, -129.6, 12.7, 17, 19.3, 0.817, 0],
        [271.7, -249.5, 18.6, 22.9, 14.4, 1.215, 1],
        [-111.9, 278.9, 14.5, 24.8, 22.8, -2.319, 0],
        [-94.4, 127.8, 12.1, 20.5, 22.2, 2.692, 1],
        [341.7, -219.7, 15.5, 27.7, 15, 1.203, 0],
        [190.5, -271.1, 19.3, 22.8, 21.5, 1.104, 1],
        [97.3, -234, 19.4, 16.1, 16.8, 2.627, 0],
        [857.8, -158, 16.4, 17.4, 17.1, 1.016, 0],
        [448, -183.2, 16.8, 18.2, 23.8, 1.214, 0],
        [552.5, -136.2, 14.9, 27.7, 20.2, 1.306, 0],
        [21.8, -88.6, 16.4, 20.9, 17.5, 2.653, 0],
        [-112.2, 156.1, 17.8, 15.4, 15.7, 2.754, 1],
        [21.2, 358.7, 18.6, 21, 14.2, -2.01, 1],
        [-66.5, 306.9, 16.5, 22.6, 15.8, -2.096, 1],
        [-34.2, -14.3, 12.7, 27.6, 19.7, 2.653, 1],
        [785.9, -248.6, 12.6, 20.3, 15.4, 1.387, 0],
        [729.7, -259.8, 14.3, 25.9, 21, 1.552, 1],
        [-24.3, 337.2, 16.8, 22.6, 23.8, -2.186, 1],
        [828.3, -212.5, 15.3, 26.7, 22.1, 0.323, 1],
        [-72, 72.7, 16.3, 21.6, 18.3, 2.653, 0],
        [813.8, -165.3, 19.5, 17.3, 14.7, -0.551, 0],
        [697.3, -262.5, 14.7, 24.7, 21.2, 1.478, 0],
        [890.1, -151.5, 15.6, 20, 15.7, 0.886, 1],
        [-31.9, 19.6, 13.9, 22.3, 14, 2.653, 0],
        [119.8, 318.6, 14.8, 21.6, 14.7, -0.333, 1],
        [520.1, -145.1, 14.7, 21.2, 18.3, 1.227, 0],
        [122.2, 358.9, 12, 23.1, 21.2, -0.672, 0],
        [-85.6, 301.4, 16.3, 21.9, 15, -2.087, 0],
        [433.1, 46.7, 15.2, 19.2, 16, -1.901, 1],
        [171.8, -224.8, 15, 25.3, 16.5, 1.104, 1],
        [139.6, -197.8, 17.3, 21.4, 20.3, 2.657, 0],
        [646.2, -122.7, 13.8, 18.9, 18.7, 2.828, 1],
        [-57.6, 223.4, 13.5, 18.7, 13.2, -2.197, 0],
        [204.3, -72.5, 15.8, 14.5, 17.7, -2.253, 0],
        [900.3, -44.8, 16.8, 15.9, 17.6, -0.363, 1],
        [703.5, -190.2, 19.9, 15.2, 20.8, 1.473, 0],
        [590.9, 70.4, 19.3, 20.3, 13.4, -1.589, 1],
        [662.9, -198.9, 14.1, 14.2, 18.3, 1.896, 0],
        [446.7, -114.7, 16, 25.1, 21.8, 1.21, 1],
        [78.1, -84.4, 14.7, 19.9, 16.9, 2.653, 0],
        [770, -192.4, 17.7, 24.7, 15.6, -0.238, 0],
        [793.9, 34.9, 19.2, 25.7, 19.5, -1.112, 1],
        [535.8, -86.3, 18.5, 23.8, 18.9, 1.281, 0],
        [102.3, -22.8, 13.8, 14.1, 14.9, 0.036, 0],
        [489.7, -98.4, 13.6, 21.1, 13.3, 1.22, 0],
        [741.2, -190.1, 13.8, 16.4, 13.9, 1.572, 1],
        [404.6, 34.8, 17.3, 19.5, 17.5, -1.848, 1],
        [351.9, -164.9, 16.9, 18.6, 17.8, 1.199, 0],
        [810.1, -119.7, 13, 17.8, 20, 2.479, 1],
        [92, 181.6, 16.2, 14.6, 21.7, -0.161, 1],
        [649.7, -171.2, 18.5, 22.2, 20.7, -3.137, 1],
        [850.1, 14.4, 12.7, 23.3, 14.2, -1.066, 0],
        [716.1, -118.4, 19.9, 14.6, 14.7, -0.359, 1],
        [109.6, -132.3, 13.9, 22.5, 13.5, 2.653, 0],
        [151, -215.7, 12.9, 14.8, 13.1, 2.668, 1],
        [586.4, -84.7, 15.5, 19.9, 15.7, 1.469, 0],
        [721.3, 57.4, 18, 19.2, 14.5, -1.239, 1],
        [287.9, -9.4, 18, 19.2, 21.2, -2.368, 1],
        [424.3, -126.7, 12.2, 25.7, 16, 1.213, 0],
        [100.5, 209.6, 15.2, 21.1, 19.4, -0.001, 1],
        [227.3, -209.3, 14.6, 23.7, 16.2, 1.212, 0],
        [508.2, -94.3, 15.8, 24.7, 14.9, 1.235, 1],
        [325.9, 39.4, 17.8, 16.4, 20.4, -2.597, 0],
        [52.2, 290.8, 19.6, 16.1, 16.6, -2.079, 1],
        [89.9, 251.7, 12.5, 22.3, 13.9, -0.138, 0],
        [127.2, 78.9, 16.6, 19.1, 15.6, -0.309, 1],
        [836.6, -90.8, 19.1, 21.5, 20.8, 0.874, 1],
        [756.4, -163.4, 17.6, 25.5, 15.5, -0.653, 1],
        [550.7, 68.9, 12.8, 18.5, 16.5, -1.724, 0],
        [833.5, 20.2, 12.2, 16.8, 14.7, -1.085, 0],
        [488.1, 57.1, 17.3, 23.1, 18.5, -1.858, 0],
        [90.4, -103.3, 19.1, 16.5, 15.9, 2.653, 0],
        [468.2, 39.7, 17.6, 21.2, 18.5, -1.845, 1],
        [804.7, -76.1, 15.4, 20.1, 15.5, 2.7, 1],
        [608, 87.8, 18.2, 20.9, 14.9, -1.556, 0],
        [516.8, 66.8, 20, 24.1, 14.5, -1.828, 0],
        [67.1, -64.7, 12.2, 23.1, 20.3, 2.653, 1],
        [-8.3, 269.5, 15.6, 22, 19.4, -2.189, 0],
        [774.1, 44.7, 12.6, 24.3, 15.5, -1.133, 1],
        [637.2, 69.3, 14.3, 21.7, 20.6, -1.487, 0],
        [672.2, 66, 18.7, 23.6, 15.9, -1.409, 1],
        [860, -100.8, 17.6, 15.6, 20.7, 0.845, 0],
        [702.6, -82.8, 16.1, 24.1, 21.1, -0.088, 0],
        [312.3, 9.9, 16.3, 20.8, 21.9, -2.506, 1],
        [756.7, -36.1, 16.9, 22.6, 15.3, 1.58, 0],
        [248.9, -186.3, 19.2, 14.8, 17.5, 1.215, 0],
        [122, -91.9, 15, 24.3, 15.2, -0.756, 0],
        [81.5, 284.6, 16.7, 16.2, 13.5, -0.232, 0],
        [328.9, -176.1, 17.2, 21, 17.3, 1.202, 1],
        [46.6, -8.1, 14.6, 21.7, 16.3, 2.653, 0],
        [143.5, -101.7, 12.8, 20.4, 19.6, -1.106, 1],
        [19.5, 283, 18.9, 18.7, 14.9, -2.181, 0],
        [840.5, -115.3, 18.6, 16.7, 18, 0.94, 0],
        [357, 31.1, 15.1, 15.6, 17.2, -1.365, 1],
        [120.5, 20.3, 18.7, 23.8, 18.2, 0.221, 0],
        [456.3, 61.1, 14, 18.4, 21.6, -1.84, 1],
        [326.3, -155.5, 16.5, 16.8, 14.2, 1.202, 0],
        [560.4, -77.5, 19.6, 18.9, 15.9, 1.267, 1],
        [108.8, 0.4, 14.9, 18.6, 14, 0.145, 1],
        [720.8, -138, 14, 16.9, 16.3, -0.455, 1],
        [-37.7, 135.2, 16.8, 24.3, 16.8, 2.686, 0],
        [622.2, -84.9, 13.2, 17.2, 20.8, 2.056, 0],
        [372.7, -149.5, 14.9, 15.5, 18.1, 1.2, 0],
        [478, -117.1, 18.2, 25.5, 17.5, 1.211, 0],
        [274.8, -188.1, 12, 25.4, 15.2, 1.214, 1],
        [885.9, -67, 13.2, 25.5, 17.3, 0.787, 0],
        [712.1, -31.9, 15, 23, 19.4, 0.756, 0],
        [-31.7, 248.7, 17.1, 14.3, 16.1, -2.083, 1],
        [232.3, -64.9, 17.3, 20.4, 17, -2.24, 0],
        [133.8, -70.7, 13.7, 24.9, 20.7, -0.576, 0],
        [702, 69.5, 19.2, 20.2, 15, -1.335, 0],
        [741.7, 57.6, 19, 15.5, 14.2, -1.202, 0],
        [405.2, -135.7, 12.7, 14.6, 18.4, 1.207, 1],
        [55.8, -38.7, 13.2, 23.1, 18.4, 2.653, 1],
        [121.5, -39.6, 15.2, 15.7, 21.7, -0.142, 0],
        [655.6, -141, 13.7, 18.7, 13.5, 2.978, 0],
        [-41.7, 160, 16.6, 20.3, 15.2, 2.69, 1],
        [729.9, -169.2, 15, 19.3, 16.5, -0.626, 0],
        [776.3, -53.7, 18.2, 22.4, 14.4, 2.41, 0],
        [131.2, 51, 19.5, 21.1, 13.2, 0.509, 0],
        [347.6, -147.8, 12.4, 16.2, 18.5, 1.199, 0],
        [-56.1, 185.5, 18.1, 21.5, 17.7, 2.789, 1],
        [206.7, -212.5, 13.2, 17.7, 15.7, 1.207, 1],
        [73.5, 62.2, 12.6, 27.1, 21.9, 0.221, 1],
        [-35.4, 202.2, 12.6, 27.9, 16.7, -2.141, 0],
        [36.1, 161.8, 14.8, 19.2, 13.4, 2.748, 1],
        [28.9, 97.3, 13.4, 25.4, 12.4, 2.75, 0],
        [72.8, 228.4, 13.4, 25.8, 17, -2.066, 1],
        [216.4, -92, 14.6, 20.9, 19, -2.357, 0],
        [91.3, 20.4, 13.4, 19.1, 22, 0.191, 0],
        [49.4, 257.2, 14, 24.2, 17.8, -1.316, 1],
        [110.6, 102.2, 12.8, 16.9, 14.9, -0.005, 0],
        [-13.9, 176.9, 14.7, 19.5, 19.5, 2.877, 1],
        [1.9, 220.1, 13.4, 19.3, 19.9, -2.161, 1],
        [85.1, 125.2, 17, 22.3, 19.5, -0.008, 1],
        [40.3, 138.8, 16.6, 25.1, 16.3, 2.564, 0],
        [31.4, 51.7, 13.9, 17.6, 17.3, 0.154, 0],
        [10.8, 248.1, 13.1, 22.7, 21.8, -0.009, 0],
        [7.7, 138.3, 14.6, 24.1, 18.3, 2.633, 0],
        [54.1, 97.4, 19.7, 27.8, 21, -0.232, 1],
        [104.3, 58, 19.2, 17.1, 18, -0.247, 0],
        [94.2, 94.3, 12.3, 17.5, 14.4, -0.086, 0],
        [19.4, 196.8, 19.5, 27.7, 19.7, 2.552, 0],
        [32.3, 236.8, 12.1, 18, 17.9, -2.112, 1],
        [53.9, 216, 16.8, 17.3, 16.7, -0.24, 0],
        [-25.1, 227.8, 13.9, 18.2, 18, -1.912, 1],
        [171.2, -131.1, 19.2, 19.9, 14.6, -1.466, 1],
        [219.6, -142.1, 12.2, 24, 19.8, -2.19, 0],
        [71, 250.9, 12.1, 18.4, 12.1, -2.268, 0],
        [33.5, 215.2, 13.2, 17.4, 12.5, -2.018, 1],
        [244.5, -138, 19, 20.4, 16.8, -2.242, 0],
        [105.7, 122, 15.8, 16.2, 13.6, -0.235, 1],
        [46.3, 28.6, 12.4, 19.5, 20.9, 0.2, 0],
        [55.4, 75.8, 17.3, 20, 15.2, -0.094, 1],
        [53.4, 177, 16.5, 27.8, 21.3, -0.151, 0],
        [229.2, -164.1, 14.4, 18.8, 12.4, -1.862, 0],
        [198.1, -114.9, 14.8, 16.8, 12.7, -1.864, 1],
        [89.7, -46.9, 19.1, 24.2, 18.1, -0.007, 0],
        [241.4, -97.1, 18.2, 21.8, 12.5, -2.385, 0],
        [19.2, 117.7, 16.7, 21.6, 20.8, 2.652, 0],
        [64.8, 122.7, 13.7, 27.6, 13.8, -0.122, 0],
        [272.3, -132.2, 19.7, 16.1, 15.2, -2.196, 0],
        [163.1, -170.5, 12.6, 17.5, 16.8, -1.455, 1],
        [9.7, 88.6, 15.9, 20.4, 21.6, 2.744, 1],
        [-3, 158.8, 19.8, 22.3, 12.9, 2.841, 0],
        [87, -6, 15.2, 26, 14.1, 0.221, 0],
        [144.1, -122.1, 12.4, 19.7, 17.1, -1.404, 0],
        [-5.4, 123.4, 12.5, 27.8, 13.1, 2.565, 0],
        [258.9, -153, 12.9, 25.8, 21.2, -2.301, 1],
        [65.5, 274.3, 13.9, 19.1, 14.4, -0.381, 0],
        [65.2, 13.2, 16.3, 21.3, 21.3, 0.299, 1],
        [224.7, -111.8, 16.3, 26.4, 20.4, -2.341, 1],
        [54.3, 51.4, 14.6, 17.8, 13, 0.187, 1],
        [96, 231.4, 17.5, 24.9, 13.5, -1.676, 0],
        [135.4, -162.9, 13.4, 21.7, 12.5, -1.289, 1],
        [32.4, 77.9, 13.2, 18, 16.2, 2.768, 0],
        [18.3, 156.6, 13.3, 27.9, 15.5, 2.72, 1],
        [100.3, -81, 13.9, 16.5, 17.9, -0.439, 1],
        [-21.1, 142, 12.1, 18.2, 15, 2.771, 0],
        [78.6, 36.4, 13.1, 27.2, 18.7, 0.37, 1],
        [5.2, 182, 12.7, 16.2, 14.6, 2.766, 0],
        [212.6, -166.3, 17.9, 25.8, 12.7, -1.769, 1],
        [78.5, 205.1, 14.1, 16.9, 14.8, -0.023, 0],
        [83, -25.1, 17.3, 19.1, 15.9, -0.002, 1],
        [98.2, 153.3, 16.3, 25.4, 14.3, -0.596, 0],
        [186.9, -174.4, 16.9, 16.3, 13, -1.879, 0],
        [66, 154.1, 19.4, 27.7, 14.6, -0.278, 0],
        [252.9, -112.6, 14.5, 27.7, 15.1, -2.284, 0],
        [688.2, -133.9, 15, 35.9, 18.2, -0.304, 1],
        [464.7, -28.4, 21.6, 34.6, 18.1, 1.039, 0],
        [692.1, -58.5, 17.8, 29, 15.9, 2.636, 2],
        [542.3, -19.5, 21.1, 33.5, 18.2, -1.731, 1],
        [664.3, -62.7, 16.9, 31.7, 15.2, 2.281, 0],
        [637, -16, 15.8, 21.5, 19.3, -1.52, 1],
        [672.7, 5.3, 20, 31.1, 21.7, -1.499, 0],
        [635.6, 10.5, 18.8, 19.3, 22.3, -1.648, 1],
        [272.7, -95.6, 19.2, 20.3, 15.8, 1.245, 1],
        [539.5, 16, 16.5, 25.6, 21.9, -1.923, 0],
        [630, 37.3, 18.1, 31.1, 19, -1.448, 0],
        [677.7, 35.5, 19.5, 33, 22.3, -1.206, 2],
        [481.7, -13.3, 18.5, 26.8, 20.2, 1.079, 1],
        [443.5, 8.4, 22.3, 22.6, 23.5, -1.803, 1],
        [508.5, -33.3, 20.6, 22.3, 20.9, 1.084, 1],
        [588.3, 17.4, 23.7, 35.3, 17.6, -1.523, 1],
        [341.5, -67.3, 18.3, 18.2, 21.7, 1.203, 0],
        [512.1, 32.1, 16.3, 35.8, 20.1, -1.7, 1],
        [742.2, 25.7, 16.3, 24.5, 17.3, -1.24, 2],
        [489.4, -73.2, 22.8, 18.9, 16.5, 1.11, 0],
        [628.2, -53.7, 15.3, 32.1, 20.4, 2.086, 2],
        [366.7, -53.7, 20.3, 36.6, 21.5, -1.451, 1],
        [465, -54.6, 20.3, 33.6, 22.3, 1.29, 1],
        [297.9, -126.9, 14.5, 37.1, 16.8, 1.214, 2],
        [433.9, -28.9, 19.5, 21.2, 21.4, -1.85, 1],
        [701.9, 19.2, 15, 19.8, 18.2, -1.323, 0],
        [598.1, 43, 22.4, 32.1, 21.6, -1.512, 1],
        [761.8, 4, 22.1, 24.3, 16.7, -1.034, 1],
        [414.8, -71.2, 22.1, 27.2, 22.9, 1.056, 2],
        [679.5, -168.9, 22.9, 23.4, 18.5, 2.213, 2],
        [403.3, 1, 19, 36.9, 17.5, -1.703, 2],
        [737.4, 6, 16, 21.3, 15.6, -1.025, 2],
        [533, 46.6, 21.7, 35.3, 21.3, -1.909, 1],
        [370.8, -6.8, 21.6, 21, 16, -1.484, 1],
        [429.6, -100.8, 14.5, 26, 16.3, 1.312, 0],
        [327.8, -97.7, 20.6, 18.7, 18.5, 1.256, 1],
        [467.8, 12.7, 16.5, 37.9, 14.9, -1.756, 1],
        [582.6, -22.6, 15.2, 18.2, 17.2, -1.692, 2],
        [835.5, -1, 14.9, 25.5, 15.3, 0.347, 2],
        [678, -104, 23.5, 19.6, 18.9, 2.608, 0],
        [294.3, -160.5, 21, 27.6, 17.8, 1.097, 1],
        [363.5, -120.6, 21.4, 21.5, 21.4, 1.359, 0],
        [689.3, -26.9, 16.5, 18.9, 18.9, -1.171, 1],
        [540.9, -53.8, 14.2, 21.7, 18.7, 1.366, 2],
        [184.8, -153.3, 17.5, 34.3, 19.9, 1.276, 2],
        [376.4, -80.6, 17.1, 29.8, 23.5, 1.133, 1],
        [307.9, -77.6, 15.5, 28.4, 22.5, 1.124, 0],
        [604.7, -8.9, 16.7, 24.6, 14.3, -1.521, 1],
        [570.2, 43.5, 17.1, 22.5, 17.6, -1.531, 1],
        [724.8, -51.2, 17.7, 23.4, 22.3, -0.967, 1],
        [336.9, -14.8, 23.2, 23.9, 21.6, -1.243, 1],
        [404.1, -114.3, 14.4, 34.2, 16.6, 1.32, 0],
        [326.9, -128.5, 23.1, 19.1, 16.4, 1.063, 2],
        [398.6, -42.3, 19.3, 18.7, 18, 1.191, 0],
        [588.5, -61.3, 14, 22.2, 15.4, 1.527, 1],
        [433.2, -50.9, 14.6, 20.9, 21, 1.262, 2],
        [515.8, -2.1, 21.6, 22.6, 18.3, -1.814, 0],
        [346.1, -89.5, 18.8, 36.7, 15.5, 1.339, 0],
        [303, -27.5, 17.8, 22.4, 19, -0.787, 1],
        [703.4, -152.6, 14.2, 21.6, 15.5, 2.603, 2],
        [830.6, -66.1, 14.6, 32.8, 15.7, -1.09, 1],
        [389.6, -95.4, 14.6, 18.9, 17.6, 1.235, 2],
        [324.9, -38.8, 22.2, 29.2, 16.5, -1.169, 0],
        [210.8, -188.1, 16.8, 26.7, 19.6, 1.203, 2],
        [866.7, -11.8, 16.9, 25.5, 16.5, 0.639, 2],
        [702.7, -11.7, 15.4, 21.2, 14.2, -1.334, 0],
        [662.8, -30.2, 16.5, 31.1, 23.2, -1.322, 2],
        [650.6, -86.2, 18.9, 26.3, 14.1, -0.038, 0],
        [463.1, -78.7, 17.5, 23.7, 23.5, 1.271, 0],
        [565.2, -4.3, 21.4, 32.4, 16.2, 1.393, 0],
        [734.2, -19.7, 15, 36.1, 17.1, -1.287, 0],
        [608.2, -36.4, 17.1, 32.9, 21.3, 1.618, 2],
        [560.2, -39.7, 19.1, 21.8, 14.8, 1.33, 0],
        [708, 38.8, 15.4, 30.3, 22.3, -1.335, 1],
        [611.2, 19.6, 14.2, 27.2, 16.2, -1.649, 2],
        [679, -76.5, 18.1, 22.6, 16.4, 2.553, 2],
        [508.1, -57.2, 17.1, 18.3, 15.4, 1.148, 2],
        [379.6, 14.1, 14.5, 18.4, 16.7, -1.643, 2],
        [724.2, -92.8, 16.5, 22.2, 21.7, 2.931, 2],
        [564.4, 22.6, 16.5, 27.4, 18.5, -1.774, 0],
        [651, 37, 18.6, 18.6, 16.9, -1.483, 0],
        [296.6, -107.1, 16.1, 24, 18.7, 1.321, 0],
        [274, -166.6, 16.3, 24.5, 15.2, 1.34, 2],
        [309.2, -278.8, 21.1, 28.9, 21.6, 1.285, 0],
        [-60.9, -73, 20.9, 22.2, 19.4, 2.529, 1],
        [740.7, -295, 20.6, 28.6, 21, 1.468, 2],
        [-22.2, -100.7, 18.4, 38.5, 14.6, 2.808, 1],
        [862.2, -188.7, 23.1, 22.7, 23.4, 1.065, 0],
        [943.8, -153.8, 20.8, 33.5, 14.1, 0.806, 2],
        [574.7, -251.7, 22.1, 34.1, 22.5, 2.39, 1],
        [612.8, -310.6, 22, 27.6, 20.2, 1.973, 1],
        [81.3, -252.2, 18.4, 38.1, 21.3, 2.455, 0],
        [407.7, -271.1, 21.1, 38.8, 16.7, 1.028, 2],
        [714.2, -312.3, 16.1, 35.6, 19.8, 1.52, 0],
        [-20.9, -149.2, 16.8, 27.9, 16.2, 2.75, 2],
        [37.7, -255.5, 15.2, 26.5, 20.4, 2.522, 0],
        [232.5, -320, 23.2, 36, 18.4, 1.281, 2],
        [398.9, -242.3, 23.6, 32.1, 19.2, 1.123, 1],
        [367.2, -248, 18, 33.2, 16, 1.285, 0],
        [919.4, -183, 22.4, 31, 16.9, 0.822, 1],
        [16.1, -154.1, 18.7, 20.2, 23.2, 2.776, 0],
        [457.7, -222.8, 19.5, 34.2, 15, 1.132, 1],
        [707.2, -290.6, 17.7, 35.6, 15.6, 1.47, 1],
        [272.1, -307, 20.8, 36, 20.7, 1.369, 2],
        [209.4, -319.1, 17, 20.3, 15.7, 1.214, 1],
        [858.6, -226.4, 15.7, 28.4, 15.5, 1.117, 2],
        [358.1, -274.1, 21.3, 41.5, 23.4, 1.218, 1],
        [56.3, -229.7, 18.5, 22.4, 22.5, 2.785, 2],
        [492.3, -222.1, 23.5, 36.3, 18, 1.259, 0],
        [-73.8, -39.3, 16.7, 28.9, 20.8, 2.61, 0],
        [892.2, -194.1, 19.8, 28.4, 16.7, 1.129, 0],
        [934.5, -126.5, 22.1, 23.4, 23.8, 0.701, 0],
        [763.1, -283.5, 18.3, 33.2, 19.1, 1.46, 2],
        [40, -202.8, 21, 32.3, 21.3, 2.719, 0],
        [511.3, -207.9, 16.6, 33.2, 15.8, 1.128, 2],
        [55.5, -268.7, 23.4, 25, 16.1, 2.536, 2],
        [454.9, -250.2, 21.8, 34, 14.7, 1.229, 0],
        [421.3, -227.2, 18.9, 35.5, 19, 1.137, 2],
        [259.4, -285.2, 16.1, 34.5, 19.5, 1.067, 1],
        [-27.4, -65.4, 16.8, 21.8, 14.6, 2.752, 1],
        [591.4, -287.4, 14.8, 29.2, 15.1, 2.219, 1],
        [10, -126.6, 14.8, 25.9, 21, 2.622, 1],
        [97, -330.3, 16.5, 21.5, 14.3, 1.932, 2],
        [6.3, -187, 17.5, 41, 19.8, 2.537, 2],
        [788.7, -307.3, 16.7, 35.1, 22.4, 1.34, 0],
        [973.2, -152.1, 17.3, 24, 17.1, 0.838, 0],
        [226.4, -297, 14, 21.8, 22.2, 1.286, 1],
        [959, -136.7, 15, 40.5, 18.9, 0.905, 2],
        [636.5, -319, 15.8, 35.4, 17.2, 1.688, 2],
        [802.1, -280.8, 18.1, 28.5, 18.5, 1.368, 0],
        [32.9, -232.2, 14.2, 29.2, 14.7, 2.613, 0],
        [66.4, -303.8, 19, 34.1, 18.6, 2.486, 2],
        [344.6, -250.8, 14.4, 21.8, 20.3, 1.336, 1],
        [306.9, -252.4, 18.6, 32.6, 14.6, 1.11, 1],
        [-47.1, -42.9, 20.6, 28.5, 21.8, 2.728, 1],
        [34.8, -175.6, 15, 37.4, 15.9, 2.776, 0],
        [10.8, -220.2, 18.2, 27.4, 22.6, 2.577, 0],
        [286.2, -281.6, 14, 36.4, 15, 1.036, 0],
        [670.1, -324.6, 22.2, 41.4, 23.8, 1.435, 0],
        [-56.4, -101.7, 20.4, 29.3, 21.2, 2.532, 1],
        [160.9, -325.3, 14.3, 36, 22.6, 1.646, 2],
        [-39.7, -118.5, 17.4, 39.7, 16.2, 2.622, 1],
        [184.6, -309.3, 22.7, 36.5, 16.9, 1.205, 0],
        [681.9, -286, 20.5, 40.4, 18.3, 1.381, 2],
        [832.6, -241.1, 14.3, 33.4, 22, 0.566, 2],
        [765.8, -320.6, 20.2, 25.5, 14.3, 1.537, 2],
        [2.9, -95.5, 15.1, 20.7, 15.4, 2.73, 2],
        [122.6, -332.7, 15.2, 27.4, 22.5, 1.932, 0],
        [315.3, -306.7, 23, 25.3, 21.3, 1.161, 2],
        [515.4, -183.9, 14.9, 23.4, 16, 1.188, 0],
        [833, -276.4, 19.9, 27.9, 15.7, 0.92, 1],
        [147.2, -354.3, 22.3, 29.1, 16.6, 1.498, 2],
        [426.3, -256.7, 19.7, 31.7, 15.1, 1.313, 0],
        [-42.4, 474.6, 14.4, 14.5, 16.2, 3.041, 1],
        [46, 562.3, 14, 21.8, 13.7, 1.632, 1],
        [146.2, 514.7, 11.6, 15, 14.9, 0.485, 1],
        [107.9, 508.4, 11.5, 17.1, 13.6, 0.66, 1],
        [-21.4, 474.5, 14.6, 13.2, 13.9, 3.013, 1],
        [136.2, 463.7, 13.5, 19.4, 13.9, 6.268, 1],
        [41.2, 408.6, 11.3, 16, 14.5, 4.523, 1],
        [64.1, 553.5, 12.6, 16.1, 11.8, 1.435, 1],
        [17.2, 391.5, 15.8, 18.8, 15.5, 4.27, 1],
        [142.9, 425.8, 13.8, 17.6, 10.9, 5.876, 1],
        [109.5, 416.1, 10.7, 13.5, 13.6, 5.579, 1],
        [-2.1, 427.8, 11.2, 20.6, 12.7, 3.744, 1],
        [-33.7, 417.9, 15, 17, 15.4, 3.644, 1],
        [-25.3, 511.2, 12.8, 13.1, 14.3, 2.603, 1],
        [72.2, 395.7, 15.7, 17.8, 16.5, 4.995, 1],
        [74, 525.7, 14.3, 14.5, 12.3, 1.223, 1],
        [111.8, 540, 13.5, 21.7, 11.7, 0.898, 1],
        [85.6, 557.3, 14.8, 21.4, 16.1, 1.222, 1],
        [92.3, 391.9, 14.3, 18, 15.9, 5.216, 1],
        [123.1, 431.5, 13.5, 20.9, 10.9, 5.843, 1],
        [-12.7, 380.3, 13.4, 15.5, 16.4, 4.06, 1],
        [30.4, 528.2, 15.6, 17, 11.2, 1.9, 1],
        [19, 552, 11.3, 15.2, 12.5, 1.933, 1],
        [91.7, 534.5, 14.9, 21.5, 10.5, 1.052, 1],
        [49.9, 391.8, 11.3, 13.8, 15.9, 4.683, 1],
        [12.9, 538.2, 10.9, 14.9, 13.1, 2.061, 1],
        [-17.4, 545.7, 12.8, 17.6, 16.1, 2.281, 1],
        [141.3, 494.3, 12.6, 14.9, 11, 0.317, 1],
        [531.8, -308.6, 23.2, 53.4, 16.1, 1.317, 2],
        [-230.1, 193.6, 16.7, 43.3, 16, 3.145, 0],
        [947.5, -222.7, 25.8, 38.4, 21.5, 0.117, 2],
        [458, -284.3, 20.8, 47.8, 16.6, 1.123, 2],
        [-156.1, -104.4, 24.8, 46.3, 23.9, 2.676, 0],
        [1005.5, -184.6, 16.1, 30.8, 23, 0.941, 2],
        [334.7, -384.7, 24.8, 52.4, 16.5, 1.266, 0],
        [-156.8, -33, 22, 46.4, 21.5, 2.83, 2],
        [984.7, -242.9, 26.8, 29.7, 18.5, 0.877, 0],
        [534.2, -247.7, 20, 30, 22.2, 1.328, 2],
        [-55.6, -200, 18.4, 37.7, 18.5, 2.653, 2],
        [176.3, -371.7, 26, 42.8, 17.3, 1.47, 2],
        [922.2, -295.8, 18.5, 56.5, 19.1, 0.931, 0],
        [-31.4, -319.4, 20.3, 47.7, 18.3, 2.517, 2],
        [375.1, -357.4, 19.6, 29.7, 20, 1.274, 0],
        [-125.5, 23.6, 18.3, 51.9, 18.1, 2.591, 2],
        [-111.8, 378.6, 23.6, 50.6, 25.9, -2.208, 2],
        [-207.1, 208.1, 16.5, 52.5, 17, 2.948, 0],
        [-123.9, -132.3, 16.9, 55.8, 25.8, 2.522, 0],
        [-0.7, -303.1, 21.5, 57.4, 23.5, 2.582, 0],
        [958.3, -171.6, 16.3, 40.7, 21.5, 0.881, 2],
        [-136.1, 348.1, 22.7, 54.1, 25.9, -2.158, 2],
        [-155.2, 1.7, 23, 47.7, 18.2, 2.802, 2],
        [-209.2, 74.2, 16.2, 39.6, 16, 2.779, 2],
        [288.2, -385.5, 21.5, 38.6, 20.2, 1.335, 0],
        [264.8, -365.7, 17.4, 32.6, 23.5, 1.239, 2],
        [1025.9, -204.8, 23.2, 28.4, 23.2, 0.746, 0],
        [-22.8, -262.4, 26.5, 41.9, 24.6, 2.609, 2],
        [-129.8, 401, 16.9, 40, 19.5, -2.035, 2],
        [423, -296.8, 17.4, 29.4, 18.4, 1.339, 0],
        [-188.5, 80.8, 19.4, 33.5, 16.7, 2.661, 2],
        [-232.9, 38.4, 17.7, 40.7, 24.6, 2.753, 0],
        [721.5, -384.2, 26.2, 55.1, 23.3, 1.598, 0],
        [-57.5, -225.1, 25.6, 52, 16.7, 2.638, 2],
        [772.9, -371.5, 26.6, 46.1, 20.6, 1.404, 0],
        [494.5, -273.5, 20.5, 41.8, 22.6, 1.381, 0],
        [-101.7, -214.2, 24, 54.2, 21, 2.717, 0],
        [900, -234.9, 18.1, 41.4, 23.4, 0.827, 2],
        [551.7, -284.7, 26.4, 45.4, 24.5, 1.304, 0],
        [651.2, -384.8, 22.2, 55.5, 20.6, 1.527, 2],
        [368.2, -316.4, 17.9, 56.8, 21.1, 1.372, 2],
        [-195, 12.7, 17.5, 51.4, 17.2, 2.479, 2],
        [-174.1, 338.2, 25.6, 39.3, 23.3, -2.349, 0],
        [965.8, -278.4, 27.4, 55.5, 24.2, 0.77, 2],
        [511.1, -339.3, 25.5, 58.2, 19.2, 2.423, 0],
        [-132.9, -76.9, 17.1, 42, 24.8, 2.759, 0],
        [-235, 92.1, 20.6, 37, 25.8, 2.763, 2],
        [-211.3, 113, 24, 48.5, 25.1, 2.689, 0],
        [115.5, -425.2, 23.1, 30.7, 20, 1.655, 2],
        [290.6, -327.4, 21.1, 40.2, 18.4, 1.305, 0],
        [266, -415.9, 27.8, 31.3, 21.2, 1.235, 0],
        [-70.2, -161, 16.9, 52.8, 24.6, 2.502, 2],
        [747.5, -334.7, 23.5, 34.9, 17.8, 1.569, 0],
        [167.2, -443, 26.6, 52.3, 20.8, 1.47, 2],
        [-247.4, 150.4, 24.5, 55.1, 23.2, 2.853, 0],
        [-109.8, -14.5, 21.7, 55.2, 17.1, 2.523, 2],
        [-265.5, 202.5, 27.5, 42.2, 16.3, 3.196, 2],
        [-190.8, -84.5, 14.9, 26.7, 18, 2.653, 1],
        [-204.4, 45.8, 12.9, 30.2, 11, 2.684, 2],
        [-94.2, 328.6, 18.9, 29.6, 16.3, 0.048, 2],
        [-93, -107.5, 18.9, 26.8, 19.3, 2.653, 0],
        [-219.3, 408.5, 16.8, 25.5, 16.3, 0.203, 0],
        [-84.4, -131.8, 15.5, 15.8, 15, 2.653, 0],
        [-205.6, 316.6, 17.2, 21.1, 15.6, 2.237, 1],
        [-174.7, 175.1, 11.6, 18.8, 17.9, 2.913, 2],
        [-31.5, 443.5, 12.8, 33.6, 12, 2.319, 2],
        [150.3, 447.2, 15.9, 16.2, 13.1, 2.5, 1],
        [184.9, -392.7, 11.2, 32.9, 17.5, 1.45, 2],
        [-189.6, 256.3, 14, 19.3, 20, -2.862, 1],
        [137.7, 403.9, 16.2, 17.9, 12.9, 0.881, 1],
        [558.6, -309.8, 20.2, 26.2, 13, 1.211, 1],
        [-118.3, 299, 13.2, 23.1, 12.6, 1.158, 1],
        [-77.8, 3.3, 15.9, 17, 14.2, 2.653, 0],
        [-76.1, 473.9, 20.5, 39.5, 11, 2.557, 2],
        [-186.5, 379.2, 15.5, 25.9, 11.8, 2.499, 0],
        [243.7, -418.4, 17.7, 40.2, 14.6, 1.207, 2],
        [-154.7, 265, 16.4, 23.1, 12.8, 1.633, 1],
        [-178.1, 67, 16.6, 19.2, 12.9, 2.687, 1],
        [442.9, -349.6, 15.3, 28, 20.6, 1.199, 2],
        [-103.4, -57.9, 16.4, 23.1, 21.7, 2.653, 0],
        [769.1, 29.8, 13.2, 15.7, 12.9, -1.133, 2],
        [-150.6, 431.1, 12.5, 25.2, 11.9, 1.579, 2],
        [-82.8, -268.1, 12.2, 18.4, 19.6, 2.653, 1],
        [-146.2, -58.2, 17.5, 15.1, 12.1, 2.653, 1],
        [-159.7, 197.3, 21.4, 26.1, 20.5, 2.949, 1],
        [929.3, -273.6, 20, 26.5, 12.5, 0.423, 1],
        [365.5, -389.4, 18.2, 27.6, 15.9, 1.212, 0],
        [-159.7, 313.8, 11.4, 18, 17.8, 1.283, 2],
        [-64.4, 381.9, 16.1, 19.6, 20.3, 2.617, 0],
        [175.5, 479.3, 15.1, 24.8, 15.6, 2.784, 2],
        [-116.2, 88.4, 11.7, 20.4, 19.5, 2.686, 1],
        [324.1, -361.4, 16.8, 27.4, 17.8, 1.215, 0],
        [-139.8, -149.2, 20.7, 26.4, 15, 2.653, 1],
        [-98.8, -81.3, 14.3, 20.6, 18.3, 2.653, 0],
      ];
      const _cityGrp = new Re();
      _cityGrp.name = "MonacoCity500";
      _cityGrp.userData.buildingCount = _bSpecs500.length;
      const _citySec = Array.from({ length: 20 }, (_, si) => {
        const g = new Re();
        g.name = `MonacoCity_S${si}`;
        return g;
      });
      let _cSeed = 20250525;
      const _cRnd = () => (
        (_cSeed = (_cSeed * 1664525 + 1013904223) >>> 0),
        _cSeed / 4294967296
      );
      const _tints = [
        [0xf5ebd8, 0xead8be, 0xf2e4ce, 0xe5cfb0],
        [0xf4d8c0, 0xebd0b4, 0xf2e2c4, 0xe8c4b4, 0xd8dfd0],
        [0xeef2f6, 0xe2e8f0, 0xf0ece4, 0xdbe4ec],
      ];
      for (let _bi = 0; _bi < _bSpecs500.length; _bi++) {
        const [cx, cz, w, h, d, rotY, style] = _bSpecs500[_bi];
        const bg = new Re();
        bg.rotation.y = rotY;
        const skG = _colGeo(
            _boxUV(new yt(w + 0.6, 8.0, d + 0.6), 0.1),
            0xd6cfc2,
          ),
          skM = new Y(skG, _mStn);
        skM.position.y = -4.0;
        bg.add(skM);
        const tint = _tints[style][Math.floor(_cRnd() * _tints[style].length)],
          bMat = style === 0 ? _mFac : style === 1 ? _mTwn : _mTwr,
          uvS = style === 0 ? 0.055 : style === 1 ? 0.065 : 0.048,
          bG = _colGeo(_boxUV(new yt(w, h, d), uvS), tint),
          bM = new Y(bG, bMat);
        bM.position.y = h * 0.5;
        bg.add(bM);
        if (style < 2) {
          const rH = 2.4 + _cRnd() * 1.8,
            rG = new Yr(Math.max(w, d) * 0.72, rH, 4);
          rG.rotateY(Math.PI * 0.25);
          rG.scale(w / Math.max(w, d), 1, d / Math.max(w, d));
          rG.computeVertexNormals();
          _colGeo(_boxUV(rG, 0.14), 0xead8cc);
          const rM = new Y(rG, _mRof);
          rM.position.y = h + rH * 0.5;
          bg.add(rM);
        } else {
          const pG = _colGeo(
              _boxUV(new yt(w * 0.72, 3.0, d * 0.72), 0.1),
              0xe6dfd2,
            ),
            pM = new Y(pG, _mLim);
          pM.position.y = h + 1.5;
          bg.add(pM);
        }
        _pog(bg, _monGroundY, cx, cz, 2.0);
        const _bns = t.findNearestS(new L(cx, 0, cz));
        const _bsi = Math.max(
          0,
          Math.min(19, Math.floor((_bns / t.length) * 20)),
        );
        _citySec[_bsi].add(bg);
      }
      for (let _si = 0; _si < 20; _si++) {
        if (_citySec[_si].children.length > 0) {
          _mergeStaticGroup(_citySec[_si], new Set());
          _citySec[_si].traverse((o) => {
            if (o.isMesh) {
              o.castShadow = !1;
              o.receiveShadow = !0;
            }
          });
          _cullSectors[_si].add(_citySec[_si]);
        }
      }
      // Trackside safety props, promenade sidewalks & Riviera palms/cypresses (clear of sea & pit)
      for (const _su of [0.074, 0.225, 0.318, 0.63, 0.79, 0.848]) {
        const _spProps = _mb.buildTracksideSafetyProps();
        _placeAtU(_spProps, _su, -1, 4.5, 0.2, 0);
      }
      for (const _pu of [0.02, 0.15, 0.26, 0.45, 0.68, 0.78]) {
        const _pk = _mb.buildPromenadeSidewalkKit();
        _placeAtU(_pk, _pu, -1, 6.5, 0.2, 0);
        const _pm = _mb.buildRivieraDatePalm();
        _placeAtU(_pm, _pu, -1, 12.5, 0.4, 0);
      }
      for (const _tu of [0.2, 0.31, 0.64, 0.74, 0.92]) {
        const _tr = _mb.buildCoastalTreesPair();
        _placeAtU(_tr, _tu, -1, 16.5, 0.4, 0);
      }
    }
  }
  const Jt = new Je(1, 1);
  Jt.translate(0, 0.5, 0);
  const jt = new Yt({
      map: D,
      alphaTest: 0.4,
      side: sn,
      roughness: 0.9,
      metalness: 0,
    }),
    It = new Yt({
      map: y,
      alphaTest: 0.4,
      side: sn,
      roughness: 0.9,
      metalness: 0,
    });
  (Fc(jt, c, u, "spa-crowd-1"), Fc(It, c, u, "spa-crowd-2"));
  const oe = (T, B, q, O) => {
    if (T.length === 0) return;
    const F = new ii(Jt, q, T.length);
    F.name = O;
    for (let H = 0; H < T.length; H++)
      (F.setMatrixAt(H, T[H]), F.setColorAt(H, B[H]));
    ((F.instanceMatrix.needsUpdate = !0),
      F.instanceColor && (F.instanceColor.needsUpdate = !0),
      (F.castShadow = !1),
      (F.receiveShadow = !1),
      e.add(F));
  };
  (oe(Rt, Vt, jt, "CrowdRow1"), oe(_t, et, It, "CrowdRow2"));
  const te = U,
    fe = new Yt({ map: Go(150), roughness: 0.45 }),
    z = new Yt({ map: Go(100), roughness: 0.45 }),
    Nt = new Yt({ map: Go(50), roughness: 0.45 }),
    st = new Yt({
      map: Cv(),
      emissive: new Mt("#004d2c"),
      emissiveIntensity: 0.4,
      roughness: 0.4,
    }),
    pt = [],
    Ft = t.corners.filter((T) => T.brakingMarker);
  if (Ft.length >= 4)
    for (const T of Ft) pt.push({ s: T.s, side: T.side === "right" ? -1 : 1 });
  else
    pt.push(
      { s: E.s, side: -1 },
      { s: at.s, side: -1 },
      { s: ot.s, side: -1 },
      { s: Wt.s, side: 1 },
      { s: Pt.s, side: -1 },
      { s: Bt.s, side: -1 },
    );
  const _bm200 = _isB ? new Yt({ map: Go(200), roughness: 0.45 }) : null;
  for (const T of pt)
    for (const [B, q] of _isB
      ? [
          [200, _bm200],
          [150, fe],
          [100, z],
          [50, Nt],
        ]
      : [
          [150, fe],
          [100, z],
          [50, Nt],
        ]) {
      const O = nn(T.s - B * 0.72, t.length),
        F = t.sampleAtS(O),
        H =
          F.width * 0.5 +
          (T.side === 1 ? F.runoffRight : F.runoffLeft) * 0.35 +
          2.2,
        Q = Lr(F, F.pos.y),
        ht = Hn(F, new L());
      ((Q.elements[12] += ht.x * T.side * H),
        (Q.elements[14] += ht.z * T.side * H));
      const nt = new Re();
      (nt.applyMatrix4(Q), e.add(nt));
      const zt = new Y(new yt(_isM ? 1.2 : 1.75, _isM ? 0.9 : 1.55, 0.14), q);
      (zt.position.set(0, _isM ? 1.35 : 1.65, 0),
        (zt.castShadow = !1),
        nt.add(zt));
      for (const qt of [-0.62, 0.62]) {
        const Xt = new Y(new yt(0.1, 1.65, 0.1), te);
        (Xt.position.set(qt, 0.8, 0), nt.add(Xt));
      }
    }
  for (const T of t.drsZones)
    for (const B of [-1, 1]) {
      const q = t.sampleAtS(T.startS),
        O = q.width * 0.5 + 2.8,
        F = Lr(q, q.pos.y),
        H = Hn(q, new L());
      ((F.elements[12] += H.x * B * O), (F.elements[14] += H.z * B * O));
      const Q = new Re();
      (Q.applyMatrix4(F), e.add(Q));
      const ht = new Y(new yt(2, 1.25, 0.14), st);
      (ht.position.set(0, 1.85, 0), Q.add(ht));
      const nt = new Y(new yt(0.14, 1.9, 0.14), te);
      (nt.position.set(0, 0.9, 0), Q.add(nt));
    }
  const Dt = new Yt({ color: "#eef1f4", roughness: 0.65 }),
    ne = new Yt({ color: "#f26419", roughness: 0.55 }),
    be = new Yt({
      color: "#102216",
      map: _mkLedPanelTex(),
      emissive: new Mt("#22e07a"),
      emissiveMap: _mkLedPanelTex(),
      emissiveIntensity: 1.15,
      side: sn,
      roughness: 0.35,
      polygonOffset: !0,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -4,
    }),
    Ae = [];
  for (let T = 0; T < 12; T++) {
    const B = nn((T + 0.35) * (t.length / 12), t.length),
      q = t.sampleAtS(B),
      O = T % 2 === 0 ? 1 : -1,
      F = q.width * 0.5 + (O === 1 ? q.runoffRight : q.runoffLeft) + 3.2,
      H = ti(q, O, F, q.pos.y);
    if (
      _isM &&
      ((q.u >= 0.48 && q.u <= 0.61) ||
        (O === 1 && (q.u >= 0.842 || q.u <= 0.112)) ||
        _monIsSea(H.elements[12], H.elements[14]))
    )
      continue;
    const Q = new Re();
    (Q.applyMatrix4(H),
      e.add(Q),
      o.push({ x: H.elements[12], z: H.elements[14], radius: 4.5 }));
    const ht = new Y(new yt(2.8, 3, 2.4), $);
    (ht.position.set(0, -1, 0), Q.add(ht));
    const _ms = _isM ? 0.82 : 1,
      nt = new Y(new yt(2.6 * _ms, 2.5 * _ms, 2.2 * _ms), Dt);
    (nt.position.set(0, 1.75 * _ms, 0), (nt.castShadow = !1), Q.add(nt));
    const zt = new Y(new yt(3 * _ms, 0.32, 2.6 * _ms), ne);
    (zt.position.set(0, 3.1 * _ms, 0), Q.add(zt));
    const qt = new Y(new hn(0.05, 0.06, 4.4 * _ms, 6), te);
    (qt.position.set(1.6 * _ms, 2.2 * _ms, 0.8), Q.add(qt));
    const _ledFrm = new Y(new yt(1.24, 0.82, 0.14), U);
    (_ledFrm.position.set(2.2 * _ms, 4.0 * _ms, 0.8), Q.add(_ledFrm));
    const Xt = new Y(new Je(1.12, 0.7), be);
    (Xt.position.set(2.2 * _ms, 4.0 * _ms, 0.88), Q.add(Xt), Ae.push(Xt));
  }
  {
    const T = new yt(11.5, 1.55, 0.25),
      B = [],
      q = 42;
    for (let O = 0; O < q; O++) {
      const F = nn((O * t.length) / q + 22, t.length),
        H = t.sampleAtS(F),
        Q = O % 2 === 0 ? -1 : 1;
      if (
        _isM &&
        ((H.u >= 0.485 && H.u <= 0.605) ||
          (Q === 1 && (H.u >= 0.842 || H.u <= 0.112)))
      )
        continue;
      const ht = H.width * 0.5 + (Q === 1 ? H.runoffRight : H.runoffLeft) + 1.8,
        nt = ti(H, Q, ht, H.pos.y + 0.82);
      let zt = !1;
      const qt = nt.elements[12],
        Xt = nt.elements[14];
      for (const Ot of a) {
        const bt = qt - Ot.cx,
          ee = Xt - Ot.cz;
        if (
          Math.abs(bt * Ot.xx + ee * Ot.xz) < Ot.hx + 3 &&
          Math.abs(bt * Ot.zx + ee * Ot.zz) < Ot.hz + 3
        ) {
          zt = !0;
          break;
        }
      }
      zt || B.push(nt);
    }
    if (B.length > 0) {
      const O = new ii(T, ut, B.length);
      O.name = "TracksideSponsorBoards";
      for (let F = 0; F < B.length; F++) O.setMatrixAt(F, B[F]);
      ((O.instanceMatrix.needsUpdate = !0), (O.receiveShadow = !0), e.add(O));
    }
  }
  {
    const T = (s.minX + s.maxX) * 0.5,
      B = (s.minZ + s.maxZ) * 0.5,
      q = Math.max(s.maxX - s.minX, s.maxZ - s.minZ) * 0.5,
      O = new Re();
    O.name = "ArdennesHorizonHills";
    const _mkHillMat = (hex) => {
      const _hm = new Yt({ color: hex, roughness: 0.96, metalness: 0 });
      _hm.customProgramCacheKey = () => "spa-hill-ap-" + hex;
      _hm.onBeforeCompile = (sh) => {
        sh.uniforms.uHillHor = _uHillHor;
        sh.vertexShader =
          "varying float vHillH;\n" +
          sh.vertexShader.replace(
            "#include <begin_vertex>",
            "#include <begin_vertex>\nvHillH=clamp(position.y+0.5,0.0,1.0);",
          );
        sh.fragmentShader =
          "uniform vec3 uHillHor;\nvarying float vHillH;\n" +
          sh.fragmentShader.replace(
            "#include <opaque_fragment>",
            "float _vMist=smoothstep(0.45,0.0,vHillH)*0.34;float _pkAir=smoothstep(0.28,0.96,vHillH)*0.56;outgoingLight=mix(outgoingLight*0.78,uHillHor*0.95,clamp(_vMist+_pkAir,0.0,0.72));\n#include <opaque_fragment>",
          );
      };
      return _hm;
    };
    const F = _mkHillMat(_isB ? "#5e643b" : _isM ? "#7b8472" : "#243b24"),
      H = _mkHillMat(_isB ? "#6e7250" : _isM ? "#94998e" : "#2e4736"),
      Q = 26,
      ht = new Yr(1, 1, 9);
    if (_isM) {
      const _rTex = _sharedTexLoader.load(
        "./assets/tracks/monaco/textures/monaco_limestone.webp",
        (tx) => {
          tx.wrapS = mn;
          tx.wrapT = mn;
          tx.colorSpace = Oe;
          tx.anisotropy = _gpuMaxAniso;
          tx.needsUpdate = !0;
        },
      );
      _rTex.wrapS = mn;
      _rTex.wrapT = mn;
      _rTex.colorSpace = Oe;
      const _rMat = new Yt({
        map: _rTex,
        vertexColors: !0,
        roughness: 0.94,
        metalness: 0,
      });
      _rMat.customProgramCacheKey = () => "monaco-ridge-ap";
      _rMat.onBeforeCompile = (sh) => {
        sh.uniforms.uHillHor = _uHillHor;
        sh.vertexShader =
          "varying float vHillH;\n" +
          sh.vertexShader.replace(
            "#include <begin_vertex>",
            "#include <begin_vertex>\nvHillH=clamp((position.y+10.0)/360.0,0.0,1.0);",
          );
        sh.fragmentShader =
          "uniform vec3 uHillHor;\nvarying float vHillH;\n" +
          sh.fragmentShader.replace(
            "#include <opaque_fragment>",
            "float _vMist=smoothstep(0.35,0.0,vHillH)*0.16;float _pkAir=smoothstep(0.35,0.98,vHillH)*0.18;outgoingLight=mix(outgoingLight*0.90,uHillHor*0.92,clamp(_vMist+_pkAir,0.0,0.26));\n#include <opaque_fragment>",
          );
      };
      const _sA = 72,
        _sR = 14,
        _th0 = Math.PI * 0.9,
        _th1 = Math.PI * 1.82,
        _rIn = q + 240,
        _rOut = q + 980,
        _vA = _sA + 1,
        _vR = _sR + 1,
        _rP = new Float32Array(_vA * _vR * 3),
        _rU = new Float32Array(_vA * _vR * 2),
        _rC = new Float32Array(_vA * _vR * 3),
        _rI = [];
      for (let ri = 0; ri <= _sR; ri++) {
        const rn = ri / _sR,
          rad = _e.lerp(_rIn, _rOut, rn),
          envR = Math.sin(rn * Math.PI);
        for (let ai = 0; ai <= _sA; ai++) {
          const an = ai / _sA,
            th = _e.lerp(_th0, _th1, an),
            envA = Math.pow(Math.sin(an * Math.PI), 0.55),
            wx = T + Math.cos(th) * rad,
            wz = B + Math.sin(th) * rad,
            tdc = Math.exp(-Math.pow((an - 0.56) / 0.18, 2)) * 125,
            crag =
              Math.sin(an * 21 + rn * 5) * 28 +
              Math.cos(an * 37 - rn * 9) * 16 +
              Math.sin(an * 63 + rn * 13) * 9,
            wy =
              rn === 0 || rn === _sR
                ? -24
                : -14 + envA * envR * (210 + tdc + crag),
            vi = ri * _vA + ai;
          _rP[vi * 3] = wx;
          _rP[vi * 3 + 1] = wy;
          _rP[vi * 3 + 2] = wz;
          _rU[vi * 2] = an * 18;
          _rU[vi * 2 + 1] = rn * 6;
        }
      }
      for (let ri = 0; ri < _sR; ri++)
        for (let ai = 0; ai < _sA; ai++) {
          const a = ri * _vA + ai,
            b = a + 1,
            c = a + _vA,
            d = c + 1;
          _rI.push(a, b, c, b, d, c);
        }
      const _rGeo = new Ee();
      _rGeo.setAttribute("position", new qe(_rP, 3));
      _rGeo.setAttribute("uv", new qe(_rU, 2));
      _rGeo.setAttribute("color", new qe(_rC, 3));
      _rGeo.setIndex(_rI);
      _rGeo.computeVertexNormals();
      const _rN = _rGeo.getAttribute("normal");
      for (let k = 0; k < _rN.count; k++) {
        const ny = _rN.getY(k),
          py = _rP[k * 3 + 1],
          terrace = Qi(0.62, 0.86, ny),
          hMix = Qi(40, 290, py);
        _rC[k * 3] = _e.lerp(0.76, 0.52, terrace) + hMix * 0.05;
        _rC[k * 3 + 1] = _e.lerp(0.72, 0.49, terrace) + hMix * 0.045;
        _rC[k * 3 + 2] = _e.lerp(0.65, 0.44, terrace) + hMix * 0.04;
      }
      _rGeo.getAttribute("color").needsUpdate = !0;
      const _rMesh = new Y(_rGeo, _rMat);
      _rMesh.name = "AlpesMaritimesRidge";
      _rMesh.castShadow = !1;
      _rMesh.receiveShadow = !0;
      O.add(_rMesh);
    } else {
      for (let Ot = 0; Ot < Q; Ot++) {
        const bt = (Ot / Q) * Math.PI * 2 + (n() - 0.5) * 0.14,
          ee = q + (_isB ? 620 + n() * 520 : 300 + n() * 340),
          ie = _isB ? 145 + n() * 185 : 110 + n() * 145,
          Te = _isB ? 420 + n() * 340 : 260 + n() * 240,
          Ce = new Y(ht, Ot % 2 === 0 ? F : H);
        (Ce.position.set(
          T + Math.cos(bt) * ee,
          ie * 0.25 - 24,
          B + Math.sin(bt) * ee,
        ),
          Ce.scale.set(Te, ie, Te * (0.75 + n() * 0.5)),
          (Ce.rotation.y = n() * Math.PI),
          O.add(Ce));
      }
    }
    e.add(O);
    const nt = new Yt({ color: "#d8cfc2", roughness: 0.88 }),
      zt = new Yt({ color: "#6b442a", roughness: 0.88 }),
      qt = new Yt({ color: "#3b424c", roughness: 0.82 });
    let Xt = 0;
    for (let Ot = 0; Ot < (_isM ? 0 : 220) && Xt < 14; Ot++) {
      const bt = t.samples[Math.floor(n() * t.samples.length)],
        ee = Hn(bt, new L()),
        ie = n() > 0.5 ? 1 : -1,
        Te = 65 + n() * 95,
        Ce = bt.pos.x + ee.x * ie * Te,
        we = bt.pos.z + ee.z * ie * Te,
        Ve = t.findNearestS(new L(Ce, bt.pos.y, we)),
        Zt = t.sampleAtS(Ve);
      if (
        Math.hypot(Ce - Zt.pos.x, we - Zt.pos.z) <
        Zt.width * 0.5 + Math.max(Zt.runoffLeft, Zt.runoffRight) + 42
      )
        continue;
      let ve = !1;
      for (const ui of o)
        if (Math.hypot(Ce - ui.x, we - ui.z) < ui.radius + 22) {
          ve = !0;
          break;
        }
      if (ve) continue;
      const he = _gy(Ce, we),
        ae = new Re();
      (ae.position.set(Ce, he, we), (ae.rotation.y = n() * Math.PI * 2));
      const Ne = 8 + n() * 6,
        Pe = 6 + n() * 4,
        rn = 4.2 + n() * 2.4,
        xn = new Y(new yt(Ne, 8, Pe), $);
      ((xn.position.y = -4), ae.add(xn));
      const hi = new Y(new yt(Ne, rn, Pe), n() > 0.45 ? nt : zt);
      ((hi.position.y = rn * 0.5), (hi.castShadow = !1), ae.add(hi));
      const Ui = new Y(new Yr(Math.max(Ne, Pe) * 0.78, 3.8, 4), qt);
      ((Ui.position.y = rn + 1.85),
        (Ui.rotation.y = Math.PI * 0.25),
        ae.add(Ui),
        e.add(ae),
        o.push({ x: Ce, z: we, radius: Math.max(Ne, Pe) + 7 }),
        Xt++);
    }
  }
  const pe = _isM ? 220 : 720,
    Kt = _isM ? 240 : 480,
    $t = _isM ? 160 : 420,
    xe = [],
    ze = new Map(),
    Ue = 14,
    Tt = (T, B, q) => {
      const O = Math.floor(T / Ue),
        F = Math.floor(B / Ue),
        H = q * q;
      for (let Q = -1; Q <= 1; Q++)
        for (let ht = -1; ht <= 1; ht++) {
          const nt = ze.get(`${O + Q},${F + ht}`);
          if (nt)
            for (let zt = 0; zt < nt.length; zt++) {
              const qt = xe[nt[zt]],
                Xt = T - qt.x,
                Ot = B - qt.z;
              if (Xt * Xt + Ot * Ot < H) return !1;
            }
        }
      return !0;
    },
    se = (T, B, q) => {
      const O = xe.length;
      xe.push({ x: T, z: B, r: q });
      const F = `${Math.floor(T / Ue)},${Math.floor(B / Ue)}`;
      let H = ze.get(F);
      (H || ((H = []), ze.set(F, H)), H.push(O));
    },
    Me = (T, B, q) => {
      for (let O = 0; O < o.length; O++) {
        const F = o[O],
          H = T - F.x,
          Q = B - F.z,
          ht = F.radius + q;
        if (H * H + Q * Q < ht * ht) return !1;
      }
      for (let O = 0; O < a.length; O++) {
        const F = a[O],
          H = T - F.cx,
          Q = B - F.cz,
          ht = Math.abs(H * F.xx + Q * F.xz),
          nt = Math.abs(H * F.zx + Q * F.zz);
        if (ht < F.hx + q && nt < F.hz + q) return !1;
      }
      return !0;
    },
    ce = new L(),
    ge = (T, B, q, O) => {
      if (!Me(T, B, O)) return { ok: !1 };
      const F = s.quickNearest(T, B, 3);
      if (F.sample) {
        const zt = Math.sqrt(F.distSq),
          qt =
            F.sample.width * 0.5 +
            Math.max(F.sample.runoffLeft, F.sample.runoffRight) +
            q;
        if (zt < qt) return { ok: !1 };
      }
      ce.set(T, F.sample ? F.sample.pos.y : 0, B);
      const H = t.findNearestS(ce),
        Q = t.sampleAtS(H),
        ht = Math.hypot(T - Q.pos.x, B - Q.pos.z),
        nt = Q.width * 0.5 + Math.max(Q.runoffLeft, Q.runoffRight) + q;
      return ht < nt ? { ok: !1 } : { ok: !0, nearest: Q, horizDist: ht };
    },
    Fe = [],
    je = [],
    _n = [],
    Ii = pe + Kt,
    Ni = Ii * 10;
  for (let T = 0; T < Ni && Fe.length + je.length < Ii; T++) {
    let B = 0,
      q = 0;
    if (T < Ii * 6.5) {
      const Q = t.samples[Math.floor(n() * t.samples.length)],
        ht = Hn(Q, new L()),
        nt = n() > 0.48 ? 1 : -1,
        qt =
          Q.width * 0.5 + Math.max(Q.runoffLeft, Q.runoffRight) + 6 + n() * 36;
      ((B = Q.pos.x + ht.x * nt * qt + (n() - 0.5) * 10),
        (q = Q.pos.z + ht.z * nt * qt + (n() - 0.5) * 10));
    } else
      ((B = s.minX - 175 + n() * (s.maxX - s.minX + 350)),
        (q = s.minZ - 175 + n() * (s.maxZ - s.minZ + 350)));
    if (!Tt(B, q, 3.8)) continue;
    const O = ge(B, q, 5.4, 3.6);
    if (!O.ok || !O.nearest || O.horizDist === void 0) continue;
    if (O.nearest.u >= 0.145 && O.nearest.u <= 0.258) {
      const Q = Hn(O.nearest, new L()),
        ht = (B - O.nearest.pos.x) * Q.x + (q - O.nearest.pos.z) * Q.z,
        nt = O.nearest.width * 0.5 + O.nearest.runoffRight + 26;
      if (ht > 0 && ht < nt + 3) continue;
    }
    if (_isM && O.nearest.u >= 0.48 && O.nearest.u <= 0.615) continue;
    const F = _gy(B, q);
    if (_isM && F < 1.2) continue;
    if ((se(B, q, 3.2), Fe.length < pe && (je.length >= Kt || n() < 0.6))) {
      const Q = 11.5 + n() * 9.5,
        ht = 5.4 + n() * 3,
        nt = 0.72 + n() * 0.36;
      Fe.push({
        x: B,
        y: F - 0.75,
        z: q,
        scaleW: ht,
        scaleH: Q,
        rotY: n() * Math.PI * 2,
        color: new Mt(nt * (0.86 + n() * 0.14), nt, nt * (0.86 + n() * 0.16)),
      });
    } else {
      const Q = 8.5 + n() * 6.5,
        ht = 7.4 + n() * 4.2,
        nt = 0.76 + n() * 0.34,
        zt = n() > 0.85 ? 0.14 : 0;
      je.push({
        x: B,
        y: F - 0.7,
        z: q,
        scaleW: ht,
        scaleH: Q,
        rotY: n() * Math.PI * 2,
        color: new Mt(nt * (0.88 + zt), nt, nt * (0.76 - zt * 0.3)),
      });
    }
  }
  for (let T = 0; T < $t * 10 && _n.length < $t; T++) {
    const B = t.samples[Math.floor(n() * t.samples.length)],
      q = Hn(B, new L()),
      O = n() > 0.5 ? 1 : -1,
      H =
        B.width * 0.5 +
        Math.max(B.runoffLeft, B.runoffRight) +
        2.8 +
        Math.pow(n(), 1.35) * 42,
      Q = B.pos.x + q.x * O * H + (n() - 0.5) * 10,
      ht = B.pos.z + q.z * O * H + (n() - 0.5) * 10,
      nt = ge(Q, ht, 2.5, 1.5);
    if (!nt.ok || !nt.nearest || nt.horizDist === void 0) continue;
    if (nt.nearest.u >= 0.145 && nt.nearest.u <= 0.258) {
      const Xt = Hn(nt.nearest, new L()),
        Ot = (Q - nt.nearest.pos.x) * Xt.x + (ht - nt.nearest.pos.z) * Xt.z,
        bt = nt.nearest.width * 0.5 + nt.nearest.runoffRight + 26;
      if (Ot > 0 && Ot < bt + 2) continue;
    }
    const zt = _gy(Q, ht),
      qt = 0.7 + n() * 0.38;
    if (_isM && (zt < 1.2 || (nt.nearest.u >= 0.48 && nt.nearest.u <= 0.615)))
      continue;
    _n.push({
      x: Q,
      y: zt - 0.25,
      z: ht,
      scaleW: 2.8 + n() * 2.4,
      scaleH: 1.45 + n() * 1.15,
      rotY: n() * Math.PI * 2,
      color: new Mt(qt * 0.9, qt, qt * 0.8),
    });
  }
  {
    const _pDummy = new Re();
    const _pSpots = (re) => (t.corners || []).filter((c) => re.test(c.name)).map((c) => c.s);
    const _pCfg = _isM
      ? { brake: _pSpots(/mirabeau|casino|portier|rascasse/i), chalet: [], palm: _pSpots(/mirabeau|casino/i), marshal: _pSpots(/mirabeau|casino|rascasse/i) }
      : _isB
        ? { brake: _pSpots(/hell|griffin|chase|hairpin/i), chalet: _pSpots(/skyline|mountain/i), palm: [], marshal: _pSpots(/skyline|mountain|hell/i) }
        : { brake: _pSpots(/source|bus ?stop|pouhon|stavelot/i), chalet: _pSpots(/kemmel|pouhon/i), palm: [], marshal: _pSpots(/eau rouge|raidillon|kemmel/i) };
    const _pPlace = (sArr, count, spanM, offMin, offRange) => {
      const out = [];
      for (const s0 of sArr)
        for (let k = 0; k < count; k++) {
          const samp = t.sampleAtS(s0 + (count > 1 ? (k / (count - 1) - 0.5) * spanM : 0));
          if (!samp) continue;
          const rv = Hn(samp, new L());
          const side = k % 2 === 0 ? 1 : -1;
          const off = samp.width * 0.5 + Math.max(samp.runoffLeft, samp.runoffRight) + offMin + n() * offRange;
          const x = samp.pos.x + rv.x * side * off, z = samp.pos.z + rv.z * side * off;
          out.push({ x, y: _gy(x, z), z, ry: Math.atan2(rv.x, rv.z), k });
        }
      return out;
    };
    const _pInst = (geo, mat, rows) => {
      if (!rows.length) return;
      const m = new ii(geo, mat, rows.length);
      rows.forEach((q, i) => {
        _pDummy.position.set(q.x, q.y + q.oy, q.z);
        _pDummy.rotation.set(0, q.ry, 0);
        _pDummy.scale.set(1, 1, 1);
        _pDummy.updateMatrix();
        m.setMatrixAt(i, _pDummy.matrix);
      });
      m.instanceMatrix.needsUpdate = !0;
      m.receiveShadow = !0;
      e.add(m);
    };
    const _tyreRows = [], _postRows = [], _flagRows = [], _chalRows = [], _tentRows = [], _roofRows = [], _trunkRows = [], _crownRows = [], _plantRows = [];
    for (const p of _pPlace(_pCfg.brake, 3, 10, 3.0, 2.0))
      for (let j = 0; j < 3; j++) _tyreRows.push({ ...p, oy: 0.25 + j * 0.5 });
    for (const p of _pPlace(_pCfg.marshal, 2, 20, 4, 4))
      (_postRows.push({ ...p, oy: 0.8 }), _flagRows.push({ ...p, oy: 1.5 }));
    for (const p of _pPlace(_pCfg.chalet, 4, 60, 16, 8)) {
      if (p.k % 2 === 0) {
        _chalRows.push({ ...p, oy: 1.6 });
        _roofRows.push({ ...p, oy: 4.3 });
      } else _tentRows.push({ ...p, oy: 1.2 });
    }
    for (const p of _pPlace(_pCfg.palm, 2, 30, 1.5, 1.5)) {
      _trunkRows.push({ ...p, oy: 2.5 });
      _crownRows.push({ ...p, oy: 5.4 });
    }
    for (const p of _pPlace(_pCfg.palm, 2, 30, 0.2, 0.6)) _plantRows.push({ ...p, oy: 0.39 });
    _pInst(new hn(0.42, 0.42, 0.5, 12), new Yt({ color: "#1b1b1b", roughness: 0.9, metalness: 0 }), _tyreRows);
    _pInst(new yt(0.12, 1.6, 0.12), new Yt({ color: "#222222", roughness: 0.6, metalness: 0.3 }), _postRows);
    _pInst(new yt(0.9, 0.5, 0.05), new Yt({ color: "#f2c12e", roughness: 0.7, metalness: 0 }), _flagRows);
    _pInst(new yt(6, 3.2, 4), new Yt({ color: "#efe9dc", roughness: 0.8, metalness: 0 }), _chalRows);
    _pInst(new hn(0, 3.5, 2.2, 4), new Yt({ color: "#6b2a2a", roughness: 0.8, metalness: 0 }), _roofRows);
    _pInst(new yt(5, 2.4, 5), new Yt({ color: "#d61f26", roughness: 0.85, metalness: 0 }), _tentRows);
    _pInst(new hn(0.18, 0.24, 5, 6), new Yt({ color: "#6b4f2a", roughness: 0.9, metalness: 0 }), _trunkRows);
    _pInst(new hn(0, 1.8, 1.4, 6), new Yt({ color: "#2f6b2f", roughness: 0.9, metalness: 0 }), _crownRows);
    _pInst(new yt(2.5, 0.78, 1.15), new Yt({ color: "#8a8f96", roughness: 0.9, metalness: 0 }), _plantRows);
  }
  const tr = new Yt({ color: "#463526", roughness: 0.96, metalness: 0 }),
    ys = new Yt({
      map: C,
      alphaTest: 0.42,
      side: sn,
      roughness: 0.9,
      metalness: 0,
    }),
    Es = new Yt({
      map: P,
      alphaTest: 0.42,
      side: sn,
      roughness: 0.88,
      metalness: 0,
    }),
    ws = new Yt({
      map: R,
      alphaTest: 0.42,
      side: sn,
      roughness: 0.92,
      metalness: 0,
    });
  (Vo(ys, c, h, 0.22, "spa-wind-pine"),
    Vo(Es, c, h, 0.28, "spa-wind-oak"),
    Vo(ws, c, h, 0.14, "spa-wind-bush"));
  const w = new He(),
    _folMeshes = [];
  if (Fe.length > 0) {
    const T = new hn(0.11, 0.28, 1, 6);
    T.translate(0, 0.5, 0);
    const B = new ii(T, tr, Fe.length);
    B.name = "PineTrunks";
    const q = Ho(1, 1, 3),
      O = new ii(q, ys, Fe.length);
    O.name = "PineFoliage";
    for (let F = 0; F < Fe.length; F++) {
      const H = Fe[F];
      (w.position.set(H.x, H.y, H.z),
        w.rotation.set(0, H.rotY, 0),
        w.scale.set(H.scaleW * 0.18, H.scaleH * 0.48, H.scaleW * 0.18),
        w.updateMatrix(),
        B.setMatrixAt(F, w.matrix),
        w.position.set(H.x, H.y + H.scaleH * 0.08, H.z),
        w.scale.set(H.scaleW, H.scaleH * 0.96, H.scaleW),
        w.updateMatrix(),
        O.setMatrixAt(F, w.matrix),
        O.setColorAt(F, H.color));
    }
    ((B.instanceMatrix.needsUpdate = !0),
      (O.instanceMatrix.needsUpdate = !0),
      O.instanceColor && (O.instanceColor.needsUpdate = !0),
      _folMeshes.push([B, Fe.length], [O, Fe.length]),
      e.add(B, O));
  }
  if (je.length > 0) {
    const T = new hn(0.16, 0.36, 1, 7);
    T.translate(0, 0.5, 0);
    const B = new ii(T, tr, je.length);
    B.name = "OakTrunks";
    const q = Ho(1, 1, 3),
      O = new ii(q, Es, je.length);
    ((O.name = "OakFoliage"), _folMeshes.push([B, je.length], [O, je.length]));
    for (let F = 0; F < je.length; F++) {
      const H = je[F];
      (w.position.set(H.x, H.y, H.z),
        w.rotation.set(0, H.rotY, 0),
        w.scale.set(H.scaleW * 0.18, H.scaleH * 0.46, H.scaleW * 0.18),
        w.updateMatrix(),
        B.setMatrixAt(F, w.matrix),
        w.position.set(H.x, H.y + H.scaleH * 0.18, H.z),
        w.scale.set(H.scaleW, H.scaleH * 0.86, H.scaleW),
        w.updateMatrix(),
        O.setMatrixAt(F, w.matrix),
        O.setColorAt(F, H.color));
    }
    ((B.instanceMatrix.needsUpdate = !0),
      (O.instanceMatrix.needsUpdate = !0),
      O.instanceColor && (O.instanceColor.needsUpdate = !0),
      e.add(B, O));
  }
  if (_n.length > 0) {
    const T = Ho(1, 1, 2),
      B = new ii(T, ws, _n.length);
    ((B.name = "TracksideBushes"), _folMeshes.push([B, _n.length]));
    for (let q = 0; q < _n.length; q++) {
      const O = _n[q];
      (w.position.set(O.x, O.y, O.z),
        w.rotation.set(0, O.rotY, 0),
        w.scale.set(O.scaleW, O.scaleH, O.scaleW),
        w.updateMatrix(),
        B.setMatrixAt(q, w.matrix),
        B.setColorAt(q, O.color));
    }
    ((B.instanceMatrix.needsUpdate = !0),
      B.instanceColor && (B.instanceColor.needsUpdate = !0),
      e.add(B));
  }
  if (_isB) {
    (ei("./assets/tracks/bathurst/foliage/scribbly_gum_card.webp", [ys]),
      ei("./assets/tracks/bathurst/foliage/eucalyptus_gum_card.webp", [Es]),
      ei("./assets/tracks/bathurst/foliage/australian_scrub_card.webp", [ws]),
      ei("./assets/tracks/bathurst/crowd/bathurst_crowd_row_1.webp", [jt]),
      ei("./assets/tracks/bathurst/crowd/bathurst_crowd_row_2.webp", [It]),
      ei("./assets/tracks/bathurst/signs/bathurst_gantry_banner.webp", [ft]),
      ei("./assets/tracks/bathurst/signs/conrod_bridge_banner.webp", [xt]),
      ei(
        "./assets/tracks/bathurst/signs/bathurst_sponsor_strip.webp",
        [ut],
        !0,
        1,
        1,
      ));
    const _rpSp = t.sampleAtS(t.length * 0.356),
      _rpT = new Y(Ho(13, 16, 3), Es);
    _rpT.position.set(
      _rpSp.pos.x -
        _rpSp.right.x * (_rpSp.width * 0.5 + _rpSp.runoffLeft + 4.5),
      _rpSp.pos.y - 0.4,
      _rpSp.pos.z -
        _rpSp.right.z * (_rpSp.width * 0.5 + _rpSp.runoffLeft + 4.5),
    );
    e.add(_rpT);
  } else if (_isM) {
    (ei("./assets/tracks/monaco/foliage/monaco_cypress_card.webp", [ys]),
      ei("./assets/tracks/monaco/foliage/monaco_palm_card.webp", [Es]),
      ei("./assets/tracks/monaco/foliage/monaco_planter_card.webp", [ws]),
      ei("./assets/tracks/spa/crowd/crowd_row_1.webp", [jt]),
      ei("./assets/tracks/spa/crowd/crowd_row_2.webp", [It]),
      ei("./assets/tracks/monaco/signs/monaco_gantry_banner.webp", [ft]),
      ei("./assets/tracks/monaco/signs/monaco_harbor_banner.webp", [xt]),
      ei(
        "./assets/tracks/monaco/signs/monaco_sponsor_strip.webp",
        [ut],
        !0,
        1,
        1,
      ));
  } else {
    (ei("./assets/tracks/spa/foliage/pine_card.webp", [ys]),
      ei("./assets/tracks/spa/foliage/oak_card.webp", [Es]),
      ei("./assets/tracks/spa/foliage/bush_card.webp", [ws]),
      ei("./assets/tracks/spa/crowd/crowd_row_1.webp", [jt]),
      ei("./assets/tracks/spa/crowd/crowd_row_2.webp", [It]),
      ei("./assets/tracks/spa/signs/gantry_banner.webp", [ft]),
      ei("./assets/tracks/spa/signs/raidillon_sign.webp", [xt]),
      ei("./assets/tracks/spa/signs/sponsor_strip.webp", [ut], !0, 1, 1));
  }
  const _rayU = {
    uColor: { value: d.sunGlow.clone() },
    uOpacity: { value: 0.1 },
  };
  const _rayM = new Ln({
    transparent: !0,
    depthWrite: !1,
    blending: dl,
    side: sn,
    uniforms: _rayU,
    vertexShader:
      "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
    fragmentShader:
      "uniform vec3 uColor;uniform float uOpacity;varying vec2 vUv;void main(){float v=smoothstep(0.0,0.32,vUv.y)*smoothstep(1.0,0.18,vUv.y);float e=sin(vUv.x*3.14159);gl_FragColor=vec4(uColor,v*e*e*uOpacity);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}",
  });
  const _rayG = new Yr(13, 82, 8, 1, !0),
    _rays = [];
  for (const _rs of _isB
    ? [
        t.length * 0.31,
        t.length * 0.45,
        t.length * 0.49,
        t.length * 0.55,
        t.length * 0.72,
        t.length * 0.88,
      ]
    : _isM
      ? [
          t.length * 0.08,
          t.length * 0.26,
          t.length * 0.62,
          t.length * 0.73,
          t.length * 0.81,
          t.length * 0.89,
        ]
      : [
          nn(k.s - 30, t.length),
          nn(k.s + 45, t.length),
          nn(it.s + 15, t.length),
          nn(Wt.s - 55, t.length),
          nn(Wt.s + 25, t.length),
          nn(Wt.s + 95, t.length),
        ]) {
    const _sp = t.sampleAtS(_rs),
      _rm = new Y(_rayG, _rayM);
    _rm.position.set(
      _sp.pos.x + _sp.right.x * 26,
      _sp.pos.y + 26,
      _sp.pos.z + _sp.right.z * 26,
    );
    _rm.renderOrder = 2;
    e.add(_rm);
    _rays.push(_rm);
  }
  const _mistU = {
    uTime: { value: 0 },
    uColor: { value: d.horizon.clone() },
    uOpacity: { value: 0 },
  };
  const _mistM = new Ln({
    transparent: !0,
    depthWrite: !1,
    side: sn,
    uniforms: _mistU,
    vertexShader:
      "varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
    fragmentShader:
      "uniform float uTime;uniform vec3 uColor;uniform float uOpacity;varying vec2 vUv;void main(){float ex=smoothstep(0.0,0.3,vUv.x)*smoothstep(1.0,0.7,vUv.x);float ey=smoothstep(0.0,0.35,vUv.y)*smoothstep(1.0,0.65,vUv.y);float w=0.65+0.35*sin(vUv.x*7.0+uTime*0.35)*cos(vUv.y*5.0-uTime*0.2);gl_FragColor=vec4(uColor,ex*ey*w*uOpacity);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}",
  });
  const _mistG = new Je(76, 28),
    _mists = [];
  for (let _mi = 0; _mi < 5; _mi++) {
    const _ms = _isB
        ? nn(t.length * (0.5 + _mi * 0.06), t.length)
        : nn(k.s - 55 + _mi * 34, t.length),
      _sp = t.sampleAtS(_ms),
      _mm = new Y(_mistG, _mistM);
    _mm.rotation.x = -Math.PI / 2;
    _mm.rotation.z = _mi * 0.42;
    _mm.position.set(
      _sp.pos.x + (_isM ? 360 : 0),
      _isM
        ? 8 + (_mi % 2) * 6
        : _sp.pos.y + (_isB ? -18 + (_mi % 3) * 9 : 1.4 + (_mi % 3) * 1.1),
      _sp.pos.z + (_isM ? 240 : 0),
    );
    _mm.visible = !1;
    e.add(_mm);
    _mists.push(_mm);
  }
  const _sunFlM = new Jr({
      map: _mkRadialGlowTex(
        "rgba(255,250,232,0.92)",
        "rgba(255,212,135,0.34)",
        !0,
      ),
      transparent: !0,
      opacity: 0.5,
      blending: dl,
      depthWrite: !1,
      depthTest: !1,
      fog: !1,
    }),
    _sunFl = new Y(new Je(140, 140), _sunFlM);
  ((_sunFl.frustumCulled = !1), (_sunFl.renderOrder = 10), e.add(_sunFl));
  const _heli = new Re();
  _heli.name = "BroadcastHeli";
  const _hbM = new Yt({ color: "#1a2230", roughness: 0.35, metalness: 0.55 }),
    _haM = new Yt({ color: "#e03a2e", roughness: 0.4, metalness: 0.25 }),
    _hrM = new Jr({
      color: "#d8e0e8",
      transparent: !0,
      opacity: 0.26,
      depthWrite: !1,
      side: sn,
    }),
    _hBcnM = new Jr({ color: "#ff2222" });
  const _hf = new Y(new yt(1.8, 1.5, 4.2), _hbM);
  _heli.add(_hf);
  const _htb = new Y(new yt(0.38, 0.42, 4.4), _haM);
  _htb.position.set(0, 0.18, -3.8);
  _heli.add(_htb);
  const _hfn = new Y(new yt(0.14, 1.35, 0.85), _haM);
  _hfn.position.set(0, 0.68, -5.8);
  _heli.add(_hfn);
  const _hsk1 = new Y(new yt(0.12, 0.1, 3.2), _hbM);
  _hsk1.position.set(0.85, -0.95, 0);
  _heli.add(_hsk1);
  const _hsk2 = new Y(new yt(0.12, 0.1, 3.2), _hbM);
  _hsk2.position.set(-0.85, -0.95, 0);
  _heli.add(_hsk2);
  const _hRot = new Y(new ol(4.5, 12), _hrM);
  _hRot.rotation.x = -Math.PI / 2;
  _hRot.position.set(0, 1.05, 0);
  _heli.add(_hRot);
  const _hBcn = new Y(new bi(0.24, 6, 4), _hBcnM);
  _hBcn.position.set(0, -0.88, -1.1);
  _heli.add(_hBcn);
  e.add(_heli);
  const _heliC = t
    .sampleAtS(
      _isB
        ? t.length * 0.485
        : _isM
          ? t.length * 0.75
          : nn((k.s + re) * 0.5, t.length),
    )
    .pos.clone();
  const _FLN = 32,
    _flPos = new Float32Array(_FLN * 3),
    _flCol = new Float32Array(_FLN * 3),
    _flAge = new Float32Array(_FLN),
    _flBase = [];
  for (let _fi = 0; _fi < _FLN; _fi++) {
    const _sA =
        _fi < 16
          ? nn(re - 62 + _fi * 8, t.length)
          : nn((k.s + it.s) * 0.5 - 40 + (_fi - 16) * 5.5, t.length),
      _sp = t.sampleAtS(_sA),
      _off = -(
        _sp.width * 0.5 +
        Math.max(_sp.runoffLeft, _sp.runoffRight) +
        11 +
        (_fi % 4) * 2.8
      );
    _flBase.push([
      _sp.pos.x + _sp.right.x * _off,
      _sp.pos.y + 3.5 + (_fi % 5) * 1.4,
      _sp.pos.z + _sp.right.z * _off,
    ]);
    _flPos[_fi * 3 + 1] = -999;
    _flAge[_fi] = 1;
  }
  const _flGeo = new Ee();
  _flGeo.setAttribute("position", new qe(_flPos, 3));
  _flGeo.setAttribute("color", new qe(_flCol, 3));
  const _flPts = new wd(
    _flGeo,
    new xh({
      size: 2.4,
      map: _mkRadialGlowTex("rgba(255,255,255,1)", "rgba(220,238,255,0.45)"),
      vertexColors: !0,
      transparent: !0,
      opacity: 0.92,
      blending: dl,
      depthWrite: !1,
      sizeAttenuation: !0,
    }),
  );
  ((_flPts.frustumCulled = !1), e.add(_flPts));
  const _SMN = 36,
    _smP = new Float32Array(_SMN * 3),
    _smC = new Float32Array(_SMN * 3),
    _smV = new Float32Array(_SMN * 3),
    _smA = new Float32Array(_SMN),
    _smOr = [];
  for (let _si = 0; _si < 3; _si++) {
    const _sp = t.sampleAtS(
        _isM
          ? t.length * (0.72 + _si * 0.04)
          : nn(it.s - 28 + _si * 26, t.length),
      ),
      _off = -(_sp.width * 0.5 + _sp.runoffLeft + 13);
    _smOr.push([
      _sp.pos.x + _sp.right.x * _off,
      _sp.pos.y + 4.2,
      _sp.pos.z + _sp.right.z * _off,
    ]);
  }
  for (let _si = 0; _si < _SMN; _si++) {
    _smA[_si] = _si / _SMN;
    const _o = _smOr[_si % 3];
    _smP[_si * 3] = _o[0];
    _smP[_si * 3 + 1] = _o[1] + _smA[_si] * 14;
    _smP[_si * 3 + 2] = _o[2];
    _smV[_si * 3] = (n() - 0.5) * 0.9;
    _smV[_si * 3 + 1] = 2.4 + n() * 1.5;
    _smV[_si * 3 + 2] = (n() - 0.5) * 0.9;
    _smC[_si * 3] = 0.96;
    _smC[_si * 3 + 1] = _si % 2 === 0 ? 0.58 : 0.78;
    _smC[_si * 3 + 2] = 0.12;
  }
  const _smGeo = new Ee();
  _smGeo.setAttribute("position", new qe(_smP, 3));
  _smGeo.setAttribute("color", new qe(_smC, 3));
  const _smPts = new wd(
    _smGeo,
    new xh({
      size: 6.8,
      map: _mkRadialGlowTex("rgba(255,220,140,0.55)", "rgba(255,130,30,0.2)"),
      vertexColors: !0,
      transparent: !0,
      opacity: 0.48,
      depthWrite: !1,
      sizeAttenuation: !0,
    }),
  );
  ((_smPts.frustumCulled = !1), e.add(_smPts));
  let _flagMode = "green",
    _flashActive = !1,
    _flWasAct = !1,
    _weatherKey = "dry";
  const _rayAxis = new L(0, 1, 0),
    _rayQuat = new xs(),
    _camFwdTmp = new L(),
    _sunDirTmp = new L();
  const V = (T, B) => {
      if (B) {
        _archLedM.emissive.setHex(1566376);
        _archLedM.emissiveIntensity = 2.6;
      } else if (T > 0) {
        _archLedM.emissive.setHex(16726832);
        _archLedM.emissiveIntensity = 0.45 + T * 0.38;
      } else {
        _archLedM.emissive.setHex(16761134);
        _archLedM.emissiveIntensity = 0.18;
      }
      for (let q = 0; q < Et.length; q++) {
        const [O, F] = Et[q],
          H = dt[q];
        B
          ? (O.color.set("#260808"),
            (O.emissiveIntensity = 0),
            F.color.set("#260808"),
            (F.emissiveIntensity = 0),
            H.color.set("#80ffbe"),
            (H.emissiveIntensity = 3.2))
          : q < T
            ? (O.color.set("#ff6b6b"),
              (O.emissiveIntensity = 3.4),
              F.color.set("#ff6b6b"),
              (F.emissiveIntensity = 3.4),
              H.color.set("#062412"),
              (H.emissiveIntensity = 0))
            : (O.color.set("#260808"),
              (O.emissiveIntensity = 0),
              F.color.set("#260808"),
              (F.emissiveIntensity = 0),
              H.color.set("#062412"),
              (H.emissiveIntensity = 0));
      }
    },
    j = (T) => {
      ((_weatherKey = T), (d = _getBo(t.id, T)));
    },
    tt = (T, B, q, O, cam) => {
      const F = gs(B, 0.001, 0.1),
        H = 1 - Math.exp(-F * 2.2);
      ((c.value = T),
        (u.value = _e.lerp(u.value, gs(O, 0, 1.5), 1 - Math.exp(-F * 4))),
        (h.value = _e.lerp(h.value, d.windStrength, H)),
        (g.uniforms.uTime.value = T),
        g.uniforms.uZenith.value.lerp(d.zenith, H),
        g.uniforms.uMidSky.value.lerp(d.midSky, H),
        g.uniforms.uHorizon.value.lerp(d.horizon, H),
        g.uniforms.uSunColor.value.lerp(d.sunColor, H),
        g.uniforms.uSunGlow.value.lerp(d.sunGlow, H),
        g.uniforms.uCloudColor.value.lerp(d.cloudColor, H),
        (g.uniforms.uCloudDensity.value = _e.lerp(
          g.uniforms.uCloudDensity.value,
          d.cloudDensity,
          H,
        )),
        p.lerp(d.sunDir, H).normalize(),
        g.uniforms.uSunDir.value.copy(p),
        m.color.lerp(d.sunColor, H),
        (m.intensity = _e.lerp(m.intensity, d.sunIntensity, H)),
        x.color.lerp(d.hemiSky, H),
        x.groundColor.lerp(d.hemiGround, H),
        (x.intensity = _e.lerp(x.intensity, d.hemiIntensity, H)),
        M.color.lerp(d.ambientColor, H),
        (M.intensity = _e.lerp(M.intensity, d.ambientIntensity, H)),
        (Lt.emissiveIntensity = _e.lerp(
          Lt.emissiveIntensity,
          d.floodlightIntensity,
          H,
        )),
        v.color.lerp(d.fogColor, H),
        (v.density = _e.lerp(v.density, d.fogDensity, H)),
        i.background instanceof Mt && i.background.lerp(d.horizon, H),
        g.mesh.position.copy(cam ? cam.position : q));
      if (m.castShadow) {
        const Q = (f * 2) / m.shadow.mapSize.x,
          ht = Math.round(q.x / Q) * Q,
          nt = q.y,
          zt = Math.round(q.z / Q) * Q;
        (m.target.position.set(ht, nt, zt),
          m.position.set(ht + p.x * 110, nt + p.y * 110, zt + p.z * 110));
      }
      ((_.uniforms.uTime.value = T), _.uniforms.uFocusPos.value.copy(q));
      const qt = _e.lerp(_.uniforms.uAlpha.value, d.rainAlpha, H);
      ((_.uniforms.uAlpha.value = qt), (_.lines.visible = qt > 0.01));
      for (let Xt = 0; Xt < Ae.length; Xt++)
        Ae[Xt].rotation.y =
          Math.sin(T * (3.8 + h.value * 1.4) + Xt * 1.3) *
          (0.24 * h.value * 0.6);
      _uHillHor.value.lerp(d.horizon, H);
      if (_isM) {
        _seaU.uTime.value = T;
        _seaU.uSunDir.value.copy(p);
        _seaU.uSunCol.value.copy(m.color);
        _seaU.uHor.value.copy(v.color);
        _yachtsGrp.position.y = Math.sin(T * 1.15) * 0.14;
        _yachtsGrp.rotation.z = Math.sin(T * 0.85) * 0.004;
      }
      const _rOp =
        _weatherKey === "golden"
          ? 0.18
          : _weatherKey === "mist"
            ? 0.14
            : _weatherKey === "dry"
              ? 0.07
              : 0;
      _rayU.uColor.value.lerp(d.sunGlow, H);
      _rayU.uOpacity.value = _e.lerp(_rayU.uOpacity.value, _rOp, H);
      const _rVis = _rayU.uOpacity.value > 0.008;
      _rayQuat.setFromUnitVectors(_rayAxis, p);
      for (let _ri = 0; _ri < _rays.length; _ri++) {
        _rays[_ri].visible = _rVis;
        _rVis && _rays[_ri].quaternion.copy(_rayQuat);
      }
      const _mOp =
        _weatherKey === "mist" ? 0.26 : _weatherKey === "golden" ? 0.14 : 0;
      _mistU.uTime.value = T;
      _mistU.uColor.value.lerp(d.horizon, H);
      _mistU.uOpacity.value = _e.lerp(_mistU.uOpacity.value, _mOp, H);
      const _mVis = _mistU.uOpacity.value > 0.008;
      for (let _mi = 0; _mi < _mists.length; _mi++) {
        _mists[_mi].visible = _mVis;
      }
      _flHaloM.opacity = _e.lerp(
        _flHaloM.opacity,
        d.floodlightIntensity * 0.52,
        H,
      );
      _eEnv._eFlBeamU.uOp.value = _e.lerp(
        _eEnv._eFlBeamU.uOp.value,
        Math.min(0.22, d.floodlightIntensity * 0.14),
        H,
      );
      if (cam) {
        cam.getWorldDirection(_camFwdTmp);
        _sunDirTmp.copy(p).normalize();
        const _sd = Math.max(0, _camFwdTmp.dot(_sunDirTmp)),
          _sv = 1 - _e.smoothstep(d.cloudDensity, 0.55, 0.9) * 0.78;
        const _occ =
          _e.smoothstep(_sunDirTmp.y, 0.06, 0.24) *
          (_isB && q.y < 90 && _sunDirTmp.y < 0.28 ? 0.35 : 1);
        _sunFl.position.copy(cam.position).addScaledVector(_sunDirTmp, 540);
        _sunFl.lookAt(cam.position);
        _sunFlM.opacity = Math.pow(_sd, 9) * 0.64 * _sv * _occ;
        _sunFl.visible = _sunFlM.opacity > 0.02;
        for (let _hi = 0; _hi < _flHalos.length; _hi++)
          _flHalos[_hi].lookAt(cam.position);
      }
      const _ha = T * 0.085,
        _hr = 205;
      _heli.position.set(
        _heliC.x + Math.cos(_ha) * _hr,
        _heliC.y + 72 + Math.sin(T * 0.4) * 4,
        _heliC.z + Math.sin(_ha) * _hr,
      );
      _heli.rotation.set(0.08, -_ha, -0.24);
      _hRot.rotation.z = T * 28;
      _hBcn.visible = Math.sin(T * 7) > 0;
      const _fPulse =
        0.45 +
        0.55 * (Math.sin(T * (_flagMode === "green" ? 5 : 11)) * 0.5 + 0.5);
      if (_flagMode === "yellow") {
        be.emissive.setHex(16763904);
        be.emissiveIntensity = 0.35 + 1.45 * _fPulse;
      } else if (_flagMode === "blue") {
        be.emissive.setHex(1474559);
        be.emissiveIntensity = 0.35 + 1.45 * _fPulse;
      } else {
        be.emissive.setHex(2285690);
        be.emissiveIntensity = 0.3 + 0.85 * _fPulse;
      }
      let _flLive = !1;
      if (_flashActive || _flWasAct) {
        for (let _fi = 0; _fi < _FLN; _fi++) {
          _flAge[_fi] += F * 4.2;
          if (_flAge[_fi] >= 1) {
            if (_flashActive && Math.random() < F * 2.2) {
              _flAge[_fi] = 0;
              _flLive = !0;
              const _fb = _flBase[_fi];
              _flPos[_fi * 3] = _fb[0] + (Math.random() - 0.5) * 4;
              _flPos[_fi * 3 + 1] = _fb[1] + (Math.random() - 0.5) * 1.6;
              _flPos[_fi * 3 + 2] = _fb[2] + (Math.random() - 0.5) * 4;
              _flCol[_fi * 3] = 1;
              _flCol[_fi * 3 + 1] = 0.97;
              _flCol[_fi * 3 + 2] = 0.92;
            } else _flPos[_fi * 3 + 1] = -999;
          } else {
            _flLive = !0;
            const _br = 1 - _flAge[_fi];
            _flCol[_fi * 3] = _br;
            _flCol[_fi * 3 + 1] = _br * 0.97;
            _flCol[_fi * 3 + 2] = _br * 0.92;
          }
        }
        _flGeo.attributes.position.needsUpdate = !0;
        _flGeo.attributes.color.needsUpdate = !0;
        _flWasAct = _flLive;
      }
      _flPts.visible = _flLive;
      const _sm0 = _smOr[0],
        _smD = _sm0
          ? (q.x - _sm0[0]) * (q.x - _sm0[0]) +
            (q.z - _sm0[2]) * (q.z - _sm0[2])
          : 0;
      _smPts.visible = _smD < 180000;
      if (_smPts.visible) {
        for (let _si = 0; _si < _SMN; _si++) {
          _smA[_si] += F * 0.22;
          if (_smA[_si] >= 1) {
            _smA[_si] = 0;
            const _o = _smOr[_si % 3];
            _smP[_si * 3] = _o[0] + (Math.random() - 0.5) * 1.8;
            _smP[_si * 3 + 1] = _o[1];
            _smP[_si * 3 + 2] = _o[2] + (Math.random() - 0.5) * 1.8;
          } else {
            _smP[_si * 3] += (_smV[_si * 3] + h.value * 1.3) * F;
            _smP[_si * 3 + 1] += _smV[_si * 3 + 1] * F;
            _smP[_si * 3 + 2] += (_smV[_si * 3 + 2] + h.value * 0.4) * F;
          }
          const _sa = 1 - _smA[_si];
          _smC[_si * 3] = 0.98 * _sa;
          _smC[_si * 3 + 1] = (_si % 2 === 0 ? 0.52 : 0.78) * _sa;
          _smC[_si * 3 + 2] = 0.12 * _sa;
        }
        _smGeo.attributes.position.needsUpdate = !0;
        _smGeo.attributes.color.needsUpdate = !0;
      }
    };
  const _sq = (pr) => {
    const sh = pr === "high";
    m.castShadow = sh;
    const sz = sh ? 1024 : 512;
    if (m.shadow.mapSize.x !== sz) {
      m.shadow.mapSize.set(sz, sz);
      m.shadow.map && (m.shadow.map.dispose(), (m.shadow.map = null));
    }
    const fac = pr === "saver" ? 0.4 : pr === "balanced" ? 0.8 : 1;
    for (let F = 0; F < _folMeshes.length; F++)
      _folMeshes[F][0].count = Math.max(1, Math.round(_folMeshes[F][1] * fac));
    const _rCnt =
      pr === "saver"
        ? 750
        : pr === "balanced"
          ? _isMidGpu
            ? 1000
            : 1600
          : 2500;
    _.lines.geometry.setDrawRange(0, _rCnt * 2);
  };
  // v8.21: Extra sector-bucketed instanced trackside props
  {
    const _pxM = new Yt({ color: 0xdc2626, roughness: 0.75, metalness: 0.05 });
    const _pxW = new Yt({ color: 0xf1f5f9, roughness: 0.78, metalness: 0.04 });
    const _pxT = new Yt({ color: 0x1e293b, roughness: 0.92, metalness: 0.02 });
    const _pxG = new Yt({ color: 0x3f6212, roughness: 0.88, metalness: 0.02 });
    const _pMat = new He();
    const _addS = (u, obj) => {
      const si = Math.max(0, Math.min(19, Math.floor((((u % 1) + 1) % 1) * 20)));
      _cullSectors[si].add(obj);
    };
    const _placeTireStack = (u, side, dist) => {
      const sm = t.sampleAtS((((u % 1) + 1) % 1) * t.length),
        rt = Hn(sm, new L());
      const grp = new Re();
      const g = new hn(0.45, 0.45, 0.32, 10);
      for (let k = 0; k < 3; k++) {
        const m = new Y(g, k === 1 ? _pxM : _pxT);
        m.position.y = 0.16 + k * 0.31;
        grp.add(m);
      }
      const off =
        sm.width * 0.5 + Math.max(sm.runoffLeft, sm.runoffRight) + dist;
      grp.position.set(
        sm.pos.x + rt.x * side * off,
        sm.pos.y,
        sm.pos.z + rt.z * side * off,
      );
      _addS(u, grp);
    };
    const _placeTent = (u, side, dist) => {
      const sm = t.sampleAtS((((u % 1) + 1) % 1) * t.length),
        rt = Hn(sm, new L());
      const grp = new Re();
      const b = new Y(new yt(5.5, 2.8, 4.2), _pxW);
      b.position.y = 1.4;
      const rf = new Y(new Yr(4.2, 1.9, 4), _pxM);
      rf.position.y = 3.7;
      rf.rotation.y = Math.PI * 0.25;
      grp.add(b, rf);
      const off =
        sm.width * 0.5 + Math.max(sm.runoffLeft, sm.runoffRight) + dist;
      grp.position.set(
        sm.pos.x + rt.x * side * off,
        sm.pos.y,
        sm.pos.z + rt.z * side * off,
      );
      grp.rotation.y = Math.atan2(sm.tangent.x, sm.tangent.z);
      _addS(u, grp);
    };
    const _placeMarshal = (u, side, dist) => {
      const sm = t.sampleAtS((((u % 1) + 1) % 1) * t.length),
        rt = Hn(sm, new L());
      const grp = new Re();
      const b = new Y(new yt(2.2, 2.5, 2.0), _pxW);
      b.position.y = 1.25;
      const rf = new Y(new yt(2.5, 0.25, 2.3), _pxM);
      rf.position.y = 2.6;
      grp.add(b, rf);
      const off =
        sm.width * 0.5 + Math.max(sm.runoffLeft, sm.runoffRight) + dist;
      grp.position.set(
        sm.pos.x + rt.x * side * off,
        sm.pos.y,
        sm.pos.z + rt.z * side * off,
      );
      grp.rotation.y = Math.atan2(sm.tangent.x, sm.tangent.z);
      _addS(u, grp);
    };
    if (!_isM && !_isB) {
      // Spa: heavy braking tire stacks, marshal posts, Kemmel/Pouhon tents/chalets
      for (const u of [0.076, 0.348, 0.432, 0.558, 0.946]) {
        _placeTireStack(u, 1, 1.8);
        _placeTireStack(u, -1, 1.8);
        _placeMarshal(u, 1, 4.8);
      }
      for (const u of [0.27, 0.29, 0.31, 0.33, 0.5, 0.52, 0.54, 0.56]) {
        _placeTent(u, 1, 14);
        _placeTent(u + 0.008, -1, 16);
      }
    } else if (_isB) {
      // Bathurst: tire stacks, marshal posts, Skyline/Mountain Straight tents/chalets
      for (const u of [0.12, 0.22, 0.48, 0.66, 0.86]) {
        _placeTireStack(u, 1, 1.8);
        _placeTireStack(u, -1, 1.8);
        _placeMarshal(u, -1, 4.5);
      }
      for (const u of [0.14, 0.16, 0.18, 0.2, 0.58, 0.6, 0.62, 0.64]) {
        _placeTent(u, 1, 14);
        _placeTent(u + 0.006, -1, 16);
      }
    } else {
      // Monaco: Riviera palms/planters along Mirabeau & Casino Square
      for (const u of [0.21, 0.225, 0.24, 0.255, 0.27, 0.285, 0.3, 0.315]) {
        const sm = t.sampleAtS(u * t.length),
          rt = Hn(sm, new L());
        const grp = new Re();
        const pl = new Y(new yt(1.6, 0.85, 1.6), _pxW);
        pl.position.y = 0.42;
        const tr = new Y(new hn(0.16, 0.24, 4.2, 6), _pxT);
        tr.position.y = 2.6;
        const cr = new Y(new Yr(1.8, 1.5, 7), _pxG);
        cr.position.y = 5.1;
        grp.add(pl, tr, cr);
        const off =
          sm.width * 0.5 + Math.max(sm.runoffLeft, sm.runoffRight) + 2.8;
        grp.position.set(
          sm.pos.x + rt.x * off,
          sm.pos.y,
          sm.pos.z + rt.z * off,
        );
        _addS(u, grp);
      }
    }
  }
  const _applySecCull = (fp) => {
    if (!fp) return;
    const _ns = t.findNearestS(fp),
      _u = _ns / t.length,
      _inTun = _isM && _u >= 0.485 && _u <= 0.605;
    if (_monSeaMesh) _monSeaMesh.visible = !_inTun;
    const _cs = Math.max(0, Math.min(19, Math.floor(_u * 20)));
    for (let _i = 0; _i < 20; _i++) {
      const _rel = (_i - _cs + 40) % 20; // 19 = one behind; 0..4 = current + 4 ahead
      let _vis = _rel === 0 || _rel === 19 || (_rel >= 1 && _rel <= 4);
      if (_inTun && _i >= 12 && _i <= 14) _vis = true; // tunnel exit always visible
      _cullSectors[_i].visible = _vis;
    }
  };
  return (
    tt(0, 0.016, t.samples[0].pos, 0.25),
    {
      group: e,
      update: (a, b, c, d, f) => {
        _applySecCull(c);
        tt(a, b, c, d, f);
      },
      setStartLights: V,
      setWeather: j,
      setQuality: _sq,
      setFlagMode: (fm) => {
        _flagMode = fm;
      },
      setFlashActive: (fa) => {
        _flashActive = fa;
      },
      sunLight: m,
      monPack: _envMonPack,
      seaMesh: _monSeaMesh,
      sectors: _cullSectors,
    }
  );
}
