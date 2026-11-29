// Generadores de composiciones SVG que evocan cada corriente.
// Cada generador recibe (r, u) — r: rng determinista, u: prefijo único para ids — y devuelve el contenido de un <svg viewBox="0 0 300 200">.

const W = 300, H = 200;

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rng(seed) {
  let a = seed;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const R = (r, a, b) => a + r() * (b - a);
const P = (r, arr) => arr[Math.floor(r() * arr.length)];
const f = (n) => Math.round(n * 10) / 10;
const rect = (x, y, w, h, fill, extra = "") => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" ${extra}/>`;
const circ = (cx, cy, rr, fill, extra = "") => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(rr)}" fill="${fill}" ${extra}/>`;
const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
const poly = (pts, fill, extra = "") => `<polygon points="${pts.map((p) => p.map(f).join(",")).join(" ")}" fill="${fill}" ${extra}/>`;
const bg = (c) => rect(0, 0, W, H, c);
const lin = (id, stops, x2 = 0, y2 = 1) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map((s, i) => `<stop offset="${(i / (stops.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join("")}</linearGradient>`;
const rad = (id, stops, cx = 0.5, cy = 0.5, r = 0.6) =>
  `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map((s, i) => `<stop offset="${(i / (stops.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join("")}</radialGradient>`;
const grain = (u, o = 0.18) =>
  `<filter id="${u}g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${o} 0"/></filter>${rect(0, 0, W, H, "#000", `filter="url(#${u}g)"`)}`;

function meanderBand(y, h, color, step = 20) {
  let d = "";
  for (let x = 0; x < W; x += step) {
    const s = step, q = h;
    d += `M${x},${y + q} L${x},${y} L${x + s * 0.75},${y} L${x + s * 0.75},${y + q * 0.75} L${x + s * 0.25},${y + q * 0.75} L${x + s * 0.25},${y + q * 0.4} L${x + s * 0.5},${y + q * 0.4} `;
  }
  return path(d, "none", `stroke="${color}" stroke-width="2.4"`);
}

function arches(n, y, h, color, pointed, stroke) {
  let out = "";
  const w = W / n;
  for (let i = 0; i < n; i++) {
    const x = i * w + w * 0.15, aw = w * 0.7, top = y;
    const d = pointed
      ? `M${x},${y + h} L${x},${top + aw * 0.6} Q${x},${top} ${x + aw / 2},${top - aw * 0.3} Q${x + aw},${top} ${x + aw},${top + aw * 0.6} L${x + aw},${y + h} Z`
      : `M${x},${y + h} L${x},${top + aw / 2} A${aw / 2},${aw / 2} 0 0 1 ${x + aw},${top + aw / 2} L${x + aw},${y + h} Z`;
    out += path(d, color, stroke ? `stroke="${stroke}" stroke-width="2"` : "");
  }
  return out;
}

const GEN = {
  cave(r, u) {
    let s = `<defs>${rad(u + "a", ["#d9b483", "#b0814f", "#6e4a2a"], 0.45, 0.4, 0.8)}</defs>${rect(0, 0, W, H, `url(#${u}a)`)}`;
    for (let i = 0; i < 30; i++) s += circ(R(r, 0, W), R(r, 0, H), R(r, 4, 30), "#5a3920", `opacity="${R(r, 0.04, 0.12)}"`);
    const animal = (x, y, k, c) => {
      let a = `<g transform="translate(${f(x)},${f(y)}) scale(${k})">`;
      a += `<ellipse cx="0" cy="0" rx="42" ry="22" fill="${c}"/><ellipse cx="-30" cy="-12" rx="22" ry="17" fill="${c}"/>`;
      a += `<ellipse cx="44" cy="-4" rx="13" ry="10" fill="${c}"/><path d="M50,-12 q10,-10 4,-18" stroke="${c}" stroke-width="3" fill="none"/>`;
      for (const lx of [-28, -14, 18, 30]) a += `<path d="M${lx},14 l${R(r, -4, 4)},24" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
      return a + "</g>";
    };
    s += animal(R(r, 80, 130), R(r, 70, 90), R(r, 0.9, 1.1), "#7a2a14");
    s += animal(R(r, 190, 230), R(r, 120, 140), R(r, 0.6, 0.8), "#2b1a10");
    for (let i = 0; i < 3; i++) {
      const hx = R(r, 20, 280), hy = R(r, 20, 60);
      s += `<g opacity=".55" transform="translate(${f(hx)},${f(hy)}) rotate(${f(R(r, -30, 30))})"><ellipse cx="0" cy="8" rx="9" ry="11" fill="#8c2f17"/>${[-8, -3, 2, 7].map((d) => `<rect x="${d - 2}" y="-12" width="4" height="14" rx="2" fill="#8c2f17"/>`).join("")}<rect x="8" y="2" width="4" height="10" rx="2" fill="#8c2f17" transform="rotate(-40 10 6)"/></g>`;
    }
    for (let i = 0; i < 14; i++) s += circ(R(r, 200, 290), R(r, 20, 70), 2.4, "#8c2f17", `opacity=".7"`);
    return s + grain(u, 0.25);
  },
  megalith(r, u) {
    let s = `<defs>${lin(u + "s", ["#f3c37a", "#e48a5a", "#5b4f7a"])}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    s += circ(150, 120, 26, "#fff1c9", `opacity=".9"`);
    s += rect(0, 150, W, 50, "#2c2a35");
    const n = 6;
    for (let i = 0; i < n; i++) {
      const x = 20 + i * 46 + R(r, -4, 4), h = R(r, 60, 85);
      s += rect(x, 150 - h, 26, h + 4, "#1d1b24", `rx="3"`);
      if (i % 2 === 0 && i < n - 1) s += rect(x - 4, 150 - h - 12, 80, 14, "#1d1b24", `rx="2"`);
    }
    return s + grain(u);
  },
  ziggurat(r, u) {
    let s = bg("#e9d2a3") + rect(0, 0, W, 120, "#f4e4c1");
    const cols = ["#b36a3c", "#9a5530", "#c98552", "#7d4224"];
    for (let i = 0; i < 4; i++) {
      const w = 220 - i * 50, h = 22;
      s += rect(150 - w / 2, 160 - (i + 1) * h, w, h, cols[i]);
    }
    s += rect(141, 72, 18, 66, "#5c2f18");
    s += rect(0, 160, W, 40, "#1f4a8a");
    for (let x = 10; x < W; x += 28) s += `<g transform="translate(${x},180)">${circ(0, 0, 6, "#f0c05a")}${circ(0, 0, 2.5, "#1f4a8a")}</g>`;
    return s + grain(u, 0.15);
  },
  egypt(r, u) {
    let s = `<defs>${lin(u + "g", ["#f6d98b", "#d9a441"])}</defs>${rect(0, 0, W, H, `url(#${u}g)`)}`;
    s += poly([[60, 170], [150, 50], [240, 170]], "#c48a2c") + poly([[150, 50], [240, 170], [180, 170]], "#9c6a1c");
    s += circ(235, 52, 18, "#b63a1f");
    s += rect(0, 170, W, 30, "#1c4f6e");
    for (let i = 0; i < 6; i++) {
      const x = 14 + i * 9;
      for (let j = 0; j < 7; j++) s += rect(x, 30 + j * 14 + R(r, -1, 1), 5, R(r, 4, 9), "#1c4f6e", `opacity=".8"`);
    }
    s += `<path d="M196,182 q14,-10 28,0 q-14,10 -28,0z" fill="#f6d98b"/>${circ(210, 182, 4, "#111")}`;
    return s + grain(u, 0.14);
  },
  greek(r, u) {
    let s = bg("#d2733b") + rect(0, 0, W, 26, "#151010") + rect(0, 174, W, 26, "#151010");
    s += meanderBand(6, 14, "#d2733b", 22) + meanderBand(180, 14, "#d2733b", 22);
    s += `<path d="M150,36 c-16,0 -22,8 -18,16 c-30,12 -38,40 -30,70 c6,22 22,36 30,42 h36 c8,-6 24,-20 30,-42 c8,-30 0,-58 -30,-70 c4,-8 -2,-16 -18,-16z" fill="#151010"/>`;
    s += `<path d="M122,60 q-24,6 -24,30" stroke="#151010" stroke-width="6" fill="none"/><path d="M178,60 q24,6 24,30" stroke="#151010" stroke-width="6" fill="none"/>`;
    s += `<g fill="#d2733b">${circ(142, 100, 6, "#d2733b")}<rect x="138" y="106" width="8" height="26"/><rect x="152" y="104" width="7" height="30" transform="rotate(18 155 120)"/></g>`;
    return s + grain(u, 0.15);
  },
  meander(r, u) {
    let s = bg("#e8c9a0");
    for (let i = 0; i < 5; i++) s += meanderBand(14 + i * 38, 18, "#2a1a12", 24);
    for (let i = 0; i < 4; i++) s += rect(0, 40 + i * 38, W, 3, "#2a1a12");
    return s + grain(u);
  },
  neoclassic(r, u) {
    let s = bg("#7a1f1f") + rect(0, 150, W, 50, "#4c1212");
    s += poly([[50, 52], [150, 20], [250, 52]], "#efe8dc");
    s += rect(50, 52, 200, 12, "#e2d9c9");
    for (let i = 0; i < 6; i++) {
      const x = 58 + i * 34;
      s += rect(x, 64, 16, 84, "#f3eee5");
      for (let k = 0; k < 3; k++) s += rect(x + 3 + k * 4, 64, 1, 84, "#c9bfae");
    }
    s += rect(44, 148, 212, 10, "#e2d9c9");
    return s + grain(u, 0.12);
  },
  baroqueStone(r, u) {
    let s = `<defs>${rad(u + "l", ["#efe6d6", "#6d665d", "#1e1b18"], 0.4, 0.35, 0.7)}</defs>${rect(0, 0, W, H, `url(#${u}l)`)}`;
    for (let i = 0; i < 6; i++) {
      const x = R(r, 60, 240), y = R(r, 30, 170);
      s += `<path d="M${f(x)},${f(y)} c${f(R(r, -60, 60))},${f(R(r, -40, 40))} ${f(R(r, -60, 60))},${f(R(r, -40, 40))} ${f(R(r, -80, 80))},${f(R(r, -50, 50))}" stroke="#f6f0e4" stroke-width="${f(R(r, 6, 16))}" fill="none" stroke-linecap="round" opacity=".8"/>`;
    }
    return s + grain(u, 0.2);
  },
  roman(r, u) {
    let s = `<defs>${lin(u + "s", ["#9fc3d9", "#e7d7bd"])}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    s += rect(0, 46, W, 14, "#b48a5c");
    s += arches(6, 60, 44, "#c29a6a", false, null);
    s += rect(0, 104, W, 10, "#b48a5c");
    s += arches(4, 114, 86, "#c29a6a", false, null);
    let inner = "";
    for (let i = 0; i < 6; i++) { const w = W / 6, x = i * w + w * 0.28, aw = w * 0.44; inner += path(`M${x},104 L${x},${76 + aw / 2} A${aw / 2},${aw / 2} 0 0 1 ${x + aw},${76 + aw / 2} L${x + aw},104 Z`, "#9fc3d9"); }
    for (let i = 0; i < 4; i++) { const w = W / 4, x = i * w + w * 0.3, aw = w * 0.4; inner += path(`M${x},200 L${x},${130 + aw / 2} A${aw / 2},${aw / 2} 0 0 1 ${x + aw},${130 + aw / 2} L${x + aw},200 Z`, "#d8cbb2"); }
    return s + inner + grain(u, 0.15);
  },
  byzantine(r, u) {
    let s = bg("#7a5a12");
    const golds = ["#e6be5a", "#d4a83c", "#f2d27a", "#c8962e", "#ebc66a"];
    for (let y = 0; y < H; y += 8) for (let x = 0; x < W; x += 8) s += rect(x + R(r, 0, 1), y + R(r, 0, 1), 7, 7, P(r, golds));
    s += circ(150, 78, 46, "#f7e3a0", `stroke="#a8731b" stroke-width="3"`);
    s += circ(150, 80, 26, "#c99a6a");
    s += path("M90,200 C96,140 120,118 150,116 C180,118 204,140 210,200Z", "#1d2f6b");
    s += path("M135,120 L150,200 L165,120 Z", "#8c1d24");
    return s;
  },
  islamic(r, u) {
    const cols = [["#0f3d63", "#1f8a9a", "#f2efe6", "#d6a23c"], ["#173a5e", "#2aa198", "#f6f1e7", "#c0392b"]];
    const [a, b, c, d] = P(r, cols);
    let s = bg(a);
    const star = (cx, cy, rr) => {
      const pts = [];
      for (let i = 0; i < 16; i++) { const ang = (Math.PI * i) / 8, k = i % 2 ? rr * 0.55 : rr; pts.push([cx + Math.cos(ang) * k, cy + Math.sin(ang) * k]); }
      return poly(pts, c, `stroke="${d}" stroke-width="1.2"`);
    };
    for (let y = 0; y <= H + 40; y += 50) for (let x = 0; x <= W + 40; x += 50) {
      s += star(x, y, 22) + circ(x, y, 7, b);
      s += poly([[x + 25, y - 9], [x + 34, y], [x + 25, y + 9], [x + 16, y]], b);
    }
    return s;
  },
  romanesque(r, u) {
    let s = bg("#d8c3a0") + rect(0, 0, W, 70, "#2f4f7a") + rect(0, 70, W, 8, "#9e3b2a");
    s += circ(150, 70, 52, "#e7c66a") + circ(150, 70, 44, "#c4562f");
    s += circ(150, 58, 16, "#e8cfae") + path("M120,112 C122,86 136,78 150,78 C164,78 178,86 180,112Z", "#e8e0cf");
    s += rect(0, 120, W, 80, "#b49970");
    s += arches(5, 132, 68, "#3a2c20", false, null);
    return s + grain(u, 0.22);
  },
  gothic(r, u) {
    let s = bg("#0d0f1c");
    const glass = ["#1f3fb0", "#b0182e", "#e3a51c", "#127a5a", "#5b2a86"];
    for (let i = 0; i < 4; i++) {
      const x = 22 + i * (i < 2 ? 34 : 34) + (i >= 2 ? 136 : 0), w = 22;
      s += path(`M${x},190 L${x},80 Q${x},56 ${x + w / 2},44 Q${x + w},56 ${x + w},80 L${x + w},190Z`, "#22263c");
      for (let y = 60; y < 190; y += 10) for (let k = 0; k < 2; k++) s += rect(x + 2 + k * 10, y, 8, 8, P(r, glass), `opacity="${R(r, 0.6, 1)}"`);
    }
    s += circ(150, 90, 52, "#22263c") + circ(150, 90, 46, P(r, glass));
    for (let i = 0; i < 12; i++) {
      const a1 = (Math.PI * 2 * i) / 12, a2 = (Math.PI * 2 * (i + 1)) / 12;
      s += poly([[150, 90], [150 + Math.cos(a1) * 44, 90 + Math.sin(a1) * 44], [150 + Math.cos(a2) * 44, 90 + Math.sin(a2) * 44]], P(r, glass), `stroke="#0d0f1c" stroke-width="2"`);
    }
    s += circ(150, 90, 12, "#e3a51c", `stroke="#0d0f1c" stroke-width="2"`);
    s += rect(108, 150, 84, 50, "#22263c");
    return s;
  },
  precolumbian(r, u) {
    let s = bg("#1a120c");
    const g = "#d9a63a", g2 = "#a87a1f";
    for (let i = 0; i < 6; i++) { const y = 10 + i * 6; s += rect(10 + i * 8, y, W - 20 - i * 16, 3, g2, `opacity=".5"`); }
    s += `<g transform="translate(150,112)">`;
    s += rect(-40, -50, 80, 100, g, `rx="8"`) + rect(-56, -30, 16, 50, g2) + rect(40, -30, 16, 50, g2);
    s += rect(-24, -32, 16, 16, "#1a120c") + rect(8, -32, 16, 16, "#1a120c") + circ(-16, -24, 4, g) + circ(16, -24, 4, g);
    s += rect(-18, 6, 36, 6, "#1a120c") + rect(-30, 26, 60, 4, "#1a120c");
    for (let i = -2; i <= 2; i++) s += circ(i * 14, 60, 5, g);
    s += `</g>`;
    for (let i = 0; i < 2; i++) {
      const cx = i ? 255 : 45; let d = `M${cx},110`;
      for (let k = 1; k < 28; k++) { const a = k * 0.55, rr = k * 1.1; d += ` L${f(cx + Math.cos(a) * rr)},${f(110 + Math.sin(a) * rr)}`; }
      s += path(d, "none", `stroke="${g}" stroke-width="2.5"`);
    }
    return s + grain(u, 0.2);
  },
  perspective(r, u) {
    let s = `<defs>${lin(u + "s", ["#8db3d6", "#e9dcc2"])}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    const vx = 150, vy = 92;
    s += poly([[0, 200], [300, 200], [vx + 40, vy], [vx - 40, vy]], "#cdb894");
    for (let i = -8; i <= 8; i++) s += `<line x1="${vx + i * 5}" y1="${vy}" x2="${150 + i * 40}" y2="200" stroke="#5c4a33" stroke-width=".8"/>`;
    for (let k = 1; k < 9; k++) { const t = Math.pow(k / 9, 1.8), y = vy + (200 - vy) * t; s += `<line x1="0" y1="${f(y)}" x2="300" y2="${f(y)}" stroke="#5c4a33" stroke-width=".8"/>`; }
    s += poly([[0, 0], [70, 0], [vx - 40, vy], [vx - 40, vy - 40], [0, 20]], "#c96e4a") + poly([[300, 0], [230, 0], [vx + 40, vy], [vx + 40, vy - 40], [300, 20]], "#c96e4a");
    s += rect(vx - 40, 0, 80, vy - 40, "#e9dcc2") + path(`M${vx - 18},${vy} L${vx - 18},${vy - 20} A18,18 0 0 1 ${vx + 18},${vy - 20} L${vx + 18},${vy}Z`, "#4d6f92");
    return s + grain(u, 0.12);
  },
  highRen(r, u) {
    let s = `<defs>${lin(u + "s", ["#6f8aa1", "#c9c2a4", "#4b5a3a"])}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    s += `<filter id="${u}b"><feGaussianBlur stdDeviation="3"/></filter>`;
    s += `<g filter="url(#${u}b)">${path("M0,130 C60,110 90,120 140,100 C190,80 240,110 300,96 L300,200 L0,200Z", "#5a6b45")}</g>`;
    s += poly([[90, 200], [150, 50], [210, 200]], "#7a1f22") + poly([[118, 200], [150, 96], [182, 200]], "#1f3d73");
    s += `<g filter="url(#${u}b)">${circ(150, 66, 20, "#d8b48c")}</g>`;
    return s + grain(u, 0.15);
  },
  flemish(r, u) {
    let s = bg("#141210") + rect(196, 20, 70, 100, "#9fb7c4") + rect(229, 20, 4, 100, "#141210") + rect(196, 68, 70, 4, "#141210");
    s += `<defs>${rad(u + "l", ["#f1d9b0", "#00000000"], 0.8, 0.3, 0.7)}</defs>${rect(0, 0, W, H, `url(#${u}l)`)}`;
    s += path("M60,200 C62,130 90,110 116,110 C142,110 170,130 172,200Z", "#2b5d36");
    s += `<ellipse cx="116" cy="82" rx="22" ry="28" fill="#e2c3a0"/>` + path("M88,72 C90,40 142,40 144,72 L140,60 C130,48 102,48 92,60Z", "#2a1c12");
    s += rect(0, 180, W, 20, "#3a2618");
    for (let i = 0; i < 8; i++) s += circ(R(r, 196, 280), R(r, 140, 176), R(r, 3, 7), P(r, ["#b8322a", "#e1a93a", "#e8e0d0"]));
    return s + grain(u, 0.18);
  },
  mannerism(r, u) {
    let s = `<defs>${lin(u + "s", ["#2c3b4f", "#6c8a6a", "#d8c06a"], 1, 1)}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    s += path("M150,20 C120,40 170,70 130,110 C100,140 160,170 140,200 L180,200 C200,160 150,140 180,100 C210,60 170,40 160,20Z", "#e7b6c0");
    s += path("M160,40 C210,60 200,120 230,200 L250,200 C220,120 240,60 170,30Z", "#4fb3a9", `opacity=".85"`);
    s += `<ellipse cx="152" cy="22" rx="10" ry="14" fill="#f1d6c2"/>`;
    return s + grain(u, 0.15);
  },
  chiaroscuro(r, u) {
    let s = bg("#070605") + `<defs>${rad(u + "l", ["#f3d9a6", "#a86a2e", "#070605"], 0.3, 0.2, 0.75)}</defs>`;
    s += `<g opacity=".95">${rect(0, 0, W, H, `url(#${u}l)`)}</g>`;
    s += path("M70,200 C80,130 110,108 140,108 C170,108 196,140 200,200Z", "#5a1a12");
    s += `<ellipse cx="138" cy="82" rx="22" ry="26" fill="#e0b183"/>`;
    s += path("M116,74 C118,48 160,48 162,74 C150,62 128,62 116,74Z", "#1a0f08");
    s += path("M200,140 C220,120 260,118 290,130 L300,200 L210,200Z", "#2a1408");
    s += path("M60,140 L20,110 L28,104 L72,132Z", "#e9c391", `opacity=".8"`);
    return s + grain(u, 0.25);
  },
  dutch(r, u) {
    let s = bg("#3d3a33") + rect(20, 20, 60, 100, "#c9d6d2") + rect(48, 20, 3, 100, "#3d3a33") + rect(20, 68, 60, 3, "#3d3a33");
    s += `<defs>${lin(u + "l", ["#efe2bf88", "#00000000"], 1, 0.6)}</defs>${poly([[20, 20], [80, 20], [300, 170], [140, 200], [20, 120]], `url(#${u}l)`)}`;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) s += rect(i * 50 + (j % 2) * 25, 150 + j * 17, 25, 17, (i + j) % 2 ? "#e8e2d4" : "#1d1b18");
    s += path("M150,150 C150,90 170,76 190,76 C210,76 230,90 230,150Z", "#2c4f9e") + rect(160, 104, 60, 46, "#e8c13d");
    s += `<ellipse cx="190" cy="62" rx="14" ry="17" fill="#e8cdb0"/>` + path("M174,56 C176,40 204,40 206,56Z", "#f2ece0");
    return s + grain(u, 0.18);
  },
  rococo(r, u) {
    let s = `<defs>${lin(u + "s", ["#bcd8e6", "#f4d6dc", "#d9e8c9"], 1, 1)}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    for (let i = 0; i < 6; i++) s += circ(R(r, 0, W), R(r, 0, H), R(r, 20, 50), P(r, ["#ffffff", "#9cc29a", "#f7c6d0"]), `opacity="${R(r, 0.3, 0.6)}"`);
    for (let i = 0; i < 5; i++) {
      const x = R(r, 40, 260), y = R(r, 30, 170);
      s += `<path d="M${f(x)},${f(y)} c20,-30 50,-10 40,10 c-8,14 -26,6 -20,-4" stroke="#c9a24a" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    }
    s += `<path d="M150,10 L150,60" stroke="#8a6a3a" stroke-width="1.5"/><path d="M190,10 L180,64" stroke="#8a6a3a" stroke-width="1.5"/>`;
    s += path("M138,62 C150,52 182,56 190,66 C186,96 156,104 140,90Z", "#f2a6b8");
    return s;
  },
  romantic(r, u) {
    let s = `<defs>${lin(u + "s", ["#1d2433", "#6a6f7a", "#e3a15a", "#2b2f37"])}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    s += `<filter id="${u}b"><feGaussianBlur stdDeviation="6"/></filter><g filter="url(#${u}b)">`;
    for (let i = 0; i < 6; i++) s += `<ellipse cx="${f(R(r, 0, W))}" cy="${f(R(r, 20, 110))}" rx="${f(R(r, 40, 90))}" ry="${f(R(r, 10, 26))}" fill="${P(r, ["#f3c98a", "#38404f", "#bfc3c9"])}" opacity=".7"/>`;
    s += circ(210, 104, 22, "#ffe6b3") + "</g>";
    let d = "M0,150";
    for (let x = 0; x <= W; x += 20) d += ` Q${x + 10},${f(140 + R(r, -14, 14))} ${x + 20},150`;
    s += path(d + " L300,200 L0,200Z", "#151a24");
    s += path("M150,150 L162,100 L166,100 L170,150Z", "#0b0d12") + path("M164,104 L190,128 L164,128Z", "#c9b48a");
    return s + grain(u, 0.2);
  },
  symbolism(r, u) {
    let s = `<defs>${rad(u + "a", ["#5b3d7a", "#1a1026"], 0.5, 0.4, 0.8)}</defs>${rect(0, 0, W, H, `url(#${u}a)`)}`;
    s += circ(150, 80, 50, "#d9b24a", `opacity=".9"`);
    for (let i = 0; i < 60; i++) s += rect(R(r, 80, 220), R(r, 100, 200), R(r, 3, 8), R(r, 3, 8), P(r, ["#d9b24a", "#f2e2a0", "#7d3c8a", "#2f8a7a"]));
    s += path("M110,200 C120,140 140,120 150,120 C160,120 180,140 190,200Z", "#2a1838");
    s += `<ellipse cx="150" cy="104" rx="14" ry="18" fill="#e8d6c6"/>`;
    return s + grain(u, 0.2);
  },
  realism(r, u) {
    let s = `<defs>${lin(u + "s", ["#c9c3ad", "#e8dcb8"])}</defs>${rect(0, 0, W, 110, `url(#${u}s)`)}`;
    s += rect(0, 110, W, 90, "#b89a5a") + rect(0, 106, W, 6, "#8a8a6a");
    for (let i = 0; i < 40; i++) s += rect(R(r, 0, W), R(r, 116, 200), R(r, 8, 20), 1.5, "#8a6f3a", `opacity=".6"`);
    const fig = (x, c) => `<g transform="translate(${x},150)">${path("M-14,40 C-16,10 -6,-6 10,-10 C22,-12 26,0 22,8 C14,20 10,30 12,40Z", c)}<circle cx="18" cy="-12" r="7" fill="${c}"/></g>`;
    s += fig(70, "#3a3f5a") + fig(140, "#7a2a22") + fig(210, "#4a4030");
    return s + grain(u, 0.2);
  },
  landscape(r, u) {
    let s = `<defs>${lin(u + "s", ["#c7cfc4", "#e9e3cf"])}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    s += `<filter id="${u}b"><feGaussianBlur stdDeviation="4"/></filter><g filter="url(#${u}b)">`;
    for (let i = 0; i < 10; i++) s += `<ellipse cx="${f(R(r, 0, 140))}" cy="${f(R(r, 30, 140))}" rx="${f(R(r, 20, 50))}" ry="${f(R(r, 20, 50))}" fill="${P(r, ["#4c5a3a", "#6b7a4a", "#3a4630"])}"/>`;
    s += "</g>" + rect(0, 150, W, 50, "#7f7a52") + path("M140,170 C180,160 240,164 300,158 L300,200 L140,200Z", "#a6b4b8");
    return s + grain(u, 0.2);
  },
  murals(r, u) {
    let s = bg("#d9a066");
    const c = ["#7a2416", "#2f5d3a", "#e2c48a", "#1f3a5a", "#b84a22"];
    for (let i = 0; i < 7; i++) s += `<ellipse cx="${f(R(r, 0, W))}" cy="${f(R(r, 0, H))}" rx="${f(R(r, 30, 70))}" ry="${f(R(r, 30, 60))}" fill="${P(r, c)}" stroke="#2a140a" stroke-width="3"/>`;
    for (let i = 0; i < 3; i++) { const x = 60 + i * 90; s += `<g transform="translate(${x},120)">${path("M-30,80 C-30,20 -14,0 0,0 C14,0 30,20 30,80Z", "#3a1c10", `stroke="#2a140a" stroke-width="3"`)}${circ(0, -14, 14, "#9a5a32", `stroke="#2a140a" stroke-width="3"`)}</g>`; }
    return s + grain(u, 0.2);
  },
  impressionism(r, u) {
    let s = `<defs>${lin(u + "s", ["#f2c48a", "#e8a2a2", "#8fb3d9"])}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    const sky = ["#f6d6a0", "#f0b8a0", "#e9e0c8", "#c9d6e6"], water = ["#3f6aa8", "#5d8bc4", "#2c4f86", "#f2a64a", "#8fb3d9", "#e9e0c8"];
    for (let i = 0; i < 220; i++) { const y = R(r, 0, 100); s += rect(R(r, -5, W), y, R(r, 6, 14), R(r, 2, 4), P(r, sky), `transform="rotate(${f(R(r, -12, 12))} 150 ${f(y)})" opacity=".85"`); }
    for (let i = 0; i < 380; i++) { const y = R(r, 100, 200); s += rect(R(r, -5, W), y, R(r, 6, 16), R(r, 2, 4), P(r, water), `opacity=".9"`); }
    s += circ(200, 92, 12, "#f25a2a");
    for (let i = 0; i < 10; i++) s += rect(194 + R(r, -6, 6), 104 + i * 8, R(r, 6, 14), 3, "#f2742a");
    s += path("M70,150 l40,0 l-6,8 l-28,0z", "#1d2a4a") + rect(86, 128, 2, 22, "#1d2a4a");
    return s;
  },
  pointillism(r, u) {
    let s = bg("#f1ecd8");
    const zones = [{ y0: 0, y1: 80, c: ["#9cc4e4", "#d9e8f0", "#f7f1c8", "#b9d4a8"] }, { y0: 80, y1: 200, c: ["#4f8a3a", "#7ab04a", "#e2c44a", "#2f5a8a", "#9ac46a"] }];
    for (const z of zones) for (let y = z.y0; y < z.y1; y += 4.2) for (let x = 0; x < W; x += 4.2) s += circ(x + R(r, -1, 1), y + R(r, -1, 1), 1.6, P(r, z.c));
    s += `<g>${path("M120,190 L120,130 C120,104 130,96 140,96 C150,96 160,104 160,130 L160,190Z", "#1d1f2a")}${circ(140, 86, 10, "#1d1f2a")}${path("M150,76 C170,60 200,64 200,76Z", "#1d1f2a")}</g>`;
    return s;
  },
  postimp(r, u) {
    let s = bg("#1a2f6a");
    for (let i = 0; i < 60; i++) { const y = R(r, 0, 140), x = R(r, 0, W); s += `<path d="M${f(x)},${f(y)} q10,-6 20,0 t20,0" stroke="${P(r, ["#3d5fae", "#7fa3e0", "#2a438a", "#c9d9f2"])}" stroke-width="3" fill="none" stroke-linecap="round"/>`; }
    for (let k = 0; k < 4; k++) {
      const cx = R(r, 40, 270), cy = R(r, 20, 90), rr = k === 0 ? 20 : R(r, 8, 13);
      for (let j = 4; j > 0; j--) s += circ(cx, cy, rr * (j / 2.4), "none", `stroke="${j % 2 ? "#f5d24a" : "#f0e2a0"}" stroke-width="3"`);
      s += circ(cx, cy, rr * 0.35, "#f5d24a");
    }
    s += path("M40,200 C30,150 44,100 50,40 C58,100 76,150 68,200Z", "#0d1a10") + path("M0,170 C60,150 140,170 300,150 L300,200 L0,200Z", "#1d2a3a");
    return s;
  },
  nouveau(r, u) {
    let s = bg("#efe4c8");
    s += circ(150, 90, 68, "#c9a24a") + circ(150, 90, 60, "#efe4c8");
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI * 2 * i) / 10;
      s += `<path d="M150,90 C${f(150 + Math.cos(a) * 30)},${f(90 + Math.sin(a + 0.8) * 50)} ${f(150 + Math.cos(a + 0.6) * 60)},${f(90 + Math.sin(a) * 40)} ${f(150 + Math.cos(a) * 56)},${f(90 + Math.sin(a) * 56)}" stroke="#4f6b3a" stroke-width="2.4" fill="none"/>`;
    }
    s += `<path d="M0,170 C60,120 100,200 150,160 S240,120 300,170" stroke="#4f6b3a" stroke-width="4" fill="none"/><path d="M0,184 C70,140 110,210 160,176 S250,140 300,186" stroke="#c9a24a" stroke-width="3" fill="none"/>`;
    for (let i = 0; i < 5; i++) s += circ(R(r, 20, 280), R(r, 20, 60), 6, "#c45a3a", `stroke="#4f6b3a" stroke-width="2"`);
    return s + grain(u, 0.12);
  },
  fauve(r, u) {
    const c = ["#f2541b", "#1f9e5a", "#f7c72a", "#2c50c9", "#e83f8a", "#7a2bb0", "#0fb1c4"];
    let s = bg(P(r, c));
    for (let i = 0; i < 9; i++) {
      const x = R(r, -40, W), y = R(r, -40, H), w = R(r, 60, 160), h = R(r, 40, 120);
      s += path(`M${f(x)},${f(y + h * 0.2)} C${f(x + w * 0.3)},${f(y - 10)} ${f(x + w)},${f(y)} ${f(x + w)},${f(y + h * 0.5)} S${f(x + w * 0.4)},${f(y + h + 10)} ${f(x)},${f(y + h)}Z`, P(r, c));
    }
    s += `<ellipse cx="150" cy="96" rx="34" ry="44" fill="${P(r, c)}"/><path d="M150,56 L150,140" stroke="#1f9e5a" stroke-width="6"/>`;
    return s;
  },
  expression(r, u) {
    let s = `<defs>${lin(u + "s", ["#e8501e", "#f2b02a", "#2a4a8a"])}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    for (let i = 0; i < 7; i++) {
      const pts = []; const cx = R(r, 0, W), cy = R(r, 0, H);
      for (let k = 0; k < 5; k++) pts.push([cx + R(r, -60, 60), cy + R(r, -50, 50)]);
      s += poly(pts, P(r, ["#1b1b1b", "#2f8a4a", "#c81e3a", "#f2e2b0", "#3a2a6a"]), `opacity=".85" stroke="#0d0d0d" stroke-width="3"`);
    }
    s += path("M120,200 L132,110 L150,90 L168,110 L180,200Z", "#121212") + poly([[136, 60], [164, 60], [170, 92], [150, 104], [130, 92]], "#e7d27a", `stroke="#121212" stroke-width="3"`);
    s += circ(142, 78, 3, "#121212") + circ(158, 78, 3, "#121212");
    return s + grain(u, 0.2);
  },
  abstract(r, u) {
    let s = bg("#efe7d6");
    const c = ["#d6322b", "#1d4fa8", "#f2b628", "#1b1b1b", "#2f9a6a", "#e67a2a", "#7a3ab0"];
    for (let i = 0; i < 3; i++) { const cx = R(r, 40, 260), cy = R(r, 30, 170), rr = R(r, 14, 40); s += circ(cx, cy, rr + 6, P(r, c)) + circ(cx, cy, rr, P(r, c)); }
    for (let i = 0; i < 8; i++) s += `<line x1="${f(R(r, 0, W))}" y1="${f(R(r, 0, H))}" x2="${f(R(r, 0, W))}" y2="${f(R(r, 0, H))}" stroke="#1b1b1b" stroke-width="${f(R(r, 1, 4))}"/>`;
    for (let i = 0; i < 3; i++) { const x = R(r, 20, 260), y = R(r, 20, 160); s += poly([[x, y], [x + R(r, 20, 50), y + R(r, 10, 40)], [x + R(r, -10, 20), y + R(r, 30, 60)]], P(r, c), `opacity=".9"`); }
    for (let i = 0; i < 5; i++) s += `<path d="M${f(R(r, 0, W))},${f(R(r, 0, H))} q${f(R(r, -40, 40))},${f(R(r, -40, 40))} ${f(R(r, -60, 60))},${f(R(r, -30, 30))}" stroke="#1b1b1b" stroke-width="1.6" fill="none"/>`;
    return s + grain(u, 0.1);
  },
  objectivity(r, u) {
    let s = bg("#7f8a7a") + rect(0, 130, W, 70, "#4a4038");
    s += path("M90,200 C92,140 120,120 150,120 C180,120 208,140 210,200Z", "#1e2a24");
    s += poly([[150, 120], [140, 160], [150, 200], [160, 160]], "#c8c2b0");
    s += `<ellipse cx="150" cy="86" rx="26" ry="34" fill="#d9b48a" stroke="#1a1a1a" stroke-width="2"/>`;
    s += path("M124,76 C124,46 176,46 176,76 L172,64 C160,56 140,56 128,64Z", "#1a1a1a") + circ(140, 84, 4, "#1a1a1a") + circ(160, 84, 4, "#1a1a1a") + rect(142, 102, 16, 2, "#7a1a1a");
    return s + grain(u, 0.18);
  },
  cubism(r, u) {
    let s = bg("#b49a72");
    const c = ["#7a6248", "#c9b08a", "#5a4a3a", "#9c8460", "#e0cfa8", "#3a3028", "#8a8a7a"];
    for (let i = 0; i < 26; i++) {
      const x = R(r, -20, W), y = R(r, -20, H);
      s += poly([[x, y], [x + R(r, 20, 70), y + R(r, -20, 20)], [x + R(r, 10, 60), y + R(r, 30, 80)], [x + R(r, -30, 10), y + R(r, 20, 60)]], P(r, c), `opacity="${R(r, 0.5, 0.9)}" stroke="#2a221a" stroke-width="1.2"`);
    }
    for (let i = 0; i < 6; i++) s += `<line x1="${f(R(r, 0, W))}" y1="0" x2="${f(R(r, 0, W))}" y2="200" stroke="#2a221a" stroke-width="1"/>`;
    s += `<ellipse cx="150" cy="96" rx="18" ry="40" fill="none" stroke="#2a221a" stroke-width="2"/>`;
    return s + grain(u, 0.18);
  },
  collage(r, u) {
    let s = bg("#d8cfb8");
    const c = ["#2c4a7a", "#e2d6b0", "#7a2a22", "#2a2a2a", "#c9b06a", "#f2efe4"];
    for (let i = 0; i < 9; i++) {
      const x = R(r, -10, 260), y = R(r, -10, 160), w = R(r, 50, 110), h = R(r, 40, 80), rot = R(r, -14, 14), col = P(r, c);
      let g = `<g transform="rotate(${f(rot)} ${f(x + w / 2)} ${f(y + h / 2)})">${rect(x, y, w, h, col)}`;
      if (col === "#f2efe4" || col === "#e2d6b0") for (let k = 0; k < h / 6 - 1; k++) g += rect(x + 5, y + 5 + k * 6, w - 10 - R(r, 0, 20), 2, "#3a3a3a", `opacity=".6"`);
      s += g + "</g>";
    }
    s += `<text x="40" y="150" font-family="Georgia, serif" font-size="44" font-weight="700" fill="#1b1b1b">JOU</text>`;
    return s + grain(u, 0.15);
  },
  orphism(r, u) {
    let s = bg("#f2ebdc");
    const c = ["#e2382a", "#f2b628", "#2a5fc9", "#2fa36a", "#e86aa8", "#1b1b1b", "#f27a2a", "#7a4ac9"];
    const disc = (cx, cy, rr) => {
      let o = "";
      for (let k = 4; k > 0; k--) {
        const ri = (rr * k) / 4;
        for (let q = 0; q < 4; q++) {
          const a1 = (q * Math.PI) / 2, a2 = ((q + 1) * Math.PI) / 2;
          o += path(`M${cx},${cy} L${f(cx + Math.cos(a1) * ri)},${f(cy + Math.sin(a1) * ri)} A${f(ri)},${f(ri)} 0 0 1 ${f(cx + Math.cos(a2) * ri)},${f(cy + Math.sin(a2) * ri)}Z`, P(r, c));
        }
      }
      return o;
    };
    s += disc(110, 100, 90) + disc(240, 60, 50) + disc(250, 170, 40);
    return s;
  },
  futurism(r, u) {
    let s = bg("#1c1c20");
    const c = ["#e8462a", "#f2b628", "#e6e1d6", "#7a7f8a", "#2a6ac9"];
    for (let i = 0; i < 18; i++) {
      const x = R(r, -40, 260), y = R(r, 0, H);
      s += poly([[x, y], [x + R(r, 80, 200), y - R(r, 30, 80)], [x + R(r, 100, 220), y - R(r, 20, 60)], [x + 10, y + 12]], P(r, c), `opacity="${R(r, 0.35, 0.9)}"`);
    }
    for (let i = 0; i < 7; i++) { const cx = 60 + i * 26; s += circ(cx, 130 - i * 6, 22, "none", `stroke="#e6e1d6" stroke-width="2" opacity="${0.2 + i * 0.11}"`); }
    return s;
  },
  suprematism(r, u) {
    let s = bg("#f2eee4");
    const c = ["#1b1b1b", "#d6322b", "#1d4fa8", "#f2b628", "#2f9a6a"];
    s += `<rect x="110" y="40" width="80" height="80" fill="#1b1b1b" transform="rotate(${f(R(r, -18, 18))} 150 80)"/>`;
    for (let i = 0; i < 7; i++) {
      const x = R(r, 20, 260), y = R(r, 20, 180), w = R(r, 20, 90), h = R(r, 4, 18);
      s += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${P(r, c)}" transform="rotate(${f(R(r, -40, 40))} ${f(x)} ${f(y)})"/>`;
    }
    s += circ(R(r, 40, 80), R(r, 140, 170), 12, "#d6322b");
    return s + grain(u, 0.08);
  },
  constructivism(r, u) {
    let s = bg("#e8dcc4");
    s += circ(190, 90, 64, "#c8231e");
    s += `<rect x="-20" y="110" width="360" height="34" fill="#1b1b1b" transform="rotate(-24 150 127)"/>`;
    s += `<rect x="20" y="40" width="120" height="14" fill="#c8231e" transform="rotate(-24 80 47)"/>`;
    s += `<text x="40" y="186" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="30" fill="#1b1b1b" transform="rotate(-24 40 186)">КНИГИ</text>`;
    return s + grain(u, 0.12);
  },
  destijl(r, u) {
    let s = bg("#f4f1e8");
    const xs = [0, R(r, 60, 110), R(r, 150, 200), R(r, 230, 270), W].map(Math.round), ys = [0, R(r, 50, 80), R(r, 120, 150), H].map(Math.round);
    for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) {
      const pick = r(); const col = pick < 0.15 ? "#d6261f" : pick < 0.25 ? "#1d3fa0" : pick < 0.33 ? "#f5c518" : "#f4f1e8";
      s += rect(xs[i], ys[j], xs[i + 1] - xs[i], ys[j + 1] - ys[j], col);
    }
    s += rect(0, ys[1] - 4, W, 8, "#111") + rect(0, ys[2] - 4, W, 8, "#111");
    for (let i = 1; i < xs.length - 1; i++) s += rect(xs[i] - 4, 0, 8, H, "#111");
    return s;
  },
  bauhaus(r, u) {
    let s = bg("#ece6d8");
    s += rect(30, 30, 90, 90, "#1d3fa0") + circ(190, 76, 46, "#d6261f") + poly([[150, 190], [210, 100], [270, 190]], "#f5c518");
    s += rect(30, 140, 110, 8, "#111") + rect(30, 156, 70, 8, "#111") + circ(250, 40, 10, "#111");
    return s + grain(u, 0.1);
  },
  op(r, u) {
    let s = bg("#f4f4f0");
    const cx = R(r, 120, 180), cy = R(r, 80, 120);
    for (let k = 26; k > 0; k--) s += `<ellipse cx="${f(cx + k * 1.2)}" cy="${f(cy)}" rx="${k * 9}" ry="${k * 7}" fill="${k % 2 ? "#111" : "#f4f4f0"}"/>`;
    return s;
  },
  dada(r, u) {
    let s = bg("#e9e1cc");
    const words = ["DADA", "ANTI", "NON", "?", "ART", "0", "BANG", "MERZ", "&"];
    for (let i = 0; i < 6; i++) { const x = R(r, -20, 240), y = R(r, -10, 150); s += `<g transform="rotate(${f(R(r, -20, 20))} ${f(x)} ${f(y)})">${rect(x, y, R(r, 50, 120), R(r, 30, 70), P(r, ["#d6322b", "#2a2a2a", "#f2efe4", "#c9b06a", "#7a8a9a"]))}</g>`; }
    for (let i = 0; i < 7; i++) {
      const x = R(r, 0, 250), y = R(r, 30, 200);
      s += `<text x="${f(x)}" y="${f(y)}" font-family="${P(r, ["Georgia,serif", "Arial Black,Arial,sans-serif", "Courier New,monospace"])}" font-weight="900" font-size="${f(R(r, 16, 46))}" fill="${P(r, ["#111", "#d6322b", "#1d3fa0"])}" transform="rotate(${f(R(r, -25, 25))} ${f(x)} ${f(y)})">${P(r, words)}</text>`;
    }
    s += circ(R(r, 60, 240), R(r, 50, 150), 18, "none", `stroke="#111" stroke-width="3"`);
    return s + grain(u, 0.2);
  },
  surreal(r, u) {
    let s = `<defs>${lin(u + "s", ["#2f5d8a", "#8fb6d0", "#f2d9a6"])}</defs>${rect(0, 0, W, 130, `url(#${u}s)`)}`;
    s += `<defs>${lin(u + "g", ["#c98b4a", "#6a3e1e"])}</defs>${rect(0, 130, W, 70, `url(#${u}g)`)}`;
    s += `<ellipse cx="96" cy="160" rx="80" ry="8" fill="#3a1e0e" opacity=".5"/>`;
    s += circ(80, 120, 22, "#f2eee4") + `<path d="M80,120 L180,150" stroke="#3a1e0e" stroke-width="10" opacity=".35"/>`;
    s += path("M180,96 C210,96 230,98 236,110 C240,124 226,142 230,170 C222,150 214,130 196,124 C184,120 176,110 180,96Z", "#e6c46a", `stroke="#6a4a1e" stroke-width="2"`);
    s += `<line x1="205" y1="104" x2="205" y2="114" stroke="#222" stroke-width="2"/><line x1="205" y1="110" x2="214" y2="112" stroke="#222" stroke-width="2"/>`;
    s += `<ellipse cx="250" cy="40" rx="18" ry="24" fill="#f2eee4" opacity=".9"/>`;
    return s + grain(u, 0.15);
  },
  drip(r, u) {
    let s = bg("#e3d8c0");
    const c = ["#111", "#111", "#f4f1e8", "#7a6a4a", "#c8382a", "#2a3a5a"];
    for (let i = 0; i < 30; i++) {
      let d = `M${f(R(r, -20, W))},${f(R(r, -20, H))}`;
      for (let k = 0; k < 5; k++) d += ` q${f(R(r, -60, 60))},${f(R(r, -60, 60))} ${f(R(r, -80, 80))},${f(R(r, -60, 60))}`;
      s += path(d, "none", `stroke="${P(r, c)}" stroke-width="${f(R(r, 0.6, 3.2))}" stroke-linecap="round" opacity=".9"`);
    }
    for (let i = 0; i < 40; i++) s += circ(R(r, 0, W), R(r, 0, H), R(r, 0.8, 3.5), P(r, c));
    return s;
  },
  colorfield(r, u) {
    const sets = [["#7a1a1a", "#e2541e", "#f2a13a", "#c9301e"], ["#1a2a4a", "#3a6a9a", "#1f1f2a", "#5a8ac9"], ["#3a1a3a", "#c93a5a", "#f28a4a", "#7a2a4a"]];
    const [a, b, c, d] = P(r, sets);
    let s = bg(a) + `<filter id="${u}b"><feGaussianBlur stdDeviation="3"/></filter><g filter="url(#${u}b)">`;
    s += rect(26, 18, 248, 84, b, `rx="4"`) + rect(26, 112, 248, 70, c, `rx="4"`) + rect(26, 100, 248, 10, d) + "</g>";
    return s + grain(u, 0.12);
  },
  informal(r, u) {
    let s = bg("#3a342c");
    for (let i = 0; i < 18; i++) s += `<ellipse cx="${f(R(r, 0, W))}" cy="${f(R(r, 0, H))}" rx="${f(R(r, 20, 70))}" ry="${f(R(r, 10, 40))}" fill="${P(r, ["#5a4e40", "#2a241e", "#7a6a54", "#1a1612", "#8a3a22"])}" opacity=".8"/>`;
    s += `<path d="M60,40 L240,160 M240,40 L60,160" stroke="#d8cdb4" stroke-width="6" stroke-linecap="round" opacity=".85"/>`;
    return s + grain(u, 0.35);
  },
  pop(r, u) {
    const c = P(r, [["#f2d21c", "#e8324a", "#1d7ac9"], ["#e8324a", "#f2d21c", "#2ab0a0"], ["#1d7ac9", "#f2d21c", "#e8324a"]]);
    let s = bg(c[0]);
    for (let y = 0; y < H; y += 9) for (let x = (y / 9) % 2 ? 4.5 : 0; x < W; x += 9) s += circ(x, y, 2.6, c[1], `opacity=".7"`);
    const pts = []; for (let i = 0; i < 20; i++) { const a = (Math.PI * 2 * i) / 20, k = i % 2 ? 46 : 78; pts.push([150 + Math.cos(a) * k * 1.3, 100 + Math.sin(a) * k]); }
    s += poly(pts, "#fff", `stroke="#111" stroke-width="4"`);
    s += `<text x="150" y="116" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="44" fill="${c[2]}" stroke="#111" stroke-width="2.5">POP!</text>`;
    return s;
  },
  minimal(r, u) {
    let s = bg("#efede8");
    const n = Math.floor(R(r, 3, 6));
    for (let i = 0; i < n; i++) s += rect(40 + i * (220 / n), 70, 220 / n - 14, 60, i % 2 ? "#c9c5bc" : "#a8a49a");
    s += rect(0, 168, W, 1, "#888");
    return s;
  },
  land(r, u) {
    let s = `<defs>${lin(u + "w", ["#c97a5a", "#8a5a6a"])}</defs>${rect(0, 0, W, H, `url(#${u}w)`)}`;
    let d = "M150,100";
    for (let k = 1; k < 90; k++) { const a = k * 0.28, rr = k * 0.95; d += ` L${f(150 + Math.cos(a) * rr * 1.4)},${f(100 + Math.sin(a) * rr * 0.8)}`; }
    s += path(d, "none", `stroke="#3a2a22" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"`);
    s += path(d, "none", `stroke="#d8c8a8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`);
    return s + grain(u, 0.25);
  },
  conceptual(r, u) {
    let s = bg("#f6f5f1");
    s += `<text x="24" y="44" font-family="Courier New, monospace" font-size="12" fill="#111">idea (i·dé·a) f.</text>`;
    const lines = ["1. Representación mental", "   de una cosa.", "2. La obra es la idea;", "   el objeto, su rastro."];
    lines.forEach((l, i) => (s += `<text x="24" y="${70 + i * 18}" font-family="Courier New, monospace" font-size="11" fill="#333">${l}</text>`));
    s += rect(214, 40, 56, 76, "none", `stroke="#111" stroke-width="1.5"`) + `<line x1="214" y1="40" x2="270" y2="116" stroke="#111" stroke-width="1"/>`;
    s += rect(24, 160, 252, 1, "#111");
    return s;
  },
  performance(r, u) {
    let s = bg("#0c0c0e") + `<defs>${rad(u + "l", ["#f5efe0", "#8a8476", "#0c0c0e"], 0.5, 0.55, 0.45)}</defs>${rect(0, 0, W, H, `url(#${u}l)`)}`;
    s += path("M130,170 C132,130 140,116 150,116 C160,116 168,130 170,170Z", "#1a1a1a") + circ(150, 104, 12, "#1a1a1a");
    s += `<ellipse cx="150" cy="172" rx="70" ry="8" fill="#000" opacity=".4"/>`;
    s += rect(60, 150, 30, 20, "#c8231e") + rect(212, 150, 30, 20, "#1a1a1a");
    return s + grain(u, 0.2);
  },
  street(r, u) {
    let s = bg("#7a3a2a");
    for (let y = 0; y < H; y += 14) for (let x = (y / 14) % 2 ? -15 : 0; x < W; x += 30) s += rect(x + 1, y + 1, 28, 12, P(r, ["#8a4532", "#7d3d2b", "#94503a"]));
    const c = ["#f2e21c", "#1de0c0", "#ff3a8a", "#ffffff", "#3a6aff"];
    for (let i = 0; i < 6; i++) {
      let d = `M${f(R(r, 0, 250))},${f(R(r, 30, 170))}`;
      for (let k = 0; k < 3; k++) d += ` c${f(R(r, -40, 60))},${f(R(r, -50, 50))} ${f(R(r, -20, 70))},${f(R(r, -50, 50))} ${f(R(r, 10, 70))},${f(R(r, -30, 30))}`;
      s += path(d, "none", `stroke="${P(r, c)}" stroke-width="${f(R(r, 6, 14))}" stroke-linecap="round" opacity=".92"`);
    }
    for (let i = 0; i < 6; i++) { const x = R(r, 20, 280), y = R(r, 100, 160); s += rect(x, y, 3, R(r, 10, 40), P(r, c), `opacity=".8"`); }
    return s;
  },
  digital(r, u) {
    let s = bg("#05060a");
    const c = ["#00e0ff", "#ff2bd6", "#2b5bff", "#ffffff", "#7bff4a"];
    for (let y = 0; y < H; y += 10) for (let x = 0; x < W; x += 10) if (r() < 0.18) s += rect(x, y, 9, 9, P(r, c), `opacity="${R(r, 0.3, 1)}"`);
    for (let i = 0; i < 6; i++) { const y = R(r, 0, H); s += rect(R(r, -50, 150), y, R(r, 80, 260), R(r, 2, 8), P(r, c), `opacity=".8"`); }
    return s;
  },
  ai(r, u) {
    let s = bg("#0a0a12") + `<filter id="${u}b"><feGaussianBlur stdDeviation="14"/></filter><g filter="url(#${u}b)">`;
    for (let i = 0; i < 9; i++) s += circ(R(r, 0, W), R(r, 0, H), R(r, 30, 70), P(r, ["#6a3aff", "#ff4a8a", "#1de0c0", "#ffb84a", "#2a6aff"]), `opacity=".85"`);
    s += "</g>";
    for (let x = 0; x <= W; x += 20) s += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="#fff" stroke-width=".4" opacity=".25"/>`;
    for (let y = 0; y <= H; y += 20) s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#fff" stroke-width=".4" opacity=".25"/>`;
    return s;
  },
  postmodern(r, u) {
    let s = bg("#f2c8d6");
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) s += rect(i * 50, j * 50, 50, 50, "#9ad8d0");
    s += rect(110, 40, 30, 140, "#f2efe4") + rect(100, 34, 50, 10, "#e2dccb") + rect(100, 176, 50, 10, "#e2dccb");
    s += circ(210, 80, 40, "#1b1b1b") + poly([[170, 190], [250, 120], [290, 190]], "#f2d21c");
    s += `<path d="M20,170 l20,-20 l20,20 l20,-20 l20,20" stroke="#ff3a6a" stroke-width="5" fill="none"/>`;
    return s;
  },
};

// variant distingue varias copias del mismo SVG en una página (ids de gradientes únicos y deterministas para SSR).
export function artSVG(mov, variant = "c") {
  const r = rng(hashStr(mov.id));
  const u = variant + hashStr(mov.id).toString(36);
  const gen = GEN[mov.art] || GEN.abstract;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${gen(r, u)}</svg>`;
}
