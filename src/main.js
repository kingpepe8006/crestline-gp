// Start-up
function qc() {
  const i = document.getElementById("game-canvas"),
    t = document.getElementById("hud-root"),
    e = document.getElementById("controls-root");
  if (!i || !t || !e)
    throw new Error(
      "Missing required DOM mount elements (#game-canvas, #hud-root, #controls-root)",
    );
  const n = (r) => r.preventDefault();
  (i.addEventListener("contextmenu", n),
    i.addEventListener("touchmove", n, { passive: !1 }),
    document.addEventListener("contextmenu", (r) => {
      (r.target === i || e.contains(r.target)) && r.preventDefault();
    }));
  const s = new v_(i, t, e);
  (s.start(),
    window.addEventListener("beforeunload", () => {
      s.dispose();
    }));
}
document.readyState === "loading"
  ? document.addEventListener("DOMContentLoaded", qc, { once: !0 })
  : qc();
