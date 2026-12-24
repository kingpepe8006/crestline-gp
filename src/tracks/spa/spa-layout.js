// Spa-Francorchamps: spline points, corners, zones
const Zg = [
    [-312, 24.2, 44],
    [-368, 22.6, -34],
    [-425, 20.8, -116],
    [-480, 19, -198],
    [-510, 18, -264],
    [-482, 17.2, -324],
    [-414, 16.4, -314],
    [-342, 12.8, -262],
    [-256, 6.4, -198],
    [-180, 1.8, -142],
    [-112, 0.2, -108],
    [-44, 5.8, -98],
    [20, 17, -112],
    [84, 29.4, -144],
    [152, 39.4, -172],
    [226, 45, -178],
    [342, 52.6, -180],
    [464, 61, -182],
    [586, 69.4, -184],
    [686, 75.8, -186],
    [744, 79.8, -168],
    [776, 82.2, -118],
    [832, 80.7, -84],
    [842, 74.7, -16],
    [814, 66.7, 58],
    [748, 58.7, 106],
    [660, 53.2, 94],
    [584, 48.7, 42],
    [486, 43.4, 12],
    [404, 38.8, 40],
    [360, 33.4, 110],
    [358, 27.2, 204],
    [408, 21.8, 294],
    [500, 17.6, 346],
    [604, 15.2, 342],
    [688, 14, 342],
    [744, 13, 378],
    [808, 12.2, 362],
    [882, 11.6, 360],
    [946, 11.4, 408],
    [944, 12.2, 486],
    [872, 13.7, 536],
    [758, 15.7, 536],
    [618, 18.2, 516],
    [452, 21.2, 474],
    [282, 24.2, 414],
    [112, 27, 340],
    [-34, 28.6, 258],
    [-120, 28.2, 220],
    [-184, 27.4, 218],
    [-222, 26.4, 166],
    [-264, 25.2, 112],
  ],
  wc = [0.335, 0.735],
  Ie = 840,
  bc = 180,
  Uo = 8,
  Fo = [
    {
      number: "1",
      name: "La Source",
      u: 0.089,
      halfSpanU: 0.025,
      targetSpeedKmh: 76,
      brakingMarker: !0,
      side: "right",
    },
    {
      number: "2",
      name: "Eau Rouge",
      u: 0.18,
      halfSpanU: 0.017,
      targetSpeedKmh: 295,
      side: "left",
    },
    {
      number: "3-4",
      name: "Raidillon",
      u: 0.22,
      halfSpanU: 0.026,
      targetSpeedKmh: 288,
      side: "right",
    },
    {
      number: "5",
      name: "Les Combes",
      u: 0.361,
      halfSpanU: 0.016,
      targetSpeedKmh: 132,
      brakingMarker: !0,
      side: "right",
    },
    {
      number: "6-7",
      name: "Malmedy",
      u: 0.382,
      halfSpanU: 0.016,
      targetSpeedKmh: 145,
      side: "left",
    },
    {
      number: "8",
      name: "Bruxelles",
      u: 0.444,
      halfSpanU: 0.028,
      targetSpeedKmh: 122,
      brakingMarker: !0,
      side: "right",
    },
    {
      number: "9",
      name: "No Name",
      u: 0.512,
      halfSpanU: 0.022,
      targetSpeedKmh: 196,
      side: "left",
    },
    {
      number: "10",
      name: "Pouhon",
      u: 0.57,
      halfSpanU: 0.032,
      targetSpeedKmh: 238,
      brakingMarker: !0,
      side: "left",
    },
    {
      number: "11-12",
      name: "Campus / Fagnes",
      u: 0.65,
      halfSpanU: 0.02,
      targetSpeedKmh: 136,
      brakingMarker: !0,
      side: "left",
    },
    {
      number: "13-14",
      name: "Stavelot",
      u: 0.707,
      halfSpanU: 0.024,
      targetSpeedKmh: 185,
      side: "right",
    },
    {
      number: "15",
      name: "Blanchimont",
      u: 0.813,
      halfSpanU: 0.022,
      targetSpeedKmh: 306,
      side: "left",
    },
    {
      number: "16",
      name: "Blanchimont II",
      u: 0.85,
      halfSpanU: 0.02,
      targetSpeedKmh: 302,
      side: "left",
    },
    {
      number: "17-18",
      name: "Bus Stop",
      u: 0.96,
      halfSpanU: 0.024,
      targetSpeedKmh: 82,
      brakingMarker: !0,
      side: "right",
    },
  ];
function Hs(i, t) {
  const e = i % t;
  return e < 0 ? e + t : e;
}
function Fh(i, t) {
  let e = i - t;
  return (e > 0.5 && (e -= 1), e < -0.5 && (e += 1), e);
}
function Xe(i, t, e) {
  const n = Math.abs(Fh(i, t));
  return n >= e ? 0 : 0.5 * (1 + Math.cos((Math.PI * n) / e));
}
function Kr(i, t, e, n = 0.014) {
  const s = Hs(e - t, 1),
    r = Hs(i - t, 1);
  return r <= s
    ? r < n
      ? 0.5 * (1 - Math.cos((Math.PI * r) / n))
      : s - r < n
        ? 0.5 * (1 - Math.cos((Math.PI * (s - r)) / n))
        : 1
    : 0;
}
function Jg(i) {
  let t = 16.5;
  return (
    (t += 3.5 * Kr(i, 0.975, 0.068, 0.016)),
    (t += 3 * Xe(i, 0.089, 0.03)),
    (t += 2 * Kr(i, 0.165, 0.255, 0.018)),
    (t += 1 * Xe(i, 0.372, 0.025)),
    (t += 1.5 * Xe(i, 0.444, 0.03)),
    (t += 1.5 * Xe(i, 0.96, 0.024)),
    Math.min(20, Math.max(16, t))
  );
}
function jg(i) {
  let t = 5.5,
    e = 5.5;
  return (
    (t += 8 * Xe(i, 0.088, 0.028)),
    (e += 4 * Xe(i, 0.105, 0.022)),
    (t += 8.5 * Kr(i, 0.185, 0.248, 0.016)),
    (e += 6 * Xe(i, 0.182, 0.02)),
    (t += 7.5 * Xe(i, 0.362, 0.022)),
    (e += 5.5 * Xe(i, 0.382, 0.02)),
    (t += 7 * Xe(i, 0.445, 0.03)),
    (e += 8.5 * Xe(i, 0.575, 0.036)),
    (e += 6 * Xe(i, 0.648, 0.022)),
    (t += 5 * Xe(i, 0.662, 0.02)),
    (t += 7.5 * Xe(i, 0.708, 0.028)),
    (e += 5.5 * Kr(i, 0.805, 0.875, 0.018)),
    (t += 7 * Xe(i, 0.955, 0.02)),
    (e += 6.5 * Xe(i, 0.968, 0.02)),
    { left: Math.min(14, Math.max(4, t)), right: Math.min(14, Math.max(4, e)) }
  );
}
function Tc(i, t) {
  for (let e = 0; e < t.length; e++) {
    const [n, s] = t[e];
    if (n <= s) {
      if (i >= n && i <= s) return !0;
    } else if (i >= n || i <= s) return !0;
  }
  return !1;
}
const Qg = [
    [0.056, 0.072],
    [0.112, 0.132],
    [0.168, 0.194],
    [0.214, 0.252],
    [0.365, 0.382],
    [0.394, 0.41],
    [0.492, 0.53],
    [0.542, 0.6],
    [0.633, 0.654],
    [0.728, 0.748],
    [0.805, 0.83],
    [0.935, 0.95],
    [0.965, 0.985],
  ],
  tv = [
    [0.076, 0.106],
    [0.194, 0.222],
    [0.348, 0.368],
    [0.378, 0.398],
    [0.422, 0.47],
    [0.6, 0.618],
    [0.654, 0.672],
    [0.69, 0.726],
    [0.946, 0.968],
  ];
function Ac(i, t) {
  const e = i.length,
    n = new Array(e);
  for (let s = 0; s < e; s++) {
    let r = 0,
      o = 0;
    for (let a = -t; a <= t; a++) {
      const l = t + 1 - Math.abs(a);
      ((r += i[(s + a + e) % e] * l), (o += l));
    }
    n[s] = r / o;
  }
  return n;
}
