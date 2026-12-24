// Monaco buildings, harbour, tunnel furniture
/**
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
function _createMonacoAssetPack(T, mergeStaticGroup, sharedTextures) {
  "use strict";
  sharedTextures = sharedTextures || {};

  const SRGB = T.SRGBColorSpace || "srgb";
  const REPEAT = T.RepeatWrapping || 1000;
  const DOUBLE_SIDE = T.DoubleSide !== undefined ? T.DoubleSide : 2;
  const ADDITIVE = T.AdditiveBlending !== undefined ? T.AdditiveBlending : 2;

  const lerp = (a, b, t) => a + (b - a) * t;

  // Warm Riviera limestone & plaster tints
  const RIVIERA_TINTS = [0xf2e5cf, 0xe8c9a8, 0xd9b69c, 0xede7dc, 0xcfa588];

  // Animation & runtime handles exposed for optional scene updates
  const animHandles = {
    ledGlowMats: [],
    warmInteriorMats: [],
    windowGlowMats: [],
    underwaterGlowObjects: [],
    tunnelLedMats: [],
    harborSwellObjects: [],
    animatedFlags: [],
    animatedPalms: [],
    fountainRings: [],
    startPodMats: [],
    pitExitLightMats: [],
    digitalBoardMats: [],
    pitShutters: [],
    haloSprites: [],
    swayUniforms: [],
    flagMatrixUniforms: { uTime: { value: 0 }, uMode: { value: 0 } },
    beaconBulbMats: [],
  };

  const createdTextures = [];
  const createdMaterials = [];

  function trackTex(tex) {
    createdTextures.push(tex);
    return tex;
  }

  function trackMat(mat) {
    createdMaterials.push(mat);
    return mat;
  }

  // Headless-safe CanvasTexture helper
  function makeNoopCtx() {
    const grad = { addColorStop() {} };
    return {
      fillStyle: "#000",
      strokeStyle: "#000",
      lineWidth: 1,
      font: "",
      textAlign: "center",
      textBaseline: "middle",
      fillRect() {},
      strokeRect() {},
      clearRect() {},
      beginPath() {},
      closePath() {},
      moveTo() {},
      lineTo() {},
      arc() {},
      ellipse() {},
      quadraticCurveTo() {},
      fill() {},
      stroke() {},
      fillText() {},
      save() {},
      restore() {},
      translate() {},
      rotate() {},
      createLinearGradient() {
        return grad;
      },
      createRadialGradient() {
        return grad;
      },
    };
  }

  function makeTex(w, h, drawFn, rx = 1, ry = 1, isSRGB = true) {
    let canvas;
    if (typeof document !== "undefined" && document.createElement) {
      canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      drawFn(canvas.getContext("2d"), w, h);
    } else {
      canvas = { width: w, height: h };
      drawFn(makeNoopCtx(), w, h);
    }
    const tex = new T.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = REPEAT;
    if (tex.repeat && tex.repeat.set) tex.repeat.set(rx, ry);
    if (isSRGB) tex.colorSpace = SRGB;
    return trackTex(tex);
  }

  // =========================================================================
  // GEOMETRY & MALI-G57 MC2 OPTIMIZATION HELPERS
  // =========================================================================

  /**
   * CapsuleGeometry replacement using LatheGeometry (safe on tree-shaken r172).
   */
  function makeCapsuleGeometry(
    radius,
    length,
    capSubdivs = 6,
    radialSegs = 10,
  ) {
    const halfLen = length * 0.5;
    const pts = [];
    for (let i = 0; i <= capSubdivs; i++) {
      const a = -Math.PI * 0.5 + (i / capSubdivs) * (Math.PI * 0.5);
      pts.push(
        new T.Vector2(
          Math.max(0.0001, Math.cos(a) * radius),
          -halfLen + Math.sin(a) * radius,
        ),
      );
    }
    for (let i = 0; i <= capSubdivs; i++) {
      const a = (i / capSubdivs) * (Math.PI * 0.5);
      pts.push(
        new T.Vector2(
          Math.max(0.0001, Math.cos(a) * radius),
          halfLen + Math.sin(a) * radius,
        ),
      );
    }
    return new T.LatheGeometry(pts, radialSegs);
  }

  /**
   * DodecahedronGeometry with faceted SphereGeometry fallback if tree-shaken.
   */
  function makeDodecahedronGeometry(radius, detail = 0) {
    if (T.DodecahedronGeometry) {
      return new T.DodecahedronGeometry(radius, detail);
    }
    const segW = detail > 0 ? 7 : 5;
    const segH = detail > 0 ? 5 : 4;
    return new T.SphereGeometry(radius, segW, segH);
  }

  /**
   * World-scale box-projected UVs to eliminate stretched textures & blank slabs.
   */
  function applyBoxProjectedUVs(geo, scale = 0.12) {
    const pos = geo.attributes.position;
    const nrm = geo.attributes.normal;
    if (!pos || !nrm) return geo;
    const count = pos.count;
    const uvs = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i),
        z = pos.getZ(i);
      const nx = Math.abs(nrm.getX(i)),
        ny = Math.abs(nrm.getY(i)),
        nz = Math.abs(nrm.getZ(i));
      if (nx >= ny && nx >= nz) {
        uvs[i * 2] = z * scale;
        uvs[i * 2 + 1] = y * scale;
      } else if (ny >= nx && ny >= nz) {
        uvs[i * 2] = x * scale;
        uvs[i * 2 + 1] = z * scale;
      } else {
        uvs[i * 2] = x * scale;
        uvs[i * 2 + 1] = y * scale;
      }
    }
    geo.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
    return geo;
  }

  function makeBox(w, h, d, uvScale = 0) {
    const geo = new T.BoxGeometry(w, h, d);
    if (uvScale > 0) applyBoxProjectedUVs(geo, uvScale);
    return geo;
  }

  function enforceMaliDefaults(root) {
    root.traverse((o) => {
      if (o.isMesh || o.isInstancedMesh) {
        o.castShadow = false;
        const mat = o.material;
        o.receiveShadow = !(
          mat &&
          (mat.transparent || mat.blending === ADDITIVE)
        );
      }
    });
    return root;
  }

  function finalizeAsset(grp, keepSet) {
    if (typeof mergeStaticGroup === "function") {
      mergeStaticGroup(grp, keepSet || new Set());
    }
    return enforceMaliDefaults(grp);
  }

  /**
   * placeOnGround(obj, groundFn, x, z, sinkM = 2.0)
   * Queries terrain/road elevation directly beneath (x, z) and the footprint corners (minY),
   * computes Box3().setFromObject(obj), and translates obj.position.y += (groundY - sinkM) - box.min.y.
   */
  function placeOnGround(obj, groundFn, x, z, sinkM = 2.0) {
    obj.position.set(x, 0, z);
    obj.updateMatrixWorld(true);
    const box = new T.Box3().setFromObject(obj);
    if (typeof groundFn === "function") {
      const sample = (px, pz) => {
        const v = groundFn(px, pz);
        return Number.isFinite(v) ? v : 0;
      };
      let groundY = sample(x, z);
      if (Number.isFinite(box.min.x) && Number.isFinite(box.max.x)) {
        const corners = [
          [box.min.x, box.min.z],
          [box.max.x, box.min.z],
          [box.min.x, box.max.z],
          [box.max.x, box.max.z],
        ];
        for (const [cx, cz] of corners) {
          const cy = sample(cx, cz);
          if (cy < groundY) groundY = cy;
        }
      }
      if (Number.isFinite(box.min.y)) {
        obj.position.y += groundY - sinkM - box.min.y;
      } else {
        obj.position.y = groundY - sinkM;
      }
    } else if (Number.isFinite(box.min.y)) {
      obj.position.y += -sinkM - box.min.y;
    }
    obj.updateMatrixWorld(true);
    return obj;
  }

  // =========================================================================
  // SHARED PROCEDURAL TEXTURES
  // =========================================================================
  const texLimestone = makeTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#efe5d0";
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 32) {
        const off = ((y / 32) | 0) % 2 === 0 ? 0 : 32;
        for (let x = -32; x < w + 32; x += 64) {
          const v = (Math.random() - 0.5) * 14;
          ctx.fillStyle = `rgb(${238 + v},${228 + v},${206 + v})`;
          ctx.fillRect(x + off + 1, y + 1, 62, 30);
        }
        ctx.fillStyle = "rgba(130,115,92,0.25)";
        ctx.fillRect(0, y, w, 2);
      }
      const ao = ctx.createLinearGradient(0, h * 0.78, 0, h);
      ao.addColorStop(0, "rgba(30,26,22,0)");
      ao.addColorStop(1, "rgba(30,26,22,0.26)");
      ctx.fillStyle = ao;
      ctx.fillRect(0, h * 0.78, w, h * 0.22);
    },
    2,
    2,
  );

  const texBeauxArtsWin = makeTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#efe5d0";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(155,138,112,0.35)";
      for (let y = 0; y < h; y += 64) ctx.fillRect(0, y, w, 4);
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 2; col++) {
          const cx = col * 128 + 64,
            by = row * 128 + 106;
          ctx.fillStyle = "#d4c4a6";
          ctx.beginPath();
          ctx.arc(cx, by - 46, 32, Math.PI, 0);
          ctx.lineTo(cx + 32, by);
          ctx.lineTo(cx - 32, by);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "#1b2b3d";
          ctx.beginPath();
          ctx.arc(cx, by - 44, 24, Math.PI, 0);
          ctx.lineTo(cx + 24, by - 4);
          ctx.lineTo(cx - 24, by - 4);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "#efe5d0";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx, by - 68);
          ctx.lineTo(cx, by - 4);
          ctx.moveTo(cx - 24, by - 36);
          ctx.lineTo(cx + 24, by - 36);
          ctx.stroke();
        }
      }
    },
    3,
    2,
  );

  const texWindowGlow = makeTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, w, h);
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 2; col++) {
          const cx = col * 128 + 64,
            by = row * 128 + 106;
          ctx.fillStyle = (row + col) % 2 === 0 ? "#ffd285" : "#ffb85c";
          ctx.beginPath();
          ctx.arc(cx, by - 44, 22, Math.PI, 0);
          ctx.lineTo(cx + 22, by - 6);
          ctx.lineTo(cx - 22, by - 6);
          ctx.closePath();
          ctx.fill();
        }
      }
    },
    3,
    2,
  );

  const texTerracotta = makeTex(
    128,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = "#a85334";
      ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 16) {
        ctx.fillStyle = "rgba(240,140,95,0.25)";
        ctx.fillRect(x, 0, 7, h);
        ctx.fillStyle = "rgba(60,22,10,0.35)";
        ctx.fillRect(x + 12, 0, 4, h);
      }
      for (let y = 0; y < h; y += 24) {
        ctx.fillStyle = "rgba(55,20,10,0.22)";
        ctx.fillRect(0, y, w, 2);
      }
    },
    4,
    2,
  );

  const texTeak = makeTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#9c7246";
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 16) {
        const tone = (Math.random() - 0.5) * 16;
        ctx.fillStyle = `rgb(${156 + tone},${114 + tone * 0.75},${70 + tone * 0.45})`;
        ctx.fillRect(0, y, w, 14);
        ctx.fillStyle = "#241910";
        ctx.fillRect(0, y + 14, w, 2);
      }
    },
    3,
    8,
  );

  const texHullSeam = makeTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#f2f5f8";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(180,192,208,0.16)";
      ctx.lineWidth = 1;
      for (let y = 0; y < h; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      for (let x = 0; x < w; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
    },
    6,
    2,
  );

  const texGlassRibbon = makeTex(
    512,
    64,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#06101c");
      g.addColorStop(0.45, "#132d48");
      g.addColorStop(0.55, "#0b1b2d");
      g.addColorStop(1, "#040b14");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 48) {
        ctx.fillStyle = "rgba(200,225,255,0.08)";
        ctx.fillRect(x, 0, 3, h);
      }
    },
    3,
    1,
  );

  const texHelipad = makeTex(256, 256, (ctx) => {
    ctx.fillStyle = "#252c36";
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(128, 128, 108, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#f2c12e";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(128, 128, 78, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#f8fafc";
    ctx.font = "800 108px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("H", 128, 132);
  });

  const texSlateMansard = makeTex(
    128,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = "#38424f";
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 16) {
        const off = ((y / 16) | 0) % 2 === 0 ? 0 : 12;
        for (let x = -12; x < w + 12; x += 24) {
          const d = (Math.random() - 0.5) * 14;
          ctx.fillStyle = `rgb(${54 + d},${64 + d},${78 + d})`;
          ctx.fillRect(x + off, y, 22, 14);
        }
      }
    },
    6,
    2,
  );

  const texAwningStripe = makeTex(
    128,
    64,
    (ctx, w, h) => {
      for (let x = 0; x < w; x += 32) {
        ctx.fillStyle = ((x / 32) | 0) % 2 === 0 ? "#194a38" : "#f2ead8";
        ctx.fillRect(x, 0, 32, h);
      }
    },
    4,
    1,
  );

  const texShopfront = makeTex(
    256,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = "#182028";
      ctx.fillRect(0, 0, w, h);
      for (let x = 16; x < w; x += 80) {
        ctx.fillStyle = "#ffd592";
        ctx.fillRect(x, 28, 60, 82);
        ctx.fillStyle = "#2d3748";
        ctx.fillRect(x + 12, 8, 36, 12);
      }
    },
    2,
    1,
  );

  const texRoseWindow = makeTex(256, 256, (ctx) => {
    const cx = 128,
      cy = 128;
    ctx.fillStyle = "#1b1d24";
    ctx.fillRect(0, 0, 256, 256);
    const colors = ["#e63946", "#3a86ff", "#ffbe0b", "#fb5607", "#4cc9f0"];
    for (let i = 0; i < 12; i++) {
      const a0 = (i / 12) * Math.PI * 2,
        a1 = ((i + 1) / 12) * Math.PI * 2;
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, 108, a0, a1);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#1e2026";
      ctx.lineWidth = 6;
      ctx.stroke();
    }
    ctx.fillStyle = "#ffdf7e";
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#22242a";
    ctx.lineWidth = 8;
    ctx.stroke();
  });

  const texMasonryStone = makeTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#c8bca6";
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 32) {
        const off = ((y / 32) | 0) % 2 === 0 ? 0 : 24;
        for (let x = -24; x < w + 24; x += 48) {
          const v = (Math.random() - 0.5) * 28;
          ctx.fillStyle = `rgb(${194 + v},${182 + v},${160 + v})`;
          ctx.fillRect(x + off + 1, y + 1, 46, 30);
        }
        ctx.fillStyle = "rgba(72,62,48,0.32)";
        ctx.fillRect(0, y, w, 2);
      }
    },
    3,
    2,
  );

  const texConcrete = makeTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#6d737d";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 2400; i++) {
        const v = 90 + Math.floor(Math.random() * 44);
        ctx.fillStyle = `rgba(${v},${v},${v + 3},0.18)`;
        ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
      }
      ctx.fillStyle = "rgba(35,40,48,0.24)";
      for (let y = 0; y < h; y += 64) ctx.fillRect(0, y, w, 2);
    },
    4,
    2,
  );

  const texAcousticWall = makeTex(
    256,
    128,
    (ctx, w, h) => {
      ctx.fillStyle = "#262b33";
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 16) {
        ctx.fillStyle = "#313742";
        ctx.fillRect(0, y + 2, w, 10);
        ctx.fillStyle = "#161a20";
        ctx.fillRect(0, y, w, 2);
      }
    },
    8,
    1,
  );

  const texChevron = makeTex(128, 128, (ctx) => {
    ctx.fillStyle = "#d62828";
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath();
    ctx.moveTo(28, 0);
    ctx.lineTo(74, 0);
    ctx.lineTo(116, 64);
    ctx.lineTo(74, 128);
    ctx.lineTo(28, 128);
    ctx.lineTo(70, 64);
    ctx.closePath();
    ctx.fill();
  });

  const texAsphalt = makeTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#2F3238";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 3200; i++) {
        const v = 38 + Math.floor(Math.random() * 24);
        ctx.fillStyle = `rgba(${v},${v + 2},${v + 6},0.22)`;
        ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
      }
    },
    4,
    8,
  );

  const texGlow = makeTex(128, 128, (ctx) => {
    const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
    g.addColorStop(0.0, "rgba(30,238,222,0.96)");
    g.addColorStop(0.45, "rgba(18,186,178,0.44)");
    g.addColorStop(1.0, "rgba(0,120,140,0.0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  });

  const texFlag = makeTex(128, 64, (ctx, w, h) => {
    ctx.fillStyle = "#ce1126";
    ctx.fillRect(0, 0, w, h * 0.5);
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, h * 0.5, w, h * 0.5);
  });

  const texCliff = makeTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#9c8b72";
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 12) {
        const v = (Math.random() - 0.5) * 32;
        ctx.fillStyle = `rgb(${152 + v},${135 + v * 0.9},${112 + v * 0.8})`;
        ctx.fillRect(0, y, w, 12);
        ctx.fillStyle = "rgba(55,48,38,0.22)";
        ctx.fillRect(0, y, w, 2);
      }
    },
    4,
    2,
  );

  const texAshlar = makeTex(
    512,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#aba393";
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 26) {
        const off = ((y / 26) | 0) % 2 === 0 ? 0 : 28;
        for (let x = -28; x < w + 28; x += 56) {
          const v = (Math.random() - 0.5) * 28;
          ctx.fillStyle = `rgb(${168 + v},${158 + v},${142 + v})`;
          ctx.fillRect(x + off + 1, y + 1, 54, 24);
        }
        ctx.fillStyle = "rgba(48,44,36,0.38)";
        ctx.fillRect(0, y, w, 2);
      }
      const alg = ctx.createLinearGradient(0, h * 0.54, 0, h);
      alg.addColorStop(0.0, "rgba(30,54,36,0.0)");
      alg.addColorStop(0.45, "rgba(26,52,32,0.52)");
      alg.addColorStop(1.0, "rgba(14,32,20,0.92)");
      ctx.fillStyle = alg;
      ctx.fillRect(0, h * 0.54, w, h * 0.46);
    },
    3,
    1,
  );

  const texGranite = makeTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#c9c6bf";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 2400; i++) {
        const v = 178 + Math.floor((Math.random() - 0.5) * 48);
        ctx.fillStyle = `rgba(${v},${v},${v + 2},0.28)`;
        ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
      }
      ctx.fillStyle = "rgba(55,55,52,0.28)";
      for (let x = 0; x < w; x += 64) ctx.fillRect(x, 0, 2, h);
      for (let y = 0; y < h; y += 64) ctx.fillRect(0, y, w, 2);
    },
    4,
    2,
  );

  const texElondoSoffit = makeTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#6f4725";
      ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 10) {
        const d = (Math.random() - 0.5) * 18;
        ctx.fillStyle = `rgb(${156 + d},${102 + d * 0.65},${54 + d * 0.35})`;
        ctx.fillRect(x, 0, 8, h);
        ctx.fillStyle = "#2e1b0d";
        ctx.fillRect(x + 8, 0, 2, h);
      }
    },
    10,
    4,
  );

  const texOlympicPool = makeTex(512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#0ea5c6";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 12) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 12) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.fillStyle = "#073566";
    for (let i = 1; i <= 8; i++) {
      const ly = (i / 9) * h;
      ctx.fillRect(28, ly - 3.5, w - 56, 7);
      ctx.fillRect(28, ly - 11, 7, 22);
      ctx.fillRect(w - 35, ly - 11, 7, 22);
    }
  });

  const texPoolCaustics = makeTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#18b8d6";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 80; i++) {
        ctx.strokeStyle = "rgba(195,250,255,0.38)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(
          Math.random() * w,
          Math.random() * h,
          10 + Math.random() * 20,
          0,
          Math.PI * 2,
        );
        ctx.stroke();
      }
    },
    3,
    2,
  );

  const texStripeRedWhite = makeTex(
    128,
    64,
    (ctx, w, h) => {
      for (let x = 0; x < w; x += 32) {
        ctx.fillStyle = ((x / 32) | 0) % 2 === 0 ? "#C62428" : "#F2EFE9";
        ctx.fillRect(x, 0, 32, h);
      }
    },
    4,
    1,
  );

  const texStripeBlueWhite = makeTex(
    128,
    64,
    (ctx, w, h) => {
      for (let x = 0; x < w; x += 32) {
        ctx.fillStyle = ((x / 32) | 0) % 2 === 0 ? "#1864AB" : "#F8FAFC";
        ctx.fillRect(x, 0, 32, h);
      }
    },
    2,
    1,
  );

  function makeSignTex(
    text,
    bg = "#141923",
    fg = "#f8fafc",
    accent = "#F2C12E",
    sub = "",
  ) {
    return makeTex(1024, 256, (ctx, w, h) => {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#C62428";
      ctx.fillRect(0, 0, 48, h);
      ctx.fillRect(w - 48, 0, 48, h);
      ctx.fillStyle = accent;
      ctx.fillRect(48, 0, 12, h);
      ctx.fillRect(w - 60, 0, 12, h);
      ctx.fillStyle = fg;
      ctx.font = "800 66px Inter, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, w * 0.5, sub ? h * 0.44 : h * 0.5);
      if (sub) {
        ctx.fillStyle = accent;
        ctx.font = "700 26px monospace";
        ctx.fillText(sub, w * 0.5, h * 0.76);
      }
    });
  }

  const texGantryBanner = makeSignTex(
    "MONACO · 3.337 KM",
    "#141923",
    "#f8fafc",
    "#F2C12E",
    "BOULEVARD ALBERT 1ER · START / FINISH",
  );
  const texYcmSign = makeSignTex(
    "YACHT CLUB DE MONACO",
    "#0d2238",
    "#f8fafc",
    "#e2e8f0",
  );
  const texRascasseSign = makeSignTex(
    "LA RASCASSE · MONACO",
    "#1a1210",
    "#f6e7cb",
    "#C62428",
    "EST. 1972 · PORT HERCULE",
  );
  const texPoolSign = makeSignTex(
    "STADE NAUTIQUE RAINIER III",
    "#0b3c5d",
    "#f8fafc",
    "#38bdf8",
  );
  const texSponsorRibbon = makeTex(
    1024,
    128,
    (ctx) => {
      const items = [
        { t: "CRESTLINE GP", bg: "#151922", fg: "#F2C12E" },
        { t: "PORT HERCULE", bg: "#0c3559", fg: "#e2e8f0" },
        { t: "MONTE-CARLO", bg: "#A31D21", fg: "#f8fafc" },
        { t: "APEX AERO", bg: "#1d222c", fg: "#38bdf8" },
      ];
      items.forEach((it, i) => {
        ctx.fillStyle = it.bg;
        ctx.fillRect(i * 256, 0, 256, 128);
        ctx.fillStyle = it.fg;
        ctx.font = "800 28px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(it.t, i * 256 + 128, 64);
      });
    },
    2,
    1,
  );

  const texWireMesh = makeTex(
    128,
    128,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(210,220,232,0.92)";
      ctx.lineWidth = 2.4;
      for (let i = -h; i < w + h; i += 14) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + h, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(i, h);
        ctx.lineTo(i + h, 0);
        ctx.stroke();
      }
    },
    4,
    2,
  );

  const texWroughtIron = makeTex(
    256,
    96,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "#181b20";
      ctx.lineWidth = 5;
      ctx.strokeRect(2, 4, w - 4, h - 8);
      for (let x = 16; x < w; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, 6);
        ctx.lineTo(x, h - 6);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x + 12, h * 0.5, 9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 5;
      }
    },
    4,
    1,
  );

  const texCorrugated = makeTex(
    128,
    64,
    (ctx, w, h) => {
      for (let y = 0; y < h; y++) {
        const s = 112 + Math.round(Math.sin((y / 8) * Math.PI * 2) * 32);
        ctx.fillStyle = `rgb(${s},${s + 4},${s + 10})`;
        ctx.fillRect(0, y, w, 1);
      }
    },
    1,
    2,
  );

  function makeGarageHeaderTex(numStr, code, hex) {
    return makeTex(256, 64, (ctx, w, h) => {
      ctx.fillStyle = "#12161f";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = hex;
      ctx.fillRect(0, 0, 62, h);
      ctx.fillRect(62, h - 8, w - 62, 8);
      ctx.fillStyle = "#fff";
      ctx.font = "800 34px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(numStr, 31, 33);
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "700 22px Inter, system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(code, 76, 30);
    });
  }

  function makeBrakingBoardTex(numText) {
    return makeTex(512, 340, (ctx, w, h) => {
      ctx.fillStyle = "#ECEAE4";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#1B3057";
      ctx.fillRect(0, 0, w, 24);
      ctx.fillStyle = "#C62428";
      ctx.fillRect(0, 24, w, 12);
      ctx.fillStyle = "#14171C";
      ctx.font = "800 185px Inter, system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(numText, w * 0.46, h * 0.58);
      ctx.font = "700 68px Inter, system-ui, sans-serif";
      ctx.fillText("m", w * 0.84, h * 0.67);
      const gr = ctx.createLinearGradient(0, h * 0.78, 0, h);
      gr.addColorStop(0.0, "rgba(55,50,42,0.0)");
      gr.addColorStop(1.0, "rgba(42,38,34,0.34)");
      ctx.fillStyle = gr;
      ctx.fillRect(0, h * 0.78, w, h * 0.22);
      ctx.strokeStyle = "rgba(20,24,30,0.45)";
      ctx.lineWidth = 6;
      ctx.strokeRect(10, 10, w - 20, h - 20);
    });
  }

  const texMarshalPlaque = makeTex(512, 160, (ctx, w, h) => {
    ctx.fillStyle = "#E65314";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#181A1F";
    for (let x = -40; x < w + 40; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, h);
      ctx.lineTo(x + 22, h);
      ctx.lineTo(x + 42, h - 30);
      ctx.lineTo(x + 20, h - 30);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = "#ECEAE4";
    ctx.fillRect(24, 18, w - 48, 86);
    ctx.fillStyle = "#161A20";
    ctx.font = "800 38px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("POST 14 · BEAU RIVAGE", w * 0.5, 62);
  });

  const texCurbBlock = makeTex(256, 128, (ctx, w, h) => {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = "rgba(25,25,28,0.12)";
      ctx.fillRect(
        Math.random() * w,
        h * 0.35 + Math.random() * h * 0.5,
        22 + Math.random() * 54,
        4 + Math.random() * 8,
      );
    }
  });

  const texPalmFrond = makeTex(512, 512, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const rg = ctx.createLinearGradient(0, 0, 0, h);
    rg.addColorStop(0.0, "#627B3B");
    rg.addColorStop(1.0, "#809148");
    ctx.fillStyle = rg;
    ctx.fillRect(w * 0.5 - 7, 0, 14, h);
    const pairs = 28;
    for (let i = 0; i < pairs; i++) {
      const t = i / (pairs - 1);
      const y = t * h;
      const len =
        Math.sin(Math.pow(t, 0.72) * Math.PI * 0.94) * (w * 0.48) + 18;
      const angle = lerp(0.28, 0.95, t);
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(w * 0.5, y);
        ctx.rotate(side * (Math.PI * 0.5 - angle));
        const lg = ctx.createLinearGradient(0, 0, side * len, 0);
        lg.addColorStop(0.0, "#3C5E2E");
        lg.addColorStop(0.65, "#54783A");
        lg.addColorStop(1.0, "#7B8B46");
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.moveTo(0, -6.5);
        ctx.quadraticCurveTo(side * len * 0.55, -7.2, side * len, 0);
        ctx.quadraticCurveTo(side * len * 0.55, 7.2, 0, 6.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
  });

  const texPalmBark = makeTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#6D543D";
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 24) {
        const off = ((y / 24) | 0) % 2 === 0 ? 0 : 16;
        for (let x = -16; x < w + 16; x += 32) {
          ctx.fillStyle = `rgb(${112 + (Math.random() - 0.5) * 26},${86 + (Math.random() - 0.5) * 20},${62 + (Math.random() - 0.5) * 16})`;
          ctx.beginPath();
          ctx.moveTo(x + off, y + 12);
          ctx.lineTo(x + off + 16, y);
          ctx.lineTo(x + off + 32, y + 12);
          ctx.lineTo(x + off + 16, y + 24);
          ctx.closePath();
          ctx.fill();
        }
      }
    },
    1,
    2,
  );

  const texPineBark = makeTex(
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#7D4B32";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 65; i++) {
        ctx.fillStyle = Math.random() > 0.4 ? "#9A5D3E" : "#4C2D1E";
        ctx.fillRect(
          Math.random() * w,
          Math.random() * h,
          10 + Math.random() * 18,
          22 + Math.random() * 34,
        );
      }
    },
    1,
    3,
  );

  const texLimestoneWall = makeTex(
    512,
    512,
    (ctx, w, h) => {
      ctx.fillStyle = "#A49986";
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 32) {
        const off = ((y / 32) | 0) % 2 === 0 ? 0 : 32;
        for (let x = -32; x < w + 32; x += 64) {
          const v = (Math.random() - 0.5) * 28;
          ctx.fillStyle = `rgb(${164 + v},${153 + v * 0.9},${134 + v * 0.8})`;
          ctx.fillRect(x + off + 1, y + 1, 62, 30);
        }
        ctx.fillStyle = "rgba(48,42,34,0.34)";
        ctx.fillRect(0, y, w, 2);
      }
      const ao = ctx.createLinearGradient(0, h * 0.72, 0, h);
      ao.addColorStop(0, "rgba(22,20,16,0)");
      ao.addColorStop(1, "rgba(22,20,16,0.45)");
      ctx.fillStyle = ao;
      ctx.fillRect(0, h * 0.72, w, h * 0.28);
    },
    3,
    2,
  );

  const texGlowRadial = makeTex(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2);
    g.addColorStop(0.0, "rgba(255,255,255,1.0)");
    g.addColorStop(0.32, "rgba(255,235,190,0.58)");
    g.addColorStop(1.0, "rgba(255,210,140,0.0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });

  const texContactAO = makeTex(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, w / 2);
    g.addColorStop(0.0, "rgba(6,8,12,0.56)");
    g.addColorStop(0.58, "rgba(6,8,12,0.24)");
    g.addColorStop(1.0, "rgba(6,8,12,0.0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });

  function makePlasterTex(hexBase) {
    return makeTex(256, 512, (ctx, w, h) => {
      ctx.fillStyle = hexBase;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 1600; i++) {
        ctx.fillStyle =
          Math.random() > 0.5
            ? "rgba(255,255,255,0.06)"
            : "rgba(30,24,18,0.06)";
        ctx.fillRect(Math.random() * w, Math.random() * h, 3, 3);
      }
      const bot = ctx.createLinearGradient(0, h * 0.8, 0, h);
      bot.addColorStop(0, "rgba(20,18,16,0)");
      bot.addColorStop(1, "rgba(20,18,16,0.42)");
      ctx.fillStyle = bot;
      ctx.fillRect(0, h * 0.8, w, h * 0.2);
    });
  }

  // Curtain wall + emissive glow for RivieraHighRiseTower
  const texCurtain = makeTex(512, 512, (cCtx, w, h) => {
    const cols = 12,
      rows = 18;
    const cw = w / cols,
      rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw,
          y = r * rh;
        const shade = ((r * 7 + c * 13) % 5) * 4;
        const gg = cCtx.createLinearGradient(x, y, x, y + rh);
        gg.addColorStop(0.0, `rgb(${28 + shade},${98 + shade},${132 + shade})`);
        gg.addColorStop(0.5, `rgb(${18 + shade},${72 + shade},${106 + shade})`);
        gg.addColorStop(1.0, `rgb(${12 + shade},${48 + shade},${74 + shade})`);
        cCtx.fillStyle = gg;
        cCtx.fillRect(x + 2, y + 2, cw - 4, rh - 4);
        const rnd = (r * 31 + c * 17) % 10;
        if (rnd >= 6) {
          cCtx.fillStyle =
            rnd % 2 === 0 ? "rgba(225,218,205,0.45)" : "rgba(180,192,202,0.38)";
          cCtx.fillRect(x + 3, y + 3, cw - 6, rnd >= 8 ? rh * 0.72 : rh * 0.42);
        }
        cCtx.fillStyle = "#0d1a24";
        cCtx.fillRect(x, y, 2, rh);
        cCtx.fillRect(x, y, cw, 3);
      }
    }
  });

  const texCurtainGlow = makeTex(512, 512, (gCtx, w, h) => {
    gCtx.fillStyle = "#000000";
    gCtx.fillRect(0, 0, w, h);
    const cols = 12,
      rows = 18;
    const cw = w / cols,
      rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if ((r * 19 + c * 29) % 11 === 0 || (r * 11 + c * 23) % 13 === 0) {
          gCtx.fillStyle = (r + c) % 2 === 0 ? "#ffd085" : "#ffb85c";
          gCtx.fillRect(c * cw + 3, r * rh + 4, cw - 6, rh - 8);
        }
      }
    }
  });

  // =========================================================================
  // SHARED GEOMETRY & MATERIAL HELPERS
  // =========================================================================
  const retainingWallMat = trackMat(
    new T.MeshStandardMaterial({
      map: texConcrete,
      color: 0x454c56,
      roughness: 0.9,
      metalness: 0.04,
    }),
  );
  const sharedFlagMat = trackMat(
    new T.MeshStandardMaterial({
      map: texFlag,
      roughness: 0.65,
      side: DOUBLE_SIDE,
    }),
  );
  const sharedPalmTrunkMat = trackMat(
    new T.MeshStandardMaterial({ color: 0x6b533b, roughness: 0.92 }),
  );
  const sharedPalmLeafMat = trackMat(
    new T.MeshStandardMaterial({
      color: 0x2d6a42,
      roughness: 0.78,
      side: DOUBLE_SIDE,
    }),
  );
  const sharedPoleMetalMat = trackMat(
    new T.MeshStandardMaterial({
      color: 0xdbe2ea,
      roughness: 0.3,
      metalness: 0.85,
    }),
  );

  function buildLoftedMesh(rings, material) {
    const numRings = rings.length;
    const ptsPerRing = rings[0].length;
    const positions = [];
    const uvs = [];
    const indices = [];

    for (let i = 0; i < numRings; i++) {
      const ring = rings[i];
      const v = i / (numRings - 1);
      for (let j = 0; j < ptsPerRing; j++) {
        const p = ring[j];
        positions.push(p[0], p[1], p[2]);
        uvs.push(j / ptsPerRing, v);
      }
    }
    for (let i = 0; i < numRings - 1; i++) {
      const rA = i * ptsPerRing,
        rB = (i + 1) * ptsPerRing;
      for (let j = 0; j < ptsPerRing; j++) {
        const jn = (j + 1) % ptsPerRing;
        indices.push(rA + j, rB + jn, rA + jn);
        indices.push(rA + j, rB + j, rB + jn);
      }
    }
    for (const endIdx of [0, numRings - 1]) {
      const ring = rings[endIdx];
      let cx = 0,
        cy = 0,
        cz = 0;
      for (const p of ring) {
        cx += p[0];
        cy += p[1];
        cz += p[2];
      }
      cx /= ptsPerRing;
      cy /= ptsPerRing;
      cz /= ptsPerRing;
      const cIdx = positions.length / 3;
      positions.push(cx, cy, cz);
      uvs.push(0.5, endIdx === 0 ? 0 : 1);
      const row = endIdx * ptsPerRing;
      for (let j = 0; j < ptsPerRing; j++) {
        const jn = (j + 1) % ptsPerRing;
        if (endIdx === 0) indices.push(cIdx, row + j, row + jn);
        else indices.push(cIdx, row + jn, row + j);
      }
    }

    const geo = new T.BufferGeometry();
    geo.setAttribute(
      "position",
      new T.Float32BufferAttribute(new Float32Array(positions), 3),
    );
    geo.setAttribute(
      "uv",
      new T.Float32BufferAttribute(new Float32Array(uvs), 2),
    );
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return new T.Mesh(geo, material);
  }

  function navalHullRing(
    z,
    halfW,
    yTop,
    yBot = -2.5,
    flare = 1.0,
    tumblehome = 1.0,
    segs = 24,
  ) {
    const ring = [];
    for (let j = 0; j < segs; j++) {
      const theta = (j / segs) * Math.PI * 2;
      const ct = Math.cos(theta),
        st = Math.sin(theta);
      const tY = (st + 1) * 0.5;
      const y = lerp(yBot, yTop, Math.pow(tY, 0.88));
      const chineCurve =
        tY < 0.65
          ? lerp(0.38, flare, Math.pow(tY / 0.65, 0.68))
          : lerp(flare, flare * tumblehome, (tY - 0.65) / 0.35);
      const x =
        Math.sign(ct) * Math.pow(Math.abs(ct), 0.78) * halfW * chineCurve;
      ring.push([x, y, z]);
    }
    return ring;
  }

  function deckLoftRing(z, halfW, yBot, yTop, bowTaper = 1.0, segs = 20) {
    const ring = [];
    for (let j = 0; j < segs; j++) {
      const theta = (j / segs) * Math.PI * 2;
      const ct = Math.cos(theta),
        st = Math.sin(theta);
      const sx = Math.sign(ct) * Math.pow(Math.abs(ct), 0.62);
      const tY = (st + 1) * 0.5;
      const y = lerp(yBot, yTop, tY);
      const slope = lerp(1.0, 0.84, tY);
      ring.push([sx * halfW * slope * bowTaper, y, z]);
    }
    return ring;
  }

  function createSideButtress(pts, thickness, bevel, mat) {
    const shape = new T.Shape();
    shape.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i];
      if (p.length === 4) shape.quadraticCurveTo(p[0], p[1], p[2], p[3]);
      else shape.lineTo(p[0], p[1]);
    }
    shape.closePath();
    const geo = new T.ExtrudeGeometry(shape, {
      depth: thickness,
      curveSegments: 16,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 3,
    });
    geo.translate(0, 0, -thickness * 0.5);
    geo.rotateY(Math.PI / 2);
    geo.computeVertexNormals();
    applyBoxProjectedUVs(geo, 0.12);
    return new T.Mesh(geo, mat);
  }

  function makePalmTree(height = 8.5, keepSet) {
    const p = new T.Group();
    const trunk = new T.Mesh(
      new T.CylinderGeometry(0.18, 0.34, height, 8),
      sharedPalmTrunkMat,
    );
    trunk.position.y = height * 0.5;
    p.add(trunk);
    const crown = new T.Group();
    crown.position.y = height;
    for (let i = 0; i < 8; i++) {
      const frond = new T.Mesh(
        new T.PlaneGeometry(0.65, 3.6, 1, 3),
        sharedPalmLeafMat,
      );
      frond.rotation.y = (i / 8) * Math.PI * 2;
      frond.rotation.x = 1.05;
      frond.position.set(
        Math.sin((i / 8) * Math.PI * 2) * 1.45,
        -0.35,
        Math.cos((i / 8) * Math.PI * 2) * 1.45,
      );
      crown.add(frond);
    }
    p.add(crown);
    animHandles.animatedPalms.push(crown);
    if (keepSet) keepSet.add(crown);
    return p;
  }

  function makeFlagPole(height = 9, w = 2.6, h = 1.4, keepSet) {
    const fg = new T.Group();
    const pole = new T.Mesh(
      new T.CylinderGeometry(0.06, 0.08, height, 8),
      sharedPoleMetalMat,
    );
    pole.position.y = height * 0.5;
    fg.add(pole);
    const banner = new T.Mesh(new T.PlaneGeometry(w, h, 8, 2), sharedFlagMat);
    banner.position.set(w * 0.5, height - h * 0.55, 0);
    fg.add(banner);
    animHandles.animatedFlags.push(banner);
    if (keepSet) keepSet.add(banner);
    return fg;
  }

  function makeOctagonalParasol(radius, mat, poleMat, height = 2.6) {
    const p = new T.Group();
    const pole = new T.Mesh(
      new T.CylinderGeometry(0.055, 0.07, height, 8),
      poleMat,
    );
    pole.position.y = height * 0.5;
    p.add(pole);
    const segs = 8;
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      const am = (a0 + a1) * 0.5;
      const geo = new T.BufferGeometry();
      const verts = new Float32Array([
        0,
        height + 0.55,
        0,
        Math.cos(a0) * radius,
        height - 0.1,
        Math.sin(a0) * radius,
        Math.cos(a1) * radius,
        height - 0.1,
        Math.sin(a1) * radius,
      ]);
      geo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
      geo.setAttribute(
        "uv",
        new T.Float32BufferAttribute(new Float32Array([0.5, 1, 0, 0, 1, 0]), 2),
      );
      geo.computeVertexNormals();
      p.add(new T.Mesh(geo, mat));
      const rib = new T.Mesh(
        new T.BoxGeometry(0.04, 0.04, radius * 0.92),
        poleMat,
      );
      rib.position.set(
        Math.cos(am) * radius * 0.45,
        height + 0.18,
        Math.sin(am) * radius * 0.45,
      );
      rib.rotation.y = -am + Math.PI / 2;
      rib.rotation.x = 0.25;
      p.add(rib);
    }
    return p;
  }

  function createSaddleCanopy(
    width,
    depth,
    liftCorner,
    droopMid,
    mat,
    segX = 12,
    segZ = 10,
  ) {
    const geo = new T.PlaneGeometry(width, depth, segX, segZ);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const nx = pos.getX(i) / (width * 0.5);
      const nz = pos.getZ(i) / (depth * 0.5);
      const y = (nx * nx - nz * nz) * liftCorner - (1 - nx * nx) * droopMid;
      pos.setY(i, y);
    }
    geo.computeVertexNormals();
    return new T.Mesh(geo, mat);
  }

  function makeContactAO(w, d, y = 0.015) {
    const mat = trackMat(
      new T.MeshStandardMaterial({
        map: texContactAO,
        color: 0x080a0f,
        transparent: true,
        depthWrite: false,
        roughness: 1.0,
      }),
    );
    const m = new T.Mesh(new T.PlaneGeometry(w, d), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.y = y;
    return m;
  }

  function makeHaloDisc(size, colorHex) {
    const mat = trackMat(
      new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: ADDITIVE,
        uniforms: {
          uMap: { value: texGlowRadial },
          uColor: { value: new T.Color(colorHex) },
          uOpacity: { value: 0.45 },
        },
        vertexShader:
          "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
        fragmentShader:
          "uniform sampler2D uMap; uniform vec3 uColor; uniform float uOpacity; varying vec2 vUv; void main(){ float a=texture2D(uMap,vUv).a * uOpacity; gl_FragColor=vec4(uColor,a); }",
      }),
    );
    const m = new T.Mesh(new T.PlaneGeometry(size, size), mat);
    animHandles.haloSprites.push(m);
    return m;
  }

  // Helper to resolve facade material with optional sharedTextures.facadeTex + Riviera tint
  function makeFacadeMat(
    tintHex,
    fallbackTex,
    roughness = 0.74,
    metalness = 0.04,
  ) {
    const mapTex = sharedTextures.facadeTex || fallbackTex;
    return trackMat(
      new T.MeshStandardMaterial({
        map: mapTex,
        color: tintHex,
        roughness,
        metalness,
      }),
    );
  }

  // =========================================================================
  // ALL 26 MONACO ASSET BUILDERS
  // =========================================================================

  // 1) MegaYacht90m
  function buildMegaYacht90m() {
    const g = new T.Group();
    g.name = "MegaYacht90m";
    const whiteMat = trackMat(
      new T.MeshStandardMaterial({
        map: texHullSeam,
        color: 0xf6f8fb,
        roughness: 0.2,
        metalness: 0.16,
      }),
    );
    const charcoalMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x151b24,
        roughness: 0.3,
        metalness: 0.52,
      }),
    );
    const teakMat = trackMat(
      new T.MeshStandardMaterial({
        map: texTeak,
        roughness: 0.72,
        metalness: 0.04,
      }),
    );
    const glassMat = trackMat(
      new T.MeshStandardMaterial({
        map: texGlassRibbon,
        color: 0x143250,
        roughness: 0.1,
        metalness: 0.9,
      }),
    );
    const ledMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xfff5dc,
        emissive: 0xffc86b,
        emissiveIntensity: 1.5,
        roughness: 0.2,
      }),
    );
    const helipadMat = trackMat(
      new T.MeshStandardMaterial({
        map: texHelipad,
        roughness: 0.62,
        metalness: 0.1,
      }),
    );
    const poolMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x1ee8d8,
        emissive: 0x0ec9be,
        emissiveIntensity: 1.4,
        transparent: true,
        opacity: 0.88,
        roughness: 0.12,
      }),
    );
    animHandles.ledGlowMats.push(ledMat);
    animHandles.underwaterGlowObjects.push(poolMat);

    g.add(
      buildLoftedMesh(
        [
          navalHullRing(-44.5, 4.4, 1.35, -2.5, 0.92, 0.98),
          navalHullRing(-38.0, 6.4, 3.25, -2.5, 0.98, 0.96),
          navalHullRing(-24.0, 7.1, 4.25, -2.5, 1.03, 0.94),
          navalHullRing(-2.0, 7.1, 4.55, -2.5, 1.04, 0.94),
          navalHullRing(18.0, 6.3, 4.95, -2.5, 1.08, 0.96),
          navalHullRing(32.0, 3.9, 5.45, -2.5, 1.15, 0.98),
          navalHullRing(41.5, 1.35, 5.95, -2.5, 1.24, 1.0),
          navalHullRing(45.2, 0.16, 6.18, -2.4, 1.26, 1.0),
        ],
        whiteMat,
      ),
    );

    g.add(
      buildLoftedMesh(
        [
          navalHullRing(-43.0, 4.65, 0.55, 0.1, 0.94, 1.0, 18),
          navalHullRing(-20.0, 7.22, 0.65, 0.1, 1.04, 1.0, 18),
          navalHullRing(20.0, 6.42, 0.72, 0.1, 1.08, 1.0, 18),
          navalHullRing(42.0, 1.4, 0.8, 0.1, 1.22, 1.0, 18),
        ],
        charcoalMat,
      ),
    );

    const beachDeck = new T.Mesh(makeBox(9.8, 0.28, 10.5, 0.15), teakMat);
    beachDeck.position.set(0, 1.32, -39.5);
    g.add(beachDeck);
    const mainDeck = new T.Mesh(makeBox(12.2, 0.22, 66, 0.15), teakMat);
    mainDeck.position.set(0, 4.5, -2.0);
    g.add(mainDeck);

    const deckTiers = [
      { y0: 4.55, y1: 6.95, hw: 5.9, zBack: -28, zFront: 20 },
      { y0: 6.95, y1: 9.25, hw: 5.1, zBack: -22, zFront: 15 },
      { y0: 9.25, y1: 11.4, hw: 4.2, zBack: -15, zFront: 10 },
      { y0: 11.4, y1: 13.4, hw: 3.1, zBack: -9, zFront: 6 },
    ];
    for (const dt of deckTiers) {
      g.add(
        buildLoftedMesh(
          [
            deckLoftRing(
              dt.zBack,
              dt.hw * 0.86,
              dt.y0 + 0.15,
              dt.y1 - 0.18,
              0.94,
            ),
            deckLoftRing(
              (dt.zBack + dt.zFront) * 0.5,
              dt.hw * 0.94,
              dt.y0 + 0.15,
              dt.y1 - 0.18,
              1.0,
            ),
            deckLoftRing(
              dt.zFront - 1.2,
              dt.hw * 0.72,
              dt.y0 + 0.15,
              dt.y1 - 0.18,
              0.86,
            ),
          ],
          glassMat,
        ),
      );
      g.add(
        buildLoftedMesh(
          [
            deckLoftRing(
              dt.zBack - 2.6,
              dt.hw * 0.92,
              dt.y1 - 0.28,
              dt.y1 + 0.18,
              0.95,
            ),
            deckLoftRing(
              (dt.zBack + dt.zFront) * 0.5,
              dt.hw * 1.02,
              dt.y1 - 0.28,
              dt.y1 + 0.18,
              1.0,
            ),
            deckLoftRing(
              dt.zFront + 1.8,
              dt.hw * 0.64,
              dt.y1 - 0.28,
              dt.y1 + 0.18,
              0.78,
            ),
          ],
          whiteMat,
        ),
      );
      g.add(
        buildLoftedMesh(
          [
            deckLoftRing(
              dt.zBack - 2.4,
              dt.hw * 0.93,
              dt.y1 - 0.34,
              dt.y1 - 0.25,
              0.95,
            ),
            deckLoftRing(
              dt.zFront + 1.5,
              dt.hw * 0.65,
              dt.y1 - 0.34,
              dt.y1 - 0.25,
              0.78,
            ),
          ],
          ledMat,
        ),
      );
    }

    const buttressPts = [
      [-28.0, 4.5],
      [-24.0, 4.5],
      [-14.0, 9.2, 6.0, 12.2],
      [10.5, 13.4],
      [13.2, 13.4, 8.0, 10.6],
      [0.0, 7.6, -12.0, 4.5],
    ];
    for (const side of [-1, 1]) {
      const wing = createSideButtress(buttressPts, 0.58, 0.18, whiteMat);
      wing.position.set(side * 4.95, 0, 0);
      g.add(wing);
      const stair = createSideButtress(
        [
          [-40, 1.3],
          [-34, 1.3],
          [-31.5, 4.5],
          [-36.5, 4.5],
        ],
        1.15,
        0.15,
        whiteMat,
      );
      stair.position.set(side * 4.35, 0, 0);
      g.add(stair);
    }

    const helipad = new T.Mesh(
      new T.CylinderGeometry(4.35, 4.45, 0.18, 24),
      helipadMat,
    );
    helipad.position.set(0, 5.15, 27.5);
    g.add(helipad);

    g.add(
      buildLoftedMesh(
        [
          deckLoftRing(-33.5, 3.2, 4.45, 5.3, 0.96, 18),
          deckLoftRing(-29.2, 3.5, 4.45, 5.3, 1.0, 18),
        ],
        whiteMat,
      ),
    );

    const poolWater = new T.Mesh(new T.PlaneGeometry(5.6, 3.6), poolMat);
    poolWater.rotation.x = -Math.PI / 2;
    poolWater.position.set(0, 5.32, -31.3);
    g.add(poolWater);

    const mastWing = createSideButtress(
      [
        [-4.5, 13.3],
        [1.5, 13.3],
        [-2.8, 22.8, -5.8, 24.0],
        [-6.6, 24.0, -4.5, 13.3],
      ],
      0.72,
      0.16,
      whiteMat,
    );
    mastWing.position.set(0, 0, -1.0);
    g.add(mastWing);
    const domeGeo = new T.SphereGeometry(1.12, 14, 10);
    for (const sx of [-2.2, 2.2]) {
      const dome = new T.Mesh(domeGeo, whiteMat);
      dome.position.set(sx, 16.0, -0.5);
      g.add(dome);
    }
    return finalizeAsset(g);
  }

  // 2) Superyacht55m (CapsuleGeometry replaced with LatheGeometry capsule helper)
  function buildSuperyacht55m() {
    const g = new T.Group();
    g.name = "Superyacht55m";
    const navyMat = trackMat(
      new T.MeshStandardMaterial({
        map: texHullSeam,
        color: 0x162b47,
        roughness: 0.24,
        metalness: 0.42,
      }),
    );
    const whiteMat = trackMat(
      new T.MeshStandardMaterial({
        map: texHullSeam,
        color: 0xf6f8fb,
        roughness: 0.22,
        metalness: 0.15,
      }),
    );
    const goldMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xd9b15f,
        roughness: 0.3,
        metalness: 0.85,
      }),
    );
    const teakMat = trackMat(
      new T.MeshStandardMaterial({
        map: texTeak,
        roughness: 0.72,
        metalness: 0.04,
      }),
    );
    const glassMat = trackMat(
      new T.MeshStandardMaterial({
        map: texGlassRibbon,
        color: 0x0e2238,
        roughness: 0.1,
        metalness: 0.9,
      }),
    );
    const steelMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xbac4d4,
        roughness: 0.26,
        metalness: 0.9,
      }),
    );
    const canopyMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.82,
        side: DOUBLE_SIDE,
      }),
    );
    const recessMat = trackMat(
      new T.MeshStandardMaterial({ color: 0x05080f, roughness: 0.92 }),
    );
    const buntRed = trackMat(
      new T.MeshStandardMaterial({
        color: 0xc92a2a,
        roughness: 0.72,
        side: DOUBLE_SIDE,
      }),
    );
    const buntGold = trackMat(
      new T.MeshStandardMaterial({
        color: 0xf2c12e,
        roughness: 0.72,
        side: DOUBLE_SIDE,
      }),
    );
    const fenderMat = trackMat(
      new T.MeshStandardMaterial({ color: 0x1e2530, roughness: 0.65 }),
    );
    const ledMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xfff3d4,
        emissive: 0xffbe5c,
        emissiveIntensity: 1.5,
        roughness: 0.2,
      }),
    );
    const glowMat = trackMat(
      new T.MeshStandardMaterial({
        map: texGlow,
        color: 0x1ee6d6,
        emissive: 0x1ee6d6,
        emissiveIntensity: 1.1,
        transparent: true,
        opacity: 0.8,
        blending: ADDITIVE,
        depthWrite: false,
        side: DOUBLE_SIDE,
        roughness: 1.0,
      }),
    );
    animHandles.ledGlowMats.push(ledMat);
    animHandles.underwaterGlowObjects.push(glowMat);

    g.add(
      buildLoftedMesh(
        [
          navalHullRing(-27.2, 4.1, 1.85, -2.5, 0.95, 0.98),
          navalHullRing(-18.0, 5.15, 3.2, -2.5, 1.02, 0.95),
          navalHullRing(0.0, 5.25, 3.65, -2.5, 1.04, 0.94),
          navalHullRing(14.0, 4.55, 4.05, -2.5, 1.1, 0.96),
          navalHullRing(23.5, 2.2, 4.45, -2.5, 1.18, 0.98),
          navalHullRing(27.6, 0.15, 4.72, -2.4, 1.22, 1.0),
        ],
        navyMat,
      ),
    );

    g.add(
      buildLoftedMesh(
        [
          navalHullRing(-26.5, 4.22, 2.15, 1.85, 0.96, 1.0, 18),
          navalHullRing(0.0, 5.36, 3.75, 3.45, 1.05, 1.0, 18),
          navalHullRing(24.0, 2.32, 4.52, 4.22, 1.18, 1.0, 18),
        ],
        goldMat,
      ),
    );

    g.add(
      buildLoftedMesh(
        [
          deckLoftRing(-20.0, 4.3, 3.55, 5.85, 0.96),
          deckLoftRing(-2.0, 4.6, 3.55, 5.95, 1.0),
          deckLoftRing(14.0, 3.6, 3.55, 5.65, 0.85),
        ],
        glassMat,
      ),
    );
    g.add(
      buildLoftedMesh(
        [
          deckLoftRing(-22.0, 4.6, 5.75, 6.22, 0.96),
          deckLoftRing(-2.0, 4.9, 5.85, 6.32, 1.0),
          deckLoftRing(15.5, 3.2, 5.55, 6.02, 0.8),
        ],
        whiteMat,
      ),
    );

    g.add(
      buildLoftedMesh(
        [
          deckLoftRing(-14.0, 3.6, 6.25, 8.2, 0.94),
          deckLoftRing(-2.0, 3.9, 6.25, 8.3, 1.0),
          deckLoftRing(9.5, 2.9, 6.25, 8.0, 0.84),
        ],
        glassMat,
      ),
    );
    g.add(
      buildLoftedMesh(
        [
          deckLoftRing(-15.5, 3.9, 8.1, 8.5, 0.94),
          deckLoftRing(-2.0, 4.1, 8.2, 8.6, 1.0),
          deckLoftRing(11.0, 2.6, 7.9, 8.3, 0.78),
        ],
        whiteMat,
      ),
    );

    const archPts = [
      [-18.0, 3.6],
      [-13.5, 3.6],
      [-5.0, 8.8, 3.0, 10.6],
      [0.5, 10.6, -8.5, 8.2],
      [-18.0, 3.6],
    ];
    for (const side of [-1, 1]) {
      const buttress = createSideButtress(archPts, 0.48, 0.14, whiteMat);
      buttress.position.set(side * 4.05, 0, 0);
      g.add(buttress);
      const wing = createSideButtress(
        [
          [-26.5, 1.4],
          [-21.5, 1.4],
          [-19.5, 4.2],
          [-24.5, 4.2],
        ],
        0.95,
        0.14,
        whiteMat,
      );
      wing.position.set(side * 3.85, 0, 0);
      g.add(wing);
    }

    const sunTeak = new T.Mesh(makeBox(7.2, 0.14, 22, 0.18), teakMat);
    sunTeak.position.set(0, 8.62, -2.5);
    g.add(sunTeak);
    const canopy = new T.Mesh(new T.BoxGeometry(6.6, 0.1, 12.2), canopyMat);
    canopy.position.set(0, 11.0, -3.5);
    g.add(canopy);
    for (const px of [-3.1, 3.1]) {
      for (const pz of [-8.8, 1.8]) {
        const pole = new T.Mesh(
          new T.CylinderGeometry(0.06, 0.06, 2.45, 8),
          steelMat,
        );
        pole.position.set(px, 9.75, pz);
        g.add(pole);
      }
    }

    const garageRecess = new T.Mesh(
      new T.BoxGeometry(5.2, 1.9, 1.6),
      recessMat,
    );
    garageRecess.position.set(0, 1.45, -26.5);
    g.add(garageRecess);

    for (const side of [-1, 1]) {
      for (let i = 0; i < 12; i++) {
        const pen = new T.Mesh(
          new T.ConeGeometry(0.3, 0.62, 3),
          i % 2 === 0 ? buntRed : buntGold,
        );
        pen.rotation.x = Math.PI;
        pen.position.set(side * 3.9, 9.2, -13.0 + i * 2.0);
        g.add(pen);
      }
    }

    const fenderGeo = makeCapsuleGeometry(0.35, 1.0, 5, 10);
    for (const side of [-1, 1]) {
      for (let f = -14; f <= 10; f += 6) {
        const fender = new T.Mesh(fenderGeo, fenderMat);
        fender.position.set(side * 5.42, 0.78, f);
        g.add(fender);
      }
    }

    const glowPlane = new T.Mesh(new T.PlaneGeometry(15.5, 7.2), glowMat);
    glowPlane.rotation.x = -Math.PI / 2;
    glowPlane.position.set(0, 0.08, -28.0);
    g.add(glowPlane);

    const led = new T.Mesh(new T.BoxGeometry(8.1, 0.1, 22.5), ledMat);
    led.position.set(0, 8.48, -2.2);
    g.add(led);
    return finalizeAsset(g);
  }

  // 3) SailingYacht35m (CapsuleGeometry replaced with LatheGeometry capsule helper)
  function buildSailingYacht35m() {
    const g = new T.Group();
    g.name = "SailingYacht35m";
    const hullMat = trackMat(
      new T.MeshStandardMaterial({
        map: texHullSeam,
        color: 0x262d36,
        roughness: 0.26,
        metalness: 0.58,
      }),
    );
    const silverMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xc8d2de,
        roughness: 0.25,
        metalness: 0.85,
      }),
    );
    const teakMat = trackMat(
      new T.MeshStandardMaterial({
        map: texTeak,
        roughness: 0.7,
        metalness: 0.04,
      }),
    );
    const mastMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xf6f8fb,
        roughness: 0.24,
        metalness: 0.22,
      }),
    );
    const sailBagMat = trackMat(
      new T.MeshStandardMaterial({ color: 0xf0ead6, roughness: 0.85 }),
    );
    const skylightMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x0b1c30,
        roughness: 0.08,
        metalness: 0.94,
      }),
    );
    const rigLineMat = trackMat(
      new T.LineBasicMaterial({
        color: 0xd8e2ee,
        transparent: true,
        opacity: 0.72,
      }),
    );

    g.add(
      buildLoftedMesh(
        [
          navalHullRing(-17.4, 3.05, 1.55, -2.5, 0.98, 0.98, 20),
          navalHullRing(-10.0, 3.85, 2.05, -2.5, 1.03, 0.96, 20),
          navalHullRing(0.0, 3.9, 2.28, -2.5, 1.05, 0.96, 20),
          navalHullRing(9.5, 2.85, 2.52, -2.5, 1.08, 0.98, 20),
          navalHullRing(16.4, 0.22, 2.75, -2.5, 1.12, 1.0, 20),
        ],
        hullMat,
      ),
    );

    g.add(
      buildLoftedMesh(
        [
          navalHullRing(-17.0, 3.12, 1.62, 1.42, 0.98, 1.0, 18),
          navalHullRing(0.0, 3.98, 2.32, 2.12, 1.05, 1.0, 18),
          navalHullRing(16.2, 0.26, 2.78, 2.58, 1.12, 1.0, 18),
        ],
        silverMat,
      ),
    );

    const deck = new T.Mesh(makeBox(7.0, 0.16, 29.5, 0.18), teakMat);
    deck.position.set(0, 2.25, -1.2);
    g.add(deck);

    g.add(
      buildLoftedMesh(
        [
          deckLoftRing(-5.0, 2.05, 2.22, 2.88, 0.94, 18),
          deckLoftRing(1.5, 2.25, 2.22, 3.05, 1.0, 18),
          deckLoftRing(8.2, 1.35, 2.22, 2.58, 0.72, 18),
        ],
        skylightMat,
      ),
    );

    for (const hx of [-1.55, 1.55]) {
      const ped = new T.Mesh(
        new T.CylinderGeometry(0.16, 0.2, 1.08, 8),
        hullMat,
      );
      ped.position.set(hx, 2.8, -10.2);
      g.add(ped);
      const wheel = new T.Mesh(
        new T.TorusGeometry(0.68, 0.036, 8, 18),
        silverMat,
      );
      wheel.position.set(hx, 3.18, -10.4);
      g.add(wheel);
    }

    const mastH = 38.0;
    const mast = new T.Mesh(
      new T.CylinderGeometry(0.14, 0.38, mastH, 10),
      mastMat,
    );
    mast.position.set(0, 2.3 + mastH * 0.5, 1.4);
    g.add(mast);

    const spreaderHeights = [13.5, 22.0, 30.0];
    const spreaderWidths = [5.4, 4.2, 2.8];
    for (let i = 0; i < 3; i++) {
      const spreader = new T.Mesh(
        new T.BoxGeometry(spreaderWidths[i], 0.12, 0.26),
        mastMat,
      );
      spreader.position.set(0, spreaderHeights[i], 1.15);
      g.add(spreader);
    }

    const bowsprit = new T.Mesh(
      new T.CylinderGeometry(0.07, 0.13, 5.8, 8),
      hullMat,
    );
    bowsprit.rotation.x = Math.PI / 2 - 0.1;
    bowsprit.position.set(0, 2.85, 18.8);
    g.add(bowsprit);

    const boom = new T.Mesh(
      new T.CylinderGeometry(0.16, 0.18, 14.2, 8),
      mastMat,
    );
    boom.rotation.x = Math.PI / 2;
    boom.position.set(0, 5.6, -5.8);
    g.add(boom);

    const sailBag = new T.Mesh(
      makeCapsuleGeometry(0.42, 13.0, 5, 10),
      sailBagMat,
    );
    sailBag.rotation.x = Math.PI / 2;
    sailBag.position.set(0, 6.06, -5.8);
    g.add(sailBag);

    const rigPts = [
      0, 39.8, 1.4, 0, 2.95, 21.4, 0, 39.8, 1.4, 0, 2.25, -17.2, 0, 39.8, 1.4,
      3.75, 2.25, 0.9, 0, 39.8, 1.4, -3.75, 2.25, 0.9, 0, 30.0, 1.4, 1.4, 30.0,
      1.15, 0, 30.0, 1.4, -1.4, 30.0, 1.15, 0, 22.0, 1.4, 2.1, 22.0, 1.15, 0,
      22.0, 1.4, -2.1, 22.0, 1.15,
    ];
    const rigGeo = new T.BufferGeometry();
    rigGeo.setAttribute(
      "position",
      new T.Float32BufferAttribute(new Float32Array(rigPts), 3),
    );
    const rigLines = new T.LineSegments(rigGeo, rigLineMat);
    g.add(rigLines);
    const keepSet = new Set([rigLines]);
    return finalizeAsset(g, keepSet);
  }

  // 4) CasinoDeMonteCarlo (-4m skirt)
  function buildCasinoDeMonteCarlo() {
    const g = new T.Group();
    g.name = "CasinoDeMonteCarlo";
    const keepSet = new Set();
    const stoneMat = makeFacadeMat(0xf2e5cf, texLimestone, 0.72, 0.04);
    const trimMat = trackMat(
      new T.MeshStandardMaterial({
        map: texLimestone,
        color: 0xdcccb0,
        roughness: 0.68,
        metalness: 0.05,
      }),
    );
    const winMat = trackMat(
      new T.MeshStandardMaterial({
        map: texBeauxArtsWin,
        emissiveMap: texWindowGlow,
        emissive: 0xffc66d,
        emissiveIntensity: 0.25,
        roughness: 0.32,
        metalness: 0.35,
      }),
    );
    const copperMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x5d9c8f,
        roughness: 0.34,
        metalness: 0.62,
      }),
    );
    const goldMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xe6b83a,
        roughness: 0.26,
        metalness: 0.9,
      }),
    );
    const glassCanopyMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x1e3a52,
        roughness: 0.14,
        metalness: 0.85,
        transparent: true,
        opacity: 0.72,
      }),
    );
    const clockMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xfef3c7,
        emissive: 0xffd27d,
        emissiveIntensity: 0.4,
        roughness: 0.3,
      }),
    );
    const lawnMat = trackMat(
      new T.MeshStandardMaterial({ color: 0x3b6e3c, roughness: 0.92 }),
    );
    const waterMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x1e88a8,
        roughness: 0.12,
        metalness: 0.72,
      }),
    );
    const jetMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xd8f3ff,
        emissive: 0x9ad8f5,
        emissiveIntensity: 0.6,
        transparent: true,
        opacity: 0.75,
        roughness: 0.2,
      }),
    );
    animHandles.windowGlowMats.push(winMat);

    // Retaining-wall plinth down to y = -4.0m
    const plinth = new T.Mesh(makeBox(82, 5.2, 40, 0.08), retainingWallMat);
    plinth.position.set(0, -1.4, 0);
    g.add(plinth);
    const mainHall = new T.Mesh(makeBox(62, 17.5, 28, 0.08), winMat);
    mainHall.position.set(0, 10.4, 0);
    g.add(mainHall);
    const cornice = new T.Mesh(makeBox(65, 1.35, 30.5, 0.08), stoneMat);
    cornice.position.set(0, 19.6, 0);
    g.add(cornice);
    const balustrade = new T.Mesh(makeBox(63.5, 1.5, 29, 0.08), trimMat);
    balustrade.position.set(0, 21.0, 0);
    g.add(balustrade);

    const pedShape = new T.Shape();
    pedShape.moveTo(-13.5, 0);
    pedShape.lineTo(13.5, 0);
    pedShape.lineTo(0, 5.4);
    pedShape.closePath();
    const pedGeo = new T.ExtrudeGeometry(pedShape, {
      depth: 2.2,
      bevelEnabled: true,
      bevelThickness: 0.25,
      bevelSize: 0.25,
      bevelSegments: 2,
    });
    applyBoxProjectedUVs(pedGeo, 0.12);
    const ped = new T.Mesh(pedGeo, stoneMat);
    ped.position.set(0, 20.1, 13.8);
    g.add(ped);

    const canopy = new T.Mesh(makeBox(22, 0.35, 8.5, 0.1), glassCanopyMat);
    canopy.position.set(0, 6.2, 17.5);
    g.add(canopy);
    const canopyFrame = new T.Mesh(
      new T.BoxGeometry(22.4, 0.45, 0.45),
      goldMat,
    );
    canopyFrame.position.set(0, 6.2, 21.7);
    g.add(canopyFrame);
    for (const cx of [-9.5, -3.5, 3.5, 9.5]) {
      const col = new T.Mesh(
        new T.CylinderGeometry(0.32, 0.38, 6.2, 10),
        stoneMat,
      );
      col.position.set(cx, 3.1, 20.8);
      g.add(col);
    }

    const domeGeo = new T.LatheGeometry(
      [
        new T.Vector2(4.6, 0),
        new T.Vector2(4.8, 1.1),
        new T.Vector2(4.1, 3.2),
        new T.Vector2(2.6, 5.2),
        new T.Vector2(1.2, 6.4),
        new T.Vector2(0.05, 6.8),
      ],
      16,
    );
    for (const sx of [-31.5, 31.5]) {
      const tower = new T.Mesh(makeBox(11.5, 22.5, 11.5, 0.1), stoneMat);
      tower.position.set(sx, 11.2, 9.2);
      g.add(tower);
      const clockFace = new T.Mesh(new T.CircleGeometry(2.0, 16), clockMat);
      clockFace.position.set(sx, 17.5, 15.05);
      g.add(clockFace);
      const dome = new T.Mesh(domeGeo, copperMat);
      dome.position.set(sx, 22.4, 9.2);
      g.add(dome);
      const finial = new T.Mesh(
        new T.CylinderGeometry(0.12, 0.25, 2.8, 8),
        goldMat,
      );
      finial.position.set(sx, 30.2, 9.2);
      g.add(finial);
    }

    const fZ = 34;
    const lawn = new T.Mesh(
      new T.CylinderGeometry(20, 20.4, 0.28, 24),
      lawnMat,
    );
    lawn.position.set(0, 0.14, fZ);
    g.add(lawn);
    const basinRim = new T.Mesh(
      new T.TorusGeometry(10.5, 0.85, 8, 24),
      trimMat,
    );
    basinRim.rotation.x = Math.PI / 2;
    basinRim.position.set(0, 0.65, fZ);
    g.add(basinRim);
    const mirrorWater = new T.Mesh(new T.CircleGeometry(10.2, 24), waterMat);
    mirrorWater.rotation.x = -Math.PI / 2;
    mirrorWater.position.set(0, 0.72, fZ);
    g.add(mirrorWater);
    const jetRing = new T.Mesh(new T.TorusGeometry(2.6, 0.12, 8, 16), jetMat);
    jetRing.rotation.x = Math.PI / 2;
    jetRing.position.set(0, 0.82, fZ);
    g.add(jetRing);
    animHandles.fountainRings.push(jetRing);
    keepSet.add(jetRing);

    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + 0.35;
      const px = Math.cos(ang) * 16.5,
        pz = fZ + Math.sin(ang) * 16.5;
      const planter = new T.Mesh(
        new T.CylinderGeometry(1.5, 1.3, 0.9, 10),
        trimMat,
      );
      planter.position.set(px, 0.45, pz);
      g.add(planter);
      const palm = makePalmTree(7.5 + (i % 2) * 1.4, keepSet);
      palm.position.set(px, 0.85, pz);
      g.add(palm);
    }
    return finalizeAsset(g, keepSet);
  }

  // 5) HotelDeParisAndCafe (-4m skirt)
  function buildHotelDeParisAndCafe() {
    const g = new T.Group();
    g.name = "HotelDeParisAndCafe";
    const keepSet = new Set();
    const stoneMat = makeFacadeMat(0xede7dc, texLimestone, 0.74, 0.04);
    const winMat = trackMat(
      new T.MeshStandardMaterial({
        map: texBeauxArtsWin,
        emissiveMap: texWindowGlow,
        emissive: 0xffc46b,
        emissiveIntensity: 0.25,
        roughness: 0.34,
        metalness: 0.32,
      }),
    );
    const shopMat = trackMat(
      new T.MeshStandardMaterial({
        map: texShopfront,
        emissiveMap: texShopfront,
        emissive: 0xffd088,
        emissiveIntensity: 0.45,
        roughness: 0.3,
      }),
    );
    const mansardMat = trackMat(
      new T.MeshStandardMaterial({
        map: texSlateMansard,
        roughness: 0.62,
        metalness: 0.28,
      }),
    );
    const copperMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x5d9c8f,
        roughness: 0.36,
        metalness: 0.6,
      }),
    );
    const awningMat = trackMat(
      new T.MeshStandardMaterial({
        map: texAwningStripe,
        roughness: 0.82,
        side: DOUBLE_SIDE,
      }),
    );
    const ironMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x1a1e24,
        roughness: 0.4,
        metalness: 0.85,
      }),
    );
    const hedgeMat = trackMat(
      new T.MeshStandardMaterial({ color: 0x255233, roughness: 0.9 }),
    );
    const chimMat = trackMat(
      new T.MeshStandardMaterial({ color: 0xb06b4e, roughness: 0.8 }),
    );
    animHandles.windowGlowMats.push(winMat, shopMat);

    const base = new T.Mesh(makeBox(66, 4.0, 28, 0.08), retainingWallMat);
    base.position.set(0, -2.0, 0);
    g.add(base);
    const groundFloor = new T.Mesh(makeBox(62, 5.2, 24, 0.1), shopMat);
    groundFloor.position.set(0, 2.6, 0);
    g.add(groundFloor);
    const upperBlock = new T.Mesh(makeBox(62, 16.5, 24, 0.08), winMat);
    upperBlock.position.set(0, 13.4, 0);
    g.add(upperBlock);

    for (const by of [5.3, 10.6, 15.9, 21.5]) {
      const ledge = new T.Mesh(makeBox(63.4, 0.55, 25.4, 0.08), stoneMat);
      ledge.position.set(0, by, 0);
      g.add(ledge);
    }
    for (let bx = -26; bx <= 26; bx += 8.6) {
      const balc = new T.Mesh(new T.BoxGeometry(3.8, 0.95, 1.0), ironMat);
      balc.position.set(bx, 11.4, 12.6);
      g.add(balc);
    }

    const mansard = new T.Mesh(makeBox(60.5, 4.2, 22.5, 0.1), mansardMat);
    mansard.position.set(0, 23.6, 0);
    g.add(mansard);
    for (const cx of [-22, -6, 10, 24]) {
      const chim = new T.Mesh(new T.BoxGeometry(1.4, 3.0, 1.4), chimMat);
      chim.position.set(cx, 26.8, -6);
      g.add(chim);
    }

    const cupola = new T.Mesh(
      new T.SphereGeometry(5.2, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
      copperMat,
    );
    cupola.position.set(22, 25.2, 7.5);
    g.add(cupola);
    const flag = makeFlagPole(7.5, 2.8, 1.4, keepSet);
    flag.position.set(22, 30.0, 7.5);
    g.add(flag);

    const cafeZ = 22.5;
    const cafeDeck = new T.Mesh(makeBox(44, 0.45, 12, 0.1), stoneMat);
    cafeDeck.position.set(-4, 0.22, cafeZ);
    g.add(cafeDeck);
    const cafeBody = new T.Mesh(makeBox(36, 5.2, 7.5, 0.1), shopMat);
    cafeBody.position.set(-4, 2.8, cafeZ + 1.5);
    g.add(cafeBody);
    const awning = new T.Mesh(new T.PlaneGeometry(36, 4.2), awningMat);
    awning.rotation.x = -Math.PI / 2 + 0.36;
    awning.position.set(-4, 4.1, cafeZ - 3.6);
    g.add(awning);

    for (let ux = -18; ux <= 10; ux += 7) {
      const pole = new T.Mesh(
        new T.CylinderGeometry(0.06, 0.06, 2.8, 8),
        ironMat,
      );
      pole.position.set(ux, 1.6, cafeZ - 3.5);
      g.add(pole);
      const umb = new T.Mesh(new T.ConeGeometry(2.2, 0.85, 8), awningMat);
      umb.position.set(ux, 3.1, cafeZ - 3.5);
      g.add(umb);
      const hedge = new T.Mesh(new T.BoxGeometry(3.2, 1.1, 0.9), hedgeMat);
      hedge.position.set(ux, 0.95, cafeZ - 5.5);
      g.add(hedge);
    }
    return finalizeAsset(g, keepSet);
  }

  // 6) FairmontMonteCarlo (-4m piers/seawall)
  function buildFairmontMonteCarlo() {
    const g = new T.Group();
    g.name = "FairmontMonteCarlo";
    const whiteMat = makeFacadeMat(0xede7dc, texLimestone, 0.55, 0.06);
    const concMat = retainingWallMat;
    const glassMat = trackMat(
      new T.MeshStandardMaterial({
        map: texGlassRibbon,
        color: 0x162638,
        roughness: 0.14,
        metalness: 0.88,
      }),
    );
    const roadMat = trackMat(
      new T.MeshStandardMaterial({ map: texAsphalt, roughness: 0.82 }),
    );
    const poolMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x18c4d8,
        emissive: 0x0ca4b8,
        emissiveIntensity: 0.65,
        roughness: 0.14,
      }),
    );
    const woodMat = trackMat(
      new T.MeshStandardMaterial({
        map: texTeak,
        color: 0x8b6845,
        roughness: 0.78,
      }),
    );

    // Solid grounded stone retaining foundation down to local y = -6.0 m + solid limestone podium
    const stoneWallMat = trackMat(
      new T.MeshStandardMaterial({
        map: sharedTextures.stoneTex || texMasonryStone,
        color: 0xd8d0c2,
        roughness: 0.88,
        metalness: 0.04,
      }),
    );
    const foundation = new T.Mesh(makeBox(128, 8.4, 44.2, 0.08), stoneWallMat);
    foundation.position.set(0, -1.8, 0);
    g.add(foundation);
    const podium = new T.Mesh(makeBox(130, 4.2, 45.4, 0.08), whiteMat);
    podium.position.set(0, 4.2, 0);
    g.add(podium);
    const podiumBaseFloor = new T.Mesh(
      makeBox(128.4, 0.8, 44.4, 0.08),
      whiteMat,
    );
    podiumBaseFloor.position.set(0, 6.4, 0);
    g.add(podiumBaseFloor);

    const deckBaseY = 6.2;
    for (let i = 0; i < 6; i++) {
      const len = 128 - i * 10,
        dep = 44 - i * 3.8,
        y = deckBaseY + i * 4.2;
      const glass = new T.Mesh(
        makeBox(len - 2.4, 3.1, dep - 2.4, 0.08),
        glassMat,
      );
      glass.position.set(0, y + 1.85, -i * 1.2);
      g.add(glass);
      const slab = new T.Mesh(makeBox(len, 1.15, dep, 0.08), whiteMat);
      slab.position.set(0, y + 3.65, -i * 1.2);
      g.add(slab);
    }

    const roofY = deckBaseY + 6 * 4.2;
    const woodDeck = new T.Mesh(makeBox(46, 0.35, 20, 0.12), woodMat);
    woodDeck.position.set(0, roofY + 0.15, -6);
    g.add(woodDeck);
    const pool = new T.Mesh(new T.PlaneGeometry(26, 10.5), poolMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(0, roofY + 0.38, -6);
    g.add(pool);
    return finalizeAsset(g);
  }

  // 7) SainteDevoteAndViaduct (-4m skirt)
  function buildSainteDevoteAndViaduct() {
    const g = new T.Group();
    g.name = "SainteDevoteAndViaduct";
    const chapelStone = makeFacadeMat(0xe8c9a8, texLimestone, 0.78, 0.03);
    const roofMat = trackMat(
      new T.MeshStandardMaterial({ map: texTerracotta, roughness: 0.8 }),
    );
    const viaductMat = trackMat(
      new T.MeshStandardMaterial({
        map: texMasonryStone,
        color: 0xbcb09a,
        roughness: 0.84,
      }),
    );
    const roseMat = trackMat(
      new T.MeshStandardMaterial({
        map: texRoseWindow,
        emissiveMap: texRoseWindow,
        emissive: 0xffd088,
        emissiveIntensity: 0.75,
        roughness: 0.25,
      }),
    );
    const darkArchMat = trackMat(
      new T.MeshStandardMaterial({ color: 0x16181c, roughness: 0.96 }),
    );
    const crossMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x3b3022,
        metalness: 0.7,
        roughness: 0.4,
      }),
    );
    animHandles.windowGlowMats.push(roseMat);

    const base = new T.Mesh(makeBox(48, 4.5, 34, 0.08), retainingWallMat);
    base.position.set(0, -1.75, 0);
    g.add(base);
    const nave = new T.Mesh(makeBox(11.5, 9.5, 16, 0.12), chapelStone);
    nave.position.set(-4, 5.2, 6);
    g.add(nave);

    const gableShape = new T.Shape();
    gableShape.moveTo(-6.2, 0);
    gableShape.lineTo(6.2, 0);
    gableShape.lineTo(0, 4.4);
    gableShape.closePath();
    const roofGeo = new T.ExtrudeGeometry(gableShape, {
      depth: 16.6,
      bevelEnabled: false,
    });
    applyBoxProjectedUVs(roofGeo, 0.15);
    const roof = new T.Mesh(roofGeo, roofMat);
    roof.position.set(-4, 9.8, -2.3);
    g.add(roof);

    const portal = new T.Mesh(new T.BoxGeometry(3.2, 4.4, 0.8), darkArchMat);
    portal.position.set(-4, 2.7, 13.9);
    g.add(portal);
    const rose = new T.Mesh(new T.CircleGeometry(1.85, 18), roseMat);
    rose.position.set(-4, 7.6, 14.12);
    g.add(rose);

    const bellTower = new T.Mesh(makeBox(4.2, 18.5, 4.2, 0.12), chapelStone);
    bellTower.position.set(3.2, 9.25, 11.2);
    g.add(bellTower);
    const spire = new T.Mesh(new T.ConeGeometry(3.0, 4.6, 4), roofMat);
    spire.rotation.y = Math.PI / 4;
    spire.position.set(3.2, 20.8, 11.2);
    g.add(spire);
    const crossV = new T.Mesh(new T.BoxGeometry(0.18, 2.2, 0.18), crossMat);
    crossV.position.set(3.2, 23.6, 11.2);
    g.add(crossV);

    const viaShape = new T.Shape();
    viaShape.moveTo(-22, 0);
    viaShape.lineTo(-22, 18);
    viaShape.lineTo(22, 18);
    viaShape.lineTo(22, 0);
    viaShape.lineTo(10.5, 0);
    viaShape.absarc(0, 6.0, 10.5, 0, Math.PI, false);
    viaShape.lineTo(-22, 0);
    const viaGeo = new T.ExtrudeGeometry(viaShape, {
      depth: 7.5,
      bevelEnabled: true,
      bevelThickness: 0.25,
      bevelSize: 0.25,
      bevelSegments: 2,
    });
    applyBoxProjectedUVs(viaGeo, 0.08);
    const viaduct = new T.Mesh(viaGeo, viaductMat);
    viaduct.position.set(0, 0.2, -10.5);
    g.add(viaduct);
    const parapet = new T.Mesh(makeBox(45, 1.35, 8.6, 0.1), chapelStone);
    parapet.position.set(0, 18.8, -6.75);
    g.add(parapet);

    for (let s = 0; s < 10; s++) {
      const step = new T.Mesh(makeBox(4.2, 0.45, 1.0, 0.15), viaductMat);
      step.position.set(14, 0.5 + s * 0.45, 12 - s * 1.1);
      g.add(step);
    }
    return finalizeAsset(g);
  }

  // 8) TunnelLouisII
  function buildTunnelLouisII() {
    const g = new T.Group();
    g.name = "TunnelLouisII";
    const acousticMat = trackMat(
      new T.MeshStandardMaterial({ map: texAcousticWall, roughness: 0.85 }),
    );
    const roadMat = trackMat(
      new T.MeshStandardMaterial({
        map: texAsphalt,
        roughness: 0.72,
        metalness: 0.08,
      }),
    );
    const chevronMat = trackMat(
      new T.MeshStandardMaterial({
        map: texChevron,
        roughness: 0.35,
        emissive: 0x3a0808,
        emissiveIntensity: 0.25,
      }),
    );
    const cliffMat = trackMat(
      new T.MeshStandardMaterial({ map: texCliff, roughness: 0.92 }),
    );
    const walkMat = trackMat(
      new T.MeshStandardMaterial({
        map: texConcrete,
        color: 0x7b828e,
        roughness: 0.82,
      }),
    );
    const ledMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xfff0d4,
        emissive: 0xffaa44,
        emissiveIntensity: 1.4,
        roughness: 0.2,
      }),
    );
    const alcoveBlue = trackMat(
      new T.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0ea5e9,
        emissiveIntensity: 1.2,
        roughness: 0.3,
      }),
    );
    const alcoveAmber = trackMat(
      new T.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.2,
        roughness: 0.3,
      }),
    );
    const jetFanMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x2a313c,
        roughness: 0.4,
        metalness: 0.8,
      }),
    );
    animHandles.tunnelLedMats.push(ledMat);

    const segs = 12,
      radius = 350;
    for (let i = 0; i < segs; i++) {
      const seg = new T.Group();
      const zPos = (i - (segs - 1) * 0.5) * 5.0;
      const xOff = (zPos * zPos) / (2 * radius);
      seg.position.set(xOff, 0, zPos);
      seg.rotation.y = -Math.atan2(zPos, radius);

      const base = new T.Mesh(makeBox(17.5, 2.5, 5.2, 0.12), walkMat);
      base.position.set(0, -1.25, 0);
      seg.add(base);
      const road = new T.Mesh(new T.PlaneGeometry(14.5, 5.2), roadMat);
      road.rotation.x = -Math.PI / 2;
      road.position.set(0, 0.04, 0);
      seg.add(road);

      for (const side of [-1, 1]) {
        const walk = new T.Mesh(makeBox(1.3, 0.25, 5.2, 0.15), walkMat);
        walk.position.set(side * 7.8, 0.125, 0);
        seg.add(walk);
      }
      const inlandWall = new T.Mesh(makeBox(0.9, 6.2, 5.2, 0.12), acousticMat);
      inlandWall.position.set(-8.6, 3.1, 0);
      seg.add(inlandWall);
      if (i % 2 === 0) {
        const chev = new T.Mesh(new T.PlaneGeometry(1.2, 1.2), chevronMat);
        chev.rotation.y = Math.PI / 2;
        chev.position.set(-8.12, 2.2, 0);
        seg.add(chev);
      }
      if (i === 3 || i === 8) {
        const alcove = new T.Mesh(
          new T.BoxGeometry(0.35, 2.6, 1.8),
          i === 3 ? alcoveBlue : alcoveAmber,
        );
        alcove.position.set(-8.08, 1.3, 0);
        seg.add(alcove);
      }
      const pillar = new T.Mesh(makeBox(1.4, 6.2, 1.8, 0.12), walkMat);
      pillar.position.set(8.4, 3.1, -1.6);
      seg.add(pillar);
      const topBeam = new T.Mesh(makeBox(1.6, 1.3, 5.2, 0.12), walkMat);
      topBeam.position.set(8.4, 5.55, 0);
      seg.add(topBeam);
      const roof = new T.Mesh(makeBox(18.6, 1.1, 5.3, 0.12), acousticMat);
      roof.position.set(0, 6.35, 0);
      seg.add(roof);

      for (const lx of [-4.2, 4.2]) {
        const strip = new T.Mesh(new T.BoxGeometry(0.45, 0.16, 5.15), ledMat);
        strip.position.set(lx, 5.7, 0);
        seg.add(strip);
      }
      if (i === 2 || i === 9) {
        for (const fx of [-2.4, 2.4]) {
          const fan = new T.Mesh(
            new T.CylinderGeometry(0.55, 0.55, 2.4, 10),
            jetFanMat,
          );
          fan.rotation.x = Math.PI / 2;
          fan.position.set(fx, 5.1, 0);
          seg.add(fan);
        }
      }
      g.add(seg);
    }

    const cliffOverhang = new T.Mesh(makeDodecahedronGeometry(12, 1), cliffMat);
    cliffOverhang.scale.set(1.8, 0.65, 0.9);
    cliffOverhang.position.set(-2, 11.5, 28);
    g.add(cliffOverhang);
    return finalizeAsset(g);
  }

  // 9) PalaisPrincierLeRocher (-4m cliff base)
  function buildPalaisPrincierLeRocher() {
    const g = new T.Group();
    g.name = "PalaisPrincierLeRocher";
    const keepSet = new Set();
    const cliffMat = trackMat(
      new T.MeshStandardMaterial({ map: texCliff, roughness: 0.94 }),
    );
    const rampartMat = trackMat(
      new T.MeshStandardMaterial({
        map: texMasonryStone,
        color: 0xcabca4,
        roughness: 0.86,
      }),
    );
    const palaceMat = makeFacadeMat(0xf2e5cf, texLimestone, 0.72, 0.04);
    const roofMat = trackMat(
      new T.MeshStandardMaterial({ map: texTerracotta, roughness: 0.78 }),
    );

    const cliffGeo = new T.CylinderGeometry(42, 74, 67, 16, 7);
    const pos = cliffGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i),
        vy = pos.getY(i),
        vz = pos.getZ(i);
      if (vy < 30 && vy > -31) {
        const n = Math.sin(vx * 0.08 + vy * 0.14) * Math.cos(vz * 0.09) * 4.8;
        pos.setX(i, vx + n);
        pos.setZ(i, vz + n * 0.8);
      }
    }
    cliffGeo.computeVertexNormals();
    const cliff = new T.Mesh(cliffGeo, cliffMat);
    cliff.scale.set(1.12, 1.0, 0.78);
    cliff.position.set(0, 29.5, 0);
    g.add(cliff);

    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      const r = 68 + (i % 4) * 3.5;
      const rock = new T.Mesh(
        makeDodecahedronGeometry(3.5 + (i % 3) * 1.4, 0),
        cliffMat,
      );
      rock.position.set(
        Math.cos(ang) * r * 1.05,
        0.4,
        Math.sin(ang) * r * 0.75,
      );
      rock.rotation.set(i * 0.4, i * 0.7, i * 0.2);
      g.add(rock);
    }

    const crestY = 62.0;
    const rampartWall = new T.Mesh(makeBox(66, 7.5, 42, 0.08), rampartMat);
    rampartWall.position.set(0, crestY + 1.5, 0);
    g.add(rampartWall);

    for (const tx of [-33, 33]) {
      for (const tz of [-21, 21]) {
        const turret = new T.Mesh(
          new T.CylinderGeometry(3.8, 4.2, 11.5, 10),
          rampartMat,
        );
        turret.position.set(tx, crestY + 3.5, tz);
        g.add(turret);
        const cap = new T.Mesh(new T.ConeGeometry(4.4, 4.0, 10), roofMat);
        cap.position.set(tx, crestY + 11.2, tz);
        g.add(cap);
      }
    }

    const palaceMain = new T.Mesh(makeBox(46, 11.5, 24, 0.1), palaceMat);
    palaceMain.position.set(0, crestY + 10.5, -2);
    g.add(palaceMain);
    const palaceRoof = new T.Mesh(makeBox(47.2, 2.2, 25.2, 0.1), roofMat);
    palaceRoof.position.set(0, crestY + 17.2, -2);
    g.add(palaceRoof);
    const clockTower = new T.Mesh(makeBox(9.5, 19.5, 9.5, 0.1), palaceMat);
    clockTower.position.set(0, crestY + 15.0, 4);
    g.add(clockTower);
    const clockCap = new T.Mesh(new T.ConeGeometry(6.8, 5.2, 4), roofMat);
    clockCap.rotation.y = Math.PI / 4;
    clockCap.position.set(0, crestY + 27.2, 4);
    g.add(clockCap);
    const flag = makeFlagPole(14, 4.8, 2.5, keepSet);
    flag.position.set(-16, crestY + 17.5, 4);
    g.add(flag);
    return finalizeAsset(g, keepSet);
  }

  // 10) StoneQuayAndPontoon
  function buildStoneQuayAndPontoon() {
    const g = new T.Group();
    g.name = "StoneQuayAndPontoon";
    const wallMat = trackMat(
      new T.MeshStandardMaterial({ map: texAshlar, roughness: 0.88 }),
    );
    const copeMat = trackMat(
      new T.MeshStandardMaterial({ map: texGranite, roughness: 0.72 }),
    );
    const teakMat = trackMat(
      new T.MeshStandardMaterial({ map: texTeak, roughness: 0.72 }),
    );
    const ironMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x1b2028,
        roughness: 0.45,
        metalness: 0.86,
      }),
    );
    const aluMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xc8d2de,
        roughness: 0.28,
        metalness: 0.9,
      }),
    );
    const brassMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xd9b15f,
        roughness: 0.26,
        metalness: 0.92,
      }),
    );
    const ropeMat = trackMat(
      new T.MeshStandardMaterial({ color: 0xb89d72, roughness: 0.94 }),
    );
    const carpetMat = trackMat(
      new T.MeshStandardMaterial({ color: 0x9e1c22, roughness: 0.92 }),
    );
    const pontoonMat = trackMat(
      new T.MeshStandardMaterial({ color: 0xe6eaf0, roughness: 0.5 }),
    );
    const oliveMat = trackMat(
      new T.MeshStandardMaterial({ color: 0x3b593c, roughness: 0.9 }),
    );
    const ledGreen = trackMat(
      new T.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x10b981,
        emissiveIntensity: 1.8,
        roughness: 0.25,
      }),
    );
    animHandles.ledGlowMats.push(ledGreen);

    const wall = new T.Mesh(makeBox(14, 6.6, 40, 0.1), wallMat);
    wall.position.set(-7, -1.7, 0);
    g.add(wall);
    const coping = new T.Mesh(makeBox(14.5, 0.36, 40.4, 0.1), copeMat);
    coping.position.set(-7, 1.44, 0);
    g.add(coping);

    const bollardProfile = [
      new T.Vector2(0.0, 0),
      new T.Vector2(0.32, 0),
      new T.Vector2(0.28, 0.14),
      new T.Vector2(0.18, 0.24),
      new T.Vector2(0.16, 0.56),
      new T.Vector2(0.26, 0.68),
      new T.Vector2(0.26, 0.78),
      new T.Vector2(0.0, 0.78),
    ];
    const bollardGeo = new T.LatheGeometry(bollardProfile, 10);

    for (let i = 0; i < 5; i++) {
      const bz = -16 + i * 8;
      const plate = new T.Mesh(new T.BoxGeometry(0.85, 0.08, 0.85), ironMat);
      plate.position.set(-1.1, 1.66, bz);
      g.add(plate);
      const bol = new T.Mesh(bollardGeo, ironMat);
      bol.position.set(-1.1, 1.66, bz);
      g.add(bol);
      const crossT = new T.Mesh(new T.BoxGeometry(0.22, 0.18, 0.96), ironMat);
      crossT.position.set(-1.1, 2.28, bz);
      g.add(crossT);

      const coil = new T.Mesh(new T.TorusGeometry(0.34, 0.065, 6, 12), ropeMat);
      coil.rotation.x = Math.PI / 2;
      coil.position.set(-1.1, 1.72, bz);
      g.add(coil);

      const fender = new T.Mesh(
        new T.CylinderGeometry(0.36, 0.36, 1.65, 8),
        ironMat,
      );
      fender.position.set(0.45, 0.55, bz + 4);
      g.add(fender);
    }

    const carpet = new T.Mesh(new T.BoxGeometry(10.5, 0.05, 3.6), carpetMat);
    carpet.position.set(-6.0, 1.64, 0);
    g.add(carpet);
    for (const sz of [-1.9, 1.9]) {
      for (const sx of [-10, -6.5, -3]) {
        const post = new T.Mesh(
          new T.CylinderGeometry(0.05, 0.065, 0.96, 8),
          brassMat,
        );
        post.position.set(sx, 2.1, sz);
        g.add(post);
      }
      const ropeCurve = new T.CatmullRomCurve3([
        new T.Vector3(-10, 2.48, sz),
        new T.Vector3(-8.25, 2.22, sz),
        new T.Vector3(-6.5, 2.48, sz),
        new T.Vector3(-4.75, 2.22, sz),
        new T.Vector3(-3, 2.48, sz),
      ]);
      g.add(
        new T.Mesh(
          new T.TubeGeometry(ropeCurve, 14, 0.032, 6, false),
          carpetMat,
        ),
      );
    }

    for (const sz of [-2.8, 2.8]) {
      const urn = new T.Mesh(
        new T.CylinderGeometry(0.58, 0.42, 0.72, 10),
        copeMat,
      );
      urn.position.set(-1.5, 1.98, sz);
      g.add(urn);
      const bush = new T.Mesh(makeDodecahedronGeometry(0.58, 1), oliveMat);
      bush.position.set(-1.5, 2.75, sz);
      g.add(bush);
    }

    const ramp = new T.Mesh(new T.BoxGeometry(5.8, 0.16, 2.2), aluMat);
    ramp.rotation.z = -0.18;
    ramp.position.set(2.8, 1.05, 0);
    g.add(ramp);
    for (const rz of [-1.05, 1.05]) {
      const rail = new T.Mesh(new T.BoxGeometry(5.8, 0.9, 0.08), aluMat);
      rail.rotation.z = -0.18;
      rail.position.set(2.8, 1.5, rz);
      g.add(rail);
    }

    const pierGroup = new T.Group();
    const pontoons = new T.Mesh(new T.BoxGeometry(22, 0.95, 4.1), pontoonMat);
    pontoons.position.set(16.2, -0.18, 0);
    pierGroup.add(pontoons);
    const teakDeck = new T.Mesh(makeBox(21.6, 0.18, 3.8, 0.15), teakMat);
    teakDeck.position.set(16.2, 0.36, 0);
    pierGroup.add(teakDeck);
    for (const px of [9.5, 16.5, 23.5]) {
      const ped = new T.Mesh(new T.BoxGeometry(0.42, 1.18, 0.36), aluMat);
      ped.position.set(px, 0.96, -1.45);
      pierGroup.add(ped);
      const led = new T.Mesh(new T.SphereGeometry(0.06, 8, 6), ledGreen);
      led.position.set(px, 1.38, -1.25);
      pierGroup.add(led);
    }
    finalizeAsset(pierGroup);
    g.add(pierGroup);
    animHandles.harborSwellObjects.push({
      obj: pierGroup,
      baseY: 0,
      amp: 0.08,
      freq: 1.05,
      phase: 0.3,
    });

    const keepSet = new Set([pierGroup]);
    return finalizeAsset(g, keepSet);
  }

  // 11) StadeNautiquePool
  function buildStadeNautiquePool() {
    const g = new T.Group();
    g.name = "StadeNautiquePool";
    const deckMat = trackMat(
      new T.MeshStandardMaterial({ color: 0xf1efe9, roughness: 0.72 }),
    );
    const seawallMat = trackMat(
      new T.MeshStandardMaterial({ map: texAshlar, roughness: 0.88 }),
    );
    const terraMat = trackMat(
      new T.MeshStandardMaterial({ color: 0xc26e4e, roughness: 0.8 }),
    );
    const chromeMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xd8e2ec,
        roughness: 0.2,
        metalness: 0.94,
      }),
    );
    const slideBlueMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x1070d4,
        roughness: 0.26,
        metalness: 0.12,
      }),
    );
    const diveBlueMat = trackMat(
      new T.MeshStandardMaterial({ color: 0x155ea8, roughness: 0.65 }),
    );
    const glassMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x38bdf8,
        roughness: 0.14,
        metalness: 0.65,
        transparent: true,
        opacity: 0.38,
      }),
    );
    const poolFloorMat = trackMat(
      new T.MeshStandardMaterial({ map: texOlympicPool, roughness: 0.42 }),
    );
    const poolWaterMat = trackMat(
      new T.MeshStandardMaterial({
        map: texPoolCaustics,
        color: 0x26d0e6,
        roughness: 0.16,
        metalness: 0.55,
        transparent: true,
        opacity: 0.68,
      }),
    );
    const umbMat = trackMat(
      new T.MeshStandardMaterial({
        map: texStripeBlueWhite,
        roughness: 0.78,
        side: DOUBLE_SIDE,
      }),
    );
    const pavMat = makeFacadeMat(0xf2e5cf, texLimestone, 0.78, 0.04);
    const signMat = trackMat(
      new T.MeshStandardMaterial({ map: texPoolSign, roughness: 0.45 }),
    );
    const ropeMats = [0xc62428, 0xf8fafc, 0x1565c0].map((c) =>
      trackMat(new T.MeshStandardMaterial({ color: c, roughness: 0.6 })),
    );

    const base = new T.Mesh(makeBox(56, 5.2, 28, 0.08), seawallMat);
    base.position.set(0, -2.6, 0);
    g.add(base);
    const coping = new T.Mesh(makeBox(56.4, 0.36, 28.4, 0.08), deckMat);
    coping.position.set(0, 0.18, 0);
    g.add(coping);

    const poolFloor = new T.Mesh(new T.PlaneGeometry(42, 16), poolFloorMat);
    poolFloor.rotation.x = -Math.PI / 2;
    poolFloor.position.set(-2, 0.39, 0);
    g.add(poolFloor);

    const poolWater = new T.Mesh(new T.PlaneGeometry(42, 16), poolWaterMat);
    poolWater.rotation.x = -Math.PI / 2;
    poolWater.position.set(-2, 0.48, 0);
    g.add(poolWater);

    for (let i = 1; i <= 7; i++) {
      const lz = -8 + i * 2.0;
      const lane = new T.Mesh(
        new T.CylinderGeometry(0.08, 0.08, 41.2, 6),
        ropeMats[i % 3],
      );
      lane.rotation.z = Math.PI / 2;
      lane.position.set(-2, 0.52, lz);
      g.add(lane);
    }

    for (let i = 0; i < 8; i++) {
      const blk = new T.Mesh(new T.BoxGeometry(0.68, 0.58, 0.56), deckMat);
      blk.position.set(-23.2, 0.65, -7 + i * 2.0);
      g.add(blk);
      const pad = new T.Mesh(new T.BoxGeometry(0.6, 0.06, 0.5), diveBlueMat);
      pad.position.set(-23.2, 0.96, -7 + i * 2.0);
      g.add(pad);
    }

    const spineShape = new T.Shape();
    spineShape.moveTo(-1.2, 0);
    spineShape.lineTo(1.6, 0);
    spineShape.lineTo(2.4, 10.6);
    spineShape.lineTo(0.2, 10.6);
    spineShape.closePath();
    const spineGeo = new T.ExtrudeGeometry(spineShape, {
      depth: 2.8,
      bevelEnabled: true,
      bevelThickness: 0.16,
      bevelSize: 0.16,
      bevelSegments: 2,
    });
    const spine = new T.Mesh(spineGeo, deckMat);
    spine.position.set(21.2, 0.3, -1.4);
    g.add(spine);

    for (const lv of [
      { h: 1.4, l: 2.6 },
      { h: 3.4, l: 3.2 },
      { h: 5.4, l: 3.8 },
      { h: 10.2, l: 4.8 },
    ]) {
      const plat = new T.Mesh(new T.BoxGeometry(lv.l, 0.3, 2.2), deckMat);
      plat.position.set(21.2 - lv.l * 0.42, lv.h, 0);
      g.add(plat);
      const tip = new T.Mesh(new T.BoxGeometry(0.85, 0.32, 2.16), diveBlueMat);
      tip.position.set(21.2 - lv.l * 0.92, lv.h + 0.01, 0);
      g.add(tip);
      const rail = new T.Mesh(new T.BoxGeometry(lv.l, 0.9, 0.06), chromeMat);
      rail.position.set(21.2 - lv.l * 0.42, lv.h + 0.55, 1.05);
      g.add(rail);
    }

    const slideCurve = new T.CatmullRomCurve3([
      new T.Vector3(24.5, 7.6, 7.5),
      new T.Vector3(20.5, 6.2, 11.2),
      new T.Vector3(14.0, 4.8, 10.0),
      new T.Vector3(13.5, 3.2, 5.5),
      new T.Vector3(17.5, 1.8, 4.2),
      new T.Vector3(18.5, 0.85, 1.2),
    ]);
    g.add(
      new T.Mesh(
        new T.TubeGeometry(slideCurve, 32, 0.58, 10, false),
        slideBlueMat,
      ),
    );
    for (const p of slideCurve.getPoints(5)) {
      const col = new T.Mesh(
        new T.CylinderGeometry(0.11, 0.14, p.y, 8),
        chromeMat,
      );
      col.position.set(p.x, p.y * 0.5, p.z);
      g.add(col);
    }

    for (let px = -18; px <= 14; px += 8) {
      const par = makeOctagonalParasol(1.9, umbMat, chromeMat, 2.5);
      par.position.set(px, 0.36, -10.8);
      g.add(par);
      const lounger = new T.Mesh(new T.BoxGeometry(0.85, 0.32, 2.0), deckMat);
      lounger.position.set(px + 1.1, 0.52, -10.6);
      g.add(lounger);
    }

    const fence = new T.Mesh(new T.BoxGeometry(55.4, 1.2, 0.1), glassMat);
    fence.position.set(0, 0.96, 13.8);
    g.add(fence);

    const pav = new T.Mesh(makeBox(17, 4.2, 6.2, 0.12), pavMat);
    pav.position.set(-15, 2.45, 10.6);
    g.add(pav);
    const pavRoof = new T.Mesh(makeBox(17.6, 0.75, 6.8, 0.12), terraMat);
    pavRoof.position.set(-15, 4.8, 10.6);
    g.add(pavRoof);
    const sign = new T.Mesh(new T.PlaneGeometry(11.5, 1.4), signMat);
    sign.position.set(-15, 4.1, 7.45);
    sign.rotation.y = Math.PI;
    g.add(sign);
    return finalizeAsset(g);
  }

  // 12) YachtClubDeMonaco
  function buildYachtClubDeMonaco() {
    const g = new T.Group();
    g.name = "YachtClubDeMonaco";
    const whiteMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xf4f6f9,
        roughness: 0.28,
        metalness: 0.24,
      }),
    );
    const soffitMat = trackMat(
      new T.MeshStandardMaterial({ map: texElondoSoffit, roughness: 0.72 }),
    );
    const teakMat = trackMat(
      new T.MeshStandardMaterial({ map: texTeak, roughness: 0.72 }),
    );
    const glassMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x16536b,
        roughness: 0.1,
        metalness: 0.9,
        transparent: true,
        opacity: 0.84,
      }),
    );
    const aluMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xcbd5e1,
        roughness: 0.24,
        metalness: 0.9,
      }),
    );
    const sailMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.82,
        side: DOUBLE_SIDE,
      }),
    );
    const graniteMat = trackMat(
      new T.MeshStandardMaterial({ map: texGranite, roughness: 0.78 }),
    );
    const signMat = trackMat(
      new T.MeshStandardMaterial({ map: texYcmSign, roughness: 0.42 }),
    );
    const ledMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xfff5dc,
        emissive: 0xffd584,
        emissiveIntensity: 1.3,
        roughness: 0.2,
      }),
    );
    animHandles.ledGlowMats.push(ledMat);

    function makeRoundedLinerDeck(len, width, thick, mat) {
      const hw = width * 0.5,
        hl = len * 0.5;
      const s = new T.Shape();
      s.moveTo(-hw, -hl + hw);
      s.quadraticCurveTo(-hw, -hl, 0, -hl);
      s.quadraticCurveTo(hw, -hl, hw, -hl + hw);
      s.lineTo(hw, hl - hw);
      s.quadraticCurveTo(hw, hl, 0, hl);
      s.quadraticCurveTo(-hw, hl, -hw, hl - hw);
      s.closePath();
      const geo = new T.ExtrudeGeometry(s, {
        depth: thick,
        curveSegments: 18,
        bevelEnabled: true,
        bevelThickness: 0.14,
        bevelSize: 0.14,
        bevelSegments: 2,
      });
      geo.rotateX(Math.PI / 2);
      return new T.Mesh(geo, mat);
    }

    const plinth = new T.Mesh(makeBox(24.5, 5.2, 120, 0.08), graniteMat);
    plinth.position.set(0, -2.6, 0);
    g.add(plinth);

    for (let i = 0; i < 4; i++) {
      const len = 116 - i * 16;
      const wid = 22.5 - i * 2.4;
      const y = 0.2 + i * 4.8;

      const glass = makeRoundedLinerDeck(len - 5.5, wid - 4.5, 3.6, glassMat);
      glass.position.set(0, y + 3.6, 0);
      g.add(glass);

      const eave = makeRoundedLinerDeck(len, wid, 0.78, whiteMat);
      eave.position.set(0, y + 4.45, 0);
      g.add(eave);

      const soffit = new T.Mesh(
        new T.PlaneGeometry(wid - 1.5, len - 8),
        soffitMat,
      );
      soffit.rotation.x = Math.PI / 2;
      soffit.position.set(0, y + 3.62, 0);
      g.add(soffit);

      const terrace = new T.Mesh(
        new T.PlaneGeometry(wid - 2.2, len - 6),
        teakMat,
      );
      terrace.rotation.x = -Math.PI / 2;
      terrace.position.set(0, y + 4.62, 0);
      g.add(terrace);

      const led = new T.Mesh(new T.BoxGeometry(0.16, 0.12, len - 14), ledMat);
      led.position.set(-wid * 0.48, y + 3.65, 0);
      g.add(led);
    }

    for (let mz = -38; mz <= 38; mz += 15.2) {
      const mast = new T.Mesh(
        new T.CylinderGeometry(0.1, 0.26, 16.5, 8),
        aluMat,
      );
      mast.position.set(0, 17.5, mz);
      g.add(mast);
      const sail = createSaddleCanopy(13.5, 11.2, 1.35, 0.4, sailMat, 8, 6);
      sail.position.set(0, 21.8, mz);
      g.add(sail);
    }

    const sign = new T.Mesh(new T.PlaneGeometry(24, 2.2), signMat);
    sign.position.set(-11.4, 5.1, 0);
    sign.rotation.y = -Math.PI / 2;
    g.add(sign);
    return finalizeAsset(g);
  }

  // 13) MonacoPitComplex
  function buildMonacoPitComplex() {
    const g = new T.Group();
    g.name = "MonacoPitComplex";
    const concMat = trackMat(
      new T.MeshStandardMaterial({
        map: texGranite,
        color: 0xa2a9b4,
        roughness: 0.78,
      }),
    );
    const darkMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x1a1f28,
        roughness: 0.44,
        metalness: 0.75,
      }),
    );
    const shutterMat = trackMat(
      new T.MeshStandardMaterial({
        map: texCorrugated,
        color: 0xaab4c2,
        roughness: 0.34,
        metalness: 0.85,
      }),
    );
    const glassMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x142c42,
        roughness: 0.1,
        metalness: 0.9,
        transparent: true,
        opacity: 0.78,
      }),
    );
    const warmMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xffedd5,
        emissive: 0xffaa55,
        emissiveIntensity: 1.15,
        roughness: 0.4,
      }),
    );
    const redToolMat = trackMat(
      new T.MeshStandardMaterial({ color: 0xc62428, roughness: 0.45 }),
    );
    const umbMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.8,
        side: DOUBLE_SIDE,
      }),
    );
    const fenceMat = trackMat(
      new T.MeshStandardMaterial({
        map: texWireMesh,
        alphaTest: 0.35,
        side: DOUBLE_SIDE,
        roughness: 0.5,
      }),
    );
    const exitMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x052e16,
        emissive: 0x10b981,
        emissiveIntensity: 1.8,
        roughness: 0.25,
      }),
    );
    animHandles.warmInteriorMats.push(warmMat);
    animHandles.pitExitLightMats.push(exitMat);

    const L = 130,
      BAYS = 12,
      BW = L / BAYS;
    const plinth = new T.Mesh(makeBox(16.6, 3.0, L + 2, 0.08), concMat);
    plinth.position.set(0, -1.5, 0);
    g.add(plinth);

    const rear = new T.Mesh(makeBox(1.2, 9.2, L, 0.08), concMat);
    rear.position.set(7.4, 4.6, 0);
    g.add(rear);

    const teams = [
      ["ARD", "#C62428"],
      ["PPY", "#F59F00"],
      ["SLV", "#94A3B8"],
      ["CBL", "#1E78FF"],
      ["EMR", "#10B981"],
      ["ALP", "#38BDF8"],
      ["SLR", "#EA580C"],
      ["CRB", "#E62429"],
      ["VTX", "#2563EB"],
      ["APX", "#F2C12E"],
      ["RDC", "#C62428"],
      ["NVR", "#14B8A6"],
    ];

    for (let i = 0; i < BAYS; i++) {
      const bz = -L * 0.5 + (i + 0.5) * BW;
      const fin = new T.Mesh(new T.BoxGeometry(14.6, 5.2, 0.85), darkMat);
      fin.position.set(0, 2.6, bz - BW * 0.5);
      g.add(fin);

      const back = new T.Mesh(new T.PlaneGeometry(BW - 1.2, 3.8), warmMat);
      back.rotation.y = -Math.PI / 2;
      back.position.set(6.2, 2.1, bz);
      g.add(back);
      const toolBox = new T.Mesh(new T.BoxGeometry(1.0, 1.35, 2.2), redToolMat);
      toolBox.position.set(5.2, 0.72, bz + 2.2);
      g.add(toolBox);

      const door = new T.Mesh(
        new T.BoxGeometry(0.22, 3.9, BW - 1.15),
        shutterMat,
      );
      door.position.set(-7.1, 1.95, bz);
      g.add(door);
      animHandles.pitShutters.push(door);

      const hdrMat = trackMat(
        new T.MeshStandardMaterial({
          map: makeGarageHeaderTex(
            String(i + 1).padStart(2, "0"),
            teams[i][0],
            teams[i][1],
          ),
          emissive: 0x222832,
          emissiveIntensity: 0.4,
          roughness: 0.45,
        }),
      );
      const hdr = new T.Mesh(new T.PlaneGeometry(BW - 0.55, 1.25), hdrMat);
      hdr.rotation.y = -Math.PI / 2;
      hdr.position.set(-7.28, 4.65, bz);
      g.add(hdr);
    }

    const deck2 = new T.Mesh(makeBox(17.2, 0.6, L + 2, 0.08), concMat);
    deck2.position.set(0, 5.5, 0);
    g.add(deck2);
    const paddockGlass = new T.Mesh(
      new T.BoxGeometry(0.16, 3.2, L - 1),
      glassMat,
    );
    paddockGlass.position.set(-7.0, 7.4, 0);
    g.add(paddockGlass);
    const roof = new T.Mesh(new T.BoxGeometry(18.0, 0.55, L + 3), darkMat);
    roof.position.set(0, 9.25, 0);
    g.add(roof);

    for (let uz = -52; uz <= 52; uz += 26) {
      const u = makeOctagonalParasol(2.4, umbMat, darkMat, 2.8);
      u.position.set(-4.5, 9.5, uz);
      g.add(u);
    }

    const pitWall = new T.Mesh(makeBox(0.62, 1.28, L, 0.12), concMat);
    pitWall.position.set(-17.1, 0.64, 0);
    g.add(pitWall);
    const fence = new T.Mesh(new T.PlaneGeometry(L, 2.4), fenceMat);
    fence.rotation.y = -Math.PI / 2;
    fence.position.set(-17.1, 2.48, 0);
    g.add(fence);

    const exitTower = new T.Mesh(new T.BoxGeometry(0.95, 6.2, 0.95), darkMat);
    exitTower.position.set(-17.1, 3.1, -L * 0.5 + 1);
    g.add(exitTower);
    const exitBulb = new T.Mesh(new T.BoxGeometry(0.55, 0.95, 0.98), exitMat);
    exitBulb.position.set(-17.1, 5.4, -L * 0.5 + 1);
    g.add(exitBulb);
    return finalizeAsset(g);
  }

  // 14) FloatingVipBarges
  function buildFloatingVipBarges() {
    const g = new T.Group();
    g.name = "FloatingVipBarges";
    const keepSet = new Set();
    const hullMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x1b212a,
        roughness: 0.42,
        metalness: 0.7,
      }),
    );
    const whiteMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xf6f8fb,
        roughness: 0.28,
        metalness: 0.2,
      }),
    );
    const teakMat = trackMat(
      new T.MeshStandardMaterial({ map: texTeak, roughness: 0.72 }),
    );
    const glassMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x18344c,
        roughness: 0.1,
        metalness: 0.9,
        transparent: true,
        opacity: 0.78,
      }),
    );
    const warmMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xffe4b5,
        emissive: 0xffaa44,
        emissiveIntensity: 1.2,
        roughness: 0.4,
      }),
    );
    const flagRedMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xc62428,
        side: DOUBLE_SIDE,
        roughness: 0.7,
      }),
    );
    const glowStripMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x14b8a6,
        emissive: 0x14b8a6,
        emissiveIntensity: 1.1,
        roughness: 0.3,
      }),
    );
    const bridgeMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xc2cbd6,
        metalness: 0.85,
        roughness: 0.28,
      }),
    );
    animHandles.warmInteriorMats.push(warmMat);
    animHandles.ledGlowMats.push(glowStripMat);

    const makeBarge = (zOff, phase) => {
      const b = new T.Group();
      const bKeep = new Set();
      const hull = new T.Mesh(new T.BoxGeometry(11, 2.3, 28), hullMat);
      hull.position.set(0, -0.65, 0);
      b.add(hull);
      const strip = new T.Mesh(
        new T.BoxGeometry(11.15, 0.16, 26),
        glowStripMat,
      );
      strip.position.set(0, 0.22, 0);
      b.add(strip);

      const lounge = new T.Mesh(new T.BoxGeometry(9.2, 3.4, 22), glassMat);
      lounge.position.set(0, 2.2, 0);
      b.add(lounge);
      const barCounter = new T.Mesh(new T.PlaneGeometry(14, 2.0), warmMat);
      barCounter.rotation.y = Math.PI / 2;
      barCounter.position.set(0, 2.1, 0);
      b.add(barCounter);

      const upperDeck = new T.Mesh(
        new T.BoxGeometry(10.6, 0.45, 26.5),
        whiteMat,
      );
      upperDeck.position.set(0, 4.15, 0);
      b.add(upperDeck);
      const teak = new T.Mesh(new T.PlaneGeometry(10.0, 25.8), teakMat);
      teak.rotation.x = -Math.PI / 2;
      teak.position.set(0, 4.39, 0);
      b.add(teak);

      for (const cz of [-7.5, 0, 7.5]) {
        const cab = new T.Mesh(new T.BoxGeometry(5.2, 2.35, 4.4), whiteMat);
        cab.position.set(0, 5.55, cz);
        b.add(cab);
      }
      for (const fz of [-12, 12]) {
        const mast = new T.Mesh(
          new T.CylinderGeometry(0.05, 0.08, 6.2, 6),
          whiteMat,
        );
        mast.position.set(4.2, 7.2, fz);
        b.add(mast);
        const pen = new T.Mesh(new T.PlaneGeometry(1.6, 0.78), flagRedMat);
        pen.position.set(4.2, 9.6, fz + 0.8);
        b.add(pen);
        animHandles.animatedFlags.push(pen);
        bKeep.add(pen);
      }

      const bridge = new T.Mesh(new T.BoxGeometry(3.8, 0.18, 2.2), bridgeMat);
      bridge.rotation.z = -0.25;
      bridge.position.set(-6.4, 1.0, 0);
      b.add(bridge);

      finalizeAsset(b, bKeep);
      b.position.set(0, 0, zOff);
      animHandles.harborSwellObjects.push({
        obj: b,
        baseY: 0,
        amp: 0.12,
        freq: 0.96,
        phase,
      });
      keepSet.add(b);
      return b;
    };

    g.add(makeBarge(-16, 0.0));
    g.add(makeBarge(16, 1.8));
    return finalizeAsset(g, keepSet);
  }

  // 15) MonacoGrandstand45m (keeps InstancedMesh seats)
  function buildMonacoGrandstand45m() {
    const g = new T.Group();
    g.name = "MonacoGrandstand45m";
    const steelMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x8b95a5,
        roughness: 0.34,
        metalness: 0.86,
      }),
    );
    const darkSteelMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x262c36,
        roughness: 0.38,
        metalness: 0.86,
      }),
    );
    const concMat = trackMat(
      new T.MeshStandardMaterial({ map: texGranite, roughness: 0.8 }),
    );
    const sponsorMat = trackMat(
      new T.MeshStandardMaterial({ map: texSponsorRibbon, roughness: 0.7 }),
    );
    const roofMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xf6f8fb,
        roughness: 0.52,
        side: DOUBLE_SIDE,
      }),
    );
    const seatMat = trackMat(new T.MeshStandardMaterial({ roughness: 0.55 }));

    const L = 45,
      TIERS = 12,
      TRISE = 0.95,
      TDEP = 1.25;
    const plinth = new T.Mesh(makeBox(TIERS * TDEP + 3, 2.85, L, 0.1), concMat);
    plinth.position.set(-TIERS * TDEP * 0.5, -1.08, 0);
    g.add(plinth);

    const fascia = new T.Mesh(new T.PlaneGeometry(L, 1.8), sponsorMat);
    fascia.rotation.y = Math.PI / 2;
    fascia.position.set(1.2, 1.15, 0);
    g.add(fascia);

    const seatsPerRow = 56;
    const seatInst = new T.InstancedMesh(
      new T.BoxGeometry(0.46, 0.52, 0.54),
      seatMat,
      TIERS * seatsPerRow,
    );
    const dummy = new T.Object3D();
    const cRed = new T.Color(0xc82328),
      cWhite = new T.Color(0xefece6),
      cYel = new T.Color(0xf2c12e);
    let sIdx = 0;

    for (let t = 0; t < TIERS; t++) {
      const y = 1.5 + t * TRISE;
      const x = -t * TDEP - 0.8;
      const walk = new T.Mesh(new T.BoxGeometry(TDEP, 0.22, L), steelMat);
      walk.position.set(x, y, 0);
      g.add(walk);
      for (let i = 0; i < seatsPerRow; i++) {
        const z = lerp(-L * 0.48, L * 0.48, i / (seatsPerRow - 1));
        const isAisle = i % 18 === 0 || i % 18 === 1;
        dummy.position.set(x, y + (isAisle ? 0.14 : 0.36), z);
        dummy.scale.set(1, isAisle ? 0.25 : 1, 1);
        dummy.updateMatrix();
        seatInst.setMatrixAt(sIdx, dummy.matrix);
        seatInst.setColorAt(
          sIdx,
          isAisle ? cYel : (t + ((i / 4) | 0)) % 2 === 0 ? cRed : cWhite,
        );
        sIdx++;
      }
    }
    seatInst.instanceMatrix.needsUpdate = true;
    if (seatInst.instanceColor) seatInst.instanceColor.needsUpdate = true;
    g.add(seatInst);

    const canopy = createSaddleCanopy(
      TIERS * TDEP + 5,
      L + 2.4,
      1.45,
      0.45,
      roofMat,
      10,
      14,
    );
    canopy.position.set(-TIERS * TDEP * 0.48, 15.2, 0);
    canopy.rotation.z = -0.06;
    g.add(canopy);
    for (const pz of [-20, -10, 0, 10, 20]) {
      const pylon = new T.Mesh(
        new T.BoxGeometry(0.45, 16.2, 0.45),
        darkSteelMat,
      );
      pylon.position.set(-TIERS * TDEP - 1.2, 8.1, pz);
      g.add(pylon);
    }

    const keepSet = new Set([seatInst]);
    return finalizeAsset(g, keepSet);
  }

  // 16) LaRascassePavilion
  function buildLaRascassePavilion() {
    const g = new T.Group();
    g.name = "LaRascassePavilion";
    const creamMat = makeFacadeMat(0xf2e5cf, texLimestone, 0.78, 0.03);
    const ochreMat = trackMat(
      new T.MeshStandardMaterial({ color: 0xc88a5b, roughness: 0.76 }),
    );
    const awningMat = trackMat(
      new T.MeshStandardMaterial({
        map: texStripeRedWhite,
        roughness: 0.82,
        side: DOUBLE_SIDE,
      }),
    );
    const ironMat = trackMat(
      new T.MeshStandardMaterial({
        map: texWroughtIron,
        alphaTest: 0.35,
        side: DOUBLE_SIDE,
        roughness: 0.5,
      }),
    );
    const warmMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xffe4b5,
        emissive: 0xffa64d,
        emissiveIntensity: 1.25,
        roughness: 0.4,
      }),
    );
    const pergolaMat = trackMat(
      new T.MeshStandardMaterial({ color: 0x5c3e26, roughness: 0.85 }),
    );
    const signMat = trackMat(
      new T.MeshStandardMaterial({ map: texRascasseSign, roughness: 0.45 }),
    );
    animHandles.warmInteriorMats.push(warmMat);

    const base = new T.Mesh(
      new T.CylinderGeometry(11.6, 12.0, 2.2, 20),
      ochreMat,
    );
    base.scale.set(1.05, 1, 0.82);
    base.position.set(0, -0.9, 0);
    g.add(base);

    const body = new T.Mesh(
      new T.CylinderGeometry(10.8, 10.8, 8.8, 20),
      creamMat,
    );
    body.scale.set(1.05, 1, 0.82);
    body.position.set(0, 4.4, 0);
    g.add(body);

    const barGlow = new T.Mesh(
      new T.CylinderGeometry(10.9, 10.9, 3.0, 20),
      warmMat,
    );
    barGlow.scale.set(1.05, 1, 0.82);
    barGlow.position.set(0, 1.9, 0);
    g.add(barGlow);

    const awning = new T.Mesh(
      new T.CylinderGeometry(12.9, 10.6, 1.25, 20, 1, true),
      awningMat,
    );
    awning.scale.set(1.05, 1, 0.82);
    awning.position.set(0, 4.1, 0);
    g.add(awning);

    const rail = new T.Mesh(
      new T.CylinderGeometry(11.1, 11.1, 1.05, 20, 1, true),
      ironMat,
    );
    rail.scale.set(1.05, 1, 0.82);
    rail.position.set(0, 9.3, 0);
    g.add(rail);

    const pergola = new T.Mesh(new T.BoxGeometry(14, 0.35, 9), pergolaMat);
    pergola.position.set(0, 11.2, 0);
    g.add(pergola);

    const sign = new T.Mesh(new T.PlaneGeometry(10.5, 1.8), signMat);
    sign.position.set(11.2, 6.8, 0);
    sign.rotation.y = Math.PI / 2;
    g.add(sign);
    return finalizeAsset(g);
  }

  // 17) StartFinishGantry
  function buildStartFinishGantry() {
    const g = new T.Group();
    g.name = "StartFinishGantry";
    const keepSet = new Set();
    const trussMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x262d38,
        roughness: 0.36,
        metalness: 0.86,
      }),
    );
    const concMat = trackMat(
      new T.MeshStandardMaterial({ map: texGranite, roughness: 0.8 }),
    );
    const bannerMat = trackMat(
      new T.MeshStandardMaterial({ map: texGantryBanner, roughness: 0.52 }),
    );
    const glassMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x16324a,
        roughness: 0.1,
        metalness: 0.9,
        transparent: true,
        opacity: 0.82,
      }),
    );
    const flagBoardMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x052e16,
        emissive: 0x10b981,
        emissiveIntensity: 1.6,
        roughness: 0.25,
      }),
    );
    animHandles.digitalBoardMats.push(flagBoardMat);

    const halfSpan = 8.1,
      H = 9.0;
    for (const sx of [-halfSpan, halfSpan]) {
      const foot = new T.Mesh(makeBox(1.8, 2.4, 2.2, 0.15), concMat);
      foot.position.set(sx, -0.4, 0);
      g.add(foot);
      const leg = new T.Mesh(new T.BoxGeometry(0.95, H + 1.2, 1.35), trussMat);
      leg.position.set(sx, (H + 1.2) * 0.5, 0);
      g.add(leg);
    }

    const deck = new T.Mesh(
      new T.BoxGeometry(halfSpan * 2 + 1.4, 1.65, 1.8),
      trussMat,
    );
    deck.position.set(0, H + 0.6, 0);
    g.add(deck);

    const bannerF = new T.Mesh(
      new T.PlaneGeometry(halfSpan * 2 - 1.2, 2.05),
      bannerMat,
    );
    bannerF.position.set(0, H + 0.6, 0.94);
    g.add(bannerF);
    const bannerB = bannerF.clone();
    bannerB.rotation.y = Math.PI;
    bannerB.position.z = -0.94;
    g.add(bannerB);

    for (let i = 0; i < 5; i++) {
      const lx = (i - 2) * 2.1;
      const housing = new T.Mesh(new T.BoxGeometry(0.95, 1.7, 0.72), trussMat);
      housing.position.set(lx, H - 0.65, 1.05);
      g.add(housing);
      const bulbMat = trackMat(
        new T.MeshStandardMaterial({
          color: 0x330808,
          emissive: 0xff1111,
          emissiveIntensity: 0.0,
          roughness: 0.25,
        }),
      );
      animHandles.startPodMats.push(bulbMat);
      for (const ly of [-0.35, 0.35]) {
        const lens = new T.Mesh(new T.CircleGeometry(0.28, 12), bulbMat);
        lens.position.set(lx, H - 0.65 + ly, 1.42);
        g.add(lens);
        keepSet.add(lens);
      }
    }

    for (const bx of [-6.0, 6.0]) {
      const b = new T.Mesh(new T.BoxGeometry(1.8, 1.15, 0.25), flagBoardMat);
      b.position.set(bx, H - 0.65, 1.05);
      g.add(b);
      keepSet.add(b);
    }

    const pod = new T.Mesh(new T.BoxGeometry(4.8, 3.2, 3.6), glassMat);
    pod.position.set(halfSpan + 2.8, 6.0, 0);
    g.add(pod);
    return finalizeAsset(g, keepSet);
  }

  // 18) BelleEpoqueApartment (-4m basement skirt, supports monaco_facade.webp)
  function buildBelleEpoqueApartment() {
    const g = new T.Group();
    g.name = "BelleEpoqueApartment";
    const stoneMat = makeFacadeMat(0xf2e5cf, texLimestone, 0.74, 0.04);
    const slateMat = trackMat(
      new T.MeshStandardMaterial({
        map: texSlateMansard,
        roughness: 0.62,
        metalness: 0.28,
      }),
    );
    const shutterGreen = trackMat(
      new T.MeshStandardMaterial({ color: 0x5b7662, roughness: 0.8 }),
    );
    const shutterTaupe = trackMat(
      new T.MeshStandardMaterial({ color: 0x8e7f6b, roughness: 0.8 }),
    );
    const winGlassMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x1a2c3d,
        roughness: 0.14,
        metalness: 0.85,
      }),
    );
    const ironMat = trackMat(
      new T.MeshStandardMaterial({
        map: texWroughtIron,
        alphaTest: 0.35,
        side: DOUBLE_SIDE,
        roughness: 0.5,
      }),
    );
    const awningMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x194a38,
        roughness: 0.85,
        side: DOUBLE_SIDE,
      }),
    );
    const chimMat = trackMat(
      new T.MeshStandardMaterial({ color: 0xb06b4e, roughness: 0.82 }),
    );

    const base = new T.Mesh(makeBox(20.5, 4.0, 28.5, 0.1), retainingWallMat);
    base.position.set(0, -2.0, 0);
    g.add(base);

    const main = new T.Mesh(makeBox(20, 21.5, 28, 0.08), stoneMat);
    main.position.set(0, 10.75, 0);
    g.add(main);

    const awning = new T.Mesh(new T.PlaneGeometry(26, 2.2), awningMat);
    awning.rotation.y = Math.PI / 2;
    awning.rotation.z = -0.35;
    awning.position.set(10.8, 3.8, 0);
    g.add(awning);

    for (let f = 1; f <= 5; f++) {
      const y = 3.8 + f * 3.1;
      if (f === 2 || f === 4 || f === 5) {
        const ledge = new T.Mesh(makeBox(21.2, 0.38, 29.0, 0.08), stoneMat);
        ledge.position.set(0, y - 1.2, 0);
        g.add(ledge);
        const balc = new T.Mesh(new T.PlaneGeometry(28.4, 0.9), ironMat);
        balc.rotation.y = Math.PI / 2;
        balc.position.set(10.55, y - 0.55, 0);
        g.add(balc);
      }
      for (let wz = -10.5; wz <= 10.5; wz += 4.2) {
        const win = new T.Mesh(new T.BoxGeometry(0.16, 2.1, 1.4), winGlassMat);
        win.position.set(10.02, y, wz);
        g.add(win);
        const sm = (f + Math.round(wz)) % 2 === 0 ? shutterGreen : shutterTaupe;
        const sL = new T.Mesh(new T.BoxGeometry(0.08, 2.1, 0.55), sm);
        sL.position.set(10.1, y, wz - 0.98);
        g.add(sL);
        const sR = sL.clone();
        sR.position.z = wz + 0.98;
        g.add(sR);
      }
    }

    const roof = new T.Mesh(makeBox(18.8, 4.2, 26.8, 0.1), slateMat);
    roof.position.set(0, 23.6, 0);
    g.add(roof);
    for (const cz of [-9, -3, 3, 9]) {
      const c = new T.Mesh(new T.BoxGeometry(1.1, 2.6, 1.1), chimMat);
      c.position.set(-4.5, 26.8, cz);
      g.add(c);
    }
    return finalizeAsset(g);
  }

  // 19) TecProBarrierBay
  function buildTecProBarrierBay() {
    const g = new T.Group();
    g.name = "TecProBarrierBay";
    const colors = [
      trackMat(
        new T.MeshStandardMaterial({ color: 0xc62428, roughness: 0.72 }),
      ),
      trackMat(
        new T.MeshStandardMaterial({ color: 0xeceae4, roughness: 0.75 }),
      ),
      trackMat(
        new T.MeshStandardMaterial({ color: 0x1b3057, roughness: 0.72 }),
      ),
    ];
    const concMat = trackMat(
      new T.MeshStandardMaterial({ map: texGranite, roughness: 0.85 }),
    );
    const postMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x8b95a5,
        roughness: 0.32,
        metalness: 0.88,
      }),
    );
    const meshMat = trackMat(
      new T.MeshStandardMaterial({
        map: texWireMesh,
        alphaTest: 0.35,
        side: DOUBLE_SIDE,
        roughness: 0.5,
      }),
    );
    const strapMat = trackMat(
      new T.MeshStandardMaterial({ color: 0x1a1d22, roughness: 0.7 }),
    );

    const buildBay = (xOff, isCurved) => {
      const bay = new T.Group();
      for (let i = 0; i < 6; i++) {
        const z = -4.2 + i * 1.68;
        const curveX = isCurved ? z * z * 0.045 : 0;
        const jersey = new T.Mesh(makeBox(0.96, 1.85, 1.68, 0.2), concMat);
        jersey.position.set(curveX, -0.56, z);
        bay.add(jersey);
        const block = new T.Mesh(
          new T.BoxGeometry(0.84, 1.15, 1.56),
          colors[i % 3],
        );
        block.position.set(curveX, 0.92, z);
        bay.add(block);
        const strap = new T.Mesh(new T.BoxGeometry(0.88, 0.14, 1.64), strapMat);
        strap.position.set(curveX, 1.05, z);
        bay.add(strap);
      }
      for (const pz of [-4.6, -1.5, 1.5, 4.6]) {
        const cx = isCurved ? pz * pz * 0.045 : 0;
        const post = new T.Mesh(
          new T.CylinderGeometry(0.055, 0.068, 3.6, 6),
          postMat,
        );
        post.position.set(cx - 0.18, 2.2, pz);
        bay.add(post);
        const crank = new T.Mesh(
          new T.CylinderGeometry(0.05, 0.055, 0.95, 6),
          postMat,
        );
        crank.rotation.z = -0.52;
        crank.position.set(cx + 0.05, 4.25, pz);
        bay.add(crank);
      }
      const net = new T.Mesh(new T.PlaneGeometry(10.0, 2.85), meshMat);
      net.rotation.y = Math.PI / 2;
      net.position.set(isCurved ? 0.25 : -0.18, 2.8, 0);
      bay.add(net);
      bay.position.set(xOff, 0, 0);
      return bay;
    };

    g.add(buildBay(0, false));
    g.add(buildBay(-3.2, true));
    return finalizeAsset(g);
  }

  // 20) TracksideSafetyProps (keeps ShaderMaterial LED flag matrix + beacon halo)
  function buildTracksideSafetyProps() {
    const g = new T.Group();
    g.name = "TracksideSafetyProps";
    const keepSet = new Set();

    const steelMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x8b95a5,
        roughness: 0.34,
        metalness: 0.86,
      }),
    );
    const darkSteelMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x1e242e,
        roughness: 0.38,
        metalness: 0.84,
      }),
    );
    const concMat = trackMat(
      new T.MeshStandardMaterial({ map: texGranite, roughness: 0.85 }),
    );
    const orangeMat = trackMat(
      new T.MeshStandardMaterial({ color: 0xe65314, roughness: 0.58 }),
    );
    const offWhiteMat = trackMat(
      new T.MeshStandardMaterial({ color: 0xeceae4, roughness: 0.62 }),
    );
    const polyMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xd0e8f5,
        roughness: 0.08,
        metalness: 0.25,
        transparent: true,
        opacity: 0.28,
        side: DOUBLE_SIDE,
      }),
    );
    const redExtMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xc62428,
        roughness: 0.35,
        metalness: 0.4,
      }),
    );
    const plaqueMat = trackMat(
      new T.MeshStandardMaterial({ map: texMarshalPlaque, roughness: 0.5 }),
    );
    const handFlagMat = trackMat(
      new T.MeshStandardMaterial({ color: 0x00c853, roughness: 0.6 }),
    );
    const beaconDomeMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xffaa00,
        emissive: 0xff8800,
        emissiveIntensity: 1.6,
        transparent: true,
        opacity: 0.85,
        roughness: 0.2,
      }),
    );

    const flagMatrixMat = trackMat(
      new T.ShaderMaterial({
        uniforms: animHandles.flagMatrixUniforms,
        vertexShader:
          "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
        fragmentShader: `
        uniform float uTime;
        uniform int uMode;
        varying vec2 vUv;
        float digitSC(vec2 p) {
          float s = 0.0;
          if (p.x > 0.14 && p.x < 0.46 && p.y > 0.25 && p.y < 0.75) {
            if (p.y > 0.65 || p.y < 0.35 || (p.y > 0.45 && p.y < 0.55)) s = 1.0;
            if (p.x < 0.23 && p.y > 0.48) s = 1.0;
            if (p.x > 0.37 && p.y < 0.52) s = 1.0;
          }
          if (p.x > 0.56 && p.x < 0.86 && p.y > 0.25 && p.y < 0.75) {
            if (p.y > 0.65 || p.y < 0.35 || p.x < 0.65) s = 1.0;
          }
          return s;
        }
        void main() {
          vec2 cell = fract(vUv * 24.0) - 0.5;
          float dotMask = smoothstep(0.42, 0.22, length(cell));
          vec3 col = vec3(0.05);
          if (uMode == 0) {
            float chev = step(abs(vUv.y - 0.5) * 0.85, fract(vUv.x * 2.0 - uTime * 1.4));
            col = mix(vec3(0.0, 0.75, 0.3), vec3(0.0, 1.0, 0.45), chev) * dotMask * 1.35;
          } else if (uMode == 1) {
            float fl = step(0.45, fract(uTime * 2.2));
            col = vec3(1.0, 0.82, 0.0) * dotMask * (0.25 + fl * 1.15);
          } else if (uMode == 2) {
            float fl = step(0.35, fract(uTime * 2.6));
            float diag = step(abs(vUv.x + vUv.y - 1.0), 0.14);
            col = mix(vec3(0.08, 0.52, 1.0), vec3(0.95, 0.98, 1.0), diag) * dotMask * (0.3 + fl * 1.15);
          } else if (uMode == 3) {
            float fl = 0.35 + 0.65 * abs(sin(uTime * 5.2));
            col = vec3(1.0, 0.12, 0.12) * dotMask * fl * 1.4;
          } else {
            float fl = step(0.3, fract(uTime * 1.8));
            col = vec3(1.0, 0.68, 0.0) * digitSC(vUv) * dotMask * (0.25 + fl * 1.3);
          }
          gl_FragColor = vec4(col, 1.0);
        }
      `,
      }),
    );

    // A) Marshal Booth
    const booth = new T.Group();
    booth.position.set(-6.2, 0, 0);
    booth.add(makeContactAO(3.6, 3.2));
    const pad = new T.Mesh(makeBox(2.6, 0.5, 2.3, 0.2), concMat);
    pad.position.y = -0.25;
    booth.add(pad);

    for (const [lx, lz] of [
      [-0.95, -0.8],
      [0.95, -0.8],
      [-0.95, 0.8],
      [0.95, 0.8],
    ]) {
      const bp = new T.Mesh(new T.BoxGeometry(0.28, 0.06, 0.28), darkSteelMat);
      bp.position.set(lx, 0.03, lz);
      booth.add(bp);
      const leg = new T.Mesh(
        new T.CylinderGeometry(0.055, 0.055, 2.2, 8),
        steelMat,
      );
      leg.position.set(lx, 1.1, lz);
      booth.add(leg);
    }
    for (const side of [-1, 1]) {
      for (const diag of [-1, 1]) {
        const brace = new T.Mesh(
          new T.CylinderGeometry(0.025, 0.025, 2.7, 6),
          steelMat,
        );
        brace.position.set(side * 0.95, 1.1, 0);
        brace.rotation.x = diag * 0.63;
        booth.add(brace);
      }
    }
    const deck = new T.Mesh(new T.BoxGeometry(2.2, 0.14, 1.9), darkSteelMat);
    deck.position.y = 2.2;
    booth.add(deck);

    const ladGroup = new T.Group();
    ladGroup.position.set(-1.15, 0, 0);
    ladGroup.rotation.z = -0.24;
    for (const lz of [-0.24, 0.24]) {
      const stile = new T.Mesh(new T.BoxGeometry(0.05, 2.35, 0.08), steelMat);
      stile.position.set(0, 1.15, lz);
      ladGroup.add(stile);
    }
    for (let r = 0; r < 9; r++) {
      const rung = new T.Mesh(
        new T.CylinderGeometry(0.018, 0.018, 0.48, 6),
        steelMat,
      );
      rung.rotation.x = Math.PI / 2;
      rung.position.set(0, 0.2 + r * 0.24, 0);
      ladGroup.add(rung);
    }
    booth.add(ladGroup);

    const waist = new T.Mesh(new T.BoxGeometry(2.15, 1.05, 1.85), orangeMat);
    waist.position.y = 2.78;
    booth.add(waist);
    const stripe = new T.Mesh(new T.BoxGeometry(2.18, 0.24, 1.88), offWhiteMat);
    stripe.position.y = 2.78;
    booth.add(stripe);
    const plaque = new T.Mesh(new T.PlaneGeometry(1.45, 0.45), plaqueMat);
    plaque.position.set(0, 2.78, 0.94);
    booth.add(plaque);

    const desk = new T.Mesh(new T.BoxGeometry(1.85, 0.06, 0.48), offWhiteMat);
    desk.position.set(0, 3.22, 0.56);
    booth.add(desk);
    const ext = new T.Mesh(
      new T.CylinderGeometry(0.09, 0.09, 0.52, 8),
      redExtMat,
    );
    ext.position.set(-0.72, 2.58, -0.52);
    booth.add(ext);
    const stool = new T.Mesh(
      new T.CylinderGeometry(0.18, 0.14, 0.6, 8),
      darkSteelMat,
    );
    stool.position.set(0.25, 2.6, -0.25);
    booth.add(stool);
    const flagG = new T.Mesh(new T.BoxGeometry(0.06, 0.55, 0.06), handFlagMat);
    flagG.position.set(0.68, 3.45, 0.55);
    flagG.rotation.z = -0.3;
    booth.add(flagG);

    const hoodGlass = new T.Mesh(new T.BoxGeometry(2.08, 1.05, 1.78), polyMat);
    hoodGlass.position.y = 3.82;
    booth.add(hoodGlass);
    for (const [mx, mz] of [
      [-1.04, -0.89],
      [1.04, -0.89],
      [-1.04, 0.89],
      [1.04, 0.89],
    ]) {
      const mullion = new T.Mesh(
        new T.BoxGeometry(0.06, 1.08, 0.06),
        darkSteelMat,
      );
      mullion.position.set(mx, 3.82, mz);
      booth.add(mullion);
    }

    const roof = new T.Mesh(new T.BoxGeometry(2.38, 0.14, 2.15), offWhiteMat);
    roof.position.y = 4.42;
    booth.add(roof);
    const antenna = new T.Mesh(
      new T.CylinderGeometry(0.012, 0.02, 1.4, 6),
      darkSteelMat,
    );
    antenna.position.set(-0.75, 5.15, -0.6);
    booth.add(antenna);

    const marshalBeaconPivot = new T.Group();
    marshalBeaconPivot.position.set(0, 4.58, 0.25);
    const bDome = new T.Mesh(
      new T.CylinderGeometry(0.11, 0.14, 0.22, 10),
      beaconDomeMat,
    );
    marshalBeaconPivot.add(bDome);
    const bHalo = makeHaloDisc(0.95, 0xffaa00);
    bHalo.position.set(0, 0.05, 0.18);
    marshalBeaconPivot.add(bHalo);
    booth.add(marshalBeaconPivot);
    keepSet.add(marshalBeaconPivot);
    g.add(booth);

    // B) Cantilevered Digital LED Flag Panel Box
    const panelGroup = new T.Group();
    panelGroup.position.set(-1.9, 0, 0);
    panelGroup.add(makeContactAO(1.8, 1.8));
    const fPlinth = new T.Mesh(makeBox(0.95, 0.5, 0.95, 0.2), concMat);
    fPlinth.position.y = -0.25;
    panelGroup.add(fPlinth);
    const mast = new T.Mesh(new T.BoxGeometry(0.24, 3.6, 0.28), darkSteelMat);
    mast.position.set(-0.25, 1.8, -0.25);
    panelGroup.add(mast);
    const arm = new T.Mesh(new T.BoxGeometry(0.2, 0.22, 0.85), darkSteelMat);
    arm.position.set(-0.25, 3.2, 0.1);
    panelGroup.add(arm);

    const boxBody = new T.Mesh(
      new T.BoxGeometry(1.35, 1.35, 0.26),
      darkSteelMat,
    );
    boxBody.position.set(0, 3.2, 0.42);
    panelGroup.add(boxBody);
    const screen = new T.Mesh(new T.PlaneGeometry(1.18, 1.18), flagMatrixMat);
    screen.position.set(0, 3.2, 0.56);
    panelGroup.add(screen);
    keepSet.add(screen);

    const visTop = new T.Mesh(
      new T.BoxGeometry(1.39, 0.04, 0.28),
      darkSteelMat,
    );
    visTop.position.set(0, 3.88, 0.68);
    panelGroup.add(visTop);
    const visBot = visTop.clone();
    visBot.position.y = 2.52;
    panelGroup.add(visBot);
    const visL = new T.Mesh(new T.BoxGeometry(0.04, 1.35, 0.28), darkSteelMat);
    visL.position.set(-0.68, 3.2, 0.68);
    panelGroup.add(visL);
    const visR = visL.clone();
    visR.position.x = 0.68;
    panelGroup.add(visR);
    g.add(panelGroup);

    // C) Braking Distance Marker Boards
    const dists = ["200", "150", "100", "50"];
    dists.forEach((d, idx) => {
      const bx = 1.8 + idx * 2.4;
      const board = new T.Group();
      board.position.set(bx, 0, 0);
      board.add(makeContactAO(1.7, 1.1));
      for (const px of [-0.46, 0.46]) {
        const foot = new T.Mesh(
          new T.BoxGeometry(0.32, 0.35, 0.38),
          darkSteelMat,
        );
        foot.position.set(px, -0.175, 0);
        board.add(foot);
        const post = new T.Mesh(
          new T.CylinderGeometry(0.032, 0.032, 1.55, 8),
          steelMat,
        );
        post.position.set(px, 0.775, 0);
        board.add(post);
      }
      const frame = new T.Mesh(new T.BoxGeometry(1.35, 0.9, 0.09), steelMat);
      frame.position.set(0, 1.35, 0.04);
      board.add(frame);
      const faceMat = trackMat(
        new T.MeshStandardMaterial({
          map: makeBrakingBoardTex(d),
          roughness: 0.68,
        }),
      );
      const faceF = new T.Mesh(new T.PlaneGeometry(1.29, 0.84), faceMat);
      faceF.position.set(0, 1.35, 0.09);
      board.add(faceF);
      const faceB = faceF.clone();
      faceB.rotation.y = Math.PI;
      faceB.position.z = -0.01;
      board.add(faceB);
      g.add(board);
    });
    return finalizeAsset(g, keepSet);
  }

  // 21) PromenadeSidewalkKit (keeps ShaderMaterial halos)
  function buildPromenadeSidewalkKit() {
    const g = new T.Group();
    g.name = "PromenadeSidewalkKit";
    const keepSet = new Set();

    const granMat = trackMat(
      new T.MeshStandardMaterial({ map: texGranite, roughness: 0.78 }),
    );
    const ironGreen = trackMat(
      new T.MeshStandardMaterial({
        color: 0x18352b,
        roughness: 0.34,
        metalness: 0.72,
      }),
    );
    const bollardMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x1c2025,
        roughness: 0.4,
        metalness: 0.68,
      }),
    );
    const brassMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xd4b05c,
        roughness: 0.28,
        metalness: 0.9,
      }),
    );
    const planterMat = trackMat(
      new T.MeshStandardMaterial({ color: 0xeae6dc, roughness: 0.78 }),
    );
    const mulchMat = trackMat(
      new T.MeshStandardMaterial({ color: 0x2c2017, roughness: 0.96 }),
    );
    const oliveMat = trackMat(
      new T.MeshStandardMaterial({ color: 0x4b683b, roughness: 0.84 }),
    );
    const bougMat = trackMat(
      new T.MeshStandardMaterial({ color: 0xd21f62, roughness: 0.72 }),
    );
    const globeMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xfff5db,
        emissive: 0xffd27a,
        emissiveIntensity: 0.9,
        roughness: 0.22,
      }),
    );
    const curbRed = trackMat(
      new T.MeshStandardMaterial({
        map: texCurbBlock,
        color: 0xc62428,
        roughness: 0.76,
      }),
    );
    const curbWht = trackMat(
      new T.MeshStandardMaterial({
        map: texCurbBlock,
        color: 0xeceae4,
        roughness: 0.78,
      }),
    );
    animHandles.ledGlowMats.push(globeMat);

    const base = new T.Mesh(makeBox(12.0, 1.36, 4.4, 0.15), granMat);
    base.position.set(0, -0.52, 0);
    g.add(base);

    for (let i = 0; i < 12; i++) {
      const blk = new T.Mesh(
        new T.BoxGeometry(0.98, 0.2, 0.34),
        i % 2 === 0 ? curbRed : curbWht,
      );
      blk.position.set(-5.5 + i * 1.0, 0.08, 2.24);
      g.add(blk);
    }

    const lampProfile = [
      new T.Vector2(0, 0),
      new T.Vector2(0.28, 0),
      new T.Vector2(0.24, 0.22),
      new T.Vector2(0.18, 0.65),
      new T.Vector2(0.22, 0.74),
      new T.Vector2(0.11, 1.1),
      new T.Vector2(0.08, 4.2),
      new T.Vector2(0.13, 4.35),
      new T.Vector2(0.06, 4.8),
      new T.Vector2(0, 5.1),
    ];
    const lampGeo = new T.LatheGeometry(lampProfile, 10);

    for (const lx of [-4.2, 4.2]) {
      const lamp = new T.Group();
      lamp.position.set(lx, 0.16, -0.8);
      lamp.add(new T.Mesh(lampGeo, ironGreen));
      for (const side of [-1, 1]) {
        const armCurve = new T.CatmullRomCurve3([
          new T.Vector3(0, 3.9, 0),
          new T.Vector3(side * 0.45, 4.35, 0),
          new T.Vector3(side * 0.85, 4.18, 0),
        ]);
        lamp.add(
          new T.Mesh(
            new T.TubeGeometry(armCurve, 10, 0.035, 6, false),
            ironGreen,
          ),
        );
        const globe = new T.Mesh(new T.SphereGeometry(0.24, 10, 8), globeMat);
        globe.position.set(side * 0.85, 4.42, 0);
        lamp.add(globe);
        const halo = makeHaloDisc(1.5, 0xffd584);
        halo.position.set(side * 0.85, 4.42, 0.26);
        lamp.add(halo);
        keepSet.add(halo);
        const cap = new T.Mesh(new T.ConeGeometry(0.08, 0.16, 8), brassMat);
        cap.position.set(side * 0.85, 4.68, 0);
        lamp.add(cap);
      }
      g.add(lamp);
    }

    for (const px of [-1.6, 1.6]) {
      const pl = new T.Group();
      pl.position.set(px, 0.16, -0.2);
      const body = new T.Mesh(new T.BoxGeometry(2.5, 0.78, 1.15), planterMat);
      body.position.y = 0.39;
      pl.add(body);
      const rim = new T.Mesh(new T.BoxGeometry(2.64, 0.14, 1.28), planterMat);
      rim.position.y = 0.79;
      pl.add(rim);
      const soil = new T.Mesh(new T.PlaneGeometry(2.26, 0.92), mulchMat);
      soil.rotation.x = -Math.PI / 2;
      soil.position.y = 0.87;
      pl.add(soil);

      for (const ox of [-0.65, 0.65]) {
        for (let c = 0; c < 7; c++) {
          const puff = new T.Mesh(
            makeDodecahedronGeometry(0.2 + (c % 2) * 0.05, 1),
            oliveMat,
          );
          puff.position.set(
            ox + Math.cos(c * 1.1) * 0.16,
            1.18 + (c % 3) * 0.09,
            Math.sin(c * 1.1) * 0.16,
          );
          pl.add(puff);
        }
      }
      for (let b = 0; b < 8; b++) {
        const bract = new T.Mesh(makeDodecahedronGeometry(0.14, 0), bougMat);
        bract.position.set(-0.9 + b * 0.26, 0.92 - (b % 2) * 0.18, 0.56);
        pl.add(bract);
      }
      g.add(pl);
    }

    const bolProfile = [
      new T.Vector2(0, 0),
      new T.Vector2(0.13, 0),
      new T.Vector2(0.09, 0.22),
      new T.Vector2(0.075, 0.72),
      new T.Vector2(0.095, 0.78),
      new T.Vector2(0.07, 0.9),
      new T.Vector2(0, 0.95),
    ];
    const bolGeo = new T.LatheGeometry(bolProfile, 10);
    for (const bx of [-5.4, -2.8, 0.0, 2.8, 5.4]) {
      const bol = new T.Mesh(bolGeo, bollardMat);
      bol.position.set(bx, 0.16, 1.78);
      g.add(bol);
    }
    return finalizeAsset(g, keepSet);
  }

  // 22) CoastalTreesPair (keeps InstancedMesh canopies)
  function buildCoastalTreesPair() {
    const g = new T.Group();
    g.name = "CoastalTreesPair";
    const keepSet = new Set();

    const cypress = new T.Group();
    cypress.position.set(-6.5, 0, 0);
    cypress.add(makeContactAO(3.6, 3.6));
    const cTrunkMat = trackMat(
      new T.MeshStandardMaterial({ color: 0x5c4b3c, roughness: 0.92 }),
    );
    const cTrunk = new T.Mesh(
      new T.CylinderGeometry(0.14, 0.28, 2.4, 8),
      cTrunkMat,
    );
    cTrunk.position.y = 0.7;
    cypress.add(cTrunk);

    const cGeo = makeDodecahedronGeometry(0.45, 0);
    const cMat = trackMat(new T.MeshStandardMaterial({ roughness: 0.88 }));
    const cCount = 140;
    const cInst = new T.InstancedMesh(cGeo, cMat, cCount);
    const dummy = new T.Object3D();
    const cCol1 = new T.Color(0x182917),
      cCol2 = new T.Color(0x2d462b),
      cCol3 = new T.Color(0x3e5d36);

    for (let i = 0; i < cCount; i++) {
      const t = i / (cCount - 1);
      const y = lerp(1.2, 11.8, t);
      const maxR = Math.sin(Math.pow(t, 0.62) * Math.PI) * 1.05;
      const ang = i * 2.39996;
      const r = maxR * (0.3 + (i % 4) * 0.22);
      dummy.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r);
      const sc = lerp(1.05, 0.35, t);
      dummy.scale.set(sc * 0.85, sc * 1.65, sc * 0.85);
      dummy.rotation.set((i % 3) * 0.14, ang, 0);
      dummy.updateMatrix();
      cInst.setMatrixAt(i, dummy.matrix);
      cInst.setColorAt(i, t < 0.3 ? cCol1 : t < 0.75 ? cCol2 : cCol3);
    }
    cInst.instanceMatrix.needsUpdate = true;
    if (cInst.instanceColor) cInst.instanceColor.needsUpdate = true;
    cypress.add(cInst);
    keepSet.add(cInst);
    g.add(cypress);

    const pine = new T.Group();
    pine.position.set(6.5, 0, 0);
    pine.add(makeContactAO(8.8, 8.8));
    const barkMat = trackMat(
      new T.MeshStandardMaterial({ map: texPineBark, roughness: 0.92 }),
    );

    const tCurve = new T.CatmullRomCurve3([
      new T.Vector3(0, -0.5, 0),
      new T.Vector3(0.2, 2.2, 0.1),
      new T.Vector3(-0.1, 5.4, 0),
    ]);
    pine.add(
      new T.Mesh(new T.TubeGeometry(tCurve, 10, 0.36, 8, false), barkMat),
    );

    const padGeo = new T.SphereGeometry(1.15, 8, 6);
    padGeo.scale(1.6, 0.42, 1.4);
    const padMat = trackMat(new T.MeshStandardMaterial({ roughness: 0.86 }));
    const padCount = 78;
    const padInst = new T.InstancedMesh(padGeo, padMat, padCount);
    const pDark = new T.Color(0x293d24),
      pMid = new T.Color(0x3e5a36),
      pLit = new T.Color(0x567445);
    let pIdx = 0;

    for (let b = 0; b < 6; b++) {
      const ang = (b / 6) * Math.PI * 2 + 0.2;
      const limbEnd = new T.Vector3(
        Math.cos(ang) * 3.4,
        8.4 + (b % 2) * 0.6,
        Math.sin(ang) * 3.4,
      );
      const lCurve = new T.CatmullRomCurve3([
        new T.Vector3(-0.1, 5.0, 0),
        new T.Vector3(Math.cos(ang) * 1.6, 7.0, Math.sin(ang) * 1.6),
        limbEnd,
      ]);
      pine.add(
        new T.Mesh(new T.TubeGeometry(lCurve, 8, 0.16, 6, false), barkMat),
      );

      for (let k = 0; k < 13 && pIdx < padCount; k++) {
        const r = 0.6 + (k / 12) * 2.4;
        const pa = ang + (k - 6) * 0.28;
        const y =
          8.4 + Math.cos((r / 4.8) * Math.PI * 0.5) * 1.8 + (k % 3) * 0.35;
        dummy.position.set(Math.cos(pa) * r, y, Math.sin(pa) * r);
        const sc = 0.72 + (k % 4) * 0.18;
        dummy.scale.set(sc, sc * 0.85, sc);
        dummy.rotation.set(0, pa, 0);
        dummy.updateMatrix();
        padInst.setMatrixAt(pIdx, dummy.matrix);
        padInst.setColorAt(pIdx, y < 8.9 ? pDark : y < 9.9 ? pMid : pLit);
        pIdx++;
      }
    }
    padInst.instanceMatrix.needsUpdate = true;
    if (padInst.instanceColor) padInst.instanceColor.needsUpdate = true;
    pine.add(padInst);
    keepSet.add(padInst);
    g.add(pine);
    return finalizeAsset(g, keepSet);
  }

  // 23) RivieraDatePalm
  function buildRivieraDatePalm() {
    const g = new T.Group();
    g.name = "RivieraDatePalm";
    g.add(makeContactAO(4.6, 4.6));

    const barkMat = trackMat(
      new T.MeshStandardMaterial({ map: texPalmBark, roughness: 0.9 }),
    );
    const bulbMat = trackMat(
      new T.MeshStandardMaterial({ color: 0x8a653c, roughness: 0.94 }),
    );
    const dateMat = trackMat(
      new T.MeshStandardMaterial({ color: 0xd48c28, roughness: 0.65 }),
    );

    const trunkCurve = new T.CatmullRomCurve3([
      new T.Vector3(0, -0.5, 0),
      new T.Vector3(0.35, 3.2, 0.25),
      new T.Vector3(0.55, 6.8, -0.15),
      new T.Vector3(0.25, 10.0, 0.0),
    ]);
    const tiers = 28;
    for (let i = 0; i < tiers; i++) {
      const t = i / (tiers - 1);
      const pos = trunkCurve.getPoint(t);
      const r = lerp(0.46, 0.3, t) * (i % 2 === 0 ? 1.12 : 0.94);
      const seg = new T.Mesh(
        new T.CylinderGeometry(r * 0.92, r, 0.42, 8),
        barkMat,
      );
      seg.position.copy(pos);
      seg.rotation.y = i * 0.45;
      g.add(seg);
    }

    const crownPos = trunkCurve.getPoint(1.0);
    const bulb = new T.Mesh(new T.SphereGeometry(0.62, 10, 8), bulbMat);
    bulb.scale.set(1.0, 1.25, 1.0);
    bulb.position.copy(crownPos).add(new T.Vector3(0, 0.2, 0));
    g.add(bulb);
    for (const side of [-1, 1]) {
      const dates = new T.Mesh(new T.SphereGeometry(0.28, 8, 6), dateMat);
      dates.scale.set(0.7, 1.6, 0.7);
      dates.position.copy(crownPos).add(new T.Vector3(side * 0.48, -0.35, 0.2));
      g.add(dates);
    }

    const frondUniforms = { uTime: { value: 0 }, uWind: { value: 1.0 } };
    animHandles.swayUniforms.push(frondUniforms);
    const frondMat = trackMat(
      new T.MeshStandardMaterial({
        map: texPalmFrond,
        alphaTest: 0.42,
        side: DOUBLE_SIDE,
        roughness: 0.68,
      }),
    );
    frondMat.customProgramCacheKey = () => "monaco-palm-sway-v1";
    frondMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = frondUniforms.uTime;
      shader.uniforms.uWind = frondUniforms.uWind;
      shader.vertexShader =
        "uniform float uTime;\nuniform float uWind;\n" + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
        #include <begin_vertex>
        float bend = pow(uv.y, 1.8);
        float phase = dot(position.xz, vec2(1.4, 1.9));
        transformed.x += sin(uTime * 1.9 + phase) * 0.34 * bend * uWind;
        transformed.y += cos(uTime * 1.5 + phase) * 0.16 * bend * uWind;
        `,
      );
    };

    function createFrondBlade(length, width, droop) {
      const segs = 10;
      const pos = [],
        uvs = [],
        idx = [];
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const z = t * length;
        const y = Math.sin(t * Math.PI * 0.78) * 0.85 - t * t * droop;
        const hw = width * 0.5 * Math.sin(Math.pow(t, 0.55) * Math.PI);
        pos.push(-hw, y - 0.16, z, 0, y, z, hw, y - 0.16, z);
        uvs.push(0, t, 0.5, t, 1, t);
      }
      for (let i = 0; i < segs; i++) {
        const r = i * 3;
        idx.push(r, r + 3, r + 1, r + 1, r + 3, r + 4);
        idx.push(r + 1, r + 4, r + 2, r + 2, r + 4, r + 5);
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute(
        "position",
        new T.Float32BufferAttribute(new Float32Array(pos), 3),
      );
      geo.setAttribute(
        "uv",
        new T.Float32BufferAttribute(new Float32Array(uvs), 2),
      );
      geo.setIndex(idx);
      geo.computeVertexNormals();
      return new T.Mesh(geo, frondMat);
    }

    const tiersCfg = [
      { count: 5, len: 3.6, w: 1.5, droop: 0.4, tilt: -0.78 },
      { count: 7, len: 4.5, w: 1.75, droop: 1.4, tilt: -0.25 },
      { count: 6, len: 4.3, w: 1.65, droop: 2.3, tilt: 0.18 },
    ];
    for (const tc of tiersCfg) {
      for (let i = 0; i < tc.count; i++) {
        const blade = createFrondBlade(tc.len, tc.w, tc.droop);
        blade.position.copy(crownPos).add(new T.Vector3(0, 0.45, 0));
        blade.rotation.y = (i / tc.count) * Math.PI * 2 + tc.tilt;
        blade.rotation.x = tc.tilt;
        g.add(blade);
      }
    }

    const planter = new T.Group();
    planter.name = "datePalmPlanter";
    const pStone = trackMat(
      new T.MeshStandardMaterial({
        map: texGranite,
        color: 0xece5d5,
        roughness: 0.78,
      }),
    );
    const pSoil = trackMat(
      new T.MeshStandardMaterial({ color: 0x2c2017, roughness: 0.96 }),
    );
    const pShrub = trackMat(
      new T.MeshStandardMaterial({ color: 0x3b5d34, roughness: 0.86 }),
    );
    const curb = new T.Mesh(new T.CylinderGeometry(1.9, 1.98, 1.03, 8), pStone);
    curb.position.y = 0.165;
    planter.add(curb);
    const soilTop = new T.Mesh(
      new T.CylinderGeometry(1.68, 1.68, 0.12, 8),
      pSoil,
    );
    soilTop.position.y = 0.66;
    planter.add(soilTop);
    for (let s = 0; s < 8; s++) {
      const ang = (s / 8) * Math.PI * 2;
      const sh = new T.Mesh(makeDodecahedronGeometry(0.32, 1), pShrub);
      sh.position.set(Math.cos(ang) * 1.32, 0.86, Math.sin(ang) * 1.32);
      planter.add(sh);
    }
    g.add(planter);
    return finalizeAsset(g);
  }

  // 24) MonacoVilleCliffHouses (-4m retaining wall skirt, Riviera tints + monaco_facade.webp)
  function buildMonacoVilleCliffHouses() {
    const g = new T.Group();
    g.name = "MonacoVilleCliffHouses";

    const wallMat = trackMat(
      new T.MeshStandardMaterial({ map: texLimestoneWall, roughness: 0.88 }),
    );
    const ivyMat = trackMat(
      new T.MeshStandardMaterial({ color: 0x2d462b, roughness: 0.9 }),
    );
    const tileMat = trackMat(
      new T.MeshStandardMaterial({ map: texTerracotta, roughness: 0.8 }),
    );
    const winGlass = trackMat(
      new T.MeshStandardMaterial({
        color: 0x1a2c3d,
        roughness: 0.16,
        metalness: 0.8,
      }),
    );
    const shutterSage = trackMat(
      new T.MeshStandardMaterial({ color: 0x5b7662, roughness: 0.8 }),
    );
    const shutterBlue = trackMat(
      new T.MeshStandardMaterial({ color: 0x4e687b, roughness: 0.8 }),
    );

    // Retaining wall extends down to y = -4.0 m
    const wall = new T.Mesh(makeBox(42, 23.2, 18, 0.08), wallMat);
    wall.position.set(0, 7.6, 0);
    g.add(wall);
    const coping = new T.Mesh(makeBox(42.8, 0.9, 18.8, 0.1), wallMat);
    coping.position.set(0, 19.2, 0);
    g.add(coping);

    for (let i = 0; i < 7; i++) {
      const bx = -18 + i * 6;
      const pier = new T.Mesh(makeBox(1.5, 21.5, 2.2, 0.12), wallMat);
      pier.position.set(bx, 7.8, 9.6);
      g.add(pier);
    }

    for (let r = 0; r < 10; r++) {
      const rx = -19 + r * 4.2;
      const rock = new T.Mesh(
        makeDodecahedronGeometry(2.6 + (r % 3) * 0.9, 0),
        wallMat,
      );
      rock.scale.set(1.2, 1.35, 0.85);
      rock.position.set(rx, 0.8 + (r % 2) * 1.6, 10.6);
      rock.rotation.set(r * 0.3, r * 0.7, 0);
      g.add(rock);
    }

    for (let v = 0; v < 14; v++) {
      const ivy = new T.Mesh(
        makeDodecahedronGeometry(1.1 + (v % 3) * 0.3, 1),
        ivyMat,
      );
      ivy.scale.set(1.4, 2.2, 0.55);
      ivy.position.set(-18 + v * 2.8, 17.6 - (v % 3) * 0.8, 9.45);
      g.add(ivy);
    }

    const houseColors = [
      RIVIERA_TINTS[0],
      RIVIERA_TINTS[1],
      RIVIERA_TINTS[2],
      RIVIERA_TINTS[4],
    ];
    const houseH = [12.5, 14.2, 11.8, 13.4];
    houseColors.forEach((hex, idx) => {
      const hx = -14.2 + idx * 9.5;
      const hh = houseH[idx];
      const hMat = makeFacadeMat(
        hex,
        makePlasterTex("#" + hex.toString(16).padStart(6, "0")),
        0.78,
        0.04,
      );
      const body = new T.Mesh(makeBox(9.2, hh, 13.0, 0.1), hMat);
      body.position.set(hx, 19.2 + hh * 0.5, 0);
      g.add(body);

      const roof = new T.Mesh(new T.ConeGeometry(7.2, 3.2, 4), tileMat);
      roof.rotation.y = Math.PI / 4;
      roof.scale.set(1.0, 1.0, 1.38);
      roof.position.set(hx, 19.2 + hh + 1.6, 0);
      g.add(roof);

      for (const faceZ of [6.55, -6.55]) {
        for (let row = 0; row < 3; row++) {
          for (const wx of [-2.4, 2.4]) {
            const wy = 22.2 + row * 3.4;
            const win = new T.Mesh(new T.BoxGeometry(1.2, 1.9, 0.14), winGlass);
            win.position.set(hx + wx, wy, faceZ);
            g.add(win);
            const sm = (idx + row) % 2 === 0 ? shutterSage : shutterBlue;
            const shL = new T.Mesh(new T.BoxGeometry(0.45, 1.9, 0.08), sm);
            shL.position.set(hx + wx - 0.85, wy, faceZ);
            g.add(shL);
            const shR = shL.clone();
            shR.position.x = hx + wx + 0.85;
            g.add(shR);
          }
        }
      }
    });
    return finalizeAsset(g);
  }

  // 25) RowhouseCityBlock (-4m skirt, Riviera tints + monaco_facade.webp)
  function buildRowhouseCityBlock() {
    const g = new T.Group();
    g.name = "RowhouseCityBlock";

    const specs = [
      {
        tint: RIVIERA_TINTS[3],
        hex: "#EDE7DC",
        h: 18.5,
        roof: "tile",
        awning: 0x7c1d26,
        shutter: 0x5b7662,
      },
      {
        tint: RIVIERA_TINTS[1],
        hex: "#E8C9A8",
        h: 22.0,
        roof: "mansard",
        awning: 0x1b3057,
        shutter: 0x4e687b,
      },
      {
        tint: RIVIERA_TINTS[2],
        hex: "#D9B69C",
        h: 16.2,
        roof: "tile",
        awning: 0x1f5136,
        shutter: 0x5d6e4e,
      },
      {
        tint: RIVIERA_TINTS[0],
        hex: "#F2E5CF",
        h: 24.0,
        roof: "mansard",
        awning: 0x262a32,
        shutter: 0x8e7f6b,
      },
      {
        tint: RIVIERA_TINTS[4],
        hex: "#CFA588",
        h: 19.2,
        roof: "mansard",
        awning: 0x9e4731,
        shutter: 0x7b6b59,
      },
    ];
    const tileMat = trackMat(
      new T.MeshStandardMaterial({ map: texTerracotta, roughness: 0.8 }),
    );
    const slateMat = trackMat(
      new T.MeshStandardMaterial({ map: texSlateMansard, roughness: 0.62 }),
    );
    const winMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x162838,
        emissive: 0xffc870,
        emissiveIntensity: 0.25,
        roughness: 0.22,
        metalness: 0.78,
      }),
    );
    animHandles.windowGlowMats.push(winMat);

    specs.forEach((sp, i) => {
      const b = new T.Group();
      const x = (i - 2) * 11.4;
      const zCurve = -(x * x) / 250;
      b.position.set(x, 0, zCurve);
      b.rotation.y = Math.atan2(x, 125);

      // -4.0 m retaining-wall skirt
      const skirt = new T.Mesh(makeBox(11.6, 4.0, 16.2, 0.1), retainingWallMat);
      skirt.position.set(0, -2.0, 0);
      b.add(skirt);

      const wallMat = makeFacadeMat(
        sp.tint,
        makePlasterTex(sp.hex),
        0.78,
        0.04,
      );
      const body = new T.Mesh(makeBox(11.5, sp.h, 16.0, 0.09), wallMat);
      body.position.set(0, sp.h * 0.5, 0);
      b.add(body);

      const awnMat = trackMat(
        new T.MeshStandardMaterial({
          color: sp.awning,
          roughness: 0.84,
          side: DOUBLE_SIDE,
        }),
      );
      const awn = new T.Mesh(new T.PlaneGeometry(10.8, 2.4), awnMat);
      awn.rotation.x = -Math.PI / 2 + 0.35;
      awn.position.set(0, 3.8, 8.9);
      b.add(awn);

      if (sp.roof === "tile") {
        const rMesh = new T.Mesh(new T.ConeGeometry(8.5, 3.4, 4), tileMat);
        rMesh.rotation.y = Math.PI / 4;
        rMesh.scale.set(1.0, 1.0, 1.38);
        rMesh.position.set(0, sp.h + 1.7, 0);
        b.add(rMesh);
      } else {
        const rMesh = new T.Mesh(makeBox(10.9, 3.6, 15.2, 0.1), slateMat);
        rMesh.position.set(0, sp.h + 1.8, 0);
        b.add(rMesh);
      }

      const shMat = trackMat(
        new T.MeshStandardMaterial({ color: sp.shutter, roughness: 0.8 }),
      );
      const rows = Math.floor((sp.h - 4.5) / 3.2);
      for (const fz of [8.05, -8.05]) {
        for (let r = 0; r < rows; r++) {
          const wy = 5.8 + r * 3.2;
          for (const wx of [-3.1, 0, 3.1]) {
            const win = new T.Mesh(new T.BoxGeometry(1.35, 1.95, 0.14), winMat);
            win.position.set(wx, wy, fz);
            b.add(win);
            const shL = new T.Mesh(new T.BoxGeometry(0.42, 1.95, 0.08), shMat);
            shL.position.set(wx - 0.9, wy, fz);
            b.add(shL);
            const shR = shL.clone();
            shR.position.x = wx + 0.9;
            b.add(shR);
          }
        }
      }
      g.add(b);
    });
    return finalizeAsset(g);
  }

  // 26) RivieraHighRiseTower (-4m plinth, keeps InstancedMesh slabs & rails)
  function buildRivieraHighRiseTower() {
    const g = new T.Group();
    g.name = "RivieraHighRiseTower";
    g.add(makeContactAO(34, 30));

    const stoneMat = makeFacadeMat(0xede7dc, texLimestone, 0.62, 0.04);
    const slabMat = trackMat(
      new T.MeshStandardMaterial({ color: 0xf2efea, roughness: 0.5 }),
    );
    const glassBalMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0x7bc4d4,
        roughness: 0.12,
        metalness: 0.25,
        transparent: true,
        opacity: 0.42,
      }),
    );
    const curtainMat = trackMat(
      new T.MeshStandardMaterial({
        map: sharedTextures.facadeTex || texCurtain,
        emissiveMap: texCurtainGlow,
        emissive: 0xffc875,
        emissiveIntensity: 0.3,
        roughness: 0.16,
        metalness: 0.86,
      }),
    );
    const coveLedMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xfff5dc,
        emissive: 0xffd07a,
        emissiveIntensity: 1.25,
        roughness: 0.2,
      }),
    );
    const mastMat = trackMat(
      new T.MeshStandardMaterial({ color: 0xc62428, roughness: 0.4 }),
    );
    const beaconBulbMat = trackMat(
      new T.MeshStandardMaterial({
        color: 0xff2222,
        emissive: 0xff1111,
        emissiveIntensity: 3.0,
        roughness: 0.2,
      }),
    );
    animHandles.windowGlowMats.push(curtainMat);
    animHandles.ledGlowMats.push(coveLedMat);
    animHandles.beaconBulbMats.push(beaconBulbMat);

    // -4.0 m retaining-wall plinth
    const plinth = new T.Mesh(makeBox(28, 4.0, 24, 0.08), retainingWallMat);
    plinth.position.set(0, -2.0, 0);
    g.add(plinth);

    const mainCore = new T.Mesh(makeBox(17.5, 70, 17.5, 0.05), curtainMat);
    mainCore.position.set(-2.5, 35, 0);
    g.add(mainCore);

    const wingCore = new T.Mesh(makeBox(12.5, 54, 15.0, 0.05), curtainMat);
    wingCore.position.set(8.2, 27, -1.2);
    g.add(wingCore);

    for (const px of [-11.4, 6.4]) {
      const pier = new T.Mesh(makeBox(0.95, 71.2, 18.2, 0.08), stoneMat);
      pier.position.set(px, 35.6, 0);
      g.add(pier);
    }

    const dummy = new T.Object3D();
    const totalFloors = 22 + 17;
    const slabInst = new T.InstancedMesh(
      new T.BoxGeometry(1.0, 0.42, 1.0),
      slabMat,
      totalFloors,
    );
    const railInst = new T.InstancedMesh(
      new T.BoxGeometry(1.0, 1.05, 1.0),
      glassBalMat,
      totalFloors,
    );
    let idx = 0;
    for (let f = 0; f < 22; f++) {
      const y = 3.2 + f * 3.1;
      dummy.position.set(-2.5, y, 0);
      dummy.scale.set(20.4, 1, 20.4);
      dummy.updateMatrix();
      slabInst.setMatrixAt(idx, dummy.matrix);
      dummy.position.set(-2.5, y + 0.72, 0);
      dummy.scale.set(20.3, 1, 20.3);
      dummy.updateMatrix();
      railInst.setMatrixAt(idx, dummy.matrix);
      idx++;
    }
    for (let f = 0; f < 17; f++) {
      const y = 3.2 + f * 3.1;
      dummy.position.set(8.2, y, -1.2);
      dummy.scale.set(14.8, 1, 17.6);
      dummy.updateMatrix();
      slabInst.setMatrixAt(idx, dummy.matrix);
      dummy.position.set(8.2, y + 0.72, -1.2);
      dummy.scale.set(14.7, 1, 17.5);
      dummy.updateMatrix();
      railInst.setMatrixAt(idx, dummy.matrix);
      idx++;
    }
    slabInst.instanceMatrix.needsUpdate = true;
    railInst.instanceMatrix.needsUpdate = true;
    g.add(slabInst, railInst);

    const crown = new T.Mesh(makeBox(19.6, 1.2, 19.6, 0.08), stoneMat);
    crown.position.set(-2.5, 70.6, 0);
    g.add(crown);
    const cove = new T.Mesh(new T.BoxGeometry(19.8, 0.25, 19.8), coveLedMat);
    cove.position.set(-2.5, 70.0, 0);
    g.add(cove);

    for (let pb = -7; pb <= 7; pb += 2.8) {
      const beam = new T.Mesh(makeBox(16, 0.35, 0.45, 0.1), stoneMat);
      beam.position.set(-2.5, 73.8, pb);
      g.add(beam);
    }

    const mast = new T.Mesh(
      new T.CylinderGeometry(0.08, 0.14, 7.5, 8),
      mastMat,
    );
    mast.position.set(-2.5, 77.5, 0);
    g.add(mast);
    const bBulb = new T.Mesh(new T.SphereGeometry(0.28, 10, 8), beaconBulbMat);
    bBulb.position.set(-2.5, 81.4, 0);
    g.add(bBulb);

    const keepSet = new Set([slabInst, railInst]);
    return finalizeAsset(g, keepSet);
  }

  const builders = {
    buildMegaYacht90m,
    buildSuperyacht55m,
    buildSailingYacht35m,
    buildCasinoDeMonteCarlo,
    buildHotelDeParisAndCafe,
    buildFairmontMonteCarlo,
    buildSainteDevoteAndViaduct,
    buildTunnelLouisII,
    buildPalaisPrincierLeRocher,
    buildStoneQuayAndPontoon,
    buildStadeNautiquePool,
    buildYachtClubDeMonaco,
    buildMonacoPitComplex,
    buildFloatingVipBarges,
    buildMonacoGrandstand45m,
    buildLaRascassePavilion,
    buildStartFinishGantry,
    buildBelleEpoqueApartment,
    buildTecProBarrierBay,
    buildTracksideSafetyProps,
    buildPromenadeSidewalkKit,
    buildCoastalTreesPair,
    buildRivieraDatePalm,
    buildMonacoVilleCliffHouses,
    buildRowhouseCityBlock,
    buildRivieraHighRiseTower,
  };

  function dispose() {
    for (const t of createdTextures) t && t.dispose && t.dispose();
    for (const m of createdMaterials) m && m.dispose && m.dispose();
  }

  return {
    builders,
    placeOnGround,
    animHandles,
    dispose,
  };
}
