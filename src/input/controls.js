// input/controls.js
function Bc(i, t) {
  let e = i % t;
  return (e > t * 0.5 && (e -= t), e < -t * 0.5 && (e += t), e);
}
function Wv(i) {
  let t = i;
  for (; t > Math.PI;) t -= Math.PI * 2;
  for (; t < -Math.PI;) t += Math.PI * 2;
  return t;
}
class Xv {
  constructor(t, e, n) {
    N(this, "track");
    N(this, "carIndex");
    N(this, "basePace");
    N(this, "cornerAggression");
    N(this, "lineBias");
    N(this, "overtakeSidePref");
    N(this, "smoothedSteer", 0);
    N(this, "smoothedTargetLat", 0);
    N(this, "smoothedAvoid", 0);
    N(this, "raceClock", 0);
    N(this, "wanderPhase");
    N(this, "stuckTimer", 0);
    ((this.track = t), (this.carIndex = e));
    const s = n > 1 ? e / (n - 1) : 0.5,
      r = Math.sin((e + 1) * 12.9898) * 43758.5453,
      o = r - Math.floor(r);
    ((this.basePace = Le(1 - s * 0.08 + (o - 0.5) * 0.028, 0.89, 1.02)),
      (this.cornerAggression = 0.86 + (1 - s) * 0.07 + (o - 0.5) * 0.03),
      (this.lineBias = ((e % 3) - 1) * 0.65 + (o - 0.5) * 0.3),
      (this.overtakeSidePref = e % 2 === 0 ? 1 : -1),
      (this.wanderPhase = o * Math.PI * 2));
  }
  computeInput(t, e, n, s, r = 1) {
    const o = Math.min(Math.max(s, 0.001), 0.05);
    this.raceClock += o;
    const a = this.track,
      _sN = a.samples.length,
      _at = (ds) =>
        a.samples[
          Math.floor(
            (((((t.s + ds) % a.length) + a.length) % a.length) / a.length) *
              _sN,
          ) % _sN
        ],
      l = a.sampleAtSInto ? a.sampleAtSInto(t.s, _scXv) : a.sampleAtS(t.s),
      c = l.width * 0.5,
      h = Math.max(0, t.speed),
      u = t.totalProgress - n;
    let d = 0;
    u > 45
      ? (d = -Le((u - 45) / 420, 0, 0.075))
      : u < -45 && (d = Le((-u - 45) / 340, 0, 0.075));
    const p = Le(this.basePace + d, 0.86, 1.06),
      g = Le(this.cornerAggression * r, 0.68, 0.94),
      m = Math.max(2, c - 2.65),
      f = _at(Le(10 + h * 0.16, 10, 26)).curvature,
      x = _at(Le(24 + h * 0.28, 24, 48)).curvature,
      M = _at(Le(42 + h * 0.44, 42, 82)).curvature,
      _ = f * 0.55 + x * 0.45;
    let C =
      this.lineBias + Math.sin(this.raceClock * 0.3 + this.wanderPhase) * 0.28;
    const P = Math.abs(_),
      R = Math.abs(M);
    if (P > 0.0022) {
      const b = Le((P - 0.0018) / 0.012, 0, 1);
      C = Math.sign(_) * m * (0.35 + 0.55 * b);
    } else if (R > 0.0065) {
      const b = Le((R - 0.0065) / 0.014, 0, 1);
      C = -Math.sign(M) * m * 0.42 * b;
    }
    let D = 0,
      y = 1 / 0;
    const S = Le(18 + h * 0.5, 20, 52);
    for (let b = 0; b < e.length; b++) {
      const wt = e[b];
      if (wt.id === t.id) continue;
      const lt = Bc(wt.s - t.s, a.length),
        Et = wt.lateral - t.lateral,
        dt = Math.abs(Et);
      if (lt > -2.5 && lt < S && dt < 3.45) {
        const St = wt.lateral - 3.2 - -m,
          A = m - (wt.lateral + 3.2);
        let E = this.overtakeSidePref;
        St > A + 0.8
          ? (E = -1)
          : A > St + 0.8
            ? (E = 1)
            : Math.abs(wt.lateral) > 1 && (E = wt.lateral > 0 ? -1 : 1);
        const k = Le(1 - Math.max(0, lt) / S, 0.25, 1),
          it = Le(wt.lateral + E * 3.45, -m, m);
        if (
          ((D += (it - C) * (0.6 + 0.4 * k)),
          lt > 0.5 && lt < 13.5 && dt < 2.25)
        ) {
          const at = Math.max(4, wt.speed + Math.max(0, (lt - 7) * 1.4));
          at < y && (y = at);
        }
      } else if (Math.abs(lt) < 6 && dt < 3) {
        const Gt = Et >= 0 ? -1 : 1;
        D += Gt * (3 - dt) * 0.78;
      }
    }
    ((D = Le(D, -m * 1.2, m * 1.2)),
      (this.smoothedAvoid +=
        (D - this.smoothedAvoid) * (1 - Math.exp(-o * 4.8))));
    let I = Le(C + this.smoothedAvoid, -m, m);
    t.offTrack && (I = Le(Math.sign(t.lateral) * Math.max(0, c - 3.5), -m, m));
    const X = 1 - Math.exp(-o * (t.offTrack ? 6 : 3.4));
    this.smoothedTargetLat += (I - this.smoothedTargetLat) * X;
    const W = this.smoothedTargetLat;
    let $ = 94 * p;
    const U = 12.6 * g,
      K = 0.00295 * g,
      G = [6, 12, 18, 25, 33, 42, 52, 64, 78, 94, 112, 132, 154, 178, 204, 232];
    for (let b = 0; b < G.length; b++) {
      const wt = G[b],
        lt = _at(wt),
        Et = Math.abs(lt.curvature);
      if (Et < 0.0024) continue;
      const dt = Et - K;
      if (dt <= 5e-4) continue;
      const Gt = Math.sqrt(U / dt) * Le(p, 0.9, 1.04),
        _dhM = lt.slope < -0.04 ? 0.88 : 1,
        St = Math.max(
          9.5,
          ((16 + 0.002 * h * h) * g + 9.81 * lt.slope * 1.05) * _dhM,
        ),
        A = Math.sqrt(Gt * Gt + 2 * St * Math.max(0, wt - 5));
      A < $ && ($ = A);
    }
    for (let b = 0; b < a.corners.length; b++) {
      const wt = a.corners[b],
        lt = Bc(wt.s - t.s, a.length);
      if (lt < -16 || lt > 240) continue;
      const Et =
        (wt.targetSpeedKmh / 3.6) * Le(p * 1, 0.88, 1.03) * Le(r, 0.84, 1);
      if (lt <= 8) Et < $ && ($ = Et);
      else {
        const dt = Math.max(
            9.5,
            (16 + 0.002 * h * h) * g * (l.slope < -0.04 ? 0.88 : 1),
          ),
          Gt = Math.sqrt(Et * Et + 2 * dt * (lt - 4));
        Gt < $ && ($ = Gt);
      }
    }
    (t.offTrack && ($ = Math.min($, 24)), y < $ && ($ = y));
    const ct = $ - h;
    let mt = 0,
      vt = 0;
    if (
      (ct >= 2
        ? ((mt = 1), (vt = 0))
        : ct >= -1.2
          ? ((mt = Le((ct + 1.2) / 3.2, 0.14, 0.96)), (vt = 0))
          : ((mt = 0), (vt = Le((-ct - 1) / 13.5, 0.22, 1))),
      t.lap === 1 && t.totalProgress < 18 && t.currentLapTime < 1.2)
    ) {
      const b = (this.carIndex % 4) * 0.045;
      t.currentLapTime < b
        ? (mt = 0.22)
        : (mt = Le(mt * (0.9 + (1 - (this.carIndex % 3) * 0.04)), 0.74, 1));
    }
    const Ct = Le(13 + h * 0.28, 13, 36),
      kt = W - t.lateral,
      J = Le(Math.atan2(kt, Ct), -0.42, 0.42),
      ft = t.headingOffset - t.slipAngle * 0.65,
      xt = Wv(J - ft),
      ut = (15.8 + 0.00385 * h * h) * (t.offTrack ? 0.62 : r);
    let Rt =
      Le((l.curvature * h * h) / Math.max(12, ut), -0.82, 0.82) * 0.96 +
      xt * 2.15 +
      Le(kt * 0.055, -0.22, 0.22);
    const _t = t.offTrack ? 0.48 : 0.94;
    Rt = Le(Rt, -_t, _t);
    const Vt = 1 - Math.exp(-o * 11.5);
    this.smoothedSteer += (Rt - this.smoothedSteer) * Vt;
    const et = Le(this.smoothedSteer, -_t, _t);
    (h < 1.5 && t.currentLapTime > 2.5 && !t.finished
      ? (this.stuckTimer += o)
      : (this.stuckTimer = 0),
      this.stuckTimer > 1.5 && ((mt = 0.9), (vt = 0)));
    const rt =
      l.drsZone &&
      h > 28 &&
      vt < 0.05 &&
      Math.abs(et) < 0.24 &&
      !t.offTrack &&
      (t.totalProgress < n + 75 || t.lap === 1);
    return { throttle: mt, brake: vt, steer: et, drs: rt };
  }
}
const zc = "http://www.w3.org/2000/svg";
function Ir(i, t = "0 0 24 24", e = 28) {
  const n = document.createElementNS(zc, "svg");
  (n.setAttribute("viewBox", t),
    n.setAttribute("width", String(e)),
    n.setAttribute("height", String(e)),
    n.setAttribute("fill", "none"),
    n.setAttribute("stroke", "currentColor"),
    n.setAttribute("stroke-width", "2.5"),
    n.setAttribute("stroke-linecap", "round"),
    n.setAttribute("stroke-linejoin", "round"),
    n.setAttribute("aria-hidden", "true"));
  const s = document.createElementNS(zc, "path");
  return (s.setAttribute("d", i), n.appendChild(s), n);
}
function Nr(i, t, e) {
  return i < t ? t : i > e ? e : i;
}
function qv() {
  if (typeof window > "u") return 90;
  if (
    typeof screen < "u" &&
    screen.orientation &&
    typeof screen.orientation.angle == "number"
  )
    return screen.orientation.angle;
  const i = window.orientation;
  return typeof i == "number" ? i : 90;
}
function Yv(i) {
  if (!(i instanceof HTMLElement)) return !1;
  const t = i.tagName;
  return (
    t === "INPUT" || t === "TEXTAREA" || t === "SELECT" || i.isContentEditable
  );
}
class Kv {
  constructor(t, e, n) {
    N(this, "container");
    N(this, "settings");
    N(this, "callbacks");
    N(this, "enabled", !1);
    N(this, "drsAvailable", !1);
    N(this, "disposed", !1);
    N(this, "rootEl");
    N(this, "buttonsGroupEl");
    N(this, "leftBtnEl");
    N(this, "rightBtnEl");
    N(this, "sliderTrackEl");
    N(this, "sliderFillEl");
    N(this, "sliderThumbEl");
    N(this, "tiltHudEl");
    N(this, "tiltNeedleEl");
    N(this, "tiltStatusEl");
    N(this, "drsBtnEl");
    N(this, "ersBtnEl");
    N(this, "rearBtnEl");
    N(this, "ersPointers", new Set());
    N(this, "rearPointers", new Set());
    N(this, "ersEmpty", !1);
    N(this, "gearGroupEl");
    N(this, "shiftDownBtnEl");
    N(this, "shiftUpBtnEl");
    N(this, "camBtnEl");
    N(this, "resetBtnEl");
    N(this, "brakeBtnEl");
    N(this, "brakeFillEl");
    N(this, "throttleBtnEl");
    N(this, "throttleFillEl");
    N(this, "autoTagEl");
    N(this, "steerLeftPointers", new Set());
    N(this, "steerRightPointers", new Set());
    N(this, "lastButtonDir", 1);
    N(this, "sliderPointerId", null);
    N(this, "sliderSteerValue", 0);
    N(this, "throttlePointers", new Set());
    N(this, "brakePointers", new Set());
    N(this, "touchDrsToggled", !1);
    N(this, "tiltListening", !1);
    N(this, "tiltBaselineDeg", 0);
    N(this, "lastTiltRawDeg", 0);
    N(this, "tiltHasSample", !1);
    N(this, "tiltSmoothed", 0);
    N(this, "pressedKeys", new Set());
    N(this, "lastThrottleVisual", -1);
    N(this, "lastBrakeVisual", -1);
    N(this, "lastDrsVisualActive", !1);
    N(this, "lastTiltNeedleVisual", 999);
    N(this, "cleanups", []);
    N(this, "handleDeviceOrientation", (t) => {
      const e = qv();
      let n = null;
      if (
        (e === 90
          ? (n = t.beta)
          : e === 270 || e === -90
            ? (n = t.beta !== null ? -t.beta : null)
            : e === 180
              ? (n = t.gamma !== null ? -t.gamma : null)
              : (n = t.gamma),
        n === null || !Number.isFinite(n))
      )
        return;
      ((this.lastTiltRawDeg = n), (this.tiltHasSample = !0));
      const s = n - this.tiltBaselineDeg,
        o = 24 / Nr(this.settings.tiltSensitivity || 1, 0.4, 2.5);
      let a = Nr(s / o, -1, 1);
      const l = 0.06;
      (Math.abs(a) < l
        ? (a = 0)
        : (a = Math.sign(a) * ((Math.abs(a) - l) / (1 - l))),
        (this.tiltSmoothed =
          this.tiltSmoothed + (a - this.tiltSmoothed) * 0.28));
    });
    ((this.container = t),
      (this.settings = { ...e }),
      (this.callbacks = n),
      (this.rootEl = document.createElement("div")),
      (this.rootEl.className = "ctrl-layer"));
    const s = document.createElement("div");
    s.className = "ctrl-steer-zone";
    const r = document.createElement("div");
    ((r.className = "ctrl-quick-left"),
      (this.camBtnEl = document.createElement("button")),
      (this.camBtnEl.type = "button"),
      (this.camBtnEl.className = "ctrl-mini-btn"),
      this.camBtnEl.setAttribute("aria-label", "Switch camera"),
      this.camBtnEl.appendChild(
        Ir(
          "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
          "0 0 24 24",
          14,
        ),
      ));
    const o = document.createElement("span");
    ((o.textContent = "CAM"),
      this.camBtnEl.appendChild(o),
      (this.resetBtnEl = document.createElement("button")),
      (this.resetBtnEl.type = "button"),
      (this.resetBtnEl.className = "ctrl-mini-btn"),
      this.resetBtnEl.setAttribute("aria-label", "Reset car to track"),
      this.resetBtnEl.appendChild(
        Ir("M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5", "0 0 24 24", 14),
      ));
    const a = document.createElement("span");
    ((a.textContent = "RST"),
      this.resetBtnEl.appendChild(a),
      r.append(this.camBtnEl, this.resetBtnEl),
      (this.buttonsGroupEl = document.createElement("div")),
      (this.buttonsGroupEl.className = "ctrl-buttons-group"),
      (this.leftBtnEl = document.createElement("button")),
      (this.leftBtnEl.type = "button"),
      (this.leftBtnEl.className = "ctrl-pad ctrl-steer-btn ctrl-steer-left"),
      this.leftBtnEl.setAttribute("aria-label", "Steer left"),
      this.leftBtnEl.appendChild(Ir("M15 18l-6-6 6-6", "0 0 24 24", 34)),
      (this.rightBtnEl = document.createElement("button")),
      (this.rightBtnEl.type = "button"),
      (this.rightBtnEl.className = "ctrl-pad ctrl-steer-btn ctrl-steer-right"),
      this.rightBtnEl.setAttribute("aria-label", "Steer right"),
      this.rightBtnEl.appendChild(Ir("M9 18l6-6-6-6", "0 0 24 24", 34)),
      this.buttonsGroupEl.append(this.leftBtnEl, this.rightBtnEl),
      (this.sliderTrackEl = document.createElement("div")),
      (this.sliderTrackEl.className = "ctrl-slider-track"),
      this.sliderTrackEl.setAttribute("role", "slider"),
      this.sliderTrackEl.setAttribute("aria-label", "Steering slider"),
      this.sliderTrackEl.setAttribute("aria-valuemin", "-1"),
      this.sliderTrackEl.setAttribute("aria-valuemax", "1"),
      this.sliderTrackEl.setAttribute("aria-valuenow", "0"));
    const l = document.createElement("div");
    l.className = "ctrl-slider-ticks";
    for (let x = 0; x < 7; x++) {
      const M = document.createElement("span");
      (x === 3 && (M.className = "is-center"), l.appendChild(M));
    }
    ((this.sliderFillEl = document.createElement("div")),
      (this.sliderFillEl.className = "ctrl-slider-fill"),
      (this.sliderThumbEl = document.createElement("div")),
      (this.sliderThumbEl.className = "ctrl-slider-thumb"),
      this.sliderTrackEl.append(l, this.sliderFillEl, this.sliderThumbEl),
      (this.tiltHudEl = document.createElement("div")),
      (this.tiltHudEl.className = "ctrl-tilt-hud"));
    const c = document.createElement("div");
    ((c.className = "ctrl-tilt-top"),
      (this.tiltStatusEl = document.createElement("span")),
      (this.tiltStatusEl.textContent = "TILT GYRO"));
    const h = document.createElement("button");
    ((h.type = "button"),
      (h.className = "ctrl-tilt-cal-btn"),
      (h.textContent = "ZERO"),
      this.addListener(h, "pointerdown", (x) => {
        (x.preventDefault(), x.stopPropagation(), this.calibrateTilt());
      }),
      c.append(this.tiltStatusEl, h));
    const u = document.createElement("div");
    u.className = "ctrl-tilt-bar";
    const d = document.createElement("div");
    ((d.className = "ctrl-tilt-deadzone"),
      (this.tiltNeedleEl = document.createElement("div")),
      (this.tiltNeedleEl.className = "ctrl-tilt-needle"),
      u.append(d, this.tiltNeedleEl),
      this.tiltHudEl.append(c, u),
      s.append(r, this.buttonsGroupEl, this.sliderTrackEl, this.tiltHudEl));
    const p = document.createElement("div");
    p.className = "ctrl-pedals-zone";
    const g = document.createElement("div");
    ((g.className = "ctrl-right-actions"),
      (this.gearGroupEl = document.createElement("div")),
      (this.gearGroupEl.className = "ctrl-gear-group"),
      (this.shiftDownBtnEl = document.createElement("button")),
      (this.shiftDownBtnEl.type = "button"),
      (this.shiftDownBtnEl.className = "ctrl-gear-btn ctrl-gear-down"),
      this.shiftDownBtnEl.setAttribute("aria-label", "Shift down"),
      (this.shiftDownBtnEl.textContent = "−"),
      (this.shiftUpBtnEl = document.createElement("button")),
      (this.shiftUpBtnEl.type = "button"),
      (this.shiftUpBtnEl.className = "ctrl-gear-btn ctrl-gear-up"),
      this.shiftUpBtnEl.setAttribute("aria-label", "Shift up"),
      (this.shiftUpBtnEl.textContent = "+"),
      this.gearGroupEl.append(this.shiftDownBtnEl, this.shiftUpBtnEl),
      (this.drsBtnEl = document.createElement("button")),
      (this.drsBtnEl.type = "button"),
      (this.drsBtnEl.className = "ctrl-drs-btn"),
      this.drsBtnEl.setAttribute("aria-label", "Toggle DRS"),
      (this.drsBtnEl.textContent = "DRS"),
      (this.ersBtnEl = document.createElement("button")),
      (this.ersBtnEl.type = "button"),
      (this.ersBtnEl.className = "ctrl-ers-btn"),
      this.ersBtnEl.setAttribute("aria-label", "ERS Boost"),
      (this.ersBtnEl.textContent = "ERS"),
      (this.rearBtnEl = document.createElement("button")),
      (this.rearBtnEl.type = "button"),
      (this.rearBtnEl.className = "ctrl-rear-btn"),
      this.rearBtnEl.setAttribute("aria-label", "Look back"),
      (this.rearBtnEl.textContent = "REAR"),
      g.append(this.gearGroupEl, this.rearBtnEl, this.ersBtnEl, this.drsBtnEl));
    const v = document.createElement("div");
    ((v.className = "ctrl-pedals-row"),
      (this.brakeBtnEl = document.createElement("button")),
      (this.brakeBtnEl.type = "button"),
      (this.brakeBtnEl.className = "ctrl-pad ctrl-pedal ctrl-pedal-brake"),
      this.brakeBtnEl.setAttribute("aria-label", "Brake"),
      (this.brakeFillEl = document.createElement("div")),
      (this.brakeFillEl.className = "ctrl-pedal-fill"));
    const m = document.createElement("span");
    ((m.className = "ctrl-pedal-label"),
      (m.textContent = "BRAKE"),
      this.brakeBtnEl.append(this.brakeFillEl, m),
      (this.throttleBtnEl = document.createElement("button")),
      (this.throttleBtnEl.type = "button"),
      (this.throttleBtnEl.className =
        "ctrl-pad ctrl-pedal ctrl-pedal-throttle"),
      this.throttleBtnEl.setAttribute("aria-label", "Throttle"),
      (this.throttleFillEl = document.createElement("div")),
      (this.throttleFillEl.className = "ctrl-pedal-fill"),
      (this.autoTagEl = document.createElement("span")),
      (this.autoTagEl.className = "ctrl-auto-tag"),
      (this.autoTagEl.textContent = "AUTO"));
    const f = document.createElement("span");
    ((f.className = "ctrl-pedal-label"),
      (f.textContent = "GAS"),
      this.throttleBtnEl.append(this.throttleFillEl, this.autoTagEl, f),
      v.append(this.brakeBtnEl, this.throttleBtnEl),
      p.append(g, v),
      this.rootEl.append(s, p),
      this.container.appendChild(this.rootEl),
      this.bindPointerControls(),
      this.bindKeyboardAndLifecycle(),
      this.applySettingsVisuals());
  }
  addListener(t, e, n, s) {
    (t.addEventListener(e, n, s),
      this.cleanups.push(() => t.removeEventListener(e, n, s)));
  }
  bindPointerHold(t, e, n, s) {
    const r = (a) => {
        if (!this.enabled) return;
        a.preventDefault();
        try {
          t.setPointerCapture(a.pointerId);
        } catch {}
        const l = e.size === 0;
        (e.add(a.pointerId), t.classList.add("is-active"), l && n?.(), s?.());
      },
      o = (a) => {
        e.delete(a.pointerId) &&
          (e.size === 0 && t.classList.remove("is-active"), s?.());
      };
    (this.addListener(t, "pointerdown", r),
      this.addListener(t, "pointerup", o),
      this.addListener(t, "pointercancel", o),
      this.addListener(t, "lostpointercapture", o),
      this.addListener(t, "contextmenu", (a) => a.preventDefault()));
  }
  bindPointerTap(t, e) {
    this.addListener(t, "pointerdown", (s) => {
      this.enabled &&
        (s.preventDefault(),
        t.classList.add("is-active"),
        this.triggerHaptic(10),
        e());
    });
    const n = () => t.classList.remove("is-active");
    (this.addListener(t, "pointerup", n),
      this.addListener(t, "pointercancel", n),
      this.addListener(t, "pointerleave", n),
      this.addListener(t, "contextmenu", (s) => s.preventDefault()));
  }
  bindPointerControls() {
    (this.bindPointerHold(this.leftBtnEl, this.steerLeftPointers, () => {
      ((this.lastButtonDir = -1), this.triggerHaptic(8));
    }),
      this.bindPointerHold(this.rightBtnEl, this.steerRightPointers, () => {
        ((this.lastButtonDir = 1), this.triggerHaptic(8));
      }),
      this.bindPointerHold(this.throttleBtnEl, this.throttlePointers, () =>
        this.triggerHaptic(6),
      ),
      this.bindPointerHold(this.brakeBtnEl, this.brakePointers, () => {
        ((this.touchDrsToggled = !1), this.triggerHaptic(12));
      }),
      this.bindPointerHold(this.ersBtnEl, this.ersPointers, () =>
        this.triggerHaptic(10),
      ),
      this.bindPointerHold(this.rearBtnEl, this.rearPointers, () =>
        this.triggerHaptic(6),
      ));
    const t = (n) => {
      const s = this.sliderTrackEl.getBoundingClientRect();
      if (s.width <= 0) return;
      const r = Math.max(24, (s.width - 44) * 0.5),
        o = s.left + s.width * 0.5,
        a = Nr((n.clientX - o) / r, -1, 1);
      ((this.sliderSteerValue = Math.abs(a) < 0.04 ? 0 : a),
        this.renderSliderVisual(this.sliderSteerValue, r));
    };
    (this.addListener(this.sliderTrackEl, "pointerdown", (n) => {
      if (this.enabled && (n.preventDefault(), this.sliderPointerId === null)) {
        this.sliderPointerId = n.pointerId;
        try {
          this.sliderTrackEl.setPointerCapture(n.pointerId);
        } catch {}
        (this.sliderTrackEl.classList.add("is-active"),
          this.triggerHaptic(6),
          t(n));
      }
    }),
      this.addListener(this.sliderTrackEl, "pointermove", (n) => {
        this.sliderPointerId === n.pointerId && (n.preventDefault(), t(n));
      }));
    const e = (n) => {
      this.sliderPointerId === n.pointerId &&
        ((this.sliderPointerId = null),
        (this.sliderSteerValue = 0),
        this.sliderTrackEl.classList.remove("is-active"),
        this.renderSliderVisual(0, 60));
    };
    (this.addListener(this.sliderTrackEl, "pointerup", e),
      this.addListener(this.sliderTrackEl, "pointercancel", e),
      this.addListener(this.sliderTrackEl, "lostpointercapture", e),
      this.bindPointerTap(this.drsBtnEl, () => {
        this.drsAvailable &&
          ((this.touchDrsToggled = !this.touchDrsToggled),
          this.touchDrsToggled && this.triggerHaptic([12, 24, 14]));
      }),
      this.bindPointerTap(this.shiftDownBtnEl, () => {
        this.callbacks.onShiftDown();
      }),
      this.bindPointerTap(this.shiftUpBtnEl, () => {
        this.callbacks.onShiftUp();
      }),
      this.bindPointerTap(this.camBtnEl, () => {
        this.callbacks.onCamera();
      }),
      this.bindPointerTap(this.resetBtnEl, () => {
        this.callbacks.onReset();
      }));
  }
  renderSliderVisual(t, e) {
    const n = t * e;
    ((this.sliderThumbEl.style.transform = `translate3d(${n.toFixed(1)}px, 0, 0)`),
      t >= 0
        ? ((this.sliderFillEl.style.transformOrigin = "left center"),
          (this.sliderFillEl.style.transform = `scaleX(${t.toFixed(3)})`))
        : ((this.sliderFillEl.style.transformOrigin = "left center"),
          (this.sliderFillEl.style.transform = `translateX(${(t * 100).toFixed(2)}%) scaleX(${Math.abs(t).toFixed(3)})`)),
      this.sliderTrackEl.setAttribute("aria-valuenow", t.toFixed(2)));
  }
  bindKeyboardAndLifecycle() {
    const t = (r) => {
        if (Yv(r.target)) return;
        const o = r.code;
        (this.enabled &&
          (o === "ArrowUp" ||
            o === "ArrowDown" ||
            o === "ArrowLeft" ||
            o === "ArrowRight" ||
            o === "Space") &&
          r.preventDefault(),
          this.enabled &&
            (this.pressedKeys.add(o),
            !r.repeat &&
              (o === "KeyC"
                ? this.callbacks.onCamera()
                : o === "KeyR"
                  ? this.callbacks.onReset()
                  : o === "KeyP" || o === "Escape"
                    ? this.callbacks.onPause()
                    : o === "KeyQ" || o === "KeyZ"
                      ? this.callbacks.onShiftDown()
                      : o === "KeyF" && this.callbacks.onShiftUp())));
      },
      e = (r) => {
        this.pressedKeys.delete(r.code);
      },
      n = () => {
        this.clearAllInputs();
      },
      s = () => {
        document.hidden && this.clearAllInputs();
      };
    (window.addEventListener("keydown", t, { passive: !1 }),
      window.addEventListener("keyup", e),
      window.addEventListener("blur", n),
      document.addEventListener("visibilitychange", s),
      this.cleanups.push(() => {
        (window.removeEventListener("keydown", t),
          window.removeEventListener("keyup", e),
          window.removeEventListener("blur", n),
          document.removeEventListener("visibilitychange", s));
      }));
  }
  syncTiltListener() {
    const t = !this.disposed && this.settings.steeringMode === "tilt";
    t &&
    !this.tiltListening &&
    typeof window < "u" &&
    "DeviceOrientationEvent" in window
      ? (window.addEventListener(
          "deviceorientation",
          this.handleDeviceOrientation,
        ),
        (this.tiltListening = !0),
        (this.tiltStatusEl.textContent = "TILT GYRO"))
      : !t &&
        this.tiltListening &&
        (window.removeEventListener(
          "deviceorientation",
          this.handleDeviceOrientation,
        ),
        (this.tiltListening = !1),
        (this.tiltSmoothed = 0));
  }
  applySettingsVisuals() {
    const t = this.settings.steeringMode;
    (this.buttonsGroupEl.classList.toggle("is-hidden", t !== "buttons"),
      this.sliderTrackEl.classList.toggle("is-hidden", t !== "slider"),
      this.tiltHudEl.classList.toggle("is-hidden", t !== "tilt"),
      this.gearGroupEl.classList.toggle(
        "is-hidden",
        !this.settings.manualGears,
      ),
      this.autoTagEl.classList.toggle("is-hidden", !this.settings.autoThrottle),
      this.syncTiltListener());
  }
  clearAllInputs() {
    (this.steerLeftPointers.clear(),
      this.steerRightPointers.clear(),
      this.throttlePointers.clear(),
      this.brakePointers.clear(),
      this.ersPointers.clear(),
      this.rearPointers.clear(),
      this.ersPointers.clear(),
      this.rearPointers.clear(),
      this.ersBtnEl?.classList.remove("is-active"),
      this.rearBtnEl?.classList.remove("is-active"),
      (this.sliderPointerId = null),
      (this.sliderSteerValue = 0),
      (this.touchDrsToggled = !1),
      this.pressedKeys.clear(),
      this.leftBtnEl.classList.remove("is-active"),
      this.rightBtnEl.classList.remove("is-active"),
      this.throttleBtnEl.classList.remove("is-active"),
      this.brakeBtnEl.classList.remove("is-active"),
      this.sliderTrackEl.classList.remove("is-active"),
      this.drsBtnEl.classList.remove("is-active"),
      this.renderSliderVisual(0, 60),
      this.updatePedalVisuals(0, 0, !1));
  }
  updatePedalVisuals(t, e, n) {
    (Math.abs(t - this.lastThrottleVisual) > 0.01 &&
      ((this.lastThrottleVisual = t),
      (this.throttleFillEl.style.transform = `scaleY(${t.toFixed(3)})`)),
      Math.abs(e - this.lastBrakeVisual) > 0.01 &&
        ((this.lastBrakeVisual = e),
        (this.brakeFillEl.style.transform = `scaleY(${e.toFixed(3)})`)),
      n !== this.lastDrsVisualActive &&
        ((this.lastDrsVisualActive = n),
        this.drsBtnEl.classList.toggle("is-active", n)));
  }
  setErsState(t, e) {
    const n = t < 0.03;
    (n !== this.ersEmpty &&
      ((this.ersEmpty = n), this.ersBtnEl?.classList.toggle("is-empty", n)),
      this.ersBtnEl?.classList.toggle("is-active", e && !n));
  }
  getInput() {
    if (!this.enabled || this.disposed)
      return {
        throttle: 0,
        brake: 0,
        steer: 0,
        drs: !1,
        ers: !1,
        lookBack: !1,
      };
    let e =
        this.pressedKeys.has("KeyS") ||
        this.pressedKeys.has("ArrowDown") ||
        this.pressedKeys.has("Space") ||
        this.brakePointers.size > 0
          ? 1
          : 0,
      s =
        this.pressedKeys.has("KeyW") ||
        this.pressedKeys.has("ArrowUp") ||
        this.throttlePointers.size > 0
          ? 1
          : 0;
    const o = this.pressedKeys.has("KeyA") || this.pressedKeys.has("ArrowLeft"),
      a = this.pressedKeys.has("KeyD") || this.pressedKeys.has("ArrowRight");
    let l = 0;
    if (o && !a) l = -1;
    else if (a && !o) l = 1;
    else if (this.settings.steeringMode === "buttons") {
      const u = this.steerLeftPointers.size > 0,
        d = this.steerRightPointers.size > 0;
      u && d ? (l = this.lastButtonDir) : u ? (l = -1) : d && (l = 1);
      const _ss =
        typeof this.settings.steeringSensitivity == "number"
          ? Math.max(0.5, Math.min(1.8, this.settings.steeringSensitivity))
          : 1;
      l *= _ss;
    } else if (this.settings.steeringMode === "slider") {
      const _ss =
        typeof this.settings.steeringSensitivity == "number"
          ? Math.max(0.5, Math.min(1.8, this.settings.steeringSensitivity))
          : 1;
      l = this.sliderSteerValue * _ss;
    } else if (
      this.settings.steeringMode === "tilt" &&
      ((l = this.tiltHasSample ? this.tiltSmoothed : 0),
      Math.abs(l - this.lastTiltNeedleVisual) > 0.008)
    ) {
      this.lastTiltNeedleVisual = l;
      const u = l * 60;
      this.tiltNeedleEl.style.transform = `translate3d(${u.toFixed(1)}px, 0, 0)`;
    }
    let _gpDrs = !1,
      _gpErs = !1,
      _gpRear = !1,
      _gpUp = !1,
      _gpDn = !1;
    if (typeof navigator < "u" && navigator.getGamepads) {
      const _gps = navigator.getGamepads();
      for (let _gi = 0; _gi < _gps.length; _gi++) {
        const _gp = _gps[_gi];
        if (!_gp || !_gp.connected) continue;
        const _ax = _gp.axes[0] || 0;
        if (Math.abs(_ax) > 0.08)
          l =
            Math.sign(_ax) *
            Math.pow(Math.min(1, (Math.abs(_ax) - 0.08) / 0.92), 1.45);
        const _rt = _gp.buttons[7]?.value || 0,
          _lt = _gp.buttons[6]?.value || 0;
        if (_rt > 0.05) s = Math.max(s, _rt);
        if (_lt > 0.05) e = Math.max(e, _lt);
        _gpDrs = !!_gp.buttons[0]?.pressed;
        _gpErs = !!(_gp.buttons[1]?.pressed || _gp.buttons[5]?.pressed);
        _gpRear = !!_gp.buttons[3]?.pressed;
        _gpUp = !!_gp.buttons[5]?.pressed && this.settings.manualGears;
        _gpDn = !!_gp.buttons[4]?.pressed && this.settings.manualGears;
        break;
      }
    }
    const r = e > 0.05 ? 0 : this.settings.autoThrottle ? 1 : s;
    e > 0.05 && (this.touchDrsToggled = !1);
    const c =
        this.pressedKeys.has("KeyE") ||
        this.pressedKeys.has("ShiftLeft") ||
        this.pressedKeys.has("ShiftRight") ||
        _gpDrs,
      h = this.drsAvailable && (c || this.touchDrsToggled),
      _ers =
        this.ersPointers.size > 0 ||
        this.pressedKeys.has("KeyX") ||
        this.pressedKeys.has("ShiftLeft") ||
        this.pressedKeys.has("ShiftRight") ||
        _gpErs,
      _rear =
        this.rearPointers.size > 0 || this.pressedKeys.has("KeyB") || _gpRear;
    return (
      this.updatePedalVisuals(r, e, h),
      this.rearBtnEl?.classList.toggle("is-active", _rear),
      {
        throttle: r,
        brake: e,
        steer: Nr(this.pressedKeys.has("KeyA") || this.pressedKeys.has("ArrowLeft") || this.pressedKeys.has("KeyD") || this.pressedKeys.has("ArrowRight") || this.settings.steeringMode === "tilt" ? l : l * (this.settings.steerSens || 1), -1, 1),
        drs: h,
        ers: _ers,
        lookBack: _rear,
        shiftUp: _gpUp,
        shiftDown: _gpDn,
      }
    );
  }
  setEnabled(t) {
    this.enabled !== t &&
      ((this.enabled = t),
      this.rootEl.classList.toggle("is-enabled", t),
      t || this.clearAllInputs());
  }
  setDrsAvailable(t) {
    this.drsAvailable !== t &&
      ((this.drsAvailable = t),
      this.drsBtnEl.classList.toggle("is-available", t),
      t ||
        ((this.touchDrsToggled = !1),
        this.drsBtnEl.classList.remove("is-active"),
        (this.lastDrsVisualActive = !1)));
  }
  updateSettings(t) {
    ((this.settings = { ...t }), this.applySettingsVisuals());
  }
  triggerHaptic(t) {
    if (
      this.settings.haptics &&
      typeof navigator < "u" &&
      typeof navigator.vibrate == "function"
    )
      try {
        navigator.vibrate(t);
      } catch {}
  }
  async requestTiltPermission() {
    if (typeof window > "u" || !("DeviceOrientationEvent" in window))
      return ((this.tiltStatusEl.textContent = "NO GYRO"), !1);
    const t = window.DeviceOrientationEvent;
    if (typeof t.requestPermission == "function")
      try {
        if ((await t.requestPermission()) !== "granted")
          return ((this.tiltStatusEl.textContent = "DENIED"), !1);
      } catch {
        return ((this.tiltStatusEl.textContent = "DENIED"), !1);
      }
    const e = t.prototype;
    if (!t.requestPermission && e && typeof e.requestPermission == "function")
      try {
        if ((await e.requestPermission()) !== "granted") return !1;
      } catch {
        return !1;
      }
    return (
      (this.tiltStatusEl.textContent = "TILT READY"),
      this.syncTiltListener(),
      !0
    );
  }
  calibrateTilt() {
    ((this.tiltBaselineDeg = this.tiltHasSample ? this.lastTiltRawDeg : 0),
      (this.tiltSmoothed = 0),
      (this.lastTiltNeedleVisual = 999),
      (this.tiltNeedleEl.style.transform = "translate3d(0, 0, 0)"),
      (this.tiltStatusEl.textContent = "ZEROED"),
      this.triggerHaptic([12, 20, 12]));
  }
  dispose() {
    ((this.disposed = !0),
      (this.enabled = !1),
      this.clearAllInputs(),
      this.tiltListening &&
        (window.removeEventListener(
          "deviceorientation",
          this.handleDeviceOrientation,
        ),
        (this.tiltListening = !1)));
    for (const t of this.cleanups) t();
    ((this.cleanups.length = 0), this.rootEl.remove());
  }
}
