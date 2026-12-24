// tracks/monaco/monaco-textures.js
function _mkRadialGlowTex(innerCol, midCol, anamorphic = !1) {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const x = c.getContext("2d");
  const g = x.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, innerCol);
  g.addColorStop(0.32, midCol);
  g.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  if (anamorphic) {
    const g2 = x.createLinearGradient(0, 64, 128, 64);
    g2.addColorStop(0, "rgba(0,0,0,0)");
    g2.addColorStop(0.5, "rgba(255,235,190,0.45)");
    g2.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g2;
    x.fillRect(0, 58, 128, 12);
  }
  const t = new Ye(c);
  t.colorSpace = Oe;
  return t;
}
function _mkLedPanelTex() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const x = c.getContext("2d");
  x.fillStyle = "#111";
  x.fillRect(0, 0, 64, 64);
  x.fillStyle = "#fff";
  for (let r = 4; r < 60; r += 8)
    for (let k = 4; k < 60; k += 8) {
      x.beginPath();
      x.arc(k + 2, r + 2, 2.4, 0, Math.PI * 2);
      x.fill();
    }
  const t = new Ye(c);
  t.colorSpace = Oe;
  return t;
} /**
 * Monaco 3D Assets Pack — Mali-G57 MC2 Optimized Builder Module
 * Converts all 26 Monaco 3D assets into a self-contained factory:
 *   _createMonacoAssetPack(T, mergeStaticGroup, sharedTextures)
 *
 * Target: Three.js r172 (works with both full THREE and minified index-DrbzlVTi.js symbols).
 * - MeshStandardMaterial only (zero MeshPhysicalMaterial)
 * - castShadow = false on every static mesh
 * - CapsuleGeometry replaced with LatheGeometry capsule helper
 * - DodecahedronGeometry guarded with faceted SphereGeometry fallback
 * - mergeStaticGroup(group, keepSet) applied to every heavy landmark/asset
 * - placeOnGround(obj, groundFn, x, z, sinkM = 2.0) with -4m hillside skirts
 */
