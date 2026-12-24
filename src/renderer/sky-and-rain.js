// Wind/crowd shaders, sky dome, rain
function Vo(i, t, e, n, s) {
  ((i.customProgramCacheKey = () => s),
    (i.onBeforeCompile = (r) => {
      ((r.uniforms.uTime = t),
        (r.uniforms.uWind = e),
        (r.uniforms.uSwayAmp = { value: n }),
        (r.vertexShader =
          `uniform float uTime;
uniform float uWind;
uniform float uSwayAmp;
` + r.vertexShader),
        (r.vertexShader = r.vertexShader.replace(
          "#include <begin_vertex>",
          `
      #include <begin_vertex>
      float swayH = clamp(position.y, 0.0, 1.0);
      float swayMask = swayH * swayH;
      #ifdef USE_INSTANCING
        float instPhase = instanceMatrix[3].x * 0.07 + instanceMatrix[3].z * 0.09;
      #else
        float instPhase = 0.0;
      #endif
      float gust = sin(uTime * 1.45 + instPhase) + 0.45 * sin(uTime * 2.8 + instPhase * 1.7);
      transformed.x += gust * uSwayAmp * uWind * swayMask;
      transformed.z += cos(uTime * 1.15 + instPhase * 1.3) * uSwayAmp * 0.55 * uWind * swayMask;
      `,
        )));
    }));
}
function Fc(i, t, e, n) {
  ((i.customProgramCacheKey = () => n),
    (i.onBeforeCompile = (s) => {
      ((s.uniforms.uTime = t),
        (s.uniforms.uCheer = e),
        (s.vertexShader =
          `uniform float uTime;
uniform float uCheer;
` + s.vertexShader),
        (s.vertexShader = s.vertexShader.replace(
          "#include <begin_vertex>",
          `
      #include <begin_vertex>
      float cheerMask = smoothstep(0.18, 0.95, position.y);
      #ifdef USE_INSTANCING
        float crowdPhase = instanceMatrix[3].x * 0.14 + instanceMatrix[3].z * 0.11 + instanceMatrix[3].y * 0.6;
      #else
        float crowdPhase = 0.0;
      #endif
      float wave = sin(uTime * 6.5 + crowdPhase + position.x * 0.45);
      float bounce = abs(wave);
      transformed.y += bounce * (0.09 + 0.34 * uCheer) * cheerMask;
      transformed.x += sin(uTime * 4.2 + crowdPhase * 1.3) * (0.04 + 0.11 * uCheer) * cheerMask;
      `,
        )));
    }));
}
function ni(i, t, e) {
  for (const n of i.corners) {
    const s = n.name.toLowerCase();
    if (t.some((r) => s.includes(r))) return { s: n.s, side: n.side };
  }
  return { s: i.length * e };
}
function Pv(i, rad = 880) {
  const t = {
      uTime: { value: 0 },
      uCloudTex: { value: _getCloudNoiseTex() },
      uZenith: { value: i.zenith.clone() },
      uMidSky: { value: i.midSky.clone() },
      uHorizon: { value: i.horizon.clone() },
      uSunColor: { value: i.sunColor.clone() },
      uSunGlow: { value: i.sunGlow.clone() },
      uSunDir: { value: i.sunDir.clone() },
      uCloudDensity: { value: i.cloudDensity },
      uCloudColor: { value: i.cloudColor.clone() },
    },
    e = new Ln({
      name: "SkyDomeShader",
      side: un,
      depthWrite: !1,
      fog: !1,
      uniforms: t,
      vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
      fragmentShader: `
      uniform float uTime;
      uniform sampler2D uCloudTex;
      uniform vec3 uZenith;
      uniform vec3 uMidSky;
      uniform vec3 uHorizon;
      uniform vec3 uSunColor;
      uniform vec3 uSunGlow;
      uniform vec3 uSunDir;
      uniform float uCloudDensity;
      uniform vec3 uCloudColor;
      varying vec3 vWorldDir;

      void main() {
        vec3 dir = normalize(vWorldDir);
        vec3 sunD = normalize(uSunDir);
        float h = clamp(dir.y, 0.0, 1.0);

        vec3 sky = mix(uHorizon, uMidSky, smoothstep(0.0, 0.26, h));
        sky = mix(sky, uZenith, smoothstep(0.18, 0.88, h));

        float sunDot = max(dot(dir, sunD), 0.0);
        float horBand = exp(-abs(dir.y) * 5.2);
        sky += uSunGlow * pow(sunDot, 3.2) * horBand * 0.34;

        if (dir.y < 0.0) {
          sky = mix(uHorizon, uHorizon * 0.62, smoothstep(0.0, -0.35, dir.y));
        }

        if (dir.y > 0.015) {
          vec2 baseUv = dir.xz / (dir.y + 0.36) * 0.24;
          vec2 uv1 = baseUv + vec2(uTime * 0.0022, uTime * 0.0009);
          mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
          vec2 uv2 = (rot * baseUv) * 2.17 - vec2(uTime * 0.0016, -uTime * 0.0011);
          vec2 s1 = texture2D(uCloudTex, uv1).rg;
          vec2 s2 = texture2D(uCloudTex, uv2).rg;
          float c = s1.r * 0.56 + s2.g * 0.30 + s1.g * 0.14;
          float cloudMask = smoothstep(0.84 - uCloudDensity * 0.56, 0.98 - uCloudDensity * 0.14, c);
          float horizonFade = smoothstep(0.015, 0.24, dir.y);
          vec3 cloudCol = mix(uCloudColor * 0.92, uCloudColor + uSunGlow * 0.32, pow(sunDot, 5.0));
          sky = mix(sky, cloudCol, cloudMask * horizonFade * (0.42 + 0.38 * uCloudDensity));
        }

        float glow = pow(sunDot, 12.0) * 0.34 + pow(sunDot, 56.0) * 0.42;
        float disc = smoothstep(0.9988, 0.9996, sunDot) * 1.25;
        float sunVisible = 1.0 - smoothstep(0.55, 0.9, uCloudDensity) * 0.72;
        sky += (uSunGlow * glow + uSunColor * disc) * sunVisible;

        gl_FragColor = vec4(sky, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
        gl_FragColor.rgb += (ign - 0.5) / 255.0;
      }
    `,
    }),
    n = new bi(rad, 32, 20),
    s = new Y(n, e);
  return (
    (s.frustumCulled = !1),
    (s.renderOrder = -10),
    { mesh: s, uniforms: t }
  );
}
function Lv(i = 2500) {
  const t = Ss(2026),
    e = new Float32Array(i * 2 * 3),
    n = new Float32Array(i * 2 * 3),
    s = 120,
    r = 44,
    o = 120;
  for (let u = 0; u < i; u++) {
    const d = (t() - 0.5) * s,
      p = t() * r,
      g = (t() - 0.5) * o,
      v = t() * 10,
      m = 0.85 + t() * 0.45,
      f = u * 6;
    ((e[f + 0] = d),
      (e[f + 1] = p),
      (e[f + 2] = g),
      (e[f + 3] = d),
      (e[f + 4] = p),
      (e[f + 5] = g),
      (n[f + 0] = v),
      (n[f + 1] = m),
      (n[f + 2] = 0),
      (n[f + 3] = v),
      (n[f + 4] = m),
      (n[f + 5] = 1));
  }
  const a = new Ee();
  (a.setAttribute("position", new qe(e, 3)),
    a.setAttribute("aSeed", new qe(n, 3)));
  const l = {
      uTime: { value: 0 },
      uFocusPos: { value: new L() },
      uAlpha: { value: 0 },
      uBoxSize: { value: new L(s, r, o) },
    },
    c = new Ln({
      name: "RainStreaksShader",
      transparent: !0,
      depthWrite: !1,
      uniforms: l,
      vertexShader: `
      attribute vec3 aSeed;
      uniform float uTime;
      uniform vec3 uFocusPos;
      uniform vec3 uBoxSize;
      varying float vTail;

      void main() {
        float phase = aSeed.x;
        float speed = aSeed.y;
        float tail = aSeed.z;
        vTail = tail;

        vec3 rel = position;
        rel.x += uTime * 3.8 * speed;
        rel.y -= uTime * 32.0 * speed + phase * 3.5;
        rel.z += uTime * 2.0 * speed;

        // Wrap cleanly around focusPos in world space
        vec3 offset = mod(rel - uFocusPos + uBoxSize * 0.5, uBoxSize) - uBoxSize * 0.5;
        vec3 wp = uFocusPos + offset;
        wp.y += 12.0;

        // Streak vector tilted slightly with wind
        wp += vec3(-0.22, -1.75, -0.14) * tail;

        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `,
      fragmentShader: `
      uniform float uAlpha;
      varying float vTail;
      void main() {
        if (uAlpha < 0.01) discard;
        float a = mix(0.08, 0.52, vTail) * uAlpha;
        gl_FragColor = vec4(0.80, 0.88, 0.96, a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
      }
    `,
    }),
    h = new Ed(a, c);
  return (
    (h.frustumCulled = !1),
    (h.renderOrder = 8),
    { lines: h, uniforms: l }
  );
}
