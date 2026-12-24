// Joins the files in src/ (in this order) into the game bundle. Run: node build.js
// All files share one scope, so there are no import/export lines.
const fs = require("fs");
const path = require("path");
const FILES = [
  "vendor/three.js",
  "renderer/gpu-helpers.js",
  "tracks/spa/spa-layout.js",
  "tracks/bathurst/bathurst-layout.js",
  "tracks/monaco/monaco-layout.js",
  "tracks/track-list.js",
  "tracks/common/spline.js",
  "tracks/common/road-mesh.js",
  "tracks/common/track-textures.js",
  "renderer/cloud-puddle.js",
  "tracks/common/build-track.js",
  "renderer/sky-presets.js",
  "tracks/common/scenery-kit.js",
  "renderer/sky-and-rain.js",
  "tracks/monaco/monaco-textures.js",
  "tracks/monaco/monaco-scenery.js",
  "tracks/environment.js",
  "cars/teams-and-car-textures.js",
  "cars/car-model.js",
  "input/controls.js",
  "ui/hud.js",
  "audio/audio-manager.js",
  "physics/car-physics.js",
  "settings/settings-store.js",
  "renderer/cleanup-and-env.js",
  "game/game.js",
  "main.js",
];
const out = FILES.map((f) => fs.readFileSync(path.join(__dirname, "src", f), "utf8")).join("\n");
fs.writeFileSync(path.join(__dirname, "www/assets/index-DrbzlVTi.js"), out);
console.log("Built www/assets/index-DrbzlVTi.js from " + FILES.length + " files");
