// GPU tier detection, shared textures, clearcoat, static mesh merging
const _sharedTexLoader = new Rh(),
  _carTexCache = new Map();
let _cloudNoiseTex = null,
  _isMidGpu = !1,
  _gpuMaxAniso = 4;
function _detectGpuTier(renderer) {
  try {
    const gl = renderer.getContext(),
      ext = gl.getExtension("WEBGL_debug_renderer_info"),
      ren = ext
        ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || "")
        : "",
      lo =
        /mali-g57|mali-g52|mali-g51|mali-g72|mali-t|adreno.*(50|51|53|610|612|616|618|619)|powervr|img/i.test(
          ren,
        );
    _isMidGpu =
      lo || (typeof navigator < "u" && (navigator.deviceMemory || 8) <= 6);
    _gpuMaxAniso = _isMidGpu
      ? 4
      : Math.min(8, renderer.capabilities?.getMaxAnisotropy?.() || 4);
  } catch {
    _isMidGpu = !0;
    _gpuMaxAniso = 4;
  }
}
function _getCloudNoiseTex() {
  if (_cloudNoiseTex) return _cloudNoiseTex;
  const N = 128,
    data = new Uint8Array(N * N * 4);
  const _h = (ix, iy, sd) => {
    const n = Math.imul(
      ix * 374761393 + iy * 668265263 + sd * 1442695041,
      1274126177,
    );
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  };
  const _per = (u, v, freq, sd) => {
    const fx = u * freq,
      fy = v * freq,
      x0 = Math.floor(fx),
      y0 = Math.floor(fy),
      tx = fx - x0,
      ty = fy - y0,
      sx = tx * tx * (3 - 2 * tx),
      sy = ty * ty * (3 - 2 * ty),
      x1 = (x0 + 1) % freq,
      y1 = (y0 + 1) % freq,
      xm = x0 % freq,
      ym = y0 % freq;
    const a = _h(xm, ym, sd),
      b = _h(x1, ym, sd),
      c = _h(xm, y1, sd),
      d = _h(x1, y1, sd);
    return (a + (b - a) * sx) * (1 - sy) + (c + (d - c) * sx) * sy;
  };
  for (let y = 0; y < N; y++) {
    const v = y / N;
    for (let x = 0; x < N; x++) {
      const u = x / N;
      const c1 =
        _per(u, v, 4, 11) * 0.52 +
        _per(u, v, 8, 23) * 0.28 +
        _per(u, v, 16, 37) * 0.14 +
        _per(u, v, 32, 53) * 0.06;
      const c2 =
        _per(u, v, 6, 71) * 0.58 +
        _per(u, v, 12, 89) * 0.28 +
        _per(u, v, 24, 107) * 0.14;
      const k = (y * N + x) * 4;
      data[k] = Math.round(Math.min(1, Math.max(0, c1)) * 255);
      data[k + 1] = Math.round(Math.min(1, Math.max(0, c2)) * 255);
      data[k + 2] = Math.round(_per(u, v, 16, 131) * 255);
      data[k + 3] = 255;
    }
  }
  const tex = new vd(data, N, N, wn, qn);
  tex.wrapS = mn;
  tex.wrapT = mn;
  tex.magFilter = Cn;
  tex.minFilter = Cn;
  tex.generateMipmaps = !1;
  tex.needsUpdate = !0;
  _cloudNoiseTex = tex;
  return tex;
}
function _hookCarClearcoat(mat, key) {
  mat.customProgramCacheKey = () => key;
  mat.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace(
      "#include <opaque_fragment>",
      "float _fres=pow(1.0-saturate(dot(normalize(vNormal),normalize(vViewPosition))),3.6);outgoingLight+=vec3(0.32,0.36,0.44)*_fres*(1.0-material.roughness*0.65);\n#include <opaque_fragment>",
    );
  };
}
function _mergeStaticGroup(grp, keepSet) {
  try {
    grp.updateMatrixWorld(!0);
    const byMat = new Map();
    grp.traverse((o) => {
      if (!o.isMesh || !o.geometry || Array.isArray(o.material)) return;
      let cur = o;
      while (cur && cur !== grp) {
        if (keepSet.has(cur)) return;
        cur = cur.parent;
      }
      if (!o.geometry.attributes.position) return;
      const m = o.material;
      let arr = byMat.get(m);
      if (!arr) {
        arr = [];
        byMat.set(m, arr);
      }
      arr.push(o);
    });
    const invGrp = grp.matrixWorld.clone().invert(),
      mat4 = new ye(),
      nMat3 = new le(),
      v3 = new L();
    for (const [mat, meshes] of byMat) {
      if (meshes.length < 2) continue;
      let totV = 0,
        hasUv = !0,
        hasCol = !1;
      for (const m of meshes) {
        const g0 = m.geometry;
        if (!g0.attributes.uv) hasUv = !1;
        if (g0.attributes.color) hasCol = !0;
        totV += g0.index ? g0.index.count : g0.attributes.position.count;
      }
      const pos = new Float32Array(totV * 3),
        nrm = new Float32Array(totV * 3),
        uvs = hasUv ? new Float32Array(totV * 2) : null,
        cols = hasCol ? new Float32Array(totV * 3) : null;
      let off = 0;
      for (const m of meshes) {
        const g0 = m.geometry,
          pA = g0.attributes.position,
          nA = g0.attributes.normal,
          uA = g0.attributes.uv,
          cA = g0.attributes.color,
          idx = g0.index;
        mat4.multiplyMatrices(invGrp, m.matrixWorld);
        nMat3.getNormalMatrix(mat4);
        const cnt = idx ? idx.count : pA.count;
        for (let k = 0; k < cnt; k++) {
          const vi = idx ? idx.getX(k) : k;
          v3.fromBufferAttribute(pA, vi).applyMatrix4(mat4);
          pos[off * 3] = v3.x;
          pos[off * 3 + 1] = v3.y;
          pos[off * 3 + 2] = v3.z;
          if (nA) {
            v3.fromBufferAttribute(nA, vi).applyMatrix3(nMat3).normalize();
            nrm[off * 3] = v3.x;
            nrm[off * 3 + 1] = v3.y;
            nrm[off * 3 + 2] = v3.z;
          } else {
            nrm[off * 3 + 1] = 1;
          }
          if (hasUv && uA) {
            uvs[off * 2] = uA.getX(vi);
            uvs[off * 2 + 1] = uA.getY(vi);
          }
          if (hasCol) {
            if (cA) {
              cols[off * 3] = cA.getX(vi);
              cols[off * 3 + 1] = cA.getY(vi);
              cols[off * 3 + 2] = cA.getZ(vi);
            } else {
              cols[off * 3] = 1;
              cols[off * 3 + 1] = 1;
              cols[off * 3 + 2] = 1;
            }
          }
          off++;
        }
        m.parent && m.parent.remove(m);
        g0.dispose();
      }
      const mg = new Ee();
      mg.setAttribute("position", new qe(pos, 3));
      mg.setAttribute("normal", new qe(nrm, 3));
      hasUv && mg.setAttribute("uv", new qe(uvs, 2));
      hasCol && mg.setAttribute("color", new qe(cols, 3));
      const mm = new Y(mg, mat);
      mm.castShadow = !1;
      mm.receiveShadow = !0;
      grp.add(mm);
    }
  } catch {}
}
function _mkSampleScratch() {
  return {
    u: 0,
    s: 0,
    pos: new L(),
    tangent: new L(),
    right: new L(),
    up: new L(),
    width: 14,
    runoffLeft: 5,
    runoffRight: 5,
    curvature: 0,
    slope: 0,
    bankAngle: 0,
    isKerbLeft: !1,
    isKerbRight: !1,
    drsZone: !1,
    sector: 1,
    cornerName: void 0,
  };
}
