// Main game: renderer, camera, loop, track switching
class v_ {
  constructor(t, e, n) {
    N(this, "canvas");
    N(this, "hudRoot");
    N(this, "controlsRoot");
    N(this, "renderer");
    N(this, "scene");
    N(this, "camera");
    N(this, "track");
    N(this, "trackHandle");
    N(this, "envHandle");
    N(this, "audio");
    N(this, "controls");
    N(this, "hud");
    N(this, "carGroup", new Re());
    N(this, "settings");
    N(this, "mode", "race");
    N(this, "phase", "menu");
    N(this, "prePausePhase", "racing");
    N(this, "weather", "dry");
    N(this, "cameraMode", "chase");
    N(this, "selectedTeamId");
    N(this, "totalLaps", 3);
    N(this, "personalBest");
    N(this, "entities", []);
    N(this, "standings", []);
    N(this, "playerEntity", null);
    N(this, "playerPosition", 1);
    N(this, "rafId", null);
    N(this, "lastFrameMs", 0);
    N(this, "elapsedTime", 0);
    N(this, "raceClock", 0);
    N(this, "accumulator", 0);
    N(this, "countdownTimer", 0);
    N(this, "countdownLights", 0);
    N(this, "countdownHoldDuration", 0.75);
    N(this, "countdownGreen", !1);
    N(this, "greenFlashTimer", 0);
    N(this, "lastCornerToast", null);
    N(this, "cornerToastCooldown", 0);
    N(this, "pendingShiftUp", !1);
    N(this, "pendingShiftDown", !1);
    N(this, "camPos", new L());
    N(this, "camLook", new L());
    N(this, "camInitialized", !1);
    N(this, "screenShake", 0);
    N(this, "eauRougeS", 0);
    N(this, "raidillonS", 0);
    N(this, "currentPixelRatio", 1);
    N(this, "maxPixelRatio", 1);
    N(this, "fps", 60);
    N(this, "fpsAccumTime", 0);
    N(this, "fpsFrameCount", 0);
    N(this, "lowFpsDuration", 0);
    N(this, "highFpsDuration", 0);
    N(this, "hudEmitAccum", 0);
    N(this, "_carForward", new L());
    N(this, "_carUp", new L());
    N(this, "_carRight", new L());
    N(this, "_desiredCamPos", new L());
    N(this, "_desiredLook", new L());
    N(this, "_focusPos", new L());
    N(this, "_offset", new L());
    N(this, "resizeObserver", null);
    N(this, "disposed", !1);
    N(this, "handleResizeBound");
    N(this, "handleUnlockBound");
    N(this, "handleVisibilityBound");
    N(this, "handleContextLostBound");
    N(this, "handleContextRestoredBound");
    ((this.canvas = t),
      (this.hudRoot = e),
      (this.controlsRoot = n),
      (this.settings = d_()),
      (this.selectedTrackId = this.settings.selectedTrackId || "spa"),
      (this.personalBest = p_(this.selectedTrackId)),
      (this.selectedTeamId = Ds[0]?.id ?? "ardennes"));
    const _sysDpr = window.devicePixelRatio || 1,
      _useAA = this.settings.graphicsPreset === "high";
    ((this.renderer = new $g({
      canvas: this.canvas,
      antialias: _useAA,
      powerPreference:
        this.settings.graphicsPreset === "high"
          ? "high-performance"
          : "default",
      alpha: !1,
      depth: !0,
      stencil: !1,
      preserveDrawingBuffer: !1,
    })),
      _detectGpuTier(this.renderer),
      (this.renderer.outputColorSpace = Oe),
      (this.renderer.toneMapping = Zc),
      (this.renderer.toneMappingExposure = 1.08),
      (this.renderer.shadowMap.enabled =
        this.settings.graphicsPreset === "high"),
      (this.renderer.shadowMap.type = Yc),
      (this._envRT = null),
      (this._carStates = []),
      (this._sortedEnts = []),
      (this._standingsPool = []),
      (this._hudSample = _mkSampleScratch()),
      (this._stepSample = _mkSampleScratch()),
      (this._audioAccum = 0),
      (this._camRoll = 0),
      (this._dprCooldown = 0),
      (this._sub = 0),
      (this._lastRenderMs = 0),
      (this._lookBack = !1),
      (this._vigEl = document.getElementById("speed-vignette")),
      (this._spdLinesEl = document.getElementById("speed-lines")),
      (this._compDip = 0),
      (this._skidAccum = 0),
      (this._finishOrbit = 0),
      (this.maxPixelRatio = Math.min(_sysDpr, this._pixelCap(this.settings.graphicsPreset))),
      (this.currentPixelRatio = this.maxPixelRatio),
      this.renderer.setPixelRatio(this.currentPixelRatio),
      (this.scene = new gd()),
      (this.camera = new vn(60, 16 / 9, 0.65, 1400)),
      this.scene.add(this.carGroup),
      (this.track = ev(this.selectedTrackId)),
      (this.camera.far = this.track.cameraFar || 1400),
      this.camera.updateProjectionMatrix(),
      (this.totalLaps = this.track.totalLapsDefault),
      (this.trackHandle = gv(this.track)),
      this.scene.add(this.trackHandle.group),
      (this.envHandle = Dv(this.scene, this.track)),
      this.trackHandle.setWeather(this.weather),
      this.envHandle.setWeather(this.weather),
      this.applyGraphicsPreset());
    const s = this.track.corners.find((a) =>
        a.name.toLowerCase().includes("eau rouge"),
      ),
      r = this.track.corners.find((a) =>
        a.name.toLowerCase().includes("raidillon"),
      );
    ((this.eauRougeS = s ? s.s : this.track.length * 0.11),
      (this.raidillonS = r ? r.s : this.eauRougeS + 160),
      (this.audio = new n_()),
      this.audio.setVolumes(this.settings),
      this.audio.setMuted(this.settings.muted),
      (this.controls = new Kv(this.controlsRoot, this.settings, {
        onCamera: () => this.cycleCamera(),
        onPause: () => this.togglePause(),
        onReset: () => this.resetPlayerToTrack(),
        onShiftUp: () => {
          this.pendingShiftUp = !0;
        },
        onShiftDown: () => {
          this.pendingShiftDown = !0;
        },
      })),
      this.controls.setEnabled(!1));
    const o = {
      onStart: () => this.startSession(),
      onPause: () => this.pauseGame(),
      onResume: () => this.resumeGame(),
      onRestart: () => this.startSession(),
      onReturnToMenu: () => this.enterMenuMode(),
      onSelectMode: (a) => this.selectMode(a),
      onSelectWeather: (a) => this.setWeather(a),
      onSelectTrack: (a) => this.switchTrack(a),
      onSelectTeam: (a) => this.selectTeam(a),
      onCycleCamera: () => this.cycleCamera(),
      onToggleMute: () => this.toggleMute(),
      onUpdateSettings: (a) => this.updateSettings(a),
      onRequestTiltPermission: () => this.controls.requestTiltPermission(),
      onCalibrateTilt: () => {
        (this.controls.calibrateTilt(), this.hud.showToast("TILT CALIBRATED"));
      },
    };
    ((this.hud = new t_(
      this.hudRoot,
      this.track.minimapPoints,
      Ds,
      this.settings,
      o,
    )),
      this.hud.setTrackMeta(this.track.def, this.track.minimapPoints),
      (this.handleResizeBound = () => this.resize()),
      (this.handleUnlockBound = () => this.audio.unlock()),
      (this._onHideBound = () => {
        this.phase === "racing" || this.phase === "countdown"
          ? this.pauseGame()
          : (this.stopLoop(), this.audio.setPaused(!0));
      }),
      (this.handleVisibilityBound = () => {
        document.hidden
          ? this._onHideBound()
          : this.phase !== "paused" && (this.audio.setPaused(!1), this.start());
      }),
      (this.handleContextLostBound = (a) => {
        a.preventDefault();
      }),
      (this.handleContextRestoredBound = () => {
        ((this.renderer.shadowMap.needsUpdate = !0),
          this.refreshEnvironmentMap(),
          this.render());
      }),
      window.addEventListener("resize", this.handleResizeBound),
      window.addEventListener("pointerdown", this.handleUnlockBound, {
        passive: !0,
      }),
      window.addEventListener("keydown", this.handleUnlockBound, {
        passive: !0,
      }),
      document.addEventListener("visibilitychange", this.handleVisibilityBound),
      window.addEventListener("pagehide", this._onHideBound),
      document.addEventListener("freeze", this._onHideBound),
      this.canvas.addEventListener(
        "webglcontextlost",
        this.handleContextLostBound,
      ),
      this.canvas.addEventListener(
        "webglcontextrestored",
        this.handleContextRestoredBound,
      ),
      typeof ResizeObserver < "u" &&
        ((this.resizeObserver = new ResizeObserver(() => this.resize())),
        this.resizeObserver.observe(this.canvas.parentElement ?? this.canvas)),
      this.resize(),
      this.enterMenuMode(),
      this.installDebugHandle());
    try {
      this.renderer.compile(this.scene, this.camera);
    } catch {}
  }
  installDebugHandle() {
    const t = this;
    Object.defineProperty(window, "__spaGameDebug", {
      configurable: !0,
      get() {
        return { phase: t.phase };
      },
    });
  }
  applyGraphicsPreset() {
    const _pr = this.settings.graphicsPreset || "balanced",
      _sysDpr = window.devicePixelRatio || 1,
      _cap = this._pixelCap(_pr);
    this.maxPixelRatio = Math.min(_sysDpr, _cap);
    this.currentPixelRatio = Math.min(
      this.currentPixelRatio,
      this.maxPixelRatio,
    );
    const _sh = _pr === "high";
    this.renderer.shadowMap.enabled = _sh;
    this.renderer.shadowMap.needsUpdate = !0;
    this.envHandle.setQuality(_pr);
    for (let _i = 0; _i < this.entities.length; _i++)
      this.entities[_i].visual.setShadowMode?.(_sh);
    this.refreshEnvironmentMap();
    this.resize();
  }
  refreshEnvironmentMap() {
    if ((this.settings.graphicsPreset || "balanced") === "saver") {
      this.scene.environment = null;
      return;
    }
    this._envCache || (this._envCache = new Map());
    const _sfx = `_${this.selectedTrackId}`;
    for (const [_k, _v] of this._envCache) {
      if (!_k.endsWith(_sfx)) {
        _v?.dispose();
        this._envCache.delete(_k);
      }
    }
    const _ek = `${this.weather}${_sfx}`;
    let _rt = this._envCache.get(_ek);
    if (!_rt) {
      _rt = _buildSkyEnv(this.renderer, this.weather, this.selectedTrackId);
      _rt && this._envCache.set(_ek, _rt);
    }
    this._envRT = _rt || null;
    this.scene.environment = this._envRT ? this._envRT.texture : null;
  }
  stopLoop() {
    this.rafId !== null &&
      (cancelAnimationFrame(this.rafId), (this.rafId = null));
  }
  start() {
    if (
      this.disposed ||
      this.rafId !== null ||
      document.hidden ||
      this.phase === "paused"
    )
      return;
    ((this.lastFrameMs = performance.now()),
      (this._lastRenderMs = this.lastFrameMs));
    const t = (e) => {
      if (this.disposed || this.phase === "paused" || document.hidden) {
        this.rafId = null;
        return;
      }
      const _cap = this.phase === "menu" ? Math.min(30, this.settings.fpsCap || 60) : this.settings.fpsCap || 60,
        _minDt = 1e3 / _cap - 1.2;
      if (e - this._lastRenderMs < _minDt) {
        this.rafId = requestAnimationFrame(t);
        return;
      }
      const n = (e - this.lastFrameMs) / 1e3;
      ((this.lastFrameMs = e), (this._lastRenderMs = e));
      const s = Math.min(Math.max(n, 1e-4), h_);
      (this.update(s), this.render(), (this.rafId = requestAnimationFrame(t)));
    };
    this.rafId = requestAnimationFrame(t);
  }
  resize() {
    const t = this.canvas.parentElement,
      e = Math.max(1, t?.clientWidth || window.innerWidth || 1280),
      n = Math.max(1, t?.clientHeight || window.innerHeight || 720);
    (this.renderer.setPixelRatio(this.currentPixelRatio),
      this.renderer.setSize(e, n, !1),
      (this.camera.aspect = e / n),
      this.camera.updateProjectionMatrix());
  }
  clearCars() {
    for (; this.carGroup.children.length > 0;) {
      const _ch = this.carGroup.children[0];
      this.carGroup.remove(_ch);
      _disposeCarTree(_ch);
    }
    ((this.entities = []), (this.playerEntity = null), (this.standings = []));
  }
  getOrderedTeams() {
    const t = Ds.find((n) => n.id === this.selectedTeamId) ?? Ds[0],
      e = Ds.filter((n) => n.id !== t.id);
    return [t, ...e];
  }
  spawnCars(t) {
    this.clearCars();
    const e = this.getOrderedTeams(),
      n = !t && (this.mode === "timetrial" || this.mode === "practice"),
      s = n || t ? 1 : e.length,
      r = n ? 0 : 4,
      o = [];
    let a = 1;
    for (let l = 0; l < s; l++)
      l === r
        ? o.push({ team: e[0], isPlayer: !0 })
        : (o.push({ team: e[a % e.length], isPlayer: !1 }), (a += 1));
    for (let l = 0; l < o.length; l++) {
      const c = o[l];
      let h, u;
      const _so = this.track.startLineOffsetM || 0,
        _lw =
          this.track.id === "monaco"
            ? 2.15
            : this.track.id === "bathurst"
              ? 2.5
              : 3.3;
      t
        ? ((h =
            ((this.track.def?.menuOrbitU || 0.18) * this.track.length -
              110 -
              l * 16 +
              this.track.length) %
            this.track.length),
          (u = l % 2 === 0 ? -2.2 : 2.2))
        : n
          ? ((h = (_so - 14 + this.track.length) % this.track.length), (u = 0))
          : ((h = (_so - 14 - l * 8.5 + this.track.length) % this.track.length),
            (u = l % 2 === 0 ? -_lw : _lw));
      const d = c.isPlayer ? "player" : `ai-${l}`,
        p = a_(d, c.team, c.isPlayer, this.track, h, u);
      t &&
        ((p.speed = 66 + (o.length - l) * 1.2),
        (p.gear = 6),
        (p.rpm = 12800),
        vs(p, this.track));
      const g = Vv(c.team);
      (g.setShadowMode?.(this.settings.graphicsPreset === "high"),
        g.root.position.copy(p.pos),
        g.root.quaternion.copy(p.quat),
        this.carGroup.add(g.root));
      const v = t || !c.isPlayer ? new Xv(this.track, l, s) : null,
        m = { state: p, visual: g, ai: v };
      (this.entities.push(m), c.isPlayer && (this.playerEntity = m));
    }
    ((this.camInitialized = !1), this.updateStandings());
  }
  _pixelCap(pr) {
    const _p = pr || this.settings.graphicsPreset || "balanced";
    const _base = _p === "saver" ? 1.0 : _p === "high" ? 1.35 : 1.15;
    return _base * (this.settings.resScale || 1);
  }
  _updateMonacoSea() {
    if (this.track?.id !== "monaco" || !this.envHandle?.group) return;
    const _ps = this.playerEntity?.state;
    if (!_ps) return;
    const _sea = this._monSea || (this._monSea = this.envHandle.group.getObjectByName("MonacoSeaPlane"));
    if (!_sea) return;
    const _u = this.track.sampleAtS(_ps.s)?.u ?? 0;
    _sea.visible = !(_u >= 0.485 && _u <= 0.605);
  }  _fovOff(base) {
    return base + ((this.settings.camFov || 65) - 65);
  }  _updateSectors() {
    const _secs = this._sectors;
    if (!_secs || !this.track || !this.playerEntity?.state) return;
    const _u = this.track.sampleAtS(this.playerEntity.state.s)?.u ?? 0;
    const _cur = Math.min(19, Math.floor(_u * 20));
    const _tun = this.track.id === "monaco" && _u >= 0.485 && _u <= 0.605;
    for (let k = 0; k < 20; k++) {
      const _d = (k - _cur + 40) % 20; // 19 = one sector behind, 0..4 = current and ahead
      let _vis = _d === 0 || _d === 19 || (_d >= 1 && _d <= 4);
      if (_tun && k >= 12 && k <= 14) _vis = true; // tunnel exit always visible
      _secs[k].visible = _vis;
    }
  }
  enterMenuMode() {
    ((this.phase = "menu"),
      (this.countdownLights = 0),
      (this.countdownGreen = !1),
      (this.greenFlashTimer = 0),
      (this.screenShake = 0),
      this.controls.setEnabled(!1),
      this.controls.setDrsAvailable(!1),
      this.envHandle.setStartLights(0, !1),
      this.audio.setPaused(!1),
      this.spawnCars(!0),
      this.emitHud(),
      this.start());
  }
  startSession() {
    (this.audio.unlock(),
      this.audio.setPaused(!1),
      (this.totalLaps =
        this.mode === "practice" ? 99 : this.track.totalLapsDefault),
      (this.phase = "countdown"),
      (this.raceClock = 0),
      (this.countdownTimer = 0),
      (this.countdownLights = 0),
      (this.countdownGreen = !1),
      (this.countdownHoldDuration = 0.55 + Math.random() * 0.55),
      (this.greenFlashTimer = 0),
      (this.lastCornerToast = null),
      (this.cornerToastCooldown = 0),
      (this.pendingShiftUp = !1),
      (this.pendingShiftDown = !1),
      (this.screenShake = 0),
      (this._compDip = 0),
      (this._finishOrbit = 0),
      this.envHandle.setStartLights(0, !1),
      this.spawnCars(!1),
      this.controls.setEnabled(!0),
      this.controls.setDrsAvailable(!1),
      this.updateCamera(1, !0),
      this.emitHud(),
      this.start());
  }
  selectMode(t) {
    ((this.mode = t),
      (this.totalLaps = t === "practice" ? 99 : this.track.totalLapsDefault),
      this.emitHud());
  }
  setWeather(t) {
    ((this.weather = t),
      this.trackHandle.setWeather(t),
      this.envHandle.setWeather(t),
      this.refreshEnvironmentMap(),
      this.emitHud(),
      this.phase === "paused" && this.render());
  }
  _repositionCarsForTrack(isMenu) {
    if (!this.entities || this.entities.length === 0) {
      this.spawnCars(isMenu);
      return;
    }
    const _n = this.entities.length,
      _so = this.track.startLineOffsetM || 0,
      _lw =
        this.track.id === "monaco"
          ? 2.15
          : this.track.id === "bathurst"
            ? 2.5
            : 3.3;
    for (let _l = 0; _l < _n; _l++) {
      const _e = this.entities[_l],
        _p = _e.state;
      let _h, _u;
      isMenu
        ? ((_h =
            ((this.track.def?.menuOrbitU || 0.18) * this.track.length -
              110 -
              _l * 16 +
              this.track.length) %
            this.track.length),
          (_u = _l % 2 === 0 ? -2.2 : 2.2))
        : _n === 1
          ? ((_h = (_so - 14 + this.track.length) % this.track.length),
            (_u = 0))
          : ((_h =
              (_so - 14 - _l * 8.5 + this.track.length) % this.track.length),
            (_u = _l % 2 === 0 ? -_lw : _lw));
      ((_p.s = _h),
        (_p.lateral = _u),
        (_p.headingOffset = 0),
        (_p.slipAngle = 0),
        (_p.steerAngle = 0),
        (_p.throttle = 0),
        (_p.brake = 0),
        (_p.offTrack = !1),
        (_p.onKerb = !1),
        (_p.drsActive = !1),
        (_p.exhaustFlash = 0),
        (_p.tireWear = 0),
        isMenu
          ? ((_p.speed = 66 + (_n - _l) * 1.2), (_p.gear = 6), (_p.rpm = 12800))
          : ((_p.speed = 0), (_p.gear = 1), (_p.rpm = 4400)),
        vs(_p, this.track),
        _e.visual.root.position.copy(_p.pos),
        _e.visual.root.quaternion.copy(_p.quat),
        _e.ai &&
          ((_e.ai.track = this.track),
          (_e.ai.smoothedSteer = 0),
          (_e.ai.smoothedTargetLat = 0),
          (_e.ai.smoothedAvoid = 0),
          (_e.ai.stuckTimer = 0)));
    }
    ((this.camInitialized = !1), this.updateStandings());
  }
  _setSwitchOverlay(show, label, pct) {
    try {
      if (typeof document > "u") return;
      let el = document.getElementById("track-loading-overlay");
      if (!show) {
        if (el) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          setTimeout(() => {
            if (el.style.opacity === "0") el.style.display = "none";
          }, 450);
        }
        return;
      }
      if (!el) {
        el = document.createElement("div");
        el.id = "track-loading-overlay";
        el.style.transition = "opacity 450ms ease";
        el.innerHTML =
          '<div class="tlo-box"><div class="tlo-title">LOADING CIRCUIT</div><div class="tlo-sub"></div><div class="tlo-bar"><div class="tlo-fill"></div></div></div>';
        document.body.appendChild(el);
      }
      el.style.display = "flex";
      el.style.opacity = "1";
      el.style.pointerEvents = "auto";
      const _bannerSrc = _TRK[this.selectedTrackId]?.cardImg;
      el.style.background = _bannerSrc
        ? `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.85)), url("${_bannerSrc}") center center / cover no-repeat`
        : "";
      const sb = el.querySelector(".tlo-sub"),
        fl = el.querySelector(".tlo-fill");
      sb && (sb.textContent = label || "");
      fl && (fl.style.width = `${Math.max(0, Math.min(100, pct || 0))}%`);
    } catch {}
  }
  async _yieldFrame() {
    await new Promise((r) =>
      typeof requestAnimationFrame == "function"
        ? requestAnimationFrame(r)
        : setTimeout(r, 16),
    );
  }
  async _attachBudgeted(parent, children, budgetMs = 5) {
    let t0 = typeof performance < "u" ? performance.now() : Date.now();
    for (let i = 0; i < children.length; i++) {
      parent.add(children[i]);
      const t1 = typeof performance < "u" ? performance.now() : Date.now();
      if (t1 - t0 >= budgetMs) {
        await this._yieldFrame();
        t0 = typeof performance < "u" ? performance.now() : Date.now();
      }
    }
  }
  async switchTrack(tid) {
    if (!_TRK[tid] || tid === this.selectedTrackId) return;
    const tok = (this._switchToken = (this._switchToken || 0) + 1);
    const _tm =
      typeof performance < "u" ? () => performance.now() : () => Date.now();
    const _tStart = _tm();
    const _perf = { phases: {} };
    this.stopLoop();
    this.selectedTrackId = tid;
    this.settings = { ...this.settings, selectedTrackId: tid };
    f_(this.settings);
    this.personalBest = p_(tid);
    const _name = _TRK[tid].name || tid.toUpperCase();
    this._setSwitchOverlay(!0, `Unloading previous circuit...`, 8);
    await this._yieldFrame();
    if (tok !== this._switchToken || this.disposed) return;
    let _t0 = _tm();
    if (this.trackHandle) {
      this.scene.remove(this.trackHandle.group);
      _disposeTree(this.trackHandle.group);
      this.trackHandle = null;
    }
    if (this.track && this.track.id === "monaco" && this.envHandle?._monPack) {
      try { this.envHandle._monPack.dispose(); } catch {}
    }
    this._monSea = null;
    if (this.envHandle) {
      this.scene.remove(this.envHandle.group);
      _disposeTree(this.envHandle.group);
      this.envHandle = null;
      this._sectors = null;
    }
    if (this._envCache) {
      const _sfx = `_${tid}`;
      for (const [_k, _v] of this._envCache) {
        if (!_k.endsWith(_sfx)) {
          _v?.dispose();
          this._envCache.delete(_k);
        }
      }
    }
    this._trackCache && this._trackCache.clear();
    try {
      this.renderer.renderLists?.dispose?.();
    } catch {}
    _perf.phases.unloadMs = +(_tm() - _t0).toFixed(2);
    this._setSwitchOverlay(!0, `Building ${_name} layout...`, 28);
    await this._yieldFrame();
    if (tok !== this._switchToken || this.disposed) return;
    _t0 = _tm();
_cloudSkip = this.settings.graphicsPreset === "saver";
        this.track = ev(tid);
    _perf.phases.splineMs = +(_tm() - _t0).toFixed(2);
    _t0 = _tm();
    const _th = gv(this.track);
    const _thKids = _th.group.children.slice();
    _th.group.children.length = 0;
    this.scene.add(_th.group);
    await this._attachBudgeted(_th.group, _thKids, 5);
    if (tok !== this._switchToken || this.disposed) {
      _disposeTree(_th.group);
      return;
    }
    this.trackHandle = _th;
    _perf.phases.trackMs = +(_tm() - _t0).toFixed(2);
    this._setSwitchOverlay(!0, `Streaming ${_name} scenery...`, 60);
    await this._yieldFrame();
    if (tok !== this._switchToken || this.disposed) return;
    _t0 = _tm();
    const _eh = Dv(this.scene, this.track);
    const _ehKids = _eh.group.children.slice();
    _eh.group.children.length = 0;
    await this._attachBudgeted(_eh.group, _ehKids, 5);
    if (tok !== this._switchToken || this.disposed) {
      _disposeTree(_eh.group);
      return;
    }
    this.envHandle = _eh;
    this._sectors = _sectorizeEnv(_eh.group, this.track);
    _perf.phases.envMs = +(_tm() - _t0).toFixed(2);
    this.camera.far = this.track.cameraFar || 1400;
    this.camera.updateProjectionMatrix();
    this.totalLaps =
      this.mode === "practice" ? 99 : this.track.totalLapsDefault;
    const s = this.track.corners.find(
        (a) =>
          a.name.toLowerCase().includes("eau rouge") ||
          a.name.toLowerCase().includes("skyline") ||
          a.name.toLowerCase().includes("tabac"),
      ),
      r = this.track.corners.find(
        (a) =>
          a.name.toLowerCase().includes("raidillon") ||
          a.name.toLowerCase().includes("esses") ||
          a.name.toLowerCase().includes("swimming"),
      );
    this.eauRougeS = s ? s.s : this.track.length * 0.2;
    this.raidillonS = r ? r.s : this.eauRougeS + 160;
    const _pr = this.settings.graphicsPreset || "balanced";
    this.trackHandle.setWeather(this.weather);
    this.envHandle.setWeather(this.weather);
    this.envHandle.setQuality(_pr);
    this.refreshEnvironmentMap();
    this.hud.setTrackMeta(this.track.def, this.track.minimapPoints);
    this.hud.showToast(_name);
    this._repositionCarsForTrack(this.phase === "menu");
    this._setSwitchOverlay(!0, `Pre-warming shaders...`, 88);
    await this._yieldFrame();
    if (tok !== this._switchToken || this.disposed) return;
    _t0 = _tm();
    try {
      if (typeof this.renderer.compileAsync == "function")
        await this.renderer.compileAsync(this.scene, this.camera);
      else this.renderer.compile(this.scene, this.camera);
    } catch {}
    _perf.phases.shaderMs = +(_tm() - _t0).toFixed(2);
    _perf.totalMs = +(_tm() - _tStart).toFixed(2);
    try {
      this.renderer.compile(this.scene, this.camera);
      this.renderer.render(this.scene, this.camera);
    } catch {}
    await this._yieldFrame();
    _perf.totalMs = +(_tm() - _tStart).toFixed(2);
    this._lastSwitchPerf = _perf;
    this._setSwitchOverlay(!1, "", 100);
    this.emitHud();
    this.phase === "paused" ? this.render() : this.start();
  }
  selectTeam(t) {
    this.selectedTeamId !== t &&
      ((this.selectedTeamId = t),
      this.phase === "menu" && this.spawnCars(!0),
      this.emitHud());
  }
  cycleCamera() {
    if (this.phase === "menu") return;
    const t = Qo.indexOf(this.cameraMode);
    ((this.cameraMode = Qo[(t + 1) % Qo.length]), (this.camInitialized = !1));
    const e =
      this.cameraMode === "chase"
        ? "CHASE CAM"
        : this.cameraMode === "tcam"
          ? "ONBOARD T-CAM"
          : "NOSE CAM";
    (this.hud.showToast(e), this.emitHud());
  }
  togglePause() {
    this.phase === "racing" || this.phase === "countdown"
      ? this.pauseGame()
      : this.phase === "paused" && this.resumeGame();
  }
  pauseGame() {
    (this.phase !== "racing" && this.phase !== "countdown") ||
      ((this.prePausePhase = this.phase),
      (this.phase = "paused"),
      this.controls.setEnabled(!1),
      this.audio.setPaused(!0),
      this.emitHud(),
      this.render(),
      this.stopLoop());
  }
  resumeGame() {
    this.phase === "paused" &&
      ((this.phase = this.prePausePhase),
      this.controls.setEnabled(!0),
      this.audio.setPaused(!1),
      (this.lastFrameMs = performance.now()),
      this.emitHud(),
      this.start());
  }
  toggleMute() {
    this.updateSettings({ muted: !this.settings.muted });
  }
  updateSettings(t) {
    const _gpCh =
      t.graphicsPreset !== void 0 &&
      t.graphicsPreset !== this.settings.graphicsPreset;
    ((this.settings = { ...this.settings, ...t }),
      f_(this.settings),
      this.audio.setVolumes(this.settings),
      this.audio.setMuted(this.settings.muted),
      this.controls.updateSettings(this.settings),
      this.hud.updateSettings(this.settings),
      _gpCh && this.applyGraphicsPreset(),
      t.camFov !== void 0 && this.camera && ((this.camera.fov = this._fovOff(66)), this.camera.updateProjectionMatrix()),
      t.resScale !== void 0 && ((this.maxPixelRatio = Math.min(window.devicePixelRatio || 1, this._pixelCap())), (this.currentPixelRatio = Math.min(this.currentPixelRatio, this.maxPixelRatio)), this.resize()),
      this.emitHud(),
      this.phase === "paused" && this.render());
  }
  resetPlayerToTrack() {
    if (
      !this.playerEntity ||
      (this.phase !== "racing" && this.phase !== "paused")
    )
      return;
    const t = this.playerEntity.state;
    ((t.lateral = 0),
      (t.headingOffset = 0),
      (t.slipAngle = 0),
      (t.speed = 0),
      (t.gear = 1),
      (t.rpm = 4400),
      (t.drsActive = !1),
      (t.wrongWay = !1),
      (t.offTrack = !1),
      (t.totalProgress = Js(t, this.track.length)),
      vs(t, this.track),
      this.hud.showToast("RESET TO TRACK"),
      (this.camInitialized = !1),
      this.emitHud());
  }
  update(t) {
    if (
      ((this.elapsedTime += t),
      this.updateAdaptiveResolution(t),
      this.phase === "paused")
    ) {
      this.audio.update({
        speedKmh: 0,
        rpm: 4e3,
        throttle: 0,
        brake: 0,
        slipIntensity: 0,
        surface: "track",
        drsActive: !1,
        cheerIntensity: 0,
        isRain: this.weather === "rain",
        isRacing: !1,
      });
      return;
    }
    for (
      this.greenFlashTimer > 0 &&
        ((this.greenFlashTimer = Math.max(0, this.greenFlashTimer - t)),
        this.greenFlashTimer === 0 &&
          ((this.countdownGreen = !1), this.envHandle.setStartLights(0, !1))),
        this.cornerToastCooldown > 0 && (this.cornerToastCooldown -= t),
        this.screenShake > 0 &&
          (this.screenShake = Math.max(0, this.screenShake - t * 3.2)),
        this.accumulator = Math.min(this.accumulator + t, ta * 2.2),
        this._sub = 0;
      this.accumulator >= ta && this._sub < 2;
      this._sub++
    )
      (this.stepSimulation(ta), (this.accumulator -= ta));
    const e = this.weather === "rain";
    for (let s = 0; s < this.entities.length; s++) {
      const r = this.entities[s];
      (r.visual.root.position.copy(r.state.pos),
        r.visual.root.quaternion.copy(r.state.quat));
      const _dx = r.state.pos.x - this.camera.position.x,
        _dz = r.state.pos.z - this.camera.position.z;
      r.visual.updateVisuals(
        r.state,
        t,
        e,
        this.weather,
        _dx * _dx + _dz * _dz,
      );
    }
    this.updateCamera(t, !1);
    this._updateMonacoSea();
    this._updateSectors();
    const _ps = this.playerEntity?.state;
    if (_ps && this.phase === "racing") {
      const _lock = _ps.brake > 0.65 && _ps.speed > 18,
        _slid = Math.abs(_ps.slipAngle) > 0.115 && _ps.speed > 14;
      if (
        (_lock || _slid) &&
        (_ps.surface === "asphalt" || _ps.surface === "kerb")
      ) {
        this._skidAccum += t;
        if (this._skidAccum >= 0.026) {
          this._skidAccum = 0;
          this.trackHandle.stampSkid(
            _ps.pos,
            this._carRight,
            this._carForward,
            this._carUp,
            _ps.speed * 0.032,
            _lock ? 0.08 : 0.14,
          );
        }
      } else this._skidAccum = 0.026;
    }
    let _fm = "green";
    if (this.phase === "racing" && _ps) {
      let _yel = !1,
        _blu = !1;
      for (let _k = 0; _k < this.entities.length; _k++) {
        const _os = this.entities[_k].state;
        if (_os.isPlayer) continue;
        let _ds = _os.s - _ps.s;
        if (_ds < -this.track.length * 0.5) _ds += this.track.length;
        if (_ds > this.track.length * 0.5) _ds -= this.track.length;
        if (_os.offTrack && _ds > 0 && _ds < 220) _yel = !0;
        if (
          _ds > 5 &&
          _ds < 45 &&
          _ps.speed > _os.speed + 7 &&
          _ps.lap > _os.lap
        )
          _blu = !0;
      }
      _fm = _yel ? "yellow" : _blu ? "blue" : "green";
    }
    this.envHandle.setFlagMode(_fm);
    if (this.track.id === "monaco" && _ps) {
      const _uM = _ps.s / this.track.length,
        _exT = _uM >= 0.585 && _uM <= 0.608,
        _inT = _uM > 0.485 && _uM < 0.605,
        _tEx = _exT ? 1.36 : _inT ? 0.84 : 1.08;
      this.renderer.toneMappingExposure +=
        (_tEx - this.renderer.toneMappingExposure) * Math.min(1, t * 6);
    } else if (Math.abs(this.renderer.toneMappingExposure - 1.08) > 0.01) {
      this.renderer.toneMappingExposure +=
        (1.08 - this.renderer.toneMappingExposure) * Math.min(1, t * 5);
    }
    this.envHandle.setFlashActive(
      this.phase === "finished" ||
        (this.phase === "racing" &&
          _ps &&
          (_ps.lap === 1 || _ps.lap >= this.totalLaps)),
    );
    if (this._spdLinesEl) {
      const _kmh = _ps && this.phase === "racing" ? _ps.speed * 3.6 : 0;
      this._spdLinesEl.style.opacity =
        _kmh > 290
          ? Math.min(0.62, ((_kmh - 290) / 45) * 0.62).toFixed(2)
          : "0";
    }
    const n = this.computeCheerIntensity();
    (this.trackHandle.update(this.elapsedTime),
      this.envHandle.update(
        this.elapsedTime,
        t,
        this._focusPos,
        n,
        this.camera,
      ),
      (this._audioAccum += t),
      this._audioAccum >= 0.04 && ((this._audioAccum = 0), this.updateAudio(n)),
      (this.hudEmitAccum += t),
      this.hudEmitAccum >= 0.05 &&
        ((this.hudEmitAccum = 0), this.updateStandings(), this.emitHud()));
  }
  stepSimulation(t) {
    const e = this._carStates;
    e.length = this.entities.length;
    for (let _ci = 0; _ci < this.entities.length; _ci++)
      e[_ci] = this.entities[_ci].state;
    const n =
      this.weather === "rain" ? 0.84 : this.weather === "mist" ? 0.95 : 1;
    if (this.phase === "menu") {
      for (let s = 0; s < this.entities.length; s++) {
        const r = this.entities[s],
          o = r.ai
            ? r.ai.computeInput(r.state, e, r.state.totalProgress, t, n)
            : { throttle: 0.7, brake: 0, steer: 0, drs: !1 };
        jo(r.state, o, this.track, t, {
          wetGripFactor: n,
          allCars: e,
          maxSpeedCap: 74,
          steeringAssist: !0,
        });
      }
      Xc(e, this.track);
      return;
    }
    if (this.phase === "countdown") {
      if (((this.countdownTimer += t), this.countdownTimer >= 0.35)) {
        const r = Math.min(
          5,
          Math.floor((this.countdownTimer - 0.35) / 0.65) + 1,
        );
        r > this.countdownLights &&
          ((this.countdownLights = r),
          this.envHandle.setStartLights(this.countdownLights, !1),
          this.audio.playCountdownBeep(!1),
          this.emitHud());
      }
      const s = 0.35 + 4 * 0.65 + this.countdownHoldDuration;
      if (this.countdownTimer >= s)
        ((this.phase = "racing"),
          (this.countdownLights = 0),
          (this.countdownGreen = !0),
          (this.greenFlashTimer = 1.25),
          this.envHandle.setStartLights(0, !0),
          this.audio.playCountdownBeep(!0),
          this.controls.triggerHaptic(80),
          this.hud.showToast("LIGHTS OUT!"),
          this.emitHud());
      else {
        const r = this.controls.getInput();
        for (let o = 0; o < this.entities.length; o++) {
          const a = this.entities[o],
            l = a.state.isPlayer
              ? r
              : {
                  throttle: 0.45 + 0.25 * Math.sin(this.elapsedTime * 7 + o),
                  brake: 1,
                  steer: 0,
                  drs: !1,
                };
          jo(a.state, l, this.track, t, { gridLocked: !0 });
        }
        return;
      }
    }
    if (this.phase === "racing" || this.phase === "finished") {
      this.phase === "racing" && (this.raceClock += t);
      const s = this.playerEntity?.state.totalProgress ?? 0,
        r = this.controls.getInput(),
        o = {
          ...r,
          shiftUp: r.shiftUp || this.pendingShiftUp,
          shiftDown: r.shiftDown || this.pendingShiftDown,
        };
      ((this.pendingShiftUp = !1), (this.pendingShiftDown = !1));
      const a = !0;
      for (let c = 0; c < this.entities.length; c++) {
        const h = this.entities[c],
          u = h.state,
          d = !u.isPlayer || u.finished || this.phase === "finished",
          p =
            d && h.ai
              ? h.ai.computeInput(u, e, s, t, n)
              : d
                ? {
                    throttle: 0.55,
                    brake: 0,
                    steer: -u.lateral * 0.12,
                    drs: !1,
                  }
                : o,
          g = jo(u, p, this.track, t, {
            wetGripFactor: n,
            steeringAssist: d ? !0 : this.settings.steeringAssist,
            manualGears: d ? !1 : this.settings.manualGears,
            aeroSetup: d ? "balanced" : this.settings.aeroSetup,
            tireCompound: d ? "medium" : this.settings.tireCompound,
            allCars: e,
            drsPermitted: a,
          });
        if (u.isPlayer && this.phase === "racing") {
          if (
            ((u.exhaustFlash = Math.max(0, (u.exhaustFlash || 0) - t)),
            g.gearChanged &&
              ((u.exhaustFlash = 0.075),
              this.audio.triggerShift(g.gearChanged === "up")),
            !g.gearChanged &&
              u.rpm > 12600 &&
              u.throttle < 0.08 &&
              u.speed > 52 &&
              Math.random() < 0.08 &&
              (u.exhaustFlash = 0.06),
            g.drsChanged !== null && this.audio.playDrsToggle(g.drsChanged),
            g.collisionImpulse > 0.12 &&
              (this.audio.playCollision(g.collisionImpulse),
              (this.screenShake = Math.max(
                this.screenShake,
                g.collisionImpulse * 0.45,
              )),
              this.settings.haptics &&
                this.controls.triggerHaptic(
                  Math.round(25 + g.collisionImpulse * 65),
                )),
            g.lapCompleted && g.lapTime !== null)
          ) {
            const m =
              this.personalBest === null || g.lapTime < this.personalBest;
            if (
              (m &&
                ((this.personalBest = g.lapTime),
                m_(g.lapTime, this.selectedTrackId)),
              u.lap > this.totalLaps && this.mode !== "practice")
            )
              ((u.finished = !0),
                (u.finishTime = this.raceClock),
                this.updateStandings(),
                (this.phase = "finished"),
                this.controls.setEnabled(!1),
                this.audio.playFinishFanfare(this.playerPosition === 1),
                this.hud.showToast(
                  this.playerPosition === 1
                    ? "CHECKERED FLAG! P1!"
                    : `FINISH P${this.playerPosition}`,
                ),
                this.emitHud());
            else {
              const f = this.mode !== "practice" && u.lap === this.totalLaps;
              (this.audio.playLapChime(f, m),
                this.hud.showToast(
                  m ? "PERSONAL BEST!" : f ? "FINAL LAP!" : `LAP ${u.lap}`,
                ));
            }
          }
          const v = this.track.sampleAtSInto
            ? this.track.sampleAtSInto(u.s, this._stepSample)
            : this.track.sampleAtS(u.s);
          v.cornerName &&
            v.cornerName !== this.lastCornerToast &&
            this.cornerToastCooldown <= 0 &&
            ((this.lastCornerToast = v.cornerName),
            (this.cornerToastCooldown = 2.6),
            this.hud.showToast(v.cornerName.toUpperCase()));
        } else
          !u.isPlayer &&
            !u.finished &&
            u.lap > this.totalLaps &&
            this.mode !== "practice" &&
            ((u.finished = !0), (u.finishTime = this.raceClock));
      }
      const l = Xc(e, this.track);
      (l > 0.14 &&
        this.phase === "racing" &&
        (this.audio.playCollision(l),
        (this.screenShake = Math.max(this.screenShake, l * 0.5)),
        this.settings.haptics &&
          this.controls.triggerHaptic(Math.round(30 + l * 75))),
        (this._lookBack = !!r.lookBack));
      if (this.playerEntity) {
        const _ps = this.playerEntity.state;
        this.controls.setDrsAvailable(
          _ps.drsAvailable && this.phase === "racing",
        );
        this.controls.setErsState(_ps.ers, _ps.ersActive);
        if (this._vigEl) {
          this._vigEl.classList.toggle(
            "is-ers",
            _ps.ersActive && this.phase === "racing",
          );
          this._vigEl.classList.toggle(
            "is-drs",
            _ps.drsActive && !_ps.ersActive && this.phase === "racing",
          );
        }
      }
    }
  }
  computeCheerIntensity() {
    if (this.phase === "countdown") return 0.72;
    if (this.phase === "finished") return 0.95;
    const t = this.playerEntity?.state.s ?? this.eauRougeS,
      e = this.track.length,
      n = Math.min(t, e - t),
      s = Math.max(0, 1 - n / 240);
    let r = Math.abs(t - (this.eauRougeS + 75));
    r > e * 0.5 && (r = e - r);
    const o = Math.max(0, 1 - r / 220);
    return Math.max(0.18, Math.max(s, o * 0.92));
  }
  updateAudio(t) {
    const e = this.playerEntity?.state;
    if (!e || this.phase === "menu" || this.phase === "finished") {
      this.audio.update({
        speedKmh: 0,
        rpm: 4e3,
        throttle: 0,
        brake: 0,
        slipIntensity: 0,
        surface: "track",
        drsActive: !1,
        cheerIntensity: this.phase === "finished" ? 0.55 : 0,
        isRain: this.weather === "rain",
        isRacing: !1,
        engineIdle: !1,
      });
      return;
    }
    const n = Math.min(1, Math.abs(e.slipAngle) / 0.19);
    this.audio.update({
      speedKmh: Math.max(0, e.speed) * 3.6,
      rpm: e.rpm,
      throttle: e.throttle,
      brake: e.brake,
      slipIntensity: n,
      surface: g_(e.surface),
      drsActive: e.drsActive,
      cheerIntensity: t,
      isRain: this.weather === "rain",
      isRacing: this.phase === "racing",
      engineIdle: this.phase === "countdown",
    });
  }
  updateCamera(t, e) {
    if (this.phase === "menu") {
      const h = (this.track.def?.menuOrbitU || 0.2) * this.track.length,
        u = this.track.sampleAtS(h),
        d = this.elapsedTime * 0.14,
        p = d + 0.6,
        g = (this.track.id === "bathurst" ? 68 : 52) + Math.sin(d * 0.7) * 14,
        v = (this.track.id === "bathurst" ? 26 : 18) + Math.sin(d * 0.45) * 6;
      (this._desiredCamPos.set(
        u.pos.x + Math.cos(p) * g,
        u.pos.y + v,
        u.pos.z + Math.sin(p) * g,
      ),
        this._desiredLook.set(u.pos.x, u.pos.y + 3.2, u.pos.z),
        (this.camera.fov += (52 - this.camera.fov) * Math.min(1, t * 3)),
        this.camera.updateProjectionMatrix(),
        e || !this.camInitialized
          ? (this.camPos.copy(this._desiredCamPos),
            this.camLook.copy(this._desiredLook),
            (this.camInitialized = !0))
          : (this.camPos.lerp(this._desiredCamPos, Math.min(1, t * 2.5)),
            this.camLook.lerp(this._desiredLook, Math.min(1, t * 3))),
        this.camera.position.copy(this.camPos),
        this.camera.up.set(0, 1, 0),
        this.camera.lookAt(this.camLook),
        this._focusPos.copy(u.pos));
      return;
    }
    const n = this.playerEntity?.state ?? this.entities[0]?.state;
    if (!n) return;
    this._focusPos.copy(n.pos);
    const s = Math.min(1, Math.max(0, n.speed) / 95);
    (this._carForward.set(0, 0, 1).applyQuaternion(n.quat).normalize(),
      this._carUp.set(0, 1, 0).applyQuaternion(n.quat).normalize(),
      this._carRight.set(-1, 0, 0).applyQuaternion(n.quat).normalize());
    let r = 58;
    const o =
        n.onKerb && n.speed > 20 ? Math.sin(this.elapsedTime * 55) * 0.025 : 0,
      a = (this.settings.camShake === !1 ? 0 : this.screenShake) * 0.16,
      l = (Math.random() - 0.5) * a,
      c = (Math.random() - 0.5) * a + o;
    const _uER = n.s / this.track.length,
      _dipT =
        this.phase === "racing" &&
        n.speed > 52 &&
        (this.track.isDipZone
          ? this.track.isDipZone(_uER)
          : _uER > 0.168 && _uER < 0.198)
          ? -0.14
          : 0;
    this._compDip += (_dipT - this._compDip) * Math.min(1, t * 9);
    if (this.phase === "finished") {
      this._finishOrbit += t * 0.34;
      const _oa = this._finishOrbit,
        _or = 6.1;
      (this._desiredCamPos.set(
        n.pos.x + Math.cos(_oa) * _or,
        n.pos.y + 1.55 + Math.sin(_oa * 0.7) * 0.25,
        n.pos.z + Math.sin(_oa) * _or,
      ),
        this._desiredLook.set(n.pos.x, n.pos.y + 0.68, n.pos.z),
        this.camPos.lerp(this._desiredCamPos, Math.min(1, t * 3.2)),
        this.camLook.lerp(this._desiredLook, Math.min(1, t * 5)),
        this.camera.position.copy(this.camPos),
        this.camera.up.set(0, 1, 0),
        this.camera.lookAt(this.camLook),
        (r = 50));
    } else if (this.phase === "countdown" && this.countdownTimer < 1.65) {
      const _ct = Math.min(1, this.countdownTimer / 1.65),
        _sm = _ct * _ct * (3 - 2 * _ct),
        _ch = _e.lerp(11.4, 7.4, _sm),
        _cu = _e.lerp(5.8, 2.66, _sm),
        _cr = _e.lerp(4.6, 0, _sm);
      (this._desiredCamPos
        .copy(n.pos)
        .addScaledVector(this._carForward, -_ch)
        .addScaledVector(this._carRight, _cr)
        .addScaledVector(this._carUp, _cu),
        this._desiredLook
          .copy(n.pos)
          .addScaledVector(this._carForward, _e.lerp(2.5, 11.8, _sm))
          .addScaledVector(this._carUp, _e.lerp(0.75, 1.15, _sm)),
        e || !this.camInitialized
          ? (this.camPos.copy(this._desiredCamPos),
            this.camLook.copy(this._desiredLook),
            (this.camInitialized = !0))
          : (this.camPos.lerp(this._desiredCamPos, Math.min(1, t * 7)),
            this.camLook.lerp(this._desiredLook, Math.min(1, t * 8))),
        this.camera.position.copy(this.camPos),
        this.camera.up.lerp(this._carUp, Math.min(1, t * 6)),
        this.camera.up.normalize(),
        this.camera.lookAt(this.camLook),
        (r = _e.lerp(48, 58, _sm)));
    } else if (
      this._lookBack &&
      (this.phase === "racing" || this.phase === "countdown")
    ) {
      (this._desiredCamPos
        .copy(n.pos)
        .addScaledVector(this._carForward, 4.2)
        .addScaledVector(this._carUp, 1.85),
        this._desiredLook
          .copy(n.pos)
          .addScaledVector(this._carForward, -28)
          .addScaledVector(this._carUp, 1.0),
        this.camera.position.copy(this._desiredCamPos),
        this.camera.up.copy(this._carUp),
        this.camera.lookAt(this._desiredLook),
        (r = this._fovOff(66)));
    } else if (this.cameraMode === "chase") {
      const h =
          7.4 + s * 0.85 + (n.drsActive ? 0.38 : 0) + (n.ersActive ? 0.25 : 0),
        u = 2.66 + s * 0.16 + this._compDip,
        d = -n.slipAngle * 1.9 + n.steerAngle * 1.45;
      (this._desiredCamPos
        .copy(n.pos)
        .addScaledVector(this._carForward, -h)
        .addScaledVector(this._carRight, d)
        .addScaledVector(this._carUp, u),
        this._desiredLook
          .copy(n.pos)
          .addScaledVector(this._carForward, 11.8)
          .addScaledVector(this._carRight, n.steerAngle * 3.2)
          .addScaledVector(this._carUp, 1.15 + this._compDip * 0.5),
        (r = 58 + s * 14 + (n.drsActive ? 2.2 : 0) + (n.ersActive ? 2.5 : 0)),
        e || !this.camInitialized
          ? (this.camPos.copy(this._desiredCamPos),
            this.camLook.copy(this._desiredLook),
            (this.camInitialized = !0))
          : (this.camPos.lerp(this._desiredCamPos, Math.min(1, t * 11)),
            this.camLook.lerp(this._desiredLook, Math.min(1, t * 15))),
        this.camera.position.copy(this.camPos),
        (this.camera.position.x += l),
        (this.camera.position.y += c));
      const _tRol = n.steerAngle * Math.min(1, s * 1.25) * -0.036;
      this._camRoll += (_tRol - this._camRoll) * Math.min(1, t * 7);
      this._offset
        .copy(this._carUp)
        .addScaledVector(this._carRight, this._camRoll)
        .normalize();
      (this.camera.up.lerp(
        this._offset,
        Math.min(1, t * (this.track.id === "bathurst" ? 4.5 : 6)),
      ),
        this.camera.up.normalize(),
        (() => {
          const _cs = this.track.sampleAtS(n.s);
          if (_cs && _cs.right) {
            const _hw = _cs.width * 0.5,
              _mg = 0.55,
              _minL = -(_hw + Math.max(2.5, _cs.runoffLeft) - _mg),
              _maxL = _hw + Math.max(2.5, _cs.runoffRight) - _mg,
              _dx = this.camera.position.x - _cs.pos.x,
              _dz = this.camera.position.z - _cs.pos.z,
              _lat = _dx * _cs.right.x + _dz * _cs.right.z;
            if (_lat < _minL) {
              const _c = _minL - _lat;
              ((this.camera.position.x += _cs.right.x * _c),
                (this.camera.position.z += _cs.right.z * _c));
            } else if (_lat > _maxL) {
              const _c = _maxL - _lat;
              ((this.camera.position.x += _cs.right.x * _c),
                (this.camera.position.z += _cs.right.z * _c));
            }
            if (this.track.id === "monaco") {
              const _uC = _cs.u;
              if (
                (_uC >= 0.485 && _uC <= 0.606) ||
                (_uC >= 0.364 && _uC <= 0.388)
              ) {
                const _ceil = _cs.pos.y + 4.8;
                this.camera.position.y > _ceil &&
                  (this.camera.position.y = _ceil);
              }
            }
          }
        })(),
        this.camera.lookAt(this.camLook));
    } else
      this.cameraMode === "tcam"
        ? (this._offset.set(0, 1.24, -0.38).applyQuaternion(n.quat),
          this._desiredCamPos.copy(n.pos).add(this._offset),
          this._desiredLook
            .copy(n.pos)
            .addScaledVector(this._carForward, 26)
            .addScaledVector(this._carUp, 0.78),
          (r = this._fovOff(62) + s * 10 + (n.drsActive ? 1.5 : 0)),
          this.camPos.copy(this._desiredCamPos),
          this.camLook.copy(this._desiredLook),
          (this.camInitialized = !0),
          this.camera.position.copy(this.camPos),
          (this.camera.position.x += l * 0.6),
          (this.camera.position.y += c * 0.7),
          (() => {
            const _cs = this.track.sampleAtS(n.s);
            if (_cs && _cs.right) {
              const _hw = _cs.width * 0.5,
                _mg = 0.55,
                _minL = -(_hw + Math.max(2.5, _cs.runoffLeft) - _mg),
                _maxL = _hw + Math.max(2.5, _cs.runoffRight) - _mg,
                _dx = this.camera.position.x - _cs.pos.x,
                _dz = this.camera.position.z - _cs.pos.z,
                _lat = _dx * _cs.right.x + _dz * _cs.right.z;
              if (_lat < _minL) {
                const _c = _minL - _lat;
                ((this.camera.position.x += _cs.right.x * _c),
                  (this.camera.position.z += _cs.right.z * _c));
              } else if (_lat > _maxL) {
                const _c = _maxL - _lat;
                ((this.camera.position.x += _cs.right.x * _c),
                  (this.camera.position.z += _cs.right.z * _c));
              }
              if (this.track.id === "monaco") {
                const _uC = _cs.u;
                if (
                  (_uC >= 0.485 && _uC <= 0.606) ||
                  (_uC >= 0.364 && _uC <= 0.388)
                ) {
                  const _ceil = _cs.pos.y + 4.8;
                  this.camera.position.y > _ceil &&
                    (this.camera.position.y = _ceil);
                }
              }
            }
          })(),
          this.camera.up.copy(this._carUp),
          this.camera.lookAt(this.camLook))
        : (this._offset.set(0, 0.72, 1.12).applyQuaternion(n.quat),
          this._desiredCamPos.copy(n.pos).add(this._offset),
          this._desiredLook
            .copy(n.pos)
            .addScaledVector(this._carForward, 30)
            .addScaledVector(this._carUp, 0.48),
          (r = this._fovOff(66) + s * 12 + (n.drsActive ? 2 : 0)),
          this.camPos.copy(this._desiredCamPos),
          this.camLook.copy(this._desiredLook),
          (this.camInitialized = !0),
          this.camera.position.copy(this.camPos),
          (this.camera.position.x += l * 0.5),
          (this.camera.position.y += c * 0.8),
          (() => {
            const _cs = this.track.sampleAtS(n.s);
            if (_cs && _cs.right) {
              const _hw = _cs.width * 0.5,
                _mg = 0.55,
                _minL = -(_hw + Math.max(2.5, _cs.runoffLeft) - _mg),
                _maxL = _hw + Math.max(2.5, _cs.runoffRight) - _mg,
                _dx = this.camera.position.x - _cs.pos.x,
                _dz = this.camera.position.z - _cs.pos.z,
                _lat = _dx * _cs.right.x + _dz * _cs.right.z;
              if (_lat < _minL) {
                const _c = _minL - _lat;
                ((this.camera.position.x += _cs.right.x * _c),
                  (this.camera.position.z += _cs.right.z * _c));
              } else if (_lat > _maxL) {
                const _c = _maxL - _lat;
                ((this.camera.position.x += _cs.right.x * _c),
                  (this.camera.position.z += _cs.right.z * _c));
              }
              if (this.track.id === "monaco") {
                const _uC = _cs.u;
                if (
                  (_uC >= 0.485 && _uC <= 0.606) ||
                  (_uC >= 0.364 && _uC <= 0.388)
                ) {
                  const _ceil = _cs.pos.y + 4.8;
                  this.camera.position.y > _ceil &&
                    (this.camera.position.y = _ceil);
                }
              }
            }
          })(),
          this.camera.up.copy(this._carUp),
          this.camera.lookAt(this.camLook));
    Math.abs(r - this.camera.fov) > 0.05 &&
      ((this.camera.fov += (r - this.camera.fov) * Math.min(1, t * 6.5)),
      this.camera.updateProjectionMatrix());
  }
  updateAdaptiveResolution(t) {
    if (
      ((this.fpsAccumTime += t),
      (this.fpsFrameCount += 1),
      this.fpsAccumTime >= 0.4)
    ) {
      const e = this.fpsFrameCount / this.fpsAccumTime;
      ((this.fps = this.fps * 0.6 + e * 0.4),
        (this.fpsAccumTime = 0),
        (this.fpsFrameCount = 0));
      this._dprCooldown = Math.max(0, this._dprCooldown - 0.4);
      const _tgt = this.settings.fpsCap || 60,
        _lo = _tgt * 0.84,
        _hi = _tgt * 0.96,
        _fl =
          (this.settings.graphicsPreset || "balanced") === "saver"
            ? 0.82
            : this.settings.graphicsPreset === "high"
              ? _isMidGpu
                ? 1.0
                : 1.2
              : _isMidGpu
                ? 0.85
                : 1.05;
      this._dprCooldown <= 0 &&
        (this.fps < _lo
          ? ((this.lowFpsDuration += 0.4),
            (this.highFpsDuration = 0),
            this.lowFpsDuration >= 2.0 &&
              this.currentPixelRatio > _fl &&
              ((this.currentPixelRatio = Math.max(
                _fl,
                Math.round((this.currentPixelRatio - 0.12) * 100) / 100,
              )),
              this.resize(),
              (this.lowFpsDuration = 0),
              (this._dprCooldown = 3.2)))
          : this.fps > _hi
            ? ((this.highFpsDuration += 0.4),
              (this.lowFpsDuration = 0),
              this.highFpsDuration >= 5.2 &&
                this.currentPixelRatio < this.maxPixelRatio &&
                ((this.currentPixelRatio = Math.min(
                  this.maxPixelRatio,
                  Math.round((this.currentPixelRatio + 0.1) * 100) / 100,
                )),
                this.resize(),
                (this.highFpsDuration = 0),
                (this._dprCooldown = 3.2)))
            : ((this.lowFpsDuration = 0), (this.highFpsDuration = 0)));
    }
  }
  updateStandings() {
    const t = this._sortedEnts;
    t.length = this.entities.length;
    for (let _i = 0; _i < this.entities.length; _i++) t[_i] = this.entities[_i];
    t.sort((s, r) => {
      const o = s.state,
        a = r.state;
      return o.finished && a.finished
        ? (o.finishTime ?? 0) - (a.finishTime ?? 0)
        : o.finished !== a.finished
          ? o.finished
            ? -1
            : 1
          : a.totalProgress - o.totalProgress;
    });
    const e = t[0]?.state,
      n = 68,
      pool = this._standingsPool;
    pool.length = t.length;
    for (let r = 0; r < t.length; r++) {
      const o = t[r].state,
        a = this.track.worldToMinimap(o.pos.x, o.pos.z);
      let l = 0;
      r > 0 &&
        e &&
        (o.finished &&
        e.finished &&
        o.finishTime !== null &&
        e.finishTime !== null
          ? (l = Math.max(0, o.finishTime - e.finishTime))
          : (l = Math.max(0, (e.totalProgress - o.totalProgress) / n)));
      o.isPlayer && (this.playerPosition = r + 1);
      let row = pool[r];
      row || (row = pool[r] = {});
      row.carId = o.id;
      row.position = r + 1;
      row.team = o.team;
      row.isPlayer = o.isPlayer;
      row.lap = Math.min(o.lap, this.totalLaps);
      row.gapSeconds = l;
      row.bestLapTime = o.bestLapTime;
      row.lastLapTime = o.lastLapTime;
      row.finished = o.finished;
      row.finishTime = o.finishTime;
      row.minimapX = a.x;
      row.minimapZ = a.z;
    }
    this.standings = pool;
  }
  emitHud() {
    const t = this.playerEntity?.state ?? this.entities[0]?.state,
      e = t
        ? this.track.sampleAtSInto
          ? this.track.sampleAtSInto(t.s, this._hudSample)
          : this.track.sampleAtS(t.s)
        : null;
    let n = null;
    const s = this.personalBest ?? t?.bestLapTime ?? null;
    if (t && s !== null && this.phase === "racing" && t.maxSectorReached >= 1) {
      const o =
        t.maxSectorReached === 1 && t.s > this.track.length * 0.72 ? 0 : t.s;
      o > 80 && (n = t.currentLapTime - s * (o / this.track.length));
    }
    const r = {
      phase: this.phase,
      mode: this.mode,
      weather: this.weather,
      cameraMode: this.cameraMode,
      selectedTrackId: this.selectedTrackId,
      selectedTeamId: this.selectedTeamId,
      countdownLights: this.countdownLights,
      countdownGreen: this.countdownGreen,
      position: this.playerPosition,
      totalCars: this.entities.length,
      lap: t ? Math.min(t.lap, this.totalLaps) : 1,
      totalLaps: this.totalLaps,
      speedKmh: t ? Math.max(0, Math.round(t.speed * 3.6)) : 0,
      gear: t?.gear ?? 1,
      rpm: t ? Math.round(t.rpm) : 4e3,
      maxRpm: u_,
      drsAvailable: !!t?.drsAvailable,
      drsActive: !!t?.drsActive,
      throttle: t?.throttle ?? 0,
      brake: t?.brake ?? 0,
      ers: t?.ers ?? 1,
      ersActive: !!t?.ersActive,
      inSlipstream: !!t?.inSlipstream,
      tireWear: t?.tireWear ?? 0,
      latG: t
        ? Math.max(
            -1,
            Math.min(
              1,
              t.steerAngle * Math.min(1, Math.abs(t.speed) / 55) * 2.4,
            ),
          )
        : 0,
      lonG: t
        ? Math.max(
            -1,
            Math.min(
              1,
              (t.throttle || 0) * (t.ersActive ? 1 : 0.7) -
                (t.brake || 0) * 1.15,
            ),
          )
        : 0,
      sectorStatus: t?.sectorStatus ?? [0, 0, 0],
      currentLapTime: t?.currentLapTime ?? 0,
      lastLapTime: t?.lastLapTime ?? null,
      bestLapTime: t?.bestLapTime ?? null,
      personalBest: this.personalBest,
      deltaSeconds: n,
      sector: t?.sector ?? 1,
      cornerName: e?.cornerName ?? null,
      offTrack: !!t?.offTrack,
      wrongWay: !!t?.wrongWay,
      surface: t?.surface ?? "asphalt",
      standings: this.standings,
      fps: Math.round(this.fps),
      muted: this.settings.muted,
    };
    this.hud.update(r);
  }
  render() {
    this.renderer.render(this.scene, this.camera);
  }
  dispose() {
    if (!this.disposed) {
      ((this.disposed = !0),
        this.rafId !== null &&
          (cancelAnimationFrame(this.rafId), (this.rafId = null)),
        window.removeEventListener("resize", this.handleResizeBound),
        window.removeEventListener("pointerdown", this.handleUnlockBound),
        window.removeEventListener("keydown", this.handleUnlockBound),
        document.removeEventListener(
          "visibilitychange",
          this.handleVisibilityBound,
        ),
        window.removeEventListener("pagehide", this._onHideBound),
        document.removeEventListener("freeze", this._onHideBound),
        this.canvas.removeEventListener(
          "webglcontextlost",
          this.handleContextLostBound,
        ),
        this.canvas.removeEventListener(
          "webglcontextrestored",
          this.handleContextRestoredBound,
        ),
        this.resizeObserver?.disconnect(),
        this.audio.dispose(),
        this.controls.dispose(),
        this._trackCache
          ? (this._trackCache.forEach((c) => {
              (_disposeTree(c.trackHandle?.group),
                _disposeTree(c.envHandle?.group));
            }),
            this._trackCache.clear())
          : (_disposeTree(this.trackHandle?.group),
            _disposeTree(this.envHandle?.group)),
        this._envCache
          ? (this._envCache.forEach((rt) => rt?.dispose()),
            this._envCache.clear())
          : this._envRT?.dispose(),
        (this._envRT = null),
        this.hud.dispose(),
        this.renderer.dispose());
      try {
        delete window.__spaGameDebug;
      } catch {}
    }
  }
}
