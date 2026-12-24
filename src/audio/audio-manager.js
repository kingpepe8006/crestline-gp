// audio/audio-manager.js
function e_(i = 3.2) {
  const e = new ArrayBuffer(2048),
    n = new Float32Array(e);
  for (let s = 0; s < 512; s++) {
    const r = (s * 2) / 512 - 1;
    n[s] = Math.tanh(r * i) / Math.tanh(i);
  }
  return n;
}
function Gc(i, t = 2, e = !1) {
  const n = i.sampleRate,
    s = Math.max(1, Math.floor(n * t)),
    r = i.createBuffer(1, s, n),
    o = r.getChannelData(0);
  if (e) {
    let a = 0,
      l = 0,
      c = 0,
      h = 0,
      u = 0,
      d = 0,
      p = 0;
    for (let g = 0; g < s; g++) {
      const v = Math.random() * 2 - 1;
      ((a = 0.99886 * a + v * 0.0555179),
        (l = 0.99332 * l + v * 0.0750759),
        (c = 0.969 * c + v * 0.153852),
        (h = 0.8665 * h + v * 0.3104856),
        (u = 0.55 * u + v * 0.5329522),
        (d = -0.7616 * d - v * 0.016898),
        (o[g] = (a + l + c + h + u + d + p + v * 0.5362) * 0.06),
        (p = v * 0.115926));
    }
  } else for (let a = 0; a < s; a++) o[a] = Math.random() * 2 - 1;
  const _xf = Math.min(512, Math.floor(s * 0.05));
  for (let g = 0; g < _xf; g++) {
    const w = g / _xf;
    o[g] = o[g] * w + o[s - _xf + g] * (1 - w);
  }
  return r;
}
class n_ {
  constructor() {
    N(this, "ctx", null);
    N(this, "masterGain", null);
    N(this, "engineerGain", null);
    N(this, "volMaster", 1);
    N(this, "volEngine", 1);
    N(this, "volTires", 1);
    N(this, "volCrowd", 1);
    N(this, "volEngineer", 1);
    N(this, "_lastUpdateMs", 0);
    N(this, "_paramCache", new Map());
    N(this, "engineGain", null);
    N(this, "engineOscSub", null);
    N(this, "engineOscMain", null);
    N(this, "engineOscFifth", null);
    N(this, "engineOscHigh", null);
    N(this, "engineFilterLow", null);
    N(this, "engineFilterFormant", null);
    N(this, "engineDriveGain", null);
    N(this, "engineNoiseGain", null);
    N(this, "engineNoiseFilter", null);
    N(this, "windGain", null);
    N(this, "windFilter", null);
    N(this, "squealGain", null);
    N(this, "squealFilter", null);
    N(this, "squealOsc", null);
    N(this, "squealOscGain", null);
    N(this, "kerbGain", null);
    N(this, "kerbOsc", null);
    N(this, "kerbLfo", null);
    N(this, "offtrackGain", null);
    N(this, "offtrackFilter", null);
    N(this, "crowdGain", null);
    N(this, "crowdFilter", null);
    N(this, "rainGain", null);
    N(this, "noiseBuffer", null);
    N(this, "pinkNoiseBuffer", null);
    N(this, "muted", !1);
    N(this, "paused", !1);
    N(this, "unlocked", !1);
    N(this, "shiftCutUntil", 0);
    N(this, "lastCollisionTime", 0);
    N(this, "disposed", !1);
  }
  getAudioContextCtor() {
    if (typeof window > "u") return null;
    const t = window;
    return t.AudioContext ?? t.webkitAudioContext ?? null;
  }
  unlock() {
    if (!this.disposed) {
      if (!this.ctx) {
        const t = this.getAudioContextCtor();
        if (!t) return;
        try {
          try {
            this.ctx = new t({ latencyHint: "playback" });
          } catch {
            this.ctx = new t();
          }
          this.buildGraph(this.ctx);
        } catch {
          this.ctx = null;
          return;
        }
      }
      (this.ctx.state === "suspended" && this.ctx.resume().catch(() => {}),
        (this.unlocked = !0),
        this.syncMasterGain());
    }
  }
  buildGraph(t) {
    ((this.noiseBuffer = Gc(t, 2, !1)), (this.pinkNoiseBuffer = Gc(t, 3, !0)));
    const _lim = t.createDynamicsCompressor();
    ((_lim.threshold.value = -16), (_lim.ratio.value = 6), (_lim.attack.value = 0.003), (_lim.release.value = 0.05));
    const e = t.createDynamicsCompressor();
    ((e.threshold.value = -16),
      (e.knee.value = 18),
      (e.ratio.value = 6),
      (e.attack.value = 0.005),
      (e.release.value = 0.12),
      (this.masterGain = t.createGain()),
      (this.masterGain.gain.value = this.muted || this.paused ? 0 : 0.55),
      this.masterGain.connect(e),
      e.connect(_lim), _lim.connect(t.destination));
    ((this.engineerGain = t.createGain()),
      (this.engineerGain.gain.value = this.volEngineer),
      this.engineerGain.connect(this.masterGain));
    const n = t.createGain();
    ((n.gain.value = 0),
      (this.engineGain = n),
      (this.engineDriveGain = t.createGain()),
      (this.engineDriveGain.gain.value = 0.45));
    const s = t.createWaveShaper();
    ((s.curve = e_(1.45)),
      (s.oversample = "none"),
      (this.engineFilterLow = t.createBiquadFilter()),
      (this.engineFilterLow.type = "lowpass"),
      (this.engineFilterLow.frequency.value = 950),
      (this.engineFilterLow.Q.value = 0.7),
      (this.engineFilterFormant = t.createBiquadFilter()),
      (this.engineFilterFormant.type = "peaking"),
      (this.engineFilterFormant.frequency.value = 780),
      (this.engineFilterFormant.Q.value = 1.1),
      (this.engineFilterFormant.gain.value = 3.5));
    const r = new Float32Array([0, 0.85, 0.55, 0.34, 0.2, 0.11, 0.05, 0.02]),
      o = new Float32Array([0, 0.15, -0.1, 0.08, -0.04, 0.02, 0, 0]),
      a = t.createPeriodicWave(r, o, { disableNormalization: !1 }),
      l = t.createGain();
    l.gain.value = 0.38;
    const c = t.createGain();
    c.gain.value = 0.42;
    const h = t.createGain();
    h.gain.value = 0.16;
    const u = t.createGain();
    ((u.gain.value = 0.12),
      (this.engineOscSub = t.createOscillator()),
      (this.engineOscSub.type = "sine"),
      (this.engineOscMain = t.createOscillator()),
      this.engineOscMain.setPeriodicWave(a),
      (this.engineOscFifth = t.createOscillator()),
      (this.engineOscFifth.type = "triangle"),
      (this.engineOscHigh = t.createOscillator()),
      (this.engineOscHigh.type = "sine"),
      this.engineOscSub.connect(l).connect(this.engineDriveGain),
      this.engineOscMain.connect(c).connect(this.engineDriveGain),
      this.engineOscFifth.connect(h).connect(this.engineDriveGain),
      this.engineOscHigh.connect(u).connect(this.engineDriveGain));
    const d = t.createBufferSource();
    ((d.buffer = this.pinkNoiseBuffer),
      (d.loop = !0),
      (this.engineNoiseFilter = t.createBiquadFilter()),
      (this.engineNoiseFilter.type = "bandpass"),
      (this.engineNoiseFilter.frequency.value = 380),
      (this.engineNoiseFilter.Q.value = 1.4),
      (this.engineNoiseGain = t.createGain()),
      (this.engineNoiseGain.gain.value = 0.08),
      d
        .connect(this.engineNoiseFilter)
        .connect(this.engineNoiseGain)
        .connect(this.engineDriveGain),
      d.start(),
      this.engineDriveGain
        .connect(s)
        .connect(this.engineFilterLow)
        .connect(this.engineFilterFormant)
        .connect(n)
        .connect(this.masterGain),
      this.engineOscSub.start(),
      this.engineOscMain.start(),
      this.engineOscFifth.start(),
      this.engineOscHigh.start());
    const p = t.createBufferSource();
    ((p.buffer = this.pinkNoiseBuffer),
      (p.loop = !0),
      (this.windFilter = t.createBiquadFilter()),
      (this.windFilter.type = "bandpass"),
      (this.windFilter.frequency.value = 500),
      (this.windFilter.Q.value = 0.6),
      (this.windGain = t.createGain()),
      (this.windGain.gain.value = 0),
      p
        .connect(this.windFilter)
        .connect(this.windGain)
        .connect(this.masterGain),
      p.start());
    const g = t.createBufferSource();
    ((g.buffer = this.noiseBuffer),
      (g.loop = !0),
      (this.squealFilter = t.createBiquadFilter()),
      (this.squealFilter.type = "bandpass"),
      (this.squealFilter.frequency.value = 1280),
      (this.squealFilter.Q.value = 4.5),
      (this.squealGain = t.createGain()),
      (this.squealGain.gain.value = 0),
      (this.squealOsc = t.createOscillator()),
      (this.squealOsc.type = "triangle"),
      (this.squealOsc.frequency.value = 1180),
      (this.squealOscGain = t.createGain()),
      (this.squealOscGain.gain.value = 0),
      g
        .connect(this.squealFilter)
        .connect(this.squealGain)
        .connect(this.masterGain),
      this.squealOsc.connect(this.squealOscGain).connect(this.masterGain),
      g.start(),
      this.squealOsc.start(),
      (this.kerbOsc = t.createOscillator()),
      (this.kerbOsc.type = "sine"),
      (this.kerbOsc.frequency.value = 54));
    const v = t.createGain();
    ((v.gain.value = 0.5),
      (this.kerbLfo = t.createOscillator()),
      (this.kerbLfo.type = "sine"),
      (this.kerbLfo.frequency.value = 18));
    const m = t.createGain();
    ((m.gain.value = 0.5),
      (this.kerbGain = t.createGain()),
      (this.kerbGain.gain.value = 0),
      this.kerbLfo.connect(m).connect(v.gain),
      this.kerbOsc.connect(v).connect(this.kerbGain).connect(this.masterGain),
      this.kerbOsc.start(),
      this.kerbLfo.start());
    const f = t.createBufferSource();
    ((f.buffer = this.noiseBuffer),
      (f.loop = !0),
      (this.offtrackFilter = t.createBiquadFilter()),
      (this.offtrackFilter.type = "bandpass"),
      (this.offtrackFilter.frequency.value = 2100),
      (this.offtrackFilter.Q.value = 1.4),
      (this.offtrackGain = t.createGain()),
      (this.offtrackGain.gain.value = 0),
      f
        .connect(this.offtrackFilter)
        .connect(this.offtrackGain)
        .connect(this.masterGain),
      f.start());
    const x = t.createBufferSource();
    ((x.buffer = this.pinkNoiseBuffer),
      (x.loop = !0),
      (this.crowdFilter = t.createBiquadFilter()),
      (this.crowdFilter.type = "bandpass"),
      (this.crowdFilter.frequency.value = 420),
      (this.crowdFilter.Q.value = 0.5),
      (this.crowdGain = t.createGain()),
      (this.crowdGain.gain.value = 0),
      x
        .connect(this.crowdFilter)
        .connect(this.crowdGain)
        .connect(this.masterGain),
      x.start());
    const M = t.createBufferSource();
    ((M.buffer = this.noiseBuffer), (M.loop = !0));
    const _ = t.createBiquadFilter();
    ((_.type = "highpass"),
      (_.frequency.value = 2400),
      (this.rainGain = t.createGain()),
      (this.rainGain.gain.value = 0),
      M.connect(_).connect(this.rainGain).connect(this.masterGain),
      M.start());
  }
  _clampVol(v) {
    return typeof v == "number" && Number.isFinite(v)
      ? Math.max(0, Math.min(1, v))
      : 1;
  }
  _setParam(k, p, v, now, tc, eps) {
    const pv = this._paramCache.get(k);
    if (pv !== void 0 && Math.abs(v - pv) <= eps) return !1;
    (this._paramCache.set(k, v), p.setTargetAtTime(v, now, tc));
    return !0;
  }
  setVolumes(v) {
    if (!v) return;
    (v.volMaster !== void 0 && (this.volMaster = this._clampVol(v.volMaster)),
      v.volEngine !== void 0 && (this.volEngine = this._clampVol(v.volEngine)),
      v.volTires !== void 0 && (this.volTires = this._clampVol(v.volTires)),
      v.volCrowd !== void 0 && (this.volCrowd = this._clampVol(v.volCrowd)),
      v.volEngineer !== void 0 &&
        (this.volEngineer = this._clampVol(v.volEngineer)),
      this.ctx &&
        this.engineerGain &&
        this.engineerGain.gain.setTargetAtTime(
          this.volEngineer,
          this.ctx.currentTime,
          0.04,
        ),
      (this._lastUpdateMs = 0),
      this._paramCache.clear(),
      this.syncMasterGain());
  }
  syncMasterGain() {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime,
      e = this.muted || this.paused ? 0 : 0.55 * this.volMaster;
    this.masterGain.gain.setTargetAtTime(e, t, 0.04);
  }
  setMuted(t) {
    ((this.muted = t),
      (this._lastUpdateMs = 0),
      t && this._paramCache.clear(),
      this.syncMasterGain());
  }
  isMuted() {
    return this.muted;
  }
  setPaused(t) {
    ((this.paused = t),
      (this._lastUpdateMs = 0),
      t && this._paramCache.clear(),
      this.syncMasterGain(),
      this.ctx &&
        (t
          ? this.ctx.state === "running" && this.ctx.suspend().catch(() => {})
          : this.unlocked &&
            this.ctx.state === "suspended" &&
            this.ctx.resume().catch(() => {})));
  }
  update(t) {
    if (
      !this.ctx ||
      !this.unlocked ||
      this.disposed ||
      this.muted ||
      this.paused
    )
      return;
    const _ms = typeof performance < "u" ? performance.now() : Date.now();
    if (this._lastUpdateMs > 0 && _ms - this._lastUpdateMs < 40) return;
    this._lastUpdateMs = _ms;
    const e = this.ctx.currentTime,
      n = Math.min(1, Math.max(0, t.speedKmh / 340)),
      s = t.isRacing || !!t.engineIdle;
    if (
      this.engineGain &&
      this.engineOscSub &&
      this.engineOscMain &&
      this.engineOscFifth &&
      this.engineOscHigh &&
      this.engineFilterLow &&
      this.engineFilterFormant &&
      this.engineDriveGain
    ) {
      const r = Math.max(3800, Math.min(15500, t.rpm)),
        o = (r / 60) * 3.1;
      (this._setParam(
        "eos",
        this.engineOscSub.frequency,
        o * 0.5,
        e,
        0.025,
        0.5,
      ),
        this._setParam("eom", this.engineOscMain.frequency, o, e, 0.02, 0.5),
        this._setParam(
          "eof",
          this.engineOscFifth.frequency,
          o * 1.5,
          e,
          0.022,
          0.5,
        ),
        this._setParam(
          "eoh",
          this.engineOscHigh.frequency,
          o * 2,
          e,
          0.022,
          0.5,
        ));
      const a = 0.35 + t.throttle * 0.65,
        l = e < this.shiftCutUntil ? 0.18 : 1,
        c = (r - 3800) / 11700,
        h =
          (t.isRacing
            ? 0.14 + a * 0.13 + c * 0.08
            : t.engineIdle
              ? 0.08 + t.throttle * 0.1
              : 0) * this.volEngine;
      (this._setParam(
        "eg",
        this.engineGain.gain,
        s ? h * l : 0,
        e,
        e < this.shiftCutUntil ? 0.008 : 0.05,
        0.004,
      ),
        this._setParam(
          "edg",
          this.engineDriveGain.gain,
          0.32 + a * 0.38 + c * 0.18,
          e,
          0.04,
          0.004,
        ),
        this._setParam(
          "efl",
          this.engineFilterLow.frequency,
          460 + c * 1450 + t.throttle * 550 + (t.drsActive ? 220 : 0),
          e,
          0.05,
          1,
        ),
        this._setParam(
          "eff",
          this.engineFilterFormant.frequency,
          620 + c * 950,
          e,
          0.05,
          1,
        ),
        this.engineNoiseFilter &&
          this.engineNoiseGain &&
          (this._setParam(
            "enf",
            this.engineNoiseFilter.frequency,
            o * 1.4,
            e,
            0.04,
            1,
          ),
          this._setParam(
            "eng",
            this.engineNoiseGain.gain,
            (0.05 + t.throttle * 0.16 + c * 0.06) * this.volEngine,
            e,
            0.04,
            0.004,
          )));
    }
    if (this.windGain && this.windFilter) {
      const r = t.isRacing ? Math.pow(n, 1.45) * 0.36 : 0;
      (this._setParam("wg", this.windGain.gain, r, e, 0.08, 0.004),
        this._setParam(
          "wf",
          this.windFilter.frequency,
          340 + n * 1850,
          e,
          0.08,
          1,
        ));
    }
    if (
      this.squealGain &&
      this.squealFilter &&
      this.squealOsc &&
      this.squealOscGain
    ) {
      const r = Math.max(0, Math.min(1, t.slipIntensity)),
        o =
          t.isRacing &&
          t.speedKmh > 35 &&
          t.surface !== "gravel" &&
          t.surface !== "grass",
        a = t.isRain ? 0.55 : 1,
        l = (o ? Math.pow(r, 1.25) * 0.16 * a : 0) * this.volTires;
      (this._setParam("sqg", this.squealGain.gain, l, e, 0.04, 0.004),
        this._setParam(
          "sqf",
          this.squealFilter.frequency,
          1120 + r * 420 + n * 220,
          e,
          0.05,
          1,
        ),
        this._setParam(
          "sqo",
          this.squealOsc.frequency,
          1060 + r * 340,
          e,
          0.04,
          0.5,
        ),
        this._setParam(
          "sqog",
          this.squealOscGain.gain,
          l * 0.18,
          e,
          0.04,
          0.004,
        ));
    }
    if (this.kerbGain && this.kerbOsc && this.kerbLfo) {
      const r = t.isRacing && t.surface === "kerb" && t.speedKmh > 25;
      (this._setParam(
        "kg",
        this.kerbGain.gain,
        (r ? Math.min(0.16, 0.06 + n * 0.12) : 0) * this.volTires,
        e,
        0.055,
        0.004,
      ),
        this._setParam("kl", this.kerbLfo.frequency, 14 + n * 22, e, 0.04, 0.5),
        this._setParam(
          "ko",
          this.kerbOsc.frequency,
          48 + n * 28,
          e,
          0.04,
          0.5,
        ));
    }
    if (this.offtrackGain && this.offtrackFilter)
      if (
        t.isRacing &&
        (t.surface === "gravel" || t.surface === "grass") &&
        t.speedKmh > 12
      ) {
        const r = t.surface === "gravel";
        (this._setParam(
          "otf",
          this.offtrackFilter.frequency,
          r ? 2400 + n * 1200 : 680 + n * 380,
          e,
          0.05,
          1,
        ),
          this._setParam(
            "otq",
            this.offtrackFilter.Q,
            r ? 1.2 : 0.7,
            e,
            0.05,
            0.02,
          ),
          this._setParam(
            "otg",
            this.offtrackGain.gain,
            (r ? 0.24 : 0.12) * Math.min(1, t.speedKmh / 140) * this.volTires,
            e,
            0.05,
            0.004,
          ));
      } else this._setParam("otg", this.offtrackGain.gain, 0, e, 0.07, 0.004);
    if (this.crowdGain && this.crowdFilter) {
      const r = Math.max(0, Math.min(1, t.cheerIntensity)),
        o = (s ? r * (t.isRacing ? 0.035 : 0.025) : 0) * this.volCrowd;
      (this._setParam("cg", this.crowdGain.gain, o, e, 0.35, 0.002),
        this._setParam(
          "cf",
          this.crowdFilter.frequency,
          380 + r * 180,
          e,
          0.35,
          1,
        ));
    }
    this.rainGain &&
      this._setParam(
        "rg",
        this.rainGain.gain,
        (t.isRain && !this.paused ? 0.065 : 0) * this.volCrowd,
        e,
        0.3,
        0.004,
      );
  }
  triggerShift(t) {
    if (!this.ctx || !this.unlocked || this.muted || this.disposed) return;
    const e = this.ctx.currentTime;
    if (t) {
      if (
        ((this.shiftCutUntil = e + 0.058), this.noiseBuffer && this.masterGain)
      ) {
        const n = this.ctx.createBufferSource();
        n.buffer = this.noiseBuffer;
        const s = this.ctx.createBiquadFilter();
        ((s.type = "bandpass"), (s.frequency.value = 340), (s.Q.value = 1.6));
        const r = this.ctx.createGain();
        (r.gain.setValueAtTime(0.14, e),
          r.gain.exponentialRampToValueAtTime(0.001, e + 0.065),
          n.connect(s).connect(r).connect(this.masterGain),
          n.start(e),
          n.stop(e + 0.07));
      }
    } else if (this.engineOscMain) {
      const n = this.engineOscMain.frequency.value;
      this.engineOscMain.frequency.setTargetAtTime(
        Math.min(1300, n * 1.18),
        e,
        0.015,
      );
    }
  }
  playCollision(t = 0.6) {
    if (
      !this.ctx ||
      !this.unlocked ||
      this.muted ||
      !this.masterGain ||
      this.disposed
    )
      return;
    const e = this.ctx.currentTime;
    if (e - this.lastCollisionTime < 0.32) return;
    this.lastCollisionTime = e;
    const n = Math.max(0.18, Math.min(1, t)),
      s = this.ctx.createOscillator();
    ((s.type = "triangle"),
      s.frequency.setValueAtTime(125 + n * 45, e),
      s.frequency.exponentialRampToValueAtTime(34, e + 0.16));
    const r = this.ctx.createGain();
    if (
      (r.gain.setValueAtTime(0.001, e),
      r.gain.linearRampToValueAtTime(0.28 * n, e + 0.008),
      r.gain.exponentialRampToValueAtTime(0.001, e + 0.19),
      s.connect(r).connect(this.masterGain),
      s.start(e),
      s.stop(e + 0.2),
      this.noiseBuffer)
    ) {
      const o = this.ctx.createBufferSource();
      o.buffer = this.noiseBuffer;
      const a = this.ctx.createBiquadFilter();
      ((a.type = "bandpass"),
        a.frequency.setValueAtTime(920, e),
        (a.Q.value = 1.1));
      const l = this.ctx.createGain();
      (l.gain.setValueAtTime(0.001, e),
        l.gain.linearRampToValueAtTime(0.22 * n, e + 0.006),
        l.gain.exponentialRampToValueAtTime(0.001, e + 0.14),
        o.connect(a).connect(l).connect(this.masterGain),
        o.start(e),
        o.stop(e + 0.14));
    }
  }
  playCountdownBeep(t) {
    if (
      !this.ctx ||
      !this.unlocked ||
      this.muted ||
      !this.masterGain ||
      this.disposed
    )
      return;
    const e = this.ctx.currentTime,
      n = t ? [880, 1318.5] : [440],
      s = t ? 0.36 : 0.15;
    for (const r of n) {
      const o = this.ctx.createOscillator();
      ((o.type = t ? "triangle" : "sine"), o.frequency.setValueAtTime(r, e));
      const a = this.ctx.createGain();
      (a.gain.setValueAtTime(0.001, e),
        a.gain.linearRampToValueAtTime(t ? 0.24 : 0.22, e + 0.012),
        a.gain.exponentialRampToValueAtTime(0.001, e + s),
        o.connect(a).connect(this.masterGain),
        o.start(e),
        o.stop(e + s + 0.02));
    }
  }
  playDrsToggle(t) {
    if (
      !this.ctx ||
      !this.unlocked ||
      this.muted ||
      !this.masterGain ||
      this.disposed
    )
      return;
    const e = this.ctx.currentTime,
      n = this.ctx.createOscillator();
    ((n.type = "sine"),
      n.frequency.setValueAtTime(t ? 520 : 780, e),
      n.frequency.exponentialRampToValueAtTime(t ? 980 : 460, e + 0.11));
    const s = this.ctx.createGain();
    (s.gain.setValueAtTime(0.001, e),
      s.gain.linearRampToValueAtTime(0.11, e + 0.015),
      s.gain.exponentialRampToValueAtTime(0.001, e + 0.13),
      n.connect(s).connect(this.masterGain),
      n.start(e),
      n.stop(e + 0.14));
  }
  playLapChime(t, e) {
    if (
      !this.ctx ||
      !this.unlocked ||
      this.muted ||
      !this.masterGain ||
      this.disposed
    )
      return;
    const n = this.ctx.currentTime;
    (e
      ? [659.25, 880, 1174.66]
      : t
        ? [783.99, 783.99, 1046.5]
        : [587.33, 880]
    ).forEach((r, o) => {
      if (!this.ctx || !this.masterGain) return;
      const a = n + o * 0.085,
        l = this.ctx.createOscillator();
      ((l.type = "triangle"), l.frequency.setValueAtTime(r, a));
      const c = this.ctx.createGain();
      (c.gain.setValueAtTime(0.001, a),
        c.gain.linearRampToValueAtTime(0.16, a + 0.012),
        c.gain.exponentialRampToValueAtTime(0.001, a + 0.24),
        l.connect(c).connect(this.masterGain),
        l.start(a),
        l.stop(a + 0.25));
    });
  }
  playFinishFanfare(t) {
    if (
      !this.ctx ||
      !this.unlocked ||
      this.muted ||
      !this.masterGain ||
      this.disposed
    )
      return;
    const e = this.ctx.currentTime;
    (t ? [523.25, 659.25, 783.99, 1046.5] : [440, 554.37, 659.25]).forEach(
      (s, r) => {
        if (!this.ctx || !this.masterGain) return;
        const o = e + r * 0.1,
          a = this.ctx.createOscillator();
        ((a.type = "triangle"), a.frequency.setValueAtTime(s, o));
        const l = this.ctx.createGain();
        (l.gain.setValueAtTime(0.001, o),
          l.gain.linearRampToValueAtTime(0.18, o + 0.02),
          l.gain.exponentialRampToValueAtTime(0.001, o + 0.65),
          a.connect(l).connect(this.masterGain),
          a.start(o),
          a.stop(o + 0.7));
      },
    );
  }
  dispose() {
    this.disposed = !0;
    this._paramCache.clear();
    const t = [
      this.engineOscSub,
      this.engineOscMain,
      this.engineOscFifth,
      this.engineOscHigh,
      this.squealOsc,
      this.kerbOsc,
      this.kerbLfo,
    ];
    for (const e of t)
      try {
        e?.stop();
      } catch {}
    this.ctx && (this.ctx.close().catch(() => {}), (this.ctx = null));
  }
}
