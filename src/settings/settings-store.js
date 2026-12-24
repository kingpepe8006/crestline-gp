// settings/settings-store.js
function Xc(i, t) {
  let e = 0;
  const n = new Set(),
    s = s_ * 2.02,
    r = i_ * 1.92;
  for (let o = 0; o < i.length; o++) {
    const a = i[o];
    for (let l = o + 1; l < i.length; l++) {
      const c = i[l];
      zn.subVectors(c.pos, a.pos);
      const h = zn.x * zn.x + zn.z * zn.z;
      if (h > 26 || h < 1e-4) continue;
      const u = t.sampleAtSInto
          ? t.sampleAtSInto(a.s, _scXc1)
          : t.sampleAtS(a.s),
        d = zn.x * u.tangent.x + zn.z * u.tangent.z,
        p = zn.x * u.right.x + zn.z * u.right.z,
        g = Math.abs(d),
        v = Math.abs(p);
      if (g >= r || v >= s) continue;
      const m = r - g,
        f = s - v;
      let x = 0;
      if (f <= m * 0.92) {
        const _ = p >= 0 ? 1 : -1,
          C = f * 0.52;
        ((a.lateral -= _ * C),
          (c.lateral += _ * C),
          (a.headingOffset -= _ * 0.025),
          (c.headingOffset += _ * 0.025),
          (a.speed *= 0.992),
          (c.speed *= 0.992),
          (x = cn(f * 0.55 + Math.abs(a.speed - c.speed) * 0.02, 0.16, 0.65)));
      } else {
        const _ = d >= 0 ? 1 : -1,
          C = m * 0.52;
        ((a.s = $r(a.s - _ * C, t.length)), (c.s = $r(c.s + _ * C, t.length)));
        const P = _ > 0 ? a : c,
          R = _ > 0 ? c : a,
          D = P.speed - R.speed;
        D > 0
          ? ((P.speed -= D * 0.58),
            (R.speed += D * 0.28),
            (x = cn(D / 22, 0.2, 1)))
          : (x = 0.18);
      }
      const M = (_) => {
        const C = t.sampleAtSInto
            ? t.sampleAtSInto(_.s, _scXc2)
            : t.sampleAtS(_.s),
          P = C.width * 0.5,
          R = -(P + Math.max(2.5, C.runoffLeft) - 1.15),
          D = P + Math.max(2.5, C.runoffRight) - 1.15;
        ((_.lateral = cn(_.lateral, R, D)),
          (_.totalProgress = Js(_, t.length)));
      };
      (M(a),
        M(c),
        (a.lastCollisionImpulse = Math.max(a.lastCollisionImpulse, x)),
        (c.lastCollisionImpulse = Math.max(c.lastCollisionImpulse, x)),
        n.add(a),
        n.add(c),
        (a.isPlayer || c.isPlayer) && (e = Math.max(e, x)));
    }
  }
  for (const o of n) vs(o, t);
  return e;
}
const zh = "spa_3d_pb_v1",
  kh = "spa_3d_settings_v2",
  kn = {
    steeringMode: "buttons",
    autoThrottle: !1,
    steeringAssist: !1,
    manualGears: !1,
    tiltSensitivity: 1,
    haptics: !0,
    muted: !1,
    graphicsPreset: "balanced",
    fpsCap: 60,
    aeroSetup: "balanced",
    tireCompound: "soft",
    units: "kmh",
    showFps: !1,
    selectedTrackId: "spa",
    volMaster: 1,
    volEngine: 1,
    volTires: 1,
    volCrowd: 1,
    volEngineer: 1,
    cameraFov: 60,
    resScale: 1,
    steeringSensitivity: 1,
    cameraShake: !0,
    showMinimap: !0,
    steerSens: 1,
  },
  Qo = ["chase", "tcam", "hood"],
  ta = 1 / 60,
  h_ = 0.05,
  u_ = 15200;
function d_() {
  try {
    const i = localStorage.getItem(kh);
    if (!i) return { ...kn };
    const t = JSON.parse(i);
    return {
      steeringMode:
        t.steeringMode === "buttons" ||
        t.steeringMode === "slider" ||
        t.steeringMode === "tilt"
          ? t.steeringMode
          : kn.steeringMode,
      autoThrottle:
        typeof t.autoThrottle == "boolean" ? t.autoThrottle : kn.autoThrottle,
      steeringAssist:
        typeof t.steeringAssist == "boolean"
          ? t.steeringAssist
          : kn.steeringAssist,
      manualGears:
        typeof t.manualGears == "boolean" ? t.manualGears : kn.manualGears,
      tiltSensitivity:
        typeof t.tiltSensitivity == "number" &&
        Number.isFinite(t.tiltSensitivity)
          ? Math.max(0.4, Math.min(2.2, t.tiltSensitivity))
          : kn.tiltSensitivity,
      haptics: typeof t.haptics == "boolean" ? t.haptics : kn.haptics,
      muted: typeof t.muted == "boolean" ? t.muted : kn.muted,
      graphicsPreset:
        t.graphicsPreset === "saver" ||
        t.graphicsPreset === "balanced" ||
        t.graphicsPreset === "high"
          ? t.graphicsPreset
          : kn.graphicsPreset,
      fpsCap:
        t.fpsCap === 30 || t.fpsCap === 45 || t.fpsCap === 60
          ? t.fpsCap
          : kn.fpsCap,
      aeroSetup:
        t.aeroSetup === "low" ||
        t.aeroSetup === "balanced" ||
        t.aeroSetup === "high"
          ? t.aeroSetup
          : kn.aeroSetup,
      tireCompound:
        t.tireCompound === "soft" ||
        t.tireCompound === "medium" ||
        t.tireCompound === "hard" ||
        t.tireCompound === "wet"
          ? t.tireCompound
          : kn.tireCompound,
      units: t.units === "mph" ? "mph" : "kmh",
      showFps: typeof t.showFps == "boolean" ? t.showFps : kn.showFps,
      selectedTrackId:
        t.selectedTrackId === "bathurst" || t.selectedTrackId === "monaco"
          ? t.selectedTrackId
          : "spa",
      volMaster:
        typeof t.volMaster == "number" && Number.isFinite(t.volMaster)
          ? Math.max(0, Math.min(1, t.volMaster))
          : kn.volMaster,
      volEngine:
        typeof t.volEngine == "number" && Number.isFinite(t.volEngine)
          ? Math.max(0, Math.min(1, t.volEngine))
          : kn.volEngine,
      volTires:
        typeof t.volTires == "number" && Number.isFinite(t.volTires)
          ? Math.max(0, Math.min(1, t.volTires))
          : kn.volTires,
      volCrowd:
        typeof t.volCrowd == "number" && Number.isFinite(t.volCrowd)
          ? Math.max(0, Math.min(1, t.volCrowd))
          : kn.volCrowd,
      volEngineer:
        typeof t.volEngineer == "number" && Number.isFinite(t.volEngineer)
          ? Math.max(0, Math.min(1, t.volEngineer))
          : kn.volEngineer,
      cameraFov:
        typeof t.cameraFov == "number" && Number.isFinite(t.cameraFov)
          ? Math.max(50, Math.min(78, t.cameraFov))
          : kn.cameraFov,
      resScale:
        typeof t.resScale == "number" && Number.isFinite(t.resScale)
          ? Math.max(0.6, Math.min(1, t.resScale))
          : kn.resScale,
      steeringSensitivity:
        typeof t.steeringSensitivity == "number" &&
        Number.isFinite(t.steeringSensitivity)
          ? Math.max(0.5, Math.min(1.8, t.steeringSensitivity))
          : kn.steeringSensitivity,
      cameraShake:
        typeof t.cameraShake == "boolean" ? t.cameraShake : kn.cameraShake,
      showMinimap:
        typeof t.showMinimap == "boolean" ? t.showMinimap : kn.showMinimap,
      steerSens:
        typeof t.steerSens == "number" && Number.isFinite(t.steerSens)
          ? Math.max(0.5, Math.min(1.8, t.steerSens))
          : kn.steerSens,
    };
  } catch {
    return { ...kn };
  }
}
function f_(i) {
  try {
    localStorage.setItem(kh, JSON.stringify(i));
  } catch {}
}
function p_(tid = "spa") {
  try {
    const k = (_TRK[tid] || _TRK.spa).pbKey,
      i = localStorage.getItem(k);
    if (!i) return null;
    const t = Number.parseFloat(i);
    return Number.isFinite(t) && t > 20 && t < 600 ? t : null;
  } catch {
    return null;
  }
}
