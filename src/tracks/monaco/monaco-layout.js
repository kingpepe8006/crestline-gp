// Monaco: spline points, corners, zones, coastline, land elevation
const _FoM = [
  {
    "number": "1",
    "name": "Sainte Devote",
    "u": 0.087,
    "halfSpanU": 0.02,
    "targetSpeedKmh": 96,
    "brakingMarker": true,
    "side": "right",
  },
  {
    "number": "2",
    "name": "Beau Rivage",
    "u": 0.173,
    "halfSpanU": 0.032,
    "targetSpeedKmh": 262,
    "side": "right",
  },
  {
    "number": "3",
    "name": "Massenet",
    "u": 0.235,
    "halfSpanU": 0.022,
    "targetSpeedKmh": 156,
    "brakingMarker": true,
    "side": "left",
  },
  {
    "number": "4",
    "name": "Casino Square",
    "u": 0.268,
    "halfSpanU": 0.022,
    "targetSpeedKmh": 148,
    "side": "right",
  },
  {
    "number": "5",
    "name": "Mirabeau Haute",
    "u": 0.318,
    "halfSpanU": 0.018,
    "targetSpeedKmh": 74,
    "brakingMarker": true,
    "side": "right",
  },
  {
    "number": "6",
    "name": "Fairmont Hairpin",
    "u": 0.374,
    "halfSpanU": 0.02,
    "targetSpeedKmh": 48,
    "side": "left",
  },
  {
    "number": "7",
    "name": "Mirabeau Bas",
    "u": 0.405,
    "halfSpanU": 0.018,
    "targetSpeedKmh": 76,
    "side": "right",
  },
  {
    "number": "8",
    "name": "Portier",
    "u": 0.453,
    "halfSpanU": 0.022,
    "targetSpeedKmh": 98,
    "side": "right",
  },
  {
    "number": "9",
    "name": "Tunnel Louis II",
    "u": 0.548,
    "halfSpanU": 0.055,
    "targetSpeedKmh": 286,
    "side": "right",
  },
  {
    "number": "10-11",
    "name": "Nouvelle Chicane",
    "u": 0.65,
    "halfSpanU": 0.024,
    "targetSpeedKmh": 64,
    "brakingMarker": true,
    "side": "left",
  },
  {
    "number": "12",
    "name": "Tabac",
    "u": 0.723,
    "halfSpanU": 0.02,
    "targetSpeedKmh": 158,
    "side": "left",
  },
  {
    "number": "13-14",
    "name": "Louis Chiron",
    "u": 0.768,
    "halfSpanU": 0.02,
    "targetSpeedKmh": 198,
    "side": "left",
  },
  {
    "number": "15-16",
    "name": "Swimming Pool",
    "u": 0.803,
    "halfSpanU": 0.022,
    "targetSpeedKmh": 116,
    "brakingMarker": true,
    "side": "right",
  },
  {
    "number": "17-18",
    "name": "La Rascasse",
    "u": 0.86,
    "halfSpanU": 0.022,
    "targetSpeedKmh": 56,
    "brakingMarker": true,
    "side": "right",
  },
  {
    "number": "19",
    "name": "Antony Noghes",
    "u": 0.92,
    "halfSpanU": 0.02,
    "targetSpeedKmh": 84,
    "side": "right",
  },
];
function _JgM(i) {
  let t = 10.2;
  t += 1.8 * Kr(i, 0.94, 0.06, 0.016);
  t -= 0.7 * Xe(i, 0.087, 0.02);
  t += 0.3 * Xe(i, 0.268, 0.024);
  t -= 1.2 * Kr(i, 0.29, 0.342, 0.018);
  t -= 1.4 * Kr(i, 0.342, 0.386, 0.016);
  t -= 0.7 * Kr(i, 0.386, 0.46, 0.018);
  t += 2.6 * Kr(i, 0.485, 0.605, 0.016);
  t -= 0.7 * Xe(i, 0.65, 0.022);
  t -= 1.1 * Kr(i, 0.79, 0.925, 0.02);
  return Math.min(13.2, Math.max(8.8, t));
}
function _jgM(i) {
  let l = 2.5,
    r = 2.5;
  l += 2.8 * Xe(i, 0.087, 0.018);
  l += 2.4 * Xe(i, 0.318, 0.016);
  r += 2.6 * Xe(i, 0.65, 0.022);
  r += 1.8 * Xe(i, 0.86, 0.018);
  return {
    left: Math.min(5.6, Math.max(2.5, l)),
    right: Math.min(5.6, Math.max(2.5, r)),
  };
}
const _QgM = [
    [0.22, 0.25],
    [0.358, 0.39],
    [0.632, 0.65],
    [0.66, 0.678],
    [0.712, 0.738],
    [0.754, 0.778],
    [0.8, 0.822],
  ],
  _tvM = [
    [0.075, 0.1],
    [0.26, 0.286],
    [0.308, 0.332],
    [0.396, 0.42],
    [0.442, 0.468],
    [0.644, 0.66],
    [0.772, 0.804],
    [0.848, 0.875],
    [0.908, 0.934],
  ];
const _TRK_MON_HB = [
  [627.2, 127.8],
  [522.5, 120.4],
  [429.8, 93],
  [378.1, 76.2],
  [347.6, 95],
  [288.1, 65.8],
  [241.2, 7.8],
  [178.4, -45.6],
  [165, -50.2],
  [157.8, -22.9],
  [182.8, 59.8],
  [164.9, 154.6],
  [140.5, 211.5],
  [131.1, 280.8],
  [135, 325],
  [225, 385],
  [545, 285],
  [685, 195],
  [665, 120],
];
const _TRK_MON_COAST = [
  [-1600, -1600],
  [1600, -1600],
  [1600, -220],
  [995, -125],
  [920.2, -91.9],
  [949.5, -43.1],
  [914.9, 15.7],
  [854.9, 53],
  [747.1, 104.3],
  [627.1, 126.8],
  [505.8, 115],
  [408.9, 84.9],
  [369.4, 72.5],
  [288.1, 65.8],
  [179.1, -46.4],
  [157.8, -40.1],
  [181.8, 59.9],
  [159.2, 167.8],
  [139.5, 211.5],
  [131.1, 280.8],
  [135, 325],
  [175, 385],
  [220, 445],
  [210, 530],
  [115, 595],
  [-35, 585],
  [-110, 495],
  [-240, 420],
  [-1600, 420],
];
const _TRK_MON_BEACH = [
  [900.2, -110.6],
  [932.2, -79.1],
  [946.9, -31.3],
  [914.2, 14.9],
  [869.4, 43.6],
  [820.8, 71.9],
  [935, 62],
  [998, 10],
  [1018, -55],
  [972, -102],
];
function _monInPoly(x, z, poly) {
  let c = !1;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0],
      yi = poly[i][1],
      xj = poly[j][0],
      yj = poly[j][1];
    yi > z !== yj > z &&
      x < ((xj - xi) * (z - yi)) / (yj - yi || 1e-9) + xi &&
      (c = !c);
  }
  return c;
}
function _monIsSea(x, z) {
  if (_monInPoly(x, z, _TRK_MON_HB)) return !0;
  if (_monInPoly(x, z, _TRK_MON_BEACH)) return !1;
  return !_monInPoly(x, z, _TRK_MON_COAST);
}
