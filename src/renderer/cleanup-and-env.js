// Disposing 3D objects, environment map
function m_(i, tid = "spa") {
  try {
    const k = (_TRK[tid] || _TRK.spa).pbKey;
    localStorage.setItem(k, i.toFixed(3));
  } catch {}
}
function _disposeCarTree(root) {
  if (!root) return;
  const cached = new Set(_carTexCache.values());
  typeof Wo < "u" && Wo && cached.add(Wo);
  typeof Xo < "u" && Xo && cached.add(Xo);
  typeof Yo < "u" && Yo && cached.add(Yo);
  typeof qo < "u" && qo && cached.add(qo);
  const sm = new Set(),
    st = new Set();
  root.traverse((o) => {
    o.geometry && o.geometry.dispose();
    if (o.material) {
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of ms) {
        if (sm.has(m)) continue;
        sm.add(m);
        for (const k of [
          "map",
          "normalMap",
          "roughnessMap",
          "metalnessMap",
          "alphaMap",
          "emissiveMap",
        ]) {
          const tx = m[k];
          tx &&
            tx.isTexture &&
            !cached.has(tx) &&
            !st.has(tx) &&
            (st.add(tx), tx.dispose());
        }
        m.dispose();
      }
    }
  });
}
function _disposeTree(root) {
  if (!root) return;
  const sg = new Set(),
    sm = new Set(),
    st = new Set();
  _cloudNoiseTex && st.add(_cloudNoiseTex);
  root.traverse((o) => {
    o.isInstancedMesh && typeof o.dispose == "function" && o.dispose();
    if (o.geometry && !sg.has(o.geometry)) {
      sg.add(o.geometry);
      o.geometry.dispose();
    }
    if (o.material) {
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of ms) {
        if (sm.has(m)) continue;
        sm.add(m);
        for (const k of [
          "map",
          "normalMap",
          "roughnessMap",
          "metalnessMap",
          "alphaMap",
          "emissiveMap",
          "bumpMap",
          "aoMap",
        ]) {
          const tx = m[k];
          tx && tx.isTexture && !st.has(tx) && (st.add(tx), tx.dispose());
        }
        m.dispose();
      }
    }
  });
}
function g_(i) {
  return i === "kerb"
    ? "kerb"
    : i === "gravel"
      ? "gravel"
      : i === "grass"
        ? "grass"
        : "track";
}
function _buildSkyEnv(renderer, weatherKey, tid = "spa") {
  try {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 64;
    const x = c.getContext("2d"),
      b = _getBo(tid, weatherKey);
    const grd = x.createLinearGradient(0, 0, 0, 64);
    grd.addColorStop(0, "#" + b.zenith.getHexString());
    grd.addColorStop(0.42, "#" + b.midSky.getHexString());
    grd.addColorStop(0.52, "#" + b.horizon.getHexString());
    grd.addColorStop(0.62, "#" + b.hemiGround.getHexString());
    grd.addColorStop(1, "#161b18");
    x.fillStyle = grd;
    x.fillRect(0, 0, 128, 64);
    x.fillStyle = "#" + b.sunGlow.getHexString();
    x.globalAlpha = 0.85;
    x.beginPath();
    x.arc(
      weatherKey === "golden" ? 28 : 92,
      weatherKey === "golden" ? 26 : 16,
      9,
      0,
      Math.PI * 2,
    );
    x.fill();
    const tex = new Ye(c);
    tex.mapping = ha;
    tex.colorSpace = Oe;
    tex.needsUpdate = !0;
    return { texture: tex, dispose: () => tex.dispose() };
  } catch {
    return null;
  }
}
