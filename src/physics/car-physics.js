// Car handling, AI driving, collisions, lap timing
const Va = [0, 28.5, 40, 51.5, 62, 72, 81, 89.5, 100],
  i_ = 2.35,
  s_ = 1.02,
  r_ = 0.34,
  Ei = 4e3,
  Wa = 15200,
  Hc = 14650,
  o_ = 9600,
  Vc = 0.44,
  es = new L(),
  Zo = new L(),
  ns = new L(),
  Wc = new ye(),
  zn = new L();
function $r(i, t) {
  let e = i % t;
  return (e < 0 && (e += t), e);
}
function cn(i, t, e) {
  return i < t ? t : i > e ? e : i;
}
function Js(i, t) {
  let e = i.s;
  return (
    i.maxSectorReached === 1 && i.s > t * 0.72 && (e = i.s - t),
    (i.lap - 1) * t + e
  );
}
function a_(i, t, e, n, s, r) {
  const o = $r(s, n.length),
    a = n.sampleAtS(o),
    l = {
      id: i,
      team: t,
      isPlayer: e,
      s: o,
      lateral: r,
      speed: 0,
      headingOffset: 0,
      slipAngle: 0,
      steerAngle: 0,
      wheelSpin: 0,
      rpm: Ei + 400,
      gear: 1,
      throttle: 0,
      brake: 0,
      drsAvailable: a.drsZone,
      drsActive: !1,
      ers: 1,
      ersActive: !1,
      ersHarvesting: !1,
      inSlipstream: !1,
      inEauRouge: !1,
      exhaustFlash: 0,
      tireWear: 0,
      sectorStartTime: 0,
      sectorStatus: [0, 0, 0],
      bestSectors: [null, null, null],
      offTrack: !1,
      onKerb: !1,
      surface: "asphalt",
      wrongWay: !1,
      lap: 1,
      totalProgress: 0,
      sector: a.sector,
      maxSectorReached: 1,
      currentLapTime: 0,
      lastLapTime: null,
      bestLapTime: null,
      finished: !1,
      finishTime: null,
      pos: new L(),
      quat: new xs(),
      velocity: new L(),
      lastCollisionImpulse: 0,
    };
  return ((l.totalProgress = Js(l, n.length)), vs(l, n), l);
}
const _scVs = _mkSampleScratch(),
  _scJo1 = _mkSampleScratch(),
  _scJo2 = _mkSampleScratch(),
  _scXc1 = _mkSampleScratch(),
  _scXc2 = _mkSampleScratch(),
  _scXv = _mkSampleScratch();
function vs(i, t) {
  const e = t.sampleAtSInto ? t.sampleAtSInto(i.s, _scVs) : t.sampleAtS(i.s);
  i.pos.copy(e.pos).addScaledVector(e.right, i.lateral);
  const n = Math.cos(i.headingOffset),
    s = Math.sin(i.headingOffset);
  (es.copy(e.tangent).multiplyScalar(n).addScaledVector(e.right, s),
    ns.copy(e.up).normalize(),
    es.addScaledVector(ns, -es.dot(ns)).normalize(),
    Zo.crossVectors(ns, es).normalize(),
    ns.crossVectors(es, Zo).normalize(),
    Wc.makeBasis(Zo, ns, es),
    i.quat.setFromRotationMatrix(Wc));
  const r = i.headingOffset - i.slipAngle;
  i.velocity
    .copy(e.tangent)
    .multiplyScalar(Math.cos(r) * i.speed)
    .addScaledVector(e.right, Math.sin(r) * i.speed);
}
function l_(i, t, e, n, s, r, o, isStreet = !1) {
  const a = t * 0.5,
    l = Math.abs(i),
    c = s && i <= -(a - 1.15) && i >= -(a + 1.35),
    h = r && i >= a - 1.15 && i <= a + 1.35;
  if (c || h)
    return {
      surface: "kerb",
      grip: 0.94,
      drag: 0.14,
      offTrack: !1,
      onKerb: !0,
    };
  if (l <= a - 0.15)
    return { surface: "asphalt", grip: 1, drag: 0, offTrack: !1, onKerb: !1 };
  const u = i < 0 ? e : n,
    d = Math.min(2.6, u * 0.42);
  if (isStreet)
    return {
      surface: "runoff",
      grip: 0.88,
      drag: 0.48,
      offTrack: !0,
      onKerb: !1,
    };
  return l <= a + d
    ? { surface: "runoff", grip: 0.89, drag: 0.55, offTrack: !0, onKerb: !1 }
    : Math.abs(o) > 0.0042 || u >= 9
      ? { surface: "gravel", grip: 0.74, drag: 2.35, offTrack: !0, onKerb: !1 }
      : { surface: "grass", grip: 0.76, drag: 1.6, offTrack: !0, onKerb: !1 };
}
function c_(i, t, e) {
  if (!t || i.speed < 36) return 1;
  let n = 0;
  for (let s = 0; s < t.length; s++) {
    const r = t[s];
    if (r.id === i.id) continue;
    let o = r.s - i.s;
    if (
      (o < -e * 0.5 && (o += e), o > e * 0.5 && (o -= e), o > 4.5 && o < 36)
    ) {
      const a = Math.abs(r.lateral - i.lateral);
      if (a < 2.9) {
        const l = 1 - Math.abs(o - 14) / 24,
          c = 1 - a / 2.9,
          h = Math.max(0, l) * c * 0.19;
        h > n && (n = h);
      }
    }
  }
  return 1 - n;
}
function Jo(i, t) {
  if (t <= 0) return Ei + 300;
  const e = Va[Math.min(t, 8)],
    n = t === 1 ? 0 : Va[t - 1] * 0.62,
    s = cn((i - n) / Math.max(1, e - n), 0, 1.08);
  return cn(Ei + s * (Wa - Ei), Ei, Wa);
}
function jo(i, t, e, n, s = {}) {
  const r = {
    lapCompleted: !1,
    lapTime: null,
    crossedSector: null,
    collisionImpulse: 0,
    gearChanged: null,
    drsChanged: null,
  };
  if (n <= 0) return r;
  const o = s.wetGripFactor ?? 1,
    a = !!s.manualGears,
    l = !!s.steeringAssist,
    c = s.drsPermitted ?? !0,
    h = cn(t.throttle, 0, 1),
    u = cn(t.brake, 0, 1),
    _rawD = cn(t.steer, -1, 1),
    _spdNorm = cn(Math.abs(i.speed) / 92, 0, 1),
    _dPow = i.isPlayer ? 1.55 : 1,
    d =
      Math.sign(_rawD) *
      Math.pow(Math.abs(_rawD), _dPow) *
      (i.isPlayer ? 1 - _spdNorm * 0.18 : 1);
  const _aero = s.aeroSetup || "balanced",
    _aeroDrag = _aero === "low" ? 0.91 : _aero === "high" ? 1.09 : 1,
    _aeroGrip = _aero === "low" ? 0.94 : _aero === "high" ? 1.1 : 1,
    _comp = s.tireCompound || "soft",
    _isWet = o < 0.95,
    _cGrip =
      _comp === "wet"
        ? _isWet
          ? 1.13
          : 0.84
        : _comp === "soft"
          ? _isWet
            ? 0.88
            : 1.06
          : _comp === "hard"
            ? _isWet
              ? 0.85
              : 0.96
            : _isWet
              ? 0.89
              : 1.01,
    _cWearR =
      _comp === "soft"
        ? e.id === "monaco"
          ? 0.00105
          : 0.0032
        : _comp === "medium"
          ? e.id === "monaco"
            ? 0.00072
            : 0.002
          : _comp === "hard"
            ? e.id === "monaco"
              ? 0.00048
              : 0.0012
            : e.id === "monaco"
              ? 0.0008
              : 0.0024,
    _wearGrip = 1 - Math.min(0.24, i.tireWear * 0.24);
  ((i.throttle = h),
    (i.brake = u),
    (i.lastCollisionImpulse = Math.max(0, i.lastCollisionImpulse - n * 4.5)));
  const p = e.sampleAtSInto ? e.sampleAtSInto(i.s, _scJo1) : e.sampleAtS(i.s);
  if (s.gridLocked) {
    ((i.speed = 0), (i.slipAngle = 0), (i.gear = 1));
    const k = Ei + h * 8800;
    return (
      (i.rpm += (k - i.rpm) * Math.min(1, n * 10)),
      (i.steerAngle += (d * Vc * 0.65 - i.steerAngle) * Math.min(1, n * 12)),
      (i.drsAvailable = !1),
      (i.drsActive = !1),
      (i.totalProgress = Js(i, e.length)),
      vs(i, e),
      r
    );
  }
  const g = d * Vc;
  i.steerAngle += (g - i.steerAngle) * Math.min(1, n * 14);
  const v = l_(
    i.lateral,
    p.width,
    p.runoffLeft,
    p.runoffRight,
    p.isKerbLeft,
    p.isKerbRight,
    p.curvature,
    e.id === "monaco",
  );
  ((i.surface = v.surface), (i.offTrack = v.offTrack), (i.onKerb = v.onKerb));
  const m = i.drsActive;
  i.drsAvailable = c && p.drsZone && i.speed > 26 && !i.wrongWay;
  const f = i.drsAvailable && t.drs && u < 0.15 && Math.abs(d) < 0.65;
  if (
    ((i.drsActive = f),
    i.drsActive !== m && (r.drsChanged = i.drsActive),
    i.speed < -0.5 ? (i.gear = -1) : i.gear < 1 && (i.gear = 1),
    i.gear >= 1)
  )
    if (a)
      t.shiftUp && i.gear < 8
        ? ((i.gear += 1), (r.gearChanged = "up"))
        : t.shiftDown &&
          i.gear > 1 &&
          ((i.gear -= 1), (r.gearChanged = "down"));
    else {
      const k = Jo(Math.max(0, i.speed), i.gear);
      k >= Hc && i.gear < 8 && h > 0.15
        ? ((i.gear += 1), (r.gearChanged = "up"))
        : k <= o_ &&
          i.gear > 1 &&
          Jo(Math.max(0, i.speed), i.gear - 1) < Hc - 1100 &&
          ((i.gear -= 1), (r.gearChanged = "down"));
    }
  const x = i.speed,
    M = Math.abs(x),
    _ = c_(i, s.allCars, e.length);
  i.inSlipstream = _ < 0.96;
  i.inEauRouge =
    (e.isSparkZone ? e.isSparkZone(p.u) : p.u > 0.165 && p.u < 0.235) && M > 60;
  const _ersDep = !!t.ers && i.ers > 0.02 && h > 0.25 && u < 0.15 && x > 12;
  i.ersActive = _ersDep;
  i.ersHarvesting = u > 0.18 && x > 15 && i.ers < 0.99;
  if (_ersDep) i.ers = Math.max(0, i.ers - n * 0.135);
  else if (i.ersHarvesting) i.ers = Math.min(1, i.ers + n * u * 0.19);
  else if (x > 20) i.ers = Math.min(1, i.ers + n * 0.014);
  if (M > 12 && i.isPlayer)
    i.tireWear = Math.min(
      1,
      i.tireWear +
        n * _cWearR * (1 + Math.abs(i.slipAngle) * 4 + (v.offTrack ? 1.6 : 0)),
    );
  const P = (i.drsActive ? 0.00121 : 0.00141) * _aeroDrag * _ * x * M,
    R = M > 0.05 ? Math.sign(x) * (0.26 + v.drag * (0.4 + M * 0.025)) : 0;
  let y = -9.81 * p.slope * 1.18 - P - R;
  if (x >= -0.25) {
    const _ersP = _ersDep ? 1.24 : 1,
      k = (1062 * _ersP) / Math.max(x, 13.5),
      it = (x < 28 ? 11.4 : 12.3) * _ersP;
    let at = Math.min(it, k) * h;
    p.slope > 0.09 && x < 22 && h > 0.2 && (at += p.slope * 9.81 * 0.32 * h);
    const ot =
      (12.8 + 0.0012 * x * x) * v.grip * (0.9 + 0.1 * o) * _cGrip * _wearGrip;
    if (
      ((at = Math.min(at, ot)),
      a && i.gear >= 1 && i.gear < 8 && x > Va[i.gear] && (at *= 0.12),
      v.surface === "gravel" && (at *= 0.84),
      (y += at),
      u > 0.01)
    )
      if (x > 0.6) {
        const Wt = (19.8 + 0.0029 * x * x) * v.grip * o;
        y -= Wt * u;
      } else h < 0.05 && (y -= 7.2 * u);
  } else h > 0.05 ? (y += 18 * h) : u > 0.05 && x > -18 && (y -= 5.8 * u);
  let S = x + y * n;
  (x > 0.2 && S < 0 && (u > 0.1 || h > 0.05) && (S = 0),
    s.maxSpeedCap !== void 0 &&
      S > s.maxSpeedCap &&
      (S += (s.maxSpeedCap - S) * Math.min(1, n * 3)),
    (S = cn(S, -18, i.ersActive ? 106 : _aero === "low" ? 105 : 102)));
  const I = Math.max(0, Math.abs(S)),
    X = S >= -0.2 ? 1 : -1,
    W = (15.8 + 0.00385 * I * I) * v.grip * o * _aeroGrip * _cGrip * _wearGrip,
    Z = cn(I / 11, 0, 1),
    $ = 1 / (1 + I * 0.0115);
  let U =
    d *
    W *
    (0.98 + 0.12 * (1 - $)) *
    (v.surface === "gravel" && I < 30 ? 1.16 : 1) *
    X;
  if (!i.isPlayer && l && S > 18 && !i.wrongWay) {
    const k = p.curvature * S * S,
      it = cn(k * 0.12, -4.5, 4.5);
    (Math.abs(d) < 0.18 || Math.sign(d) === Math.sign(p.curvature)) &&
      (U += it);
    const at = p.width * 0.5 - 1.1;
    Math.abs(i.lateral) > at &&
      (U -=
        Math.sign(i.lateral) * Math.min(5, (Math.abs(i.lateral) - at) * 1.9));
  }
  const K = W / Math.max(I, 8.5);
  let G = cn(U / Math.max(I, 8.5), -K, K) * Z;
  const ct = Math.abs(U) / Math.max(1, W),
    mt = u * Math.abs(d) * 0.18,
    vt =
      I > 14
        ? d *
          (v.offTrack || o <= 0.85
            ? cn((ct - 0.52) * 0.28 + mt, 0, 0.22) *
              (1.25 - o * 0.25) *
              (v.offTrack ? 1.18 : 1)
            : cn((ct - 0.78) * 0.1 + mt * 0.35, 0, 0.045))
        : 0,
    Ct = l ? 8.5 : 6.2;
  ((i.slipAngle += (vt - i.slipAngle) * Math.min(1, n * Ct)),
    (G *= 1 + Math.abs(i.slipAngle) * 0.35),
    Math.abs(d) < 0.04 && S > 5 && (i.slipAngle *= Math.max(0, 1 - n * 9)));
  const kt = i.s,
    J = Math.max(0.35, 1 - p.curvature * i.lateral),
    ft = i.headingOffset - i.slipAngle,
    xt = (S * Math.cos(ft) * n) / J,
    ut = S * Math.sin(ft) * n,
    Lt = xt / n;
  let Rt = i.headingOffset + (G - p.curvature * Lt) * n;
  (!i.isPlayer &&
    l &&
    Math.abs(d) < 0.08 &&
    S > 15 &&
    Math.abs(Rt) < 0.55 &&
    (Rt *= Math.max(0, 1 - n * 1.4)),
    Rt > Math.PI && (Rt -= Math.PI * 2),
    Rt < -Math.PI && (Rt += Math.PI * 2));
  let _t = i.lateral + ut;
  const Vt = $r(kt + xt, e.length),
    et = e.sampleAtSInto ? e.sampleAtSInto(Vt, _scJo2) : e.sampleAtS(Vt),
    rt = et.width * 0.5,
    carHalfW = 1.15,
    carHalfL = 2.45;
  let effHalfW = Math.max(
      1.48,
      Math.abs(Math.cos(Rt)) * carHalfW + Math.abs(Math.sin(Rt)) * carHalfL,
    ),
    _barTh = 0.72,
    b = -(rt + Math.max(2.5, et.runoffLeft) - _barTh - effHalfW),
    wt = rt + Math.max(2.5, et.runoffRight) - _barTh - effHalfW;
  if (_t < b || _t > wt) {
    const k = _t < b ? -1 : 1;
    _t = k < 0 ? b + 0.08 : wt - 0.08;
    const it = k * Math.sin(Rt);
    if (it > 0) {
      if (Math.abs(S) > 1.5) {
        const at = it * Math.abs(S),
          ot = cn(at / 24, 0.14, 1);
        ((r.collisionImpulse = Math.max(r.collisionImpulse, ot)),
          (i.lastCollisionImpulse = Math.max(i.lastCollisionImpulse, ot)),
          (S *= Math.max(0.45, 1 - it * 0.42)),
          (Rt = -k * Math.max(0.03, Math.min(0.14, it * 0.25))),
          (i.slipAngle *= 0.25));
      } else Rt = -k * 0.04;
    } else if (S < -0.5 && it < -0.02) {
      const at = -it * Math.abs(S),
        ot = cn(at / 24, 0.14, 1);
      ((r.collisionImpulse = Math.max(r.collisionImpulse, ot)),
        (i.lastCollisionImpulse = Math.max(i.lastCollisionImpulse, ot)),
        (S *= Math.max(0.45, 1 + it * 0.42)),
        (Rt = k * Math.min(0.14, -it * 0.25)),
        (i.slipAngle *= 0.25));
    }
    ((effHalfW = Math.max(
      1.45,
      Math.abs(Math.cos(Rt)) * carHalfW + Math.abs(Math.sin(Rt)) * carHalfL,
    )),
      (b = -(rt + Math.max(2.5, et.runoffLeft) - _barTh - effHalfW)),
      (wt = rt + Math.max(2.5, et.runoffRight) - _barTh - effHalfW));
    if (_t < b) _t = b;
    else if (_t > wt) _t = wt;
  }
  ((i.speed = S),
    (i.s = Vt),
    (i.lateral = _t),
    (i.headingOffset = Rt),
    (i.wrongWay = S > 4 && Math.abs(Rt) > Math.PI * 0.56));
  const lt = Jo(Math.abs(S), Math.max(1, i.gear)),
    Et = S < 1.5 ? h * 4500 : 0;
  ((i.rpm += (cn(lt + Et, Ei, Wa) - i.rpm) * Math.min(1, n * 15)),
    (i.wheelSpin += (S / r_) * n),
    (i.currentLapTime += n));
  const [dt, Gt] = e.sectorSplits,
    St = kt < dt && Vt >= dt && xt > 0,
    A = kt < Gt && Vt >= Gt && xt > 0,
    E = kt > e.length * 0.78 && Vt < e.length * 0.22 && xt > 0;
  const _recSec = (_si) => {
    const _st = i.currentLapTime - i.sectorStartTime;
    i.sectorStartTime = i.currentLapTime;
    if (_st > 2) {
      const _pb = i.bestSectors[_si];
      if (_pb === null || _st < _pb) {
        i.bestSectors[_si] = _st;
        i.sectorStatus[_si] = 3;
      } else if (_st < _pb * 1.02) i.sectorStatus[_si] = 2;
      else i.sectorStatus[_si] = 1;
    }
  };
  if (St && i.maxSectorReached === 1)
    (_recSec(0), (i.maxSectorReached = 2), (r.crossedSector = 2));
  else if (A && i.maxSectorReached === 2)
    (_recSec(1), (i.maxSectorReached = 3), (r.crossedSector = 3));
  else if (E && i.maxSectorReached === 3) {
    _recSec(2);
    const k = i.currentLapTime;
    ((i.lastLapTime = k),
      (i.bestLapTime === null || k < i.bestLapTime) && (i.bestLapTime = k),
      (i.currentLapTime = 0),
      (i.sectorStartTime = 0),
      (i.lap += 1),
      (i.maxSectorReached = 1),
      (r.lapCompleted = !0),
      (r.lapTime = k),
      (r.crossedSector = 1));
  }
  return (
    (i.sector = et.sector),
    (i.totalProgress = Js(i, e.length)),
    vs(i, e),
    r
  );
}
