// HUD, main menu, pause menu and settings drawer
const si = "http://www.w3.org/2000/svg",
  kc = 15;
function $o(i, t = 16) {
  const e = document.createElementNS(si, "svg");
  (e.setAttribute("viewBox", "0 0 24 24"),
    e.setAttribute("width", String(t)),
    e.setAttribute("height", String(t)),
    e.setAttribute("fill", "none"),
    e.setAttribute("stroke", "currentColor"),
    e.setAttribute("stroke-width", "2.1"),
    e.setAttribute("stroke-linecap", "round"),
    e.setAttribute("stroke-linejoin", "round"),
    e.setAttribute("aria-hidden", "true"));
  const n = document.createElementNS(si, "path");
  return (n.setAttribute("d", i), e.appendChild(n), e);
}
function ri(i) {
  if (i === null || !Number.isFinite(i) || i < 0) return "--:--.---";
  const t = Math.floor(i / 60),
    e = i - t * 60,
    n = Math.floor(e),
    s = Math.floor((e - n) * 1e3);
  return `${t}:${n.toString().padStart(2, "0")}.${s.toString().padStart(3, "0")}`;
}
function $v(i) {
  return `${i <= 0 ? "-" : "+"}${Math.abs(i).toFixed(2)}s`;
}
function Zv(i, t, e) {
  return e !== "race"
    ? i.bestLapTime !== null
      ? ri(i.bestLapTime)
      : "--"
    : t === 0
      ? i.finished && i.finishTime !== null
        ? ri(i.finishTime)
        : "LEADER"
      : !Number.isFinite(i.gapSeconds) || i.gapSeconds <= 0
        ? "+0.00s"
        : `+${i.gapSeconds.toFixed(2)}s`;
}
function Jv(i) {
  return i === "tcam" ? "TCAM" : i === "hood" ? "HOOD" : "CHASE";
}
function jv(i) {
  return i === "timetrial"
    ? "START TRIAL"
    : i === "practice"
      ? "DRIVE"
      : "RACE";
}
function Qv(i) {
  if (i.length === 0) return "";
  let t = `M ${i[0].x.toFixed(2)} ${i[0].z.toFixed(2)}`;
  for (let e = 1; e < i.length; e++)
    t += ` L ${i[e].x.toFixed(2)} ${i[e].z.toFixed(2)}`;
  return `${t} Z`;
}
class t_ {
  constructor(t, e, n, s, r) {
    N(this, "container");
    N(this, "teams");
    N(this, "settings");
    N(this, "callbacks");
    N(this, "rootEl");
    N(this, "drawerOpen", !1);
    N(this, "modeButtons", new Map());
    N(this, "menuWeatherButtons", new Map());
    N(this, "teamChips", new Map());
    N(this, "trackCards", new Map());
    N(this, "lastSelectedTrack", "");
    N(this, "eyebrowBarEl");
    N(this, "eyebrowTxtEl");
    N(this, "titleEl");
    N(this, "subEl");
    N(this, "minimapTrackGroup");
    N(this, "pbBadgeEl");
    N(this, "pbTimeEl");
    N(this, "primaryStartBtn");
    N(this, "gantryPods", []);
    N(this, "countdownTextEl");
    N(this, "posPrefixEl");
    N(this, "posNumEl");
    N(this, "posTotalEl");
    N(this, "lapValEl");
    N(this, "timerEl");
    N(this, "deltaEl");
    N(this, "sectorChipEl");
    N(this, "cornerBadgeEl");
    N(this, "minimapSvg");
    N(this, "minimapDotsGroup");
    N(this, "minimapDots", new Map());
    N(this, "camCodeEl");
    N(this, "muteBtnEl");
    N(this, "warningBadgeEl");
    N(this, "rpmLeds", []);
    N(this, "drsPillEl");
    N(this, "speedValEl");
    N(this, "gearBoxEl");
    N(this, "toastEl");
    N(this, "toastTimer", null);
    N(this, "cornerTimer", null);
    N(this, "pauseMetaEl");
    N(this, "pauseWeatherButtons", new Map());
    N(this, "finishBannerEl");
    N(this, "finishPosEl");
    N(this, "finishTitleEl");
    N(this, "finishSubEl");
    N(this, "finishBestValEl");
    N(this, "finishLastValEl");
    N(this, "finishPbValEl");
    N(this, "finishNewPbTag");
    N(this, "standingsBodyEl");
    N(this, "finishAgainBtn");
    N(this, "steerModeButtons", new Map());
    N(this, "tiltExtrasEl");
    N(this, "tiltPermBtn");
    N(this, "tiltSensRange");
    N(this, "tiltSensValEl");
    N(this, "toggleRows", []);
    N(this, "lastPhase", "");
    N(this, "lastMode", "");
    N(this, "lastWeather", "");
    N(this, "lastCamera", "");
    N(this, "lastSelectedTeam", "");
    N(this, "lastCountdownKey", "");
    N(this, "lastPosText", "");
    N(this, "lastLapText", "");
    N(this, "lastTimerText", "");
    N(this, "lastDeltaKey", "");
    N(this, "lastSector", 0);
    N(this, "lastCornerName", null);
    N(this, "lastSpeed", -1);
    N(this, "lastGearText", "");
    N(this, "lastGearShift", !1);
    N(this, "lastRpmCount", -1);
    N(this, "lastRpmFlash", !1);
    N(this, "lastDrsKey", "");
    N(this, "lastWarningKey", "");
    N(this, "lastPbText", "");
    N(this, "lastMuted", null);
    N(this, "lastFinishRenderKey", "");
    ((this.container = t),
      (this.teams = n),
      (this.settings = { ...s }),
      (this.callbacks = r),
      (this.rootEl = document.createElement("div")),
      (this.rootEl.className = "spa-hud phase-menu"));
    const o = document.createElement("section");
    ((o.className = "hud-menu"), o.setAttribute("aria-label", "Main menu"));
    const a = document.createElement("div");
    ((a.className = "hud-menu-scrim"), o.appendChild(a));
    const l = document.createElement("div");
    l.className = "hud-menu-top";
    const c = document.createElement("div");
    c.className = "hud-menu-hero";
    const h = document.createElement("div");
    ((h.className = "hud-eyebrow"),
      (this.eyebrowBarEl = this.makeBelgianBar()),
      h.appendChild(this.eyebrowBarEl));
    const u = document.createElement("span");
    ((u.textContent = "WORLD ELEVATION SERIES · BELGIUM"),
      (this.eyebrowTxtEl = u),
      h.appendChild(u));
    const d = document.createElement("div");
    d.className = "hud-title-group";
    const p = document.createElement("h1");
    ((p.className = "hud-title"),
      (p.textContent = "CRESTLINE GP 3D"),
      (this.titleEl = p));
    const g = document.createElement("div");
    ((g.className = "hud-subtitle"),
      (g.textContent = "SPA-FRANCORCHAMPS · BELGIUM"),
      (this.subEl = g),
      d.append(p, g));
    const v = document.createElement("div");
    v.className = "hud-menu-options";
    const m = document.createElement("div");
    m.className = "hud-segmented";
    const f = [
      { id: "race", label: "RACE (3 LAPS)" },
      { id: "timetrial", label: "TIME TRIAL" },
      { id: "practice", label: "PRACTICE" },
    ];
    for (const Kt of f) {
      const $t = document.createElement("button");
      (($t.type = "button"),
        ($t.className = "hud-seg-btn"),
        ($t.textContent = Kt.label),
        $t.addEventListener("click", () => this.callbacks.onSelectMode(Kt.id)),
        this.modeButtons.set(Kt.id, $t),
        m.appendChild($t));
    }
    const x = this.buildWeatherGroup(this.menuWeatherButtons);
    (v.append(m, x),
      (this.pbBadgeEl = document.createElement("div")),
      (this.pbBadgeEl.className = "hud-pb-badge is-hidden"));
    const M = document.createElement("span");
    ((M.className = "hud-pb-label"),
      (M.textContent = "BEST LAP"),
      (this.pbTimeEl = document.createElement("span")),
      (this.pbTimeEl.className = "hud-pb-time tabular"),
      this.pbBadgeEl.append(M, this.pbTimeEl),
      c.append(h, d, v, this.pbBadgeEl),
      l.appendChild(c));
    const _ = document.createElement("div");
    _.className = "hud-menu-bottom";
    const C = document.createElement("div");
    C.className = "hud-teams-block";
    const _tl = document.createElement("div");
    ((_tl.className = "hud-strip-label"), (_tl.textContent = "SELECT CIRCUIT"));
    const _tr = document.createElement("div");
    _tr.className = "hud-tracks-row";
    for (const _tk of ["spa", "bathurst", "monaco"]) {
      const _td = _TRK[_tk],
        _tc = document.createElement("button");
      ((_tc.type = "button"),
        (_tc.className = "hud-track-card"),
        (_tc.style.backgroundImage = `url("${_td.cardImg}")`),
        _tc.addEventListener("click", () =>
          this.callbacks.onSelectTrack?.(_tk),
        ));
      const _tn = document.createElement("div");
      ((_tn.className = "hud-track-card-name"), (_tn.textContent = _td.name));
      const _tm = document.createElement("div");
      ((_tm.className = "hud-track-card-meta"),
        (_tm.textContent = _td.cardMeta));
      (_tc.append(_tn, _tm),
        this.trackCards.set(_tk, _tc),
        _tr.appendChild(_tc));
    }
    C.append(_tl, _tr);
    const P = document.createElement("div");
    ((P.className = "hud-strip-label"), (P.textContent = "SELECT TEAM LIVERY"));
    const R = document.createElement("div");
    R.className = "hud-teams-strip";
    for (const Kt of this.teams) {
      const $t = document.createElement("button");
      (($t.type = "button"),
        ($t.className = "hud-team-chip"),
        $t.setAttribute("aria-label", `${Kt.name} #${Kt.number}`));
      const xe = document.createElement("span");
      ((xe.className = "hud-team-accent-bar"),
        (xe.style.background = `linear-gradient(90deg, ${Kt.primaryColor}, ${Kt.accentColor})`));
      const ze = document.createElement("span");
      ((ze.className = "hud-team-swatch"),
        (ze.style.background = `linear-gradient(135deg, ${Kt.primaryColor} 0%, ${Kt.primaryColor} 58%, ${Kt.secondaryColor} 58%, ${Kt.secondaryColor} 100%)`));
      const Ue = document.createElement("span");
      Ue.className = "hud-team-meta";
      const Tt = document.createElement("span");
      ((Tt.className = "hud-team-num tabular"),
        (Tt.textContent = `#${Kt.number}`));
      const se = document.createElement("span");
      ((se.className = "hud-team-name"),
        (se.textContent = Kt.shortName || Kt.name),
        Ue.append(Tt, se),
        $t.append(xe, ze, Ue),
        $t.addEventListener("click", () => this.callbacks.onSelectTeam(Kt.id)),
        this.teamChips.set(Kt.id, $t),
        R.appendChild($t));
    }
    C.append(P, R);
    const D = document.createElement("div");
    D.className = "hud-menu-cta";
    const y = document.createElement("button");
    ((y.type = "button"),
      (y.className = "hud-gear-btn"),
      y.setAttribute("aria-label", "Controls settings"),
      y.appendChild(
        $o(
          "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.42 1.09H21a2 2 0 1 1 0 4h-.09c-.65.07-1.16.49-1.51 1.09z",
          21,
        ),
      ),
      y.addEventListener("click", () => this.setDrawerOpen(!0)),
      (this.primaryStartBtn = document.createElement("button")),
      (this.primaryStartBtn.type = "button"),
      (this.primaryStartBtn.className = "hud-primary-btn"),
      (this.primaryStartBtn.textContent = "RACE"),
      this.primaryStartBtn.addEventListener("click", () =>
        this.callbacks.onStart(),
      ),
      D.append(y, this.primaryStartBtn),
      _.append(C, D),
      o.append(l, _));
    const S = document.createElement("section");
    ((S.className = "hud-countdown"), S.setAttribute("aria-live", "polite"));
    const I = document.createElement("div");
    I.className = "hud-gantry";
    for (let Kt = 0; Kt < 5; Kt++) {
      const $t = document.createElement("div");
      $t.className = "hud-gantry-pod";
      const xe = document.createElement("span");
      xe.className = "hud-gantry-lamp";
      const ze = document.createElement("span");
      ((ze.className = "hud-gantry-lamp"),
        $t.append(xe, ze),
        this.gantryPods.push($t),
        I.appendChild($t));
    }
    ((this.countdownTextEl = document.createElement("div")),
      (this.countdownTextEl.className = "hud-countdown-text"),
      S.append(I, this.countdownTextEl));
    const X = document.createElement("section");
    X.className = "hud-race";
    const W = document.createElement("div");
    W.className = "hud-tl";
    const Z = document.createElement("div");
    Z.className = "hud-race-card glass-panel";
    const $ = document.createElement("div");
    (($.className = "hud-pos-block"),
      (this.posPrefixEl = document.createElement("span")),
      (this.posPrefixEl.className = "hud-pos-prefix"),
      (this.posPrefixEl.textContent = "P"),
      (this.posNumEl = document.createElement("span")),
      (this.posNumEl.className = "hud-pos-num tabular"),
      (this.posNumEl.textContent = "1"),
      (this.posTotalEl = document.createElement("span")),
      (this.posTotalEl.className = "hud-pos-total tabular"),
      (this.posTotalEl.textContent = "/8"),
      $.append(this.posPrefixEl, this.posNumEl, this.posTotalEl));
    const U = document.createElement("div");
    U.className = "hud-lap-block";
    const K = document.createElement("span");
    ((K.className = "hud-lap-label"),
      (K.textContent = "LAP"),
      (this.lapValEl = document.createElement("span")),
      (this.lapValEl.className = "hud-lap-val tabular"),
      (this.lapValEl.textContent = "1/3"),
      U.append(K, this.lapValEl),
      Z.append($, U));
    const G = document.createElement("div");
    ((G.className = "hud-timing-row glass-panel"),
      (this.timerEl = document.createElement("span")),
      (this.timerEl.className = "hud-timer tabular"),
      (this.timerEl.textContent = "0:00.000"),
      (this.deltaEl = document.createElement("span")),
      (this.deltaEl.className = "hud-delta tabular is-hidden"),
      (this.sectorChipEl = document.createElement("span")),
      (this.sectorChipEl.className = "hud-sector-chip"),
      (this.sectorChipEl.textContent = "S1"),
      (this.secBadges = []));
    const _ss = document.createElement("span");
    _ss.className = "hud-sectors-strip";
    for (let _si = 0; _si < 3; _si++) {
      const _sb = document.createElement("span");
      ((_sb.className = "hud-sec-badge"),
        (_sb.textContent = `S${_si + 1}`),
        this.secBadges.push(_sb),
        _ss.appendChild(_sb));
    }
    (G.append(this.timerEl, this.deltaEl, _ss),
      (this.fpsPillEl = document.createElement("div")),
      (this.fpsPillEl.className = "hud-fps-pill tabular is-hidden"),
      (this.fpsPillEl.textContent = "60 FPS · 16.7ms"),
      (this.cornerBadgeEl = document.createElement("div")),
      (this.cornerBadgeEl.className = "hud-corner-badge"),
      W.append(Z, G, this.fpsPillEl, this.cornerBadgeEl));
    const ct = document.createElement("div");
    ct.className = "hud-tr";
    const mt = document.createElement("div");
    mt.className = "hud-tr-top";
    const vt = document.createElement("div");
    vt.className = "hud-tr-actions";
    const Ct = document.createElement("button");
    ((Ct.type = "button"),
      (Ct.className = "hud-mini-icon-btn"),
      Ct.setAttribute("aria-label", "Pause game"),
      Ct.appendChild($o("M6 4h4v16H6zM14 4h4v16h-4z", 14)),
      Ct.addEventListener("click", () => this.callbacks.onPause()));
    const kt = document.createElement("button");
    ((kt.type = "button"),
      (kt.className = "hud-mini-icon-btn"),
      kt.setAttribute("aria-label", "Cycle camera"),
      (this.camCodeEl = document.createElement("span")),
      (this.camCodeEl.textContent = "CHASE"),
      kt.appendChild(this.camCodeEl),
      kt.addEventListener("click", () => this.callbacks.onCycleCamera()),
      (this.muteBtnEl = document.createElement("button")),
      (this.muteBtnEl.type = "button"),
      (this.muteBtnEl.className = "hud-mini-icon-btn"),
      this.muteBtnEl.setAttribute("aria-label", "Toggle audio mute"),
      this.muteBtnEl.appendChild(
        $o("M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07", 14),
      ),
      this.muteBtnEl.addEventListener("click", () =>
        this.callbacks.onToggleMute(),
      ),
      vt.append(Ct, kt, this.muteBtnEl));
    const J = document.createElement("div");
    ((J.className = "hud-minimap-wrap glass-panel"),
      (this.minimapSvg = document.createElementNS(si, "svg")),
      this.minimapSvg.setAttribute("viewBox", "0 0 100 100"),
      this.minimapSvg.setAttribute("class", "hud-minimap-svg"),
      this.minimapSvg.setAttribute(
        "aria-label",
        "Spa-Francorchamps track minimap",
      ));
    ((this.minimapTrackGroup = document.createElementNS(si, "g")),
      this.minimapSvg.appendChild(this.minimapTrackGroup),
      this.rebuildMinimap(e));
    ((this.minimapDotsGroup = document.createElementNS(si, "g")),
      this.minimapSvg.appendChild(this.minimapDotsGroup),
      J.appendChild(this.minimapSvg),
      mt.append(vt, J),
      ct.appendChild(mt));
    const xt = document.createElement("div");
    ((xt.className = "hud-bottom-center"),
      (this.warningBadgeEl = document.createElement("div")),
      (this.warningBadgeEl.className = "hud-warning-badge"));
    const ut = document.createElement("div");
    ut.className = "hud-telemetry glass-panel";
    const Lt = document.createElement("div");
    Lt.className = "hud-rpm-strip";
    for (let Kt = 0; Kt < kc; Kt++) {
      const $t = document.createElement("span"),
        xe = Kt < 5 ? "is-green" : Kt < 10 ? "is-amber" : "is-red";
      (($t.className = `hud-rpm-led ${xe}`),
        this.rpmLeds.push($t),
        Lt.appendChild($t));
    }
    const Rt = document.createElement("div");
    ((Rt.className = "hud-telem-row"),
      (this.drsPillEl = document.createElement("div")),
      (this.drsPillEl.className = "hud-drs-pill"),
      (this.drsPillEl.textContent = "DRS"));
    const _t = document.createElement("div");
    ((_t.className = "hud-speed-block"),
      (this.speedValEl = document.createElement("span")),
      (this.speedValEl.className = "hud-speed-val tabular"),
      (this.speedValEl.textContent = "0"));
    const Vt = document.createElement("span");
    ((Vt.className = "hud-speed-unit"),
      (Vt.textContent = "KM/H"),
      (this.speedUnitEl = Vt),
      _t.append(this.speedValEl, Vt),
      (this.gearBoxEl = document.createElement("div")),
      (this.gearBoxEl.className = "hud-gear-box tabular"),
      (this.gearBoxEl.textContent = "N"),
      Rt.append(this.drsPillEl, _t, this.gearBoxEl));
    const _fb = document.createElement("div");
    _fb.className = "hud-forza-bars";
    const _bg1 = document.createElement("div");
    _bg1.className = "hud-bar-group";
    const _t1 = document.createElement("div");
    _t1.className = "hud-bar-track";
    ((this.thrBarEl = document.createElement("div")),
      (this.thrBarEl.className = "hud-bar-fill is-thr"),
      _t1.appendChild(this.thrBarEl));
    const _t2 = document.createElement("div");
    _t2.className = "hud-bar-track";
    ((this.brkBarEl = document.createElement("div")),
      (this.brkBarEl.className = "hud-bar-fill is-brk"),
      _t2.appendChild(this.brkBarEl));
    _bg1.append(_t1, _t2);
    const _bg2 = document.createElement("div");
    _bg2.className = "hud-bar-group";
    const _em = document.createElement("div");
    _em.className = "hud-bar-meta";
    const _el = document.createElement("span");
    _el.textContent = "ERS";
    ((this.ersPctEl = document.createElement("span")),
      (this.ersPctEl.className = "tabular"),
      (this.ersPctEl.textContent = "100%"),
      _em.append(_el, this.ersPctEl));
    const _t3 = document.createElement("div");
    _t3.className = "hud-bar-track";
    ((this.ersBarEl = document.createElement("div")),
      (this.ersBarEl.className = "hud-bar-fill is-ers"),
      _t3.appendChild(this.ersBarEl));
    _bg2.append(_em, _t3);
    ((this.towPillEl = document.createElement("span")),
      (this.towPillEl.className = "hud-tow-pill"),
      (this.towPillEl.textContent = "TOW"));
    ((this.tireBadgeEl = document.createElement("span")),
      (this.tireBadgeEl.className = "hud-tire-badge tabular"));
    ((this.tireDotEl = document.createElement("span")),
      (this.tireDotEl.className = "hud-tire-dot"));
    ((this.tireTxtEl = document.createElement("span")),
      (this.tireTxtEl.textContent = "S 100%"));
    this.tireBadgeEl.append(this.tireDotEl, this.tireTxtEl);
    const _gb = document.createElement("div");
    _gb.className = "hud-gball-wrap";
    this.gDotEl = document.createElement("div");
    this.gDotEl.className = "hud-gball-dot";
    _gb.appendChild(this.gDotEl);
    _fb.append(_bg1, _bg2, _gb, this.towPillEl, this.tireBadgeEl);
    (ut.append(Lt, Rt, _fb),
      xt.append(this.warningBadgeEl, ut),
      X.append(W, ct, xt));
    const et = document.createElement("section");
    ((et.className = "hud-pause"), et.setAttribute("aria-label", "Paused"));
    const rt = document.createElement("div");
    rt.className = "hud-modal-card";
    const b = document.createElement("div");
    b.className = "hud-pause-header";
    const wt = document.createElement("h2");
    ((wt.className = "hud-modal-title"),
      (wt.textContent = "PAUSED"),
      (this.pauseMetaEl = document.createElement("span")),
      (this.pauseMetaEl.className = "hud-pause-meta"),
      (this.pauseMetaEl.textContent = "LAP 1/3"),
      b.append(wt, this.pauseMetaEl));
    const lt = document.createElement("div");
    ((lt.className = "hud-pause-weather-row"),
      lt.appendChild(this.buildWeatherGroup(this.pauseWeatherButtons)));
    const Et = document.createElement("div");
    Et.className = "hud-pause-actions";
    const dt = document.createElement("button");
    ((dt.type = "button"),
      (dt.className = "hud-btn hud-btn-primary"),
      (dt.textContent = "RESUME"),
      dt.addEventListener("click", () => {
        (this.setDrawerOpen(!1), this.callbacks.onResume());
      }));
    const Gt = document.createElement("button");
    ((Gt.type = "button"),
      (Gt.className = "hud-btn hud-btn-secondary"),
      (Gt.textContent = "RESTART"),
      Gt.addEventListener("click", () => {
        (this.setDrawerOpen(!1), this.callbacks.onRestart());
      }));
    const St = document.createElement("button");
    ((St.type = "button"),
      (St.className = "hud-btn hud-btn-secondary"),
      (St.textContent = "CONTROLS"),
      St.addEventListener("click", () => this.setDrawerOpen(!0)));
    const A = document.createElement("button");
    ((A.type = "button"),
      (A.className = "hud-btn hud-btn-ghost"),
      (A.textContent = "MAIN MENU"),
      A.addEventListener("click", () => {
        (this.setDrawerOpen(!1), this.callbacks.onReturnToMenu());
      }),
      Et.append(dt, Gt, St, A),
      rt.append(b, lt, Et),
      et.appendChild(rt));
    const E = document.createElement("section");
    ((E.className = "hud-finish"),
      E.setAttribute("aria-label", "Race results"));
    const k = document.createElement("div");
    ((k.className = "hud-finish-card"),
      (this.finishBannerEl = document.createElement("div")),
      (this.finishBannerEl.className = "hud-finish-banner"),
      (this.finishPosEl = document.createElement("div")),
      (this.finishPosEl.className = "hud-finish-pos tabular"),
      (this.finishPosEl.textContent = "P1"));
    const it = document.createElement("div");
    ((it.className = "hud-finish-titles"),
      (this.finishTitleEl = document.createElement("h2")),
      (this.finishTitleEl.className = "hud-finish-title"),
      (this.finishTitleEl.textContent = "VICTORY"),
      (this.finishSubEl = document.createElement("div")),
      (this.finishSubEl.className = "hud-finish-sub"),
      (this.finishSubEl.textContent = "CIRCUIT DE SPA-FRANCORCHAMPS"),
      it.append(this.finishTitleEl, this.finishSubEl),
      this.finishBannerEl.append(this.finishPosEl, it));
    const at = document.createElement("div");
    ((at.className = "hud-finish-stats"),
      (this.finishBestValEl = this.buildStatPill(at, "BEST LAP")),
      (this.finishLastValEl = this.buildStatPill(at, "LAST LAP")),
      (this.finishNewPbTag = document.createElement("span")),
      (this.finishNewPbTag.className = "hud-new-pb-tag is-hidden"),
      (this.finishNewPbTag.textContent = "NEW PB"),
      (this.finishPbValEl = this.buildStatPill(
        at,
        "PERSONAL BEST",
        this.finishNewPbTag,
      )));
    const ot = document.createElement("div");
    ot.className = "hud-standings-wrap";
    const Wt = document.createElement("table");
    Wt.className = "hud-standings-table";
    const Pt = document.createElement("thead"),
      Bt = document.createElement("tr"),
      re = [
        { text: "POS" },
        { text: "#" },
        { text: "TEAM" },
        { text: "BEST", right: !0 },
        { text: "GAP", right: !0 },
      ];
    for (const Kt of re) {
      const $t = document.createElement("th");
      (($t.textContent = Kt.text),
        Kt.right && ($t.className = "is-right"),
        Bt.appendChild($t));
    }
    (Pt.appendChild(Bt),
      (this.standingsBodyEl = document.createElement("tbody")),
      Wt.append(Pt, this.standingsBodyEl),
      ot.appendChild(Wt));
    const gt = document.createElement("div");
    gt.className = "hud-finish-actions";
    const Ut = document.createElement("button");
    ((Ut.type = "button"),
      (Ut.className = "hud-btn hud-btn-ghost"),
      (Ut.textContent = "MENU"),
      Ut.addEventListener("click", () => this.callbacks.onReturnToMenu()),
      (this.finishAgainBtn = document.createElement("button")),
      (this.finishAgainBtn.type = "button"),
      (this.finishAgainBtn.className = "hud-btn hud-btn-primary"),
      (this.finishAgainBtn.textContent = "RACE AGAIN"),
      this.finishAgainBtn.addEventListener("click", () =>
        this.callbacks.onRestart(),
      ),
      gt.append(Ut, this.finishAgainBtn),
      k.append(this.finishBannerEl, at, ot, gt),
      E.appendChild(k));
    const Jt = document.createElement("div");
    ((Jt.className = "hud-settings-backdrop"),
      Jt.addEventListener("click", () => this.setDrawerOpen(!1)));
    const jt = document.createElement("aside");
    ((jt.className = "hud-settings-drawer"),
      jt.setAttribute("aria-label", "Controls settings"));
    const It = document.createElement("div");
    It.className = "hud-drawer-header";
    const oe = document.createElement("h3");
    ((oe.className = "hud-drawer-title"), (oe.textContent = "CONTROLS"));
    const te = document.createElement("button");
    ((te.type = "button"),
      (te.className = "hud-drawer-close"),
      te.setAttribute("aria-label", "Close controls settings"),
      (te.textContent = "×"),
      te.addEventListener("click", () => this.setDrawerOpen(!1)),
      It.append(oe, te));
    const fe = document.createElement("div");
    fe.className = "hud-drawer-body";
    const z = document.createElement("div");
    z.className = "hud-setting-group";
    const Nt = document.createElement("div");
    ((Nt.className = "hud-setting-label"), (Nt.textContent = "STEERING MODE"));
    const st = document.createElement("div");
    st.className = "hud-segmented";
    const pt = [
      { id: "buttons", label: "BUTTONS" },
      { id: "slider", label: "SLIDER" },
      { id: "tilt", label: "TILT" },
    ];
    for (const Kt of pt) {
      const $t = document.createElement("button");
      (($t.type = "button"),
        ($t.className = "hud-seg-btn"),
        ($t.textContent = Kt.label),
        $t.addEventListener("click", () => {
          (this.callbacks.onUpdateSettings({ steeringMode: Kt.id }),
            Kt.id === "tilt" &&
              this.callbacks.onRequestTiltPermission().then((xe) => {
                xe || this.showToast("GYRO UNAVAILABLE");
              }));
        }),
        this.steerModeButtons.set(Kt.id, $t),
        st.appendChild($t));
    }
    (z.append(Nt, st),
      (this.tiltExtrasEl = document.createElement("div")),
      (this.tiltExtrasEl.className = "hud-drawer-tilt-extras"));
    const Ft = document.createElement("div");
    ((Ft.className = "hud-tilt-actions"),
      (this.tiltPermBtn = document.createElement("button")),
      (this.tiltPermBtn.type = "button"),
      (this.tiltPermBtn.className = "hud-btn hud-btn-secondary"),
      (this.tiltPermBtn.textContent = "ENABLE GYRO"),
      this.tiltPermBtn.addEventListener("click", () => {
        this.callbacks.onRequestTiltPermission().then((Kt) => {
          this.showToast(Kt ? "GYRO ENABLED" : "GYRO DENIED");
        });
      }));
    const Dt = document.createElement("button");
    ((Dt.type = "button"),
      (Dt.className = "hud-btn hud-btn-secondary"),
      (Dt.textContent = "CALIBRATE"),
      Dt.addEventListener("click", () => {
        (this.callbacks.onCalibrateTilt(), this.showToast("TILT CALIBRATED"));
      }),
      Ft.append(this.tiltPermBtn, Dt));
    const ne = document.createElement("div");
    ne.className = "hud-slider-row";
    const be = document.createElement("span");
    ((be.textContent = "Tilt Sensitivity"),
      (this.tiltSensValEl = document.createElement("span")),
      (this.tiltSensValEl.className = "tabular"),
      ne.append(be, this.tiltSensValEl),
      (this.tiltSensRange = document.createElement("input")),
      (this.tiltSensRange.type = "range"),
      (this.tiltSensRange.className = "hud-range"),
      (this.tiltSensRange.min = "0.5"),
      (this.tiltSensRange.max = "2"),
      (this.tiltSensRange.step = "0.1"),
      this.tiltSensRange.addEventListener("input", () => {
        const Kt = Number.parseFloat(this.tiltSensRange.value);
        ((this.tiltSensValEl.textContent = `${Kt.toFixed(1)}×`),
          this.callbacks.onUpdateSettings({ tiltSensitivity: Kt }));
      }),
      this.tiltExtrasEl.append(Ft, ne, this.tiltSensRange));
    const Ae = document.createElement("div");
    Ae.className = "hud-toggle-list";
    const pe = [
      { key: "autoThrottle", label: "Auto-Gas" },
      { key: "steeringAssist", label: "Stability Assist" },
      { key: "manualGears", label: "Manual Gears" },
      { key: "haptics", label: "Haptics" },
      { key: "showFps", label: "FPS & Frame-Time" },
      { key: "muted", label: "Audio Mute" },
    ];
    for (const Kt of pe) {
      const $t = document.createElement("div");
      (($t.className = "hud-toggle-row"),
        $t.setAttribute("role", "switch"),
        $t.setAttribute("tabindex", "0"));
      const xe = document.createElement("span");
      ((xe.className = "hud-toggle-name"), (xe.textContent = Kt.label));
      const ze = document.createElement("span");
      ((ze.className = "hud-switch"), $t.append(xe, ze));
      const Ue = () => {
        Kt.key === "muted"
          ? this.callbacks.onToggleMute()
          : this.callbacks.onUpdateSettings({
              [Kt.key]: !this.settings[Kt.key],
            });
      };
      ($t.addEventListener("click", Ue),
        $t.addEventListener("keydown", (Tt) => {
          (Tt.key === "Enter" || Tt.key === " ") && (Tt.preventDefault(), Ue());
        }),
        this.toggleRows.push({ row: $t, key: Kt.key }),
        Ae.appendChild($t));
    }
    const _mkSeg = (lbl, key, opts) => {
      const _g = document.createElement("div");
      _g.className = "hud-setting-group";
      const _l = document.createElement("div");
      ((_l.className = "hud-setting-label"), (_l.textContent = lbl));
      const _s = document.createElement("div");
      _s.className = "hud-segmented";
      const _m = new Map();
      for (const _o of opts) {
        const _b = document.createElement("button");
        ((_b.type = "button"),
          (_b.className = "hud-seg-btn"),
          (_b.textContent = _o.label),
          _b.addEventListener("click", () =>
            this.callbacks.onUpdateSettings({ [key]: _o.id }),
          ),
          _m.set(_o.id, _b),
          _s.appendChild(_b));
      }
      this.extraSegGroups || (this.extraSegGroups = []);
      this.extraSegGroups.push({ key, map: _m });
      _g.append(_l, _s);
      return _g;
    };
    const _d1 = document.createElement("div");
    ((_d1.className = "hud-setting-divider"),
      (_d1.textContent = "GRAPHICS & THERMALS"));
    const _gPres = _mkSeg("PERFORMANCE PRESET", "graphicsPreset", [
      { id: "saver", label: "SAVER" },
      { id: "balanced", label: "BALANCED" },
      { id: "high", label: "HIGH" },
    ]);
    const _gFps = _mkSeg("FPS CAP", "fpsCap", [
      { id: 30, label: "30" },
      { id: 45, label: "45" },
      { id: 60, label: "60" },
    ]);
    const _d2 = document.createElement("div");
    ((_d2.className = "hud-setting-divider"), (_d2.textContent = "CAR SETUP"));
    const _gAero = _mkSeg("AERO DOWNFORCE", "aeroSetup", [
      { id: "low", label: "LOW" },
      { id: "balanced", label: "BAL" },
      { id: "high", label: "HIGH" },
    ]);
    const _gTire = _mkSeg("TIRE COMPOUND", "tireCompound", [
      { id: "soft", label: "SOFT" },
      { id: "medium", label: "MED" },
      { id: "hard", label: "HARD" },
      { id: "wet", label: "WET" },
    ]);
    const _gUnit = _mkSeg("SPEED UNITS", "units", [
      { id: "kmh", label: "KM/H" },
      { id: "mph", label: "MPH" },
    ]);
    const _d3 = document.createElement("div");
    ((_d3.className = "hud-setting-divider"),
      (_d3.textContent = "AUDIO MIXER"));
    const _mxG = document.createElement("div");
    _mxG.className = "hud-mixer-group";
    this.mixerRows = [];
    const _mxDefs = [
      ["volMaster", "MASTER"],
      ["volEngine", "ENGINE"],
      ["volTires", "TIRES / KERBS"],
      ["volCrowd", "CROWD / RAIN"],
      ["volEngineer", "RACE ENGINEER"],
    ];
    for (const [_mk, _ml] of _mxDefs) {
      const _mr = document.createElement("div");
      _mr.className = "hud-mixer-row";
      const _mh = document.createElement("div");
      _mh.className = "hud-mixer-head";
      const _mn = document.createElement("span");
      _mn.textContent = _ml;
      const _mv = document.createElement("span");
      _mv.className = "hud-mixer-val";
      const _in = document.createElement("input");
      ((_in.type = "range"),
        (_in.className = "hud-range"),
        (_in.min = "0"),
        (_in.max = "1"),
        (_in.step = "0.05"));
      _in.addEventListener("input", () => {
        const _val = Number.parseFloat(_in.value) || 0;
        ((_mv.textContent = `${Math.round(_val * 100)}%`),
          this.callbacks.onUpdateSettings({ [_mk]: _val }));
      });
      (_mh.append(_mn, _mv),
        _mr.append(_mh, _in),
        _mxG.appendChild(_mr),
        this.mixerRows.push({ key: _mk, input: _in, val: _mv }));
    }
    (fe.append(
      _d1,
      _gPres,
      _gFps,
      _d3,
      _mxG,
      _d2,
      _gAero,
      _gTire,
      _gUnit,
      z,
      this.tiltExtrasEl,
      Ae,
      this._buildTuneSettings(),
    ),
      jt.append(It, fe),
      (this.toastEl = document.createElement("div")),
      (this.toastEl.className = "hud-toast"),
      this.toastEl.setAttribute("role", "status"),
      this.rootEl.append(o, S, X, et, E, Jt, jt, this.toastEl),
      this.container.appendChild(this.rootEl),
      this.syncSettingsDom());
  }
  makeBelgianBar() {
    const t = document.createElement("span");
    return (
      (t.className = "hud-belgian-bar"),
      (t.innerHTML =
        '<svg viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="20" height="30" x="0" fill="#171a20"/><rect width="20" height="30" x="20" fill="#f2c12e"/><rect width="20" height="30" x="40" fill="#e03a2e"/></svg>'),
      t
    );
  }
  buildWeatherGroup(t) {
    const e = document.createElement("div");
    e.className = "hud-weather-group";
    const n = [
      { id: "dry", label: "DRY" },
      { id: "mist", label: "MIST" },
      { id: "golden", label: "GOLDEN" },
      { id: "overcast", label: "OVERCAST" },
      { id: "rain", label: "RAIN" },
    ];
    for (const s of n) {
      const r = document.createElement("button");
      ((r.type = "button"), (r.className = "hud-weather-btn"));
      const o = document.createElement("span");
      o.className = `hud-weather-dot is-${s.id}`;
      const a = document.createElement("span");
      ((a.textContent = s.label),
        r.append(o, a),
        r.addEventListener("click", () => this.callbacks.onSelectWeather(s.id)),
        t.set(s.id, r),
        e.appendChild(r));
    }
    return e;
  }
  buildStatPill(t, e, n) {
    const s = document.createElement("div");
    s.className = "hud-stat-pill";
    const r = document.createElement("span");
    ((r.className = "hud-stat-label"),
      (r.textContent = e),
      n && r.appendChild(n));
    const o = document.createElement("span");
    return (
      (o.className = "hud-stat-val tabular"),
      (o.textContent = "--:--.---"),
      s.append(r, o),
      t.appendChild(s),
      o
    );
  }
  setDrawerOpen(t) {
    ((this.drawerOpen = t), this.rootEl.classList.toggle("drawer-open", t));
  }  _buildTuneSettings() {
    const wrap = document.createElement("div");
    wrap.className = "hud-setting-group";
    const div = document.createElement("div");
    div.className = "hud-setting-divider";
    div.textContent = "TUNING";
    wrap.appendChild(div);
    this.tuneRows = [];
    const mkRange = (key, label, min, max, step, fmt) => {
      const row = document.createElement("div");
      row.className = "hud-setting-group";
      const head = document.createElement("div");
      head.className = "hud-setting-label";
      const val = document.createElement("span");
      val.className = "tabular";
      head.append(label, val);
      const inp = document.createElement("input");
      inp.type = "range";
      inp.className = "hud-range";
      inp.min = String(min);
      inp.max = String(max);
      inp.step = String(step);
      inp.addEventListener("input", () => {
        const v = Number.parseFloat(inp.value);
        val.textContent = fmt(v);
        this.callbacks.onUpdateSettings({ [key]: v });
      });
      row.append(head, inp);
      this.tuneRows.push({ key, input: inp, val, fmt });
      return row;
    };
    const mkToggle = (key, label) => {
      const r = document.createElement("div");
      r.className = "hud-toggle-row";
      r.setAttribute("role", "switch");
      r.setAttribute("tabindex", "0");
      const nm = document.createElement("span");
      nm.className = "hud-toggle-name";
      nm.textContent = label;
      const sw = document.createElement("span");
      sw.className = "hud-switch";
      r.append(nm, sw);
      const flip = () => this.callbacks.onUpdateSettings({ [key]: !this.settings[key] });
      r.addEventListener("click", flip);
      r.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
      });
      this.toggleRows.push({ row: r, key });
      return r;
    };
    const list = document.createElement("div");
    list.className = "hud-toggle-list";
    list.append(
      mkRange("camFov", "Camera FOV", 50, 78, 1, (v) => v + "°"),
      mkRange("resScale", "Resolution Scale", 0.6, 1, 0.05, (v) => v.toFixed(2) + "×"),
      mkRange("steerSens", "Steering Sensitivity", 0.5, 1.8, 0.1, (v) => v.toFixed(1) + "×"),
      mkToggle("camShake", "Camera Shake"),
      mkToggle("showMinimap", "Minimap"),
    );
    const reset = document.createElement("button");
    reset.type = "button";
    reset.className = "hud-seg-btn";
    reset.textContent = "RESET DEFAULTS";
    reset.addEventListener("click", () => this.callbacks.onUpdateSettings({ ...kn }));
    wrap.append(list, reset);
    return wrap;
  }
  syncSettingsDom() {
    for (const [e, n] of this.steerModeButtons)
      n.classList.toggle("is-active", this.settings.steeringMode === e);
    if (this.extraSegGroups)
      for (const _eg of this.extraSegGroups)
        for (const [_id, _btn] of _eg.map)
          _btn.classList.toggle("is-active", this.settings[_eg.key] === _id);
    this.tiltExtrasEl.classList.toggle(
      "is-hidden",
      this.settings.steeringMode !== "tilt",
    );
    for (const _tr of this.tuneRows || []) {
      const _tv = this.settings[_tr.key];
      if (typeof _tv === "number") _tr.input.value = String(_tv);
      _tr.val.textContent = _tr.fmt(typeof _tv === "number" ? _tv : 0);
    }
    const _mm = this.rootEl && this.rootEl.querySelector(".hud-minimap-wrap");
    if (_mm) _mm.style.display = this.settings.showMinimap === false ? "none" : "";
    const t = this.settings.tiltSensitivity || 1;
    ((this.tiltSensRange.value = String(t)),
      (this.tiltSensValEl.textContent = `${t.toFixed(1)}×`));
    for (const e of this.toggleRows) {
      const n = !!this.settings[e.key];
      (e.row.classList.toggle("is-on", n),
        e.row.setAttribute("aria-checked", String(n)));
    }
    if (this.mixerRows)
      for (const _m of this.mixerRows) {
        const _v =
          typeof this.settings[_m.key] == "number"
            ? Math.max(0, Math.min(1, this.settings[_m.key]))
            : 1;
        ((_m.input.value = String(_v)),
          (_m.val.textContent = `${Math.round(_v * 100)}%`));
      }
  }
  updateMinimapDots(t) {
    let e = null;
    for (const n of t) {
      let s = this.minimapDots.get(n.carId);
      (s ||
        ((s = document.createElementNS(si, "circle")),
        this.minimapDots.set(n.carId, s),
        this.minimapDotsGroup.appendChild(s)),
        s.setAttribute("cx", n.minimapX.toFixed(2)),
        s.setAttribute("cy", n.minimapZ.toFixed(2)),
        s.setAttribute("r", n.isPlayer ? "3.7" : "2.35"),
        s.setAttribute("fill", n.isPlayer ? "#F2C12E" : n.team.primaryColor),
        s.setAttribute(
          "class",
          n.isPlayer ? "minimap-dot-player" : "minimap-dot-ai",
        ),
        n.isPlayer && (e = s));
    }
    e &&
      this.minimapDotsGroup.lastChild !== e &&
      this.minimapDotsGroup.appendChild(e);
  }
  renderFinishPanel(t) {
    const e = `${t.position}-${t.mode}-${t.standings.length}-${t.bestLapTime}-${t.lastLapTime}-${t.personalBest}`;
    if (e === this.lastFinishRenderKey) return;
    this.lastFinishRenderKey = e;
    const n = t.mode === "race" && t.position === 1,
      s = t.mode === "race" && t.position <= 3;
    (this.finishBannerEl.classList.toggle("is-victory", n),
      this.finishBannerEl.classList.toggle("is-podium", s),
      (this.finishPosEl.textContent =
        t.mode === "race" ? `P${t.position}` : "DONE"),
      t.mode !== "race"
        ? (this.finishTitleEl.textContent = "SESSION COMPLETE")
        : t.position === 1
          ? (this.finishTitleEl.textContent = "P1 VICTORY")
          : t.position <= 3
            ? (this.finishTitleEl.textContent = `P${t.position} PODIUM`)
            : (this.finishTitleEl.textContent = "FINISHED"),
      (this.finishSubEl.textContent =
        t.mode === "race"
          ? `SPA-FRANCORCHAMPS · ${t.totalLaps} LAPS`
          : `SPA-FRANCORCHAMPS · ${t.mode.toUpperCase()}`),
      (this.finishBestValEl.textContent = ri(t.bestLapTime)),
      (this.finishLastValEl.textContent = ri(t.lastLapTime)),
      (this.finishPbValEl.textContent = ri(t.personalBest)));
    const r =
      t.bestLapTime !== null &&
      t.personalBest !== null &&
      Math.abs(t.bestLapTime - t.personalBest) < 0.002;
    (this.finishNewPbTag.classList.toggle("is-hidden", !r),
      (this.finishAgainBtn.textContent =
        t.mode === "race" ? "RACE AGAIN" : "DRIVE AGAIN"));
    const o = document.createDocumentFragment();
    (t.standings.forEach((a, l) => {
      const c = document.createElement("tr");
      c.className = a.isPlayer
        ? "hud-standings-row is-player"
        : "hud-standings-row";
      const h = document.createElement("td");
      ((h.className = "hud-std-pos tabular"),
        (h.textContent = `P${a.position}`));
      const u = document.createElement("td");
      ((u.className = "hud-std-num tabular"),
        (u.textContent = `${a.team.number}`));
      const d = document.createElement("td"),
        p = document.createElement("span");
      p.className = "hud-std-team";
      const g = document.createElement("span");
      ((g.className = "hud-std-swatch"),
        (g.style.backgroundColor = a.team.primaryColor));
      const v = document.createElement("span");
      if (((v.textContent = a.team.name), p.append(g, v), a.isPlayer)) {
        const x = document.createElement("span");
        ((x.className = "hud-std-you"),
          (x.textContent = "YOU"),
          p.appendChild(x));
      }
      d.appendChild(p);
      const m = document.createElement("td");
      ((m.className = "is-right tabular"), (m.textContent = ri(a.bestLapTime)));
      const f = document.createElement("td");
      ((f.className = "is-right tabular"),
        (f.textContent = Zv(a, l, t.mode)),
        c.append(h, u, d, m, f),
        o.appendChild(c));
    }),
      this.standingsBodyEl.replaceChildren(o));
  }
  update(t) {
    if (
      (t.phase !== this.lastPhase &&
        (this.lastPhase &&
          this.rootEl.classList.remove(`phase-${this.lastPhase}`),
        this.rootEl.classList.add(`phase-${t.phase}`),
        (this.lastPhase = t.phase),
        (t.phase === "racing" ||
          t.phase === "countdown" ||
          t.phase === "finished") &&
          this.setDrawerOpen(!1),
        t.phase !== "finished" && (this.lastFinishRenderKey = "")),
      t.mode !== this.lastMode)
    ) {
      this.lastMode = t.mode;
      for (const [n, s] of this.modeButtons)
        s.classList.toggle("is-active", n === t.mode);
      this.primaryStartBtn.textContent = jv(t.mode);
    }
    if (t.weather !== this.lastWeather) {
      this.lastWeather = t.weather;
      for (const [n, s] of this.menuWeatherButtons)
        s.classList.toggle("is-active", n === t.weather);
      for (const [n, s] of this.pauseWeatherButtons)
        s.classList.toggle("is-active", n === t.weather);
    }
    if (t.selectedTrackId && t.selectedTrackId !== this.lastSelectedTrack) {
      this.lastSelectedTrack = t.selectedTrackId;
      for (const [_tk, _el] of this.trackCards)
        _el.classList.toggle("is-selected", _tk === t.selectedTrackId);
    }
    if (t.selectedTeamId !== this.lastSelectedTeam) {
      this.lastSelectedTeam = t.selectedTeamId;
      for (const [n, s] of this.teamChips)
        s.classList.toggle("is-selected", n === t.selectedTeamId);
    }
    const e = t.personalBest !== null ? ri(t.personalBest) : "";
    if (
      (e !== this.lastPbText &&
        ((this.lastPbText = e),
        this.pbBadgeEl.classList.toggle("is-hidden", e === ""),
        e !== "" && (this.pbTimeEl.textContent = e)),
      t.cameraMode !== this.lastCamera &&
        ((this.lastCamera = t.cameraMode),
        (this.camCodeEl.textContent = Jv(t.cameraMode))),
      t.muted !== this.lastMuted &&
        ((this.lastMuted = t.muted),
        this.muteBtnEl.classList.toggle("is-muted", t.muted),
        this.settings.muted !== t.muted &&
          ((this.settings = { ...this.settings, muted: t.muted }),
          this.syncSettingsDom())),
      t.phase === "countdown")
    ) {
      const n = `${t.countdownLights}-${t.countdownGreen}`;
      if (n !== this.lastCountdownKey) {
        this.lastCountdownKey = n;
        for (let s = 0; s < this.gantryPods.length; s++) {
          const r = this.gantryPods[s];
          (r.classList.toggle("is-green", t.countdownGreen),
            r.classList.toggle(
              "is-red",
              !t.countdownGreen && s < t.countdownLights,
            ));
        }
        (this.countdownTextEl.classList.toggle("is-go", t.countdownGreen),
          (this.countdownTextEl.textContent = t.countdownGreen
            ? "LIGHTS OUT — GO!"
            : t.countdownLights > 0
              ? ""
              : "GET READY"));
      }
    }
    if (
      t.phase === "racing" ||
      t.phase === "countdown" ||
      t.phase === "paused"
    ) {
      const n =
        t.mode === "race"
          ? `P-${t.position}-/${t.totalCars}`
          : t.mode === "timetrial"
            ? "TT--"
            : "PR--";
      n !== this.lastPosText &&
        ((this.lastPosText = n),
        t.mode === "race"
          ? ((this.posPrefixEl.textContent = "P"),
            (this.posNumEl.textContent = String(t.position)),
            (this.posTotalEl.textContent = `/${t.totalCars}`))
          : ((this.posPrefixEl.textContent = ""),
            (this.posNumEl.textContent = t.mode === "timetrial" ? "TT" : "FP"),
            (this.posTotalEl.textContent = "")));
      const s = t.mode === "race" ? `${t.lap}/${t.totalLaps}` : `${t.lap}`;
      s !== this.lastLapText &&
        ((this.lastLapText = s),
        (this.lapValEl.textContent = s),
        (this.pauseMetaEl.textContent = `LAP ${s}`));
      const r = ri(t.currentLapTime);
      r !== this.lastTimerText &&
        ((this.lastTimerText = r), (this.timerEl.textContent = r));
      const o = t.deltaSeconds === null ? "none" : $v(t.deltaSeconds);
      if (o !== this.lastDeltaKey)
        if (((this.lastDeltaKey = o), t.deltaSeconds === null))
          this.deltaEl.className = "hud-delta tabular is-hidden";
        else {
          const x = t.deltaSeconds <= 0;
          ((this.deltaEl.className = `hud-delta tabular ${x ? "is-fast" : "is-slow"}`),
            (this.deltaEl.textContent = o));
        }
      (t.sector !== this.lastSector &&
        ((this.lastSector = t.sector),
        (this.sectorChipEl.textContent = `S${t.sector}`)),
        t.cornerName !== this.lastCornerName &&
          ((this.lastCornerName = t.cornerName),
          t.cornerName &&
            ((this.cornerBadgeEl.textContent = t.cornerName),
            this.cornerBadgeEl.classList.add("is-visible"),
            this.cornerTimer !== null && window.clearTimeout(this.cornerTimer),
            (this.cornerTimer = window.setTimeout(() => {
              (this.cornerBadgeEl.classList.remove("is-visible"),
                (this.cornerTimer = null));
            }, 2600)))));
      const _isMph = this.settings.units === "mph",
        a = Math.max(
          0,
          Math.round(_isMph ? t.speedKmh * 0.621371 : t.speedKmh),
        );
      a !== this.lastSpeed &&
        ((this.lastSpeed = a), (this.speedValEl.textContent = String(a)));
      const _uTxt = _isMph ? "MPH" : "KM/H";
      this.speedUnitEl &&
        this.speedUnitEl.textContent !== _uTxt &&
        (this.speedUnitEl.textContent = _uTxt);
      if (this.thrBarEl) {
        this.thrBarEl.style.transform = `scaleX(${(t.throttle || 0).toFixed(2)})`;
        this.brkBarEl.style.transform = `scaleX(${(t.brake || 0).toFixed(2)})`;
        const _ep = Math.round((t.ers ?? 1) * 100);
        this.ersBarEl.style.transform = `scaleX(${(t.ers ?? 1).toFixed(2)})`;
        _ep !== this._lastErsPct &&
          ((this._lastErsPct = _ep), (this.ersPctEl.textContent = `${_ep}%`));
        this.towPillEl.classList.toggle("is-active", !!t.inSlipstream);
        if (this.gDotEl) {
          const _gx = Math.max(-8, Math.min(8, (t.latG || 0) * 8)),
            _gy = Math.max(-8, Math.min(8, (t.lonG || 0) * 8)),
            _gk = `${_gx.toFixed(1)},${_gy.toFixed(1)}`;
          _gk !== this._lastGKey &&
            ((this._lastGKey = _gk),
            (this.gDotEl.style.transform = `translate3d(${_gx.toFixed(1)}px,${_gy.toFixed(1)}px,0)`));
        }
        const _tw = Math.max(0, Math.round((1 - (t.tireWear || 0)) * 100)),
          _tc = this.settings.tireCompound || "soft",
          _tk = `${_tc}-${_tw}`;
        if (_tk !== this._lastTireKey) {
          this._lastTireKey = _tk;
          const _tCol =
            _tc === "soft"
              ? "#ef4444"
              : _tc === "medium"
                ? "#facc15"
                : _tc === "hard"
                  ? "#f8fafc"
                  : "#38bdf8";
          this.tireDotEl.style.backgroundColor = _tCol;
          this.tireTxtEl.textContent = `${_tc[0].toUpperCase()} ${_tw}%`;
        }
      }
      if (this.secBadges && t.sectorStatus) {
        for (let _si = 0; _si < 3; _si++) {
          const _st = t.sectorStatus[_si],
            _act = t.sector === _si + 1,
            _cl =
              "hud-sec-badge" +
              (_st === 3
                ? " is-purple"
                : _st === 2
                  ? " is-green"
                  : _st === 1
                    ? " is-yellow"
                    : _act
                      ? " is-active"
                      : "");
          this.secBadges[_si].className !== _cl &&
            (this.secBadges[_si].className = _cl);
        }
      }
      if (this.fpsPillEl) {
        const _sf = !!this.settings.showFps;
        this.fpsPillEl.classList.toggle("is-hidden", !_sf);
        if (_sf) {
          const _ft = `${t.fps} FPS · ${(1000 / Math.max(1, t.fps)).toFixed(1)}ms`;
          _ft !== this._lastFpsTxt &&
            ((this._lastFpsTxt = _ft), (this.fpsPillEl.textContent = _ft));
        }
      }
      const l = t.gear < 0 ? "R" : t.gear === 0 ? "N" : String(t.gear),
        c = t.maxRpm > 0 ? Math.max(0, Math.min(1, t.rpm / t.maxRpm)) : 0,
        h = c >= 0.93 && t.gear >= 1 && t.gear < 8;
      (l !== this.lastGearText &&
        ((this.lastGearText = l), (this.gearBoxEl.textContent = l)),
        h !== this.lastGearShift &&
          ((this.lastGearShift = h),
          this.gearBoxEl.classList.toggle("is-shift", h)));
      const u = 0.42,
        d = Math.max(0, Math.min(1, (c - u) / (0.98 - u))),
        p = Math.round(d * kc),
        g = c >= 0.95 && t.gear >= 1;
      if (p !== this.lastRpmCount || g !== this.lastRpmFlash) {
        ((this.lastRpmCount = p), (this.lastRpmFlash = g));
        for (let x = 0; x < this.rpmLeds.length; x++) {
          const M = this.rpmLeds[x];
          (M.classList.toggle("is-on", x < p),
            M.classList.toggle("is-flash", g && x >= 10));
        }
      }
      const v = t.drsActive ? "active" : t.drsAvailable ? "avail" : "off";
      v !== this.lastDrsKey &&
        ((this.lastDrsKey = v),
        this.drsPillEl.classList.toggle("is-active", t.drsActive),
        this.drsPillEl.classList.toggle(
          "is-available",
          !t.drsActive && t.drsAvailable,
        ));
      let m = "",
        f = "";
      (t.wrongWay
        ? ((m = "wrong"), (f = "◀ WRONG WAY ▶"))
        : t.offTrack &&
          ((m = t.surface === "gravel" ? "gravel" : "off"),
          (f =
            t.surface === "gravel"
              ? "GRAVEL TRAP"
              : t.surface === "grass"
                ? "OFF TRACK · GRASS"
                : "OFF TRACK")),
        m !== this.lastWarningKey &&
          ((this.lastWarningKey = m),
          (this.warningBadgeEl.className = "hud-warning-badge"),
          m === "wrong"
            ? ((this.warningBadgeEl.textContent = f),
              this.warningBadgeEl.classList.add("is-visible", "is-wrong-way"))
            : m !== "" &&
              ((this.warningBadgeEl.textContent = f),
              this.warningBadgeEl.classList.add("is-visible", "is-off-track"))),
        this.updateMinimapDots(t.standings));
    }
    t.phase === "finished" && this.renderFinishPanel(t);
  }
  rebuildMinimap(e, td) {
    if (!this.minimapTrackGroup) return;
    while (this.minimapTrackGroup.firstChild)
      this.minimapTrackGroup.removeChild(this.minimapTrackGroup.firstChild);
    const ft = Qv(e);
    if (ft) {
      const Kt = document.createElementNS(si, "path");
      (Kt.setAttribute("d", ft),
        Kt.setAttribute("class", "minimap-track-casing"));
      const $t = document.createElementNS(si, "path");
      ($t.setAttribute("d", ft),
        $t.setAttribute("class", "minimap-track-line"),
        this.minimapTrackGroup.append(Kt, $t));
      const _isMon =
        td?.id === "monaco" ||
        (!td && this.eyebrowTxtEl?.textContent?.includes("MONACO"));
      if (_isMon && e.length > 20) {
        const _mkSeg = (u0, u1, col) => {
          const i0 = Math.max(0, Math.floor(u0 * e.length)),
            i1 = Math.min(e.length - 1, Math.ceil(u1 * e.length));
          let d = "";
          for (let k = i0; k <= i1; k++) {
            const p = e[k];
            d += (k === i0 ? "M" : "L") + p.x.toFixed(2) + "," + p.z.toFixed(2);
          }
          const sp = document.createElementNS(si, "path");
          sp.setAttribute("d", d);
          sp.setAttribute("fill", "none");
          sp.setAttribute("stroke", col);
          sp.setAttribute("stroke-width", "3.4");
          sp.setAttribute("stroke-linecap", "round");
          this.minimapTrackGroup.appendChild(sp);
        };
        _mkSeg(0.007, 0.06, "#22e07a");
        _mkSeg(0.485, 0.605, "#38bdf8");
      }
      if (e.length > 1) {
        const xe = e[0],
          ze = e[1],
          Ue = ze.x - xe.x,
          Tt = ze.z - xe.z,
          se = Math.hypot(Ue, Tt) || 1,
          Me = -Tt / se,
          ce = Ue / se,
          ge = document.createElementNS(si, "line");
        (ge.setAttribute("x1", (xe.x - Me * 4.5).toFixed(2)),
          ge.setAttribute("y1", (xe.z - ce * 4.5).toFixed(2)),
          ge.setAttribute("x2", (xe.x + Me * 4.5).toFixed(2)),
          ge.setAttribute("y2", (xe.z + ce * 4.5).toFixed(2)),
          ge.setAttribute("stroke", "#ffffff"),
          ge.setAttribute("stroke-width", "2.2"),
          ge.setAttribute("class", "minimap-sf-tick"),
          this.minimapTrackGroup.appendChild(ge));
      }
    }
  }
  setTrackMeta(td, pts) {
    if (this.eyebrowTxtEl) this.eyebrowTxtEl.textContent = td.eyebrow;
    if (this.subEl)
      this.subEl.textContent = `${td.name} · ${td.id === "bathurst" ? "AUSTRALIA" : td.id === "monaco" ? "MONACO" : "BELGIUM"}`;
    if (this.eyebrowBarEl) {
      const _isAus = td.id === "bathurst",
        _isMon = td.id === "monaco";
      this.eyebrowBarEl.className = _isAus
        ? "hud-aus-bar"
        : _isMon
          ? "hud-mon-bar"
          : "hud-belgian-bar";
      this.eyebrowBarEl.innerHTML = _isAus
        ? '<svg viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="60" height="30" fill="#012169"/><g clip-path="url(#ausC)"><defs><clipPath id="ausC"><rect width="30" height="15"/></clipPath></defs><path d="M0,0 L30,15 M30,0 L0,15" stroke="#fff" stroke-width="3"/><path d="M0,0 L30,15 M30,0 L0,15" stroke="#c8102e" stroke-width="1.6"/><path d="M15,0 V15 M0,7.5 H30" stroke="#fff" stroke-width="5"/><path d="M15,0 V15 M0,7.5 H30" stroke="#c8102e" stroke-width="3"/></g><polygon points="15.00,18.30 15.82,20.79 18.28,19.88 16.85,22.08 19.09,23.43 16.49,23.68 16.82,26.28 15.00,24.40 13.18,26.28 13.51,23.68 10.91,23.43 13.15,22.08 11.72,19.88 14.18,20.79" fill="#fff"/><polygon points="45.00,22.90 45.41,24.14 46.64,23.69 45.93,24.79 47.05,25.47 45.74,25.59 45.91,26.89 45.00,25.95 44.09,26.89 44.26,25.59 42.95,25.47 44.07,24.79 43.36,23.69 44.59,24.14" fill="#fff"/><polygon points="37.50,11.00 37.91,12.24 39.14,11.79 38.43,12.89 39.55,13.57 38.24,13.69 38.41,14.99 37.50,14.05 36.59,14.99 36.76,13.69 35.45,13.57 36.57,12.89 35.86,11.79 37.09,12.24" fill="#fff"/><polygon points="45.00,2.90 45.41,4.14 46.64,3.69 45.93,4.79 47.05,5.47 45.74,5.59 45.91,6.89 45.00,5.95 44.09,6.89 44.26,5.59 42.95,5.47 44.07,4.79 43.36,3.69 44.59,4.14" fill="#fff"/><polygon points="51.70,9.10 52.11,10.34 53.34,9.89 52.63,10.99 53.75,11.67 52.44,11.79 52.61,13.09 51.70,12.15 50.79,13.09 50.96,11.79 49.65,11.67 50.77,10.99 50.06,9.89 51.29,10.34" fill="#fff"/><polygon points="48.00,15.00 48.32,15.81 49.19,15.86 48.52,16.42 48.73,17.26 48.00,16.80 47.27,17.26 47.48,16.42 46.81,15.86 47.68,15.81" fill="#fff"/></svg>'
        : _isMon
          ? '<svg viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="60" height="15" y="0" fill="#ce1126"/><rect width="60" height="15" y="15" fill="#ffffff"/></svg>'
          : '<svg viewBox="0 0 60 30" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="20" height="30" x="0" fill="#171a20"/><rect width="20" height="30" x="20" fill="#f2c12e"/><rect width="20" height="30" x="40" fill="#e03a2e"/></svg>';
    }
    this.rebuildMinimap(pts, td);
  }
  updateSettings(t) {
    ((this.settings = { ...t }), this.syncSettingsDom());
  }
  showToast(t) {
    ((this.toastEl.textContent = t),
      this.toastEl.classList.add("is-visible"),
      this.toastTimer !== null && window.clearTimeout(this.toastTimer),
      (this.toastTimer = window.setTimeout(() => {
        (this.toastEl.classList.remove("is-visible"), (this.toastTimer = null));
      }, 2400)));
  }
  dispose() {
    (this.toastTimer !== null &&
      (window.clearTimeout(this.toastTimer), (this.toastTimer = null)),
      this.cornerTimer !== null &&
        (window.clearTimeout(this.cornerTimer), (this.cornerTimer = null)),
      this.rootEl.remove());
  }
}
