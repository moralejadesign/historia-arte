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
  `<filter id="${u}grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${o} 0"/></filter>${rect(0, 0, W, H, "#000", `filter="url(#${u}grain)"`)}`;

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

// Anclas: los generadores registran dónde quedó un elemento para que las anotaciones apunten a él.
let ANCH = null;
const anchor = (k, x, y) => { if (ANCH && !ANCH[k]) ANCH[k] = [Math.round(x), Math.round(y)]; };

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
      anchor("s" + k, cx, cy);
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
    for (let i = 0; i < 3; i++) { const cx = R(r, 40, 260), cy = R(r, 30, 170), rr = R(r, 14, 40); anchor("c" + i, cx, cy); s += circ(cx, cy, rr + 6, P(r, c)) + circ(cx, cy, rr, P(r, c)); }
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
    anchor("g", xs[2], ys[1]);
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
    anchor("c", cx, cy);
    for (let k = 26; k > 0; k--) s += `<ellipse cx="${f(cx + k * 1.2)}" cy="${f(cy)}" rx="${k * 9}" ry="${k * 7}" fill="${k % 2 ? "#111" : "#f4f4f0"}"/>`;
    return s;
  },
  dada(r, u) {
    let s = bg("#e9e1cc");
    const words = ["DADA", "ANTI", "NON", "?", "ART", "0", "BANG", "MERZ", "&amp;"];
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

// ───────── Composiciones propias para corrientes derivadas ─────────
Object.assign(GEN, {
  handprints(r, u) {
    let s = `<defs>${rad(u + "a", ["#cfb08a", "#a07d5a", "#5e4430"], 0.5, 0.45, 0.85)}</defs>${rect(0, 0, W, H, `url(#${u}a)`)}`;
    for (let i = 0; i < 24; i++) s += circ(R(r, 0, W), R(r, 0, H), R(r, 6, 34), "#4a3424", `opacity="${R(r, 0.05, 0.12)}"`);
    const inks = ["#a8321c", "#e9dcc4", "#2b1d16", "#c07a2a", "#8a2a1a"];
    const hand = (x, y, k, rot, fill) =>
      `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${f(k)})" fill="${fill}"><ellipse cx="0" cy="10" rx="13" ry="15"/>` +
      [[-10, -20, -14], [-3.5, -26, -4], [3.5, -25, 4], [10, -19, 14]].map(([fx, fy, a]) => `<rect x="${fx - 3}" y="${fy}" width="6.5" height="22" rx="3.2" transform="rotate(${a} ${fx} ${fy + 20})"/>`).join("") +
      `<rect x="10" y="0" width="6.5" height="17" rx="3.2" transform="rotate(-52 13 10)"/></g>`;
    for (let i = 0; i < 9; i++) {
      const x = R(r, 24, 276), y = R(r, 34, 176), k = R(r, 0.85, 1.25), rot = R(r, -35, 35), ink = P(r, inks), id = `${u}h${i}`;
      anchor("h" + i, x, y);
      s += `<radialGradient id="${id}"><stop offset="0" stop-color="${ink}" stop-opacity=".95"/><stop offset=".55" stop-color="${ink}" stop-opacity=".6"/><stop offset="1" stop-color="${ink}" stop-opacity="0"/></radialGradient>`;
      s += circ(x, y, 40 * k, `url(#${id})`);
      s += hand(x, y, k, rot, "#b8966c");
    }
    return s + grain(u, 0.28);
  },
  kouros(r, u) {
    let s = `<defs>${lin(u + "s", ["#7d8fa0", "#c8bba2"])}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    const m = "#e4d6bd", sh = "#b9a687";
    s += rect(110, 182, 80, 18, "#8f8270");
    s += path("M138,184 L134,130 L146,130 L148,184Z", m) + path("M154,184 L156,128 L168,128 L166,184Z", sh);
    s += path("M126,72 C126,62 174,62 174,72 L170,132 L130,132Z", m);
    s += path("M126,72 L118,128 L124,130 L132,80Z", sh) + path("M174,72 L182,128 L176,130 L168,80Z", m);
    s += rect(143, 50, 14, 14, m) + `<ellipse cx="150" cy="38" rx="13" ry="16" fill="${m}"/>`;
    for (let i = 0; i < 6; i++) s += rect(137 + i * 4.4, 30, 2.4, 30, "#a68f6c", `opacity=".8"`);
    s += `<path d="M145,46 q5,3 10,0" stroke="#7a6a52" stroke-width="1.3" fill="none"/>` + circ(145, 38, 1.4, "#5a4a36") + circ(155, 38, 1.4, "#5a4a36");
    s += `<path d="M132,96 q18,8 36,0 M140,112 h20" stroke="${sh}" stroke-width="1.5" fill="none"/>`;
    return s + grain(u, 0.22);
  },
  frieze(r, u) {
    let s = bg("#5d7f9e") + rect(0, 30, W, 140, "#ddd5c4") + rect(0, 22, W, 10, "#cfc6b2") + rect(0, 168, W, 10, "#cfc6b2");
    const fig = (x, dir) => {
      const c = "#efe9dc", d = "#a59a84";
      const horse = (dx, col) =>
        `<g transform="translate(${f(x + dx)},120) scale(${dir},1)"><ellipse cx="0" cy="0" rx="30" ry="14" fill="${col}"/><path d="M22,-6 L40,-30 L48,-26 L32,4Z" fill="${col}"/>` +
        `<path d="M-22,8 L-30,44 M-12,10 L-6,44 M14,10 L24,42 M22,6 L36,36" stroke="${col}" stroke-width="5" stroke-linecap="round"/>` +
        `<path d="M-30,-4 q-14,6 -16,22" stroke="${col}" stroke-width="5" fill="none"/>` +
        `<path d="M-4,-12 L0,-44 L8,-44 L10,-12Z" fill="${col}"/><circle cx="4" cy="-50" r="6" fill="${col}"/><path d="M8,-36 L30,-24" stroke="${col}" stroke-width="4"/></g>`;
      return horse(2.5, d) + horse(0, c);
    };
    for (let i = 0; i < 4; i++) s += fig(36 + i * 76 + R(r, -6, 6), 1);
    return s + grain(u, 0.2);
  },
  catacomb(r, u) {
    let s = bg("#3b2c22");
    for (let i = 0; i < 20; i++) s += `<ellipse cx="${f(R(r, 0, W))}" cy="${f(R(r, 0, H))}" rx="${f(R(r, 20, 60))}" ry="${f(R(r, 10, 30))}" fill="${P(r, ["#4a382b", "#2e221a", "#55412f"])}" opacity=".7"/>`;
    s += path("M40,200 L40,100 A110,90 0 0 1 260,100 L260,200Z", "#e6d8bd");
    s += path("M40,200 L40,100 A110,90 0 0 1 260,100 L260,200Z", "none", `stroke="#9a3a22" stroke-width="3"`);
    s += path("M56,200 L56,104 A94,76 0 0 1 244,104 L244,200Z", "none", `stroke="#9a3a22" stroke-width="1.2" opacity=".7"`);
    s += `<g stroke="#8a3420" stroke-width="5" stroke-linecap="round" fill="none"><path d="M130,64 L170,108 M170,64 L130,108"/><path d="M150,56 L150,124"/><path d="M150,58 C176,58 176,86 150,86"/></g>`;
    s += path("M90,160 q26,-20 52,0 q-26,20 -52,0z M142,160 l14,-10 l0,20z", "#4f6a6a");
    s += `<path d="M196,150 q12,-16 26,-4 q-4,10 -18,12 l-10,8z" fill="#f2ece0" stroke="#6a5a4a" stroke-width="1.2"/>`;
    return s + grain(u, 0.3);
  },
  mudejar(r, u) {
    let s = `<defs>${lin(u + "s", ["#9cc0d8", "#efd9b0"])}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    s += rect(90, 0, 120, 200, "#b9693e");
    for (let y = 0; y < H; y += 6) s += rect(90, y, 120, 0.9, "#8a4a2a", `opacity=".6"`);
    let d = "";
    for (let row = 0; row < 3; row++) for (let i = 0; i < 4; i++) {
      const cx = 105 + i * 30, cy = 70 + row * 26;
      d += `M${cx},${cy - 13} L${cx + 15},${cy} L${cx},${cy + 13} L${cx - 15},${cy}Z `;
    }
    s += path(d, "none", `stroke="#f0d6b0" stroke-width="3"`);
    for (let i = 0; i < 5; i++) s += circ(110 + i * 20, 24, 6, i % 2 ? "#1f7a5a" : "#f2efe4", `stroke="#5a2a14" stroke-width="1.5"`);
    for (let i = 0; i < 5; i++) s += circ(110 + i * 20, 160, 6, i % 2 ? "#f2efe4" : "#1f7a5a", `stroke="#5a2a14" stroke-width="1.5"`);
    s += path("M126,200 L126,186 A24,24 0 0 1 174,186 L174,200Z", "#3a1e10") + rect(90, 176, 120, 4, "#1f7a5a");
    return s + grain(u, 0.18);
  },
  illumination(r, u) {
    let s = bg("#eee0c0");
    s += rect(14, 12, 272, 176, "none", `stroke="#c99a2e" stroke-width="5"`);
    for (let i = 0; i < 16; i++) {
      const x = 14 + i * 18;
      s += `<path d="M${x},12 q9,-8 18,0" stroke="#3a5a2a" stroke-width="1.4" fill="none"/>` + circ(x + 9, 7, 2.4, i % 2 ? "#b0322a" : "#2a4ab0");
    }
    s += path("M40,120 A110,110 0 0 1 260,120Z", "#1f3a9a");
    for (let i = 0; i < 26; i++) { const a = R(r, Math.PI * 1.05, Math.PI * 1.95), rr = R(r, 30, 104); s += circ(150 + Math.cos(a) * rr, 120 + Math.sin(a) * rr, 1.5, "#e8c060"); }
    s += path("M40,120 A110,110 0 0 1 260,120", "none", `stroke="#e8c060" stroke-width="3"`);
    s += circ(150, 120, 14, "#e8c060");
    s += rect(40, 120, 220, 40, "#8ab070");
    s += rect(176, 84, 40, 40, "#f2ece0") + rect(170, 76, 12, 48, "#e6dccb") + rect(210, 76, 12, 48, "#e6dccb") + poly([[170, 76], [176, 64], [182, 76]], "#2a4ab0") + poly([[210, 76], [216, 64], [222, 76]], "#2a4ab0");
    for (let i = 0; i < 4; i++) { const x = 64 + i * 22; s += path(`M${x},160 L${x + 6},134 L${x + 12},160Z`, P(r, ["#b0322a", "#2a4ab0", "#2a6a3a", "#c99a2e"])) + circ(x + 6, 130, 4, "#ead2b4"); }
    for (let i = 0; i < 2; i++) for (let k = 0; k < 30; k++) s += rect(44 + k * 7.2, 168 + i * 9, 1.6, 5, "#2a1a12");
    return s + grain(u, 0.16);
  },
  vitruvian(r, u) {
    let s = bg("#e8d5ae");
    for (let i = 0; i < 10; i++) s += circ(R(r, 0, W), R(r, 0, H), R(r, 20, 60), "#c9a86a", `opacity="${R(r, 0.06, 0.16)}"`);
    const ink = "#6a4426";
    s += circ(150, 104, 80, "none", `stroke="${ink}" stroke-width="1.6"`) + rect(82, 46, 136, 136, "none", `stroke="${ink}" stroke-width="1.6"`);
    s += `<g stroke="${ink}" stroke-width="2" fill="none" stroke-linecap="round">`;
    s += `<circle cx="150" cy="58" r="11"/><path d="M150,69 L150,124"/><path d="M150,80 L84,80 M150,80 L216,80"/><path d="M150,82 L92,52 M150,82 L208,52" opacity=".55"/>`;
    s += `<path d="M150,124 L132,182 M150,124 L168,182"/><path d="M150,124 L104,170 M150,124 L196,170" opacity=".55"/></g>`;
    for (let i = 0; i < 9; i++) s += `<line x1="${82 + i * 17}" y1="186" x2="${82 + i * 17}" y2="192" stroke="${ink}" stroke-width="1"/>`;
    for (let k = 0; k < 2; k++) for (let i = 0; i < 18; i++) s += rect(20 + i * 14 + R(r, 0, 4), 12 + k * 8, R(r, 6, 11), 1.4, ink, `opacity=".6"`);
    return s + grain(u, 0.18);
  },
  baroque(r, u) {
    let s = `<defs>${rad(u + "l", ["#fff2c8", "#e6a84a", "#7a3a1a", "#1d0e08"], 0.62, 0.3, 0.8)}</defs>${rect(0, 0, W, H, `url(#${u}l)`)}`;
    for (let i = 0; i < 9; i++) {
      const a = R(r, 0, Math.PI * 2), rr = R(r, 50, 120);
      s += `<ellipse cx="${f(186 + Math.cos(a) * rr)}" cy="${f(60 + Math.sin(a) * rr * 0.6)}" rx="${f(R(r, 30, 60))}" ry="${f(R(r, 12, 24))}" fill="${P(r, ["#f6e2b0", "#c98a4a", "#5a2e1a"])}" opacity=".55" transform="rotate(${f(a * 57)} 186 60)"/>`;
    }
    s += path("M-10,200 C40,150 70,170 110,110 C140,70 120,40 170,20 C140,60 160,100 130,140 C100,180 60,190 40,210Z", "#a8141e");
    s += path("M-10,200 C40,150 70,170 110,110", "none", `stroke="#e8505a" stroke-width="3" opacity=".7"`);
    for (let i = 0; i < 5; i++) { const x = R(r, 150, 260), y = R(r, 40, 150); s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="7" ry="13" fill="#e8c09a" transform="rotate(${f(R(r, -50, 50))} ${f(x)} ${f(y)})"/>`; }
    return s + grain(u, 0.2);
  },
  bodegon(r, u) {
    let s = bg("#6e665a") + rect(26, 18, 248, 150, "#050403");
    s += `<defs>${lin(u + "l", ["#ffffff22", "#00000000"], 1, 0)}</defs>`;
    s += rect(0, 168, W, 32, "#8a806e") + rect(26, 160, 248, 8, "#a59a84");
    s += `<line x1="96" y1="18" x2="96" y2="62" stroke="#c9bfa8" stroke-width=".8"/>` + circ(96, 74, 13, "#d9b23a") + `<path d="M84,70 q12,-10 24,0" fill="#f0d26a" opacity=".6"/>`;
    s += `<line x1="150" y1="18" x2="150" y2="84" stroke="#c9bfa8" stroke-width=".8"/>` + circ(150, 100, 22, "#7a9a4a") + `<path d="M132,96 q18,-16 36,0" fill="#a8c46a" opacity=".6"/>`;
    s += `<ellipse cx="208" cy="154" rx="34" ry="7" fill="#5a7a2a"/><path d="M178,150 q30,-8 60,0" fill="#9ab45a" opacity=".6"/>`;
    s += `<ellipse cx="70" cy="152" rx="20" ry="10" fill="#e8e0c8"/><path d="M54,148 q16,-6 32,0" fill="#fff" opacity=".6"/>`;
    return s + grain(u, 0.22);
  },
  ophelia(r, u) {
    let s = bg("#1e3a1e");
    for (let i = 0; i < 260; i++) s += `<ellipse cx="${f(R(r, 0, W))}" cy="${f(R(r, 0, 120))}" rx="${f(R(r, 2, 6))}" ry="${f(R(r, 1, 3))}" fill="${P(r, ["#2f5a2a", "#4a7a32", "#6a9a3a", "#1a321a", "#8ab04a"])}" transform="rotate(${f(R(r, 0, 180))} 150 60)"/>`;
    s += path("M0,96 C80,110 200,84 300,110 L300,200 L0,200Z", "#1a2a26");
    for (let i = 0; i < 40; i++) s += rect(R(r, 0, W), R(r, 110, 200), R(r, 10, 30), 1.2, "#4a6a62", `opacity=".6"`);
    s += `<ellipse cx="160" cy="146" rx="70" ry="13" fill="#d8d0c0" transform="rotate(-6 160 146)"/>`;
    s += `<ellipse cx="94" cy="150" rx="13" ry="10" fill="#ecd6c0"/>` + path("M80,146 C70,136 60,150 54,140 C64,160 84,160 92,156Z", "#b4542a");
    for (let i = 0; i < 26; i++) s += circ(R(r, 60, 250), R(r, 128, 168), R(r, 1.6, 3.2), P(r, ["#d02a3a", "#f2e2f0", "#e8c43a", "#7a4ac0"]));
    return s;
  },
  nabis(r, u) {
    const cols = ["#c9a24a", "#7a4a6a", "#8a9a6a", "#d8c8a8", "#4a5a7a", "#b8604a"];
    let s = bg(P(r, cols));
    s += `<pattern id="${u}d" width="10" height="10" patternUnits="userSpaceOnUse">${circ(5, 5, 1.8, "#3a2a2a", `opacity=".45"`)}</pattern>`;
    s += `<pattern id="${u}t" width="8" height="8" patternUnits="userSpaceOnUse">${rect(0, 0, 4, 8, "#fff", `opacity=".25"`)}</pattern>`;
    s += `<pattern id="${u}c" width="12" height="12" patternUnits="userSpaceOnUse">${rect(0, 0, 6, 6, "#2a1a1a", `opacity=".25"`)}${rect(6, 6, 6, 6, "#2a1a1a", `opacity=".25"`)}</pattern>`;
    const zones = ["M0,0 L180,0 L150,90 L0,110Z", "M180,0 L300,0 L300,120 L150,90Z", "M0,110 L150,90 L300,120 L300,200 L0,200Z"];
    zones.forEach((z, i) => (s += path(z, cols[(i * 2 + 1) % cols.length]) + path(z, `url(#${u}${"dtc"[i]})`)));
    s += path("M110,200 C110,140 126,112 148,112 C170,112 186,140 186,200Z", "#5a2a3a") + path("M110,200 C110,140 126,112 148,112 C170,112 186,140 186,200Z", `url(#${u}d)`);
    s += circ(148, 98, 14, "#e8c8a8") + path("M134,92 C136,76 160,76 162,92Z", "#2a1a1a");
    return s + grain(u, 0.18);
  },
  woodcut(r, u) {
    let s = bg("#efe6d2");
    const ink = "#151210", red = "#b8261e";
    s += poly([[0, 200], [0, 150], [60, 120], [120, 140], [190, 110], [300, 150], [300, 200]], ink);
    const figs = [[70, 1], [150, 1.15], [226, 0.95]];
    figs.forEach(([x, k], i) => {
      s += `<g transform="translate(${x},150) scale(${k})">${poly([[-16, 40], [-10, -40], [0, -54], [12, -40], [18, 40]], ink)}${poly([[-8, -58], [8, -58], [10, -76], [0, -84], [-10, -74]], i === 1 ? red : "#efe6d2")}${poly([[-8, -58], [8, -58], [10, -76], [0, -84], [-10, -74]], "none", `stroke="${ink}" stroke-width="3"`)}</g>`;
    });
    for (let i = 0; i < 90; i++) {
      const x = R(r, 0, W), y = R(r, 120, 200);
      s += `<path d="M${f(x)},${f(y)} l${f(R(r, 4, 12))},${f(R(r, -3, 3))}" stroke="#efe6d2" stroke-width="${f(R(r, 0.8, 1.8))}" stroke-linecap="round"/>`;
    }
    for (let i = 0; i < 14; i++) s += `<path d="M${f(R(r, 0, W))},${f(R(r, 0, 100))} l${f(R(r, -30, 30))},${f(R(r, 10, 30))}" stroke="${ink}" stroke-width="${f(R(r, 2, 5))}" stroke-linecap="round"/>`;
    s += circ(250, 40, 18, red);
    return s + grain(u, 0.22);
  },
  neoexp(r, u) {
    let s = bg(P(r, ["#f2b21c", "#e8642a", "#e8d21c"]));
    for (let i = 0; i < 5; i++) s += rect(R(r, -20, 260), R(r, -20, 160), R(r, 40, 120), R(r, 30, 80), P(r, ["#1d5fc9", "#e8e2d0", "#c8231e", "#2a8a4a"]), `opacity=".85"`);
    s += `<g stroke="#111" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round">`;
    s += `<path d="M110,56 L118,24 L134,48 L150,18 L166,48 L182,24 L190,56Z" fill="#f2e21c"/>`;
    s += `<path d="M112,74 C112,64 188,64 188,74 L184,150 C170,166 130,166 116,150Z" fill="#e8e2d0"/>`;
    s += `<circle cx="134" cy="98" r="10"/><circle cx="166" cy="98" r="10"/><path d="M126,132 h48 M134,124 v16 M146,124 v16 M158,124 v16 M170,124 v16"/></g>`;
    for (let i = 0; i < 14; i++) s += `<path d="M${f(R(r, 0, W))},${f(R(r, 0, H))} l${f(R(r, -20, 20))},${f(R(r, -20, 20))}" stroke="${P(r, ["#111", "#fff", "#c8231e"])}" stroke-width="${f(R(r, 1.5, 3))}" stroke-linecap="round"/>`;
    for (let i = 0; i < 6; i++) { const x = R(r, 20, 280); s += rect(x, R(r, 150, 180), 2.4, R(r, 10, 26), "#111", `opacity=".8"`); }
    return s + grain(u, 0.2);
  },
  blaue(r, u) {
    let s = bg("#1d3a8a");
    const c = ["#f2c21c", "#c8231e", "#2a6ac9", "#1f9a6a", "#e86a2a", "#7a3ab0"];
    for (let i = 0; i < 9; i++) {
      const x = R(r, -30, 280), y = R(r, -30, 180);
      s += poly([[x, y], [x + R(r, 60, 140), y + R(r, -30, 30)], [x + R(r, 20, 100), y + R(r, 50, 110)]], P(r, c), `opacity=".9"`);
    }
    s += path("M60,150 C60,96 110,80 160,90 C200,98 220,86 232,60 C246,70 244,100 228,112 C232,140 220,160 200,166 L196,196 L184,196 L182,168 C150,172 120,170 100,164 L96,196 L84,196 L80,160 C66,160 60,156 60,150Z", "#1f4fd0", `stroke="#0d1a5a" stroke-width="2"`);
    s += path("M232,60 C238,46 244,44 248,40 C250,52 248,60 244,66Z", "#1f4fd0");
    s += path("M60,150 C40,140 30,120 34,100", "none", `stroke="#1f4fd0" stroke-width="8" stroke-linecap="round"`);
    return s + grain(u, 0.16);
  },
  cubismStill(r, u) {
    let s = bg("#c9b48a");
    const c = ["#7a6248", "#2f5a4a", "#e0cfa8", "#3a3028", "#9aa08a", "#b8823a", "#4a6a8a"];
    for (let i = 0; i < 16; i++) {
      const x = R(r, -20, W), y = R(r, -20, H);
      s += poly([[x, y], [x + R(r, 30, 90), y + R(r, -20, 20)], [x + R(r, 20, 70), y + R(r, 30, 90)], [x + R(r, -30, 10), y + R(r, 20, 70)]], P(r, c), `stroke="#1d1712" stroke-width="1.3"`);
    }
    s += `<g stroke="#1d1712" stroke-width="2"><path d="M110,40 C80,40 80,90 100,100 C76,110 80,170 116,170 L116,40Z" fill="#b8823a"/><path d="M118,40 C150,40 150,92 132,100 C156,112 150,170 118,170Z" fill="#7a5a38"/></g>`;
    s += circ(118, 112, 12, "#1d1712") + `<path d="M112,20 L112,108 M118,20 L118,108 M124,20 L124,108" stroke="#e0cfa8" stroke-width=".8"/>`;
    s += rect(186, 40, 76, 50, "#efe6d2", `transform="rotate(8 224 65)"`) + `<text x="192" y="72" font-family="Georgia, serif" font-weight="700" font-size="22" fill="#1d1712" transform="rotate(8 224 65)">LE JO</text>`;
    s += `<ellipse cx="230" cy="150" rx="16" ry="30" fill="#2f5a4a" stroke="#1d1712" stroke-width="2"/><rect x="224" y="108" width="12" height="16" fill="#2f5a4a" stroke="#1d1712" stroke-width="2"/>`;
    return s + grain(u, 0.18);
  },
  klein(r, u) {
    let s = bg("#f4f2ec") + `<filter id="${u}b"><feGaussianBlur stdDeviation="2.4"/></filter><g filter="url(#${u}b)" fill="#0b2fa8">`;
    for (let i = 0; i < 3; i++) {
      const x = 60 + i * 90 + R(r, -10, 10), y = R(r, 70, 100), k = R(r, 0.8, 1.05);
      s += `<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})" opacity="${f(R(r, 0.75, 0.95))}"><ellipse cx="0" cy="0" rx="26" ry="36"/><ellipse cx="-14" cy="48" rx="12" ry="30"/><ellipse cx="14" cy="48" rx="12" ry="30"/><ellipse cx="0" cy="-48" rx="11" ry="13"/></g>`;
    }
    s += "</g>";
    for (let i = 0; i < 30; i++) s += circ(R(r, 20, 280), R(r, 10, 190), R(r, 0.6, 2.2), "#0b2fa8");
    s += rect(240, 150, 44, 34, "#0b2fa8");
    return s + grain(u, 0.12);
  },
  vortex(r, u) {
    let s = bg("#e8dcc4");
    const c = ["#151515", "#c9a24a", "#c84a6a", "#7a7f8a", "#2a2a2a", "#e8dcc4"];
    const vx = R(r, 180, 230), vy = R(r, 50, 80);
    anchor("v", vx, vy);
    for (let i = 0; i < 22; i++) {
      const a1 = R(r, 0, Math.PI * 2), a2 = a1 + R(r, 0.15, 0.5), d = R(r, 160, 300);
      s += poly([[vx, vy], [vx + Math.cos(a1) * d, vy + Math.sin(a1) * d], [vx + Math.cos(a2) * d, vy + Math.sin(a2) * d]], P(r, c));
    }
    s += rect(40, 120, 90, 12, "#151515", `transform="rotate(-18 40 120)"`) + rect(60, 150, 60, 8, "#c84a6a", `transform="rotate(-18 60 150)"`);
    return s;
  },
  gesture(r, u) {
    let s = bg("#ece4d4");
    const c = ["#e86a8a", "#f2c23a", "#1d1d1d", "#f8f6f0", "#3a7ac9", "#c8301e", "#8ab4a4"];
    for (let i = 0; i < 22; i++) {
      const x = R(r, -20, W), y = R(r, -20, H);
      s += `<path d="M${f(x)},${f(y)} c${f(R(r, -60, 60))},${f(R(r, -40, 40))} ${f(R(r, -40, 80))},${f(R(r, -50, 50))} ${f(R(r, -40, 120))},${f(R(r, -60, 60))}" stroke="${P(r, c)}" stroke-width="${f(R(r, 6, 22))}" fill="none" stroke-linecap="round" opacity="${f(R(r, 0.75, 1))}"/>`;
    }
    for (let i = 0; i < 6; i++) s += `<path d="M${f(R(r, 0, W))},${f(R(r, 0, H))} l${f(R(r, -60, 60))},${f(R(r, -30, 30))}" stroke="#1d1d1d" stroke-width="2.4" stroke-linecap="round"/>`;
    return s;
  },
  povera(r, u) {
    let s = bg("#8a7a5a");
    s += `<pattern id="${u}j" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0,2 H4 M2,0 V4" stroke="#5a4a32" stroke-width="1.1"/></pattern>${rect(0, 0, W, H, `url(#${u}j)`, `opacity=".7"`)}`;
    for (let i = 0; i < 26; i++) s += `<ellipse cx="${f(R(r, 120, 280))}" cy="${f(R(r, 100, 190))}" rx="${f(R(r, 10, 26))}" ry="${f(R(r, 6, 14))}" fill="${P(r, ["#c8301e", "#2a6ac9", "#e8c43a", "#e8e2d0", "#7a3ab0", "#2a8a4a", "#e86a8a"])}" transform="rotate(${f(R(r, -40, 40))} 200 150)"/>`;
    for (let i = 0; i < 7; i++) s += `<ellipse cx="${f(R(r, 20, 120))}" cy="${f(R(r, 140, 190))}" rx="${f(R(r, 8, 16))}" ry="${f(R(r, 6, 11))}" fill="${P(r, ["#9a9a92", "#6a6a64", "#b8b8ae"])}"/>`;
    s += `<path d="M20,40 L120,110 M40,30 L90,120" stroke="#4a3220" stroke-width="5" stroke-linecap="round"/>`;
    s += `<path d="M150,40 C170,20 230,20 250,40" stroke="#7ad8ff" stroke-width="2.4" fill="none"/>`;
    return s + grain(u, 0.3);
  },
  hellenistic(r, u) {
    let s = `<defs>${rad(u + "l", ["#6f7a82", "#33393f", "#15181b"], 0.55, 0.35, 0.8)}</defs>${rect(0, 0, W, H, `url(#${u}l)`)}`;
    const m = "#ece4d4", sh = "#b8ad98";
    s += poly([[70, 200], [96, 168], [214, 168], [236, 200]], "#8a8478") + poly([[96, 168], [214, 168], [206, 160], [104, 160]], "#a39d90");
    for (let side of [-1, 1]) {
      for (let i = 0; i < 7; i++) {
        const len = 70 - i * 6, ang = side < 0 ? -150 + i * 9 : -30 - i * 9;
        s += `<ellipse cx="${150 + side * 12}" cy="70" rx="${len / 2}" ry="${7 - i * 0.5}" fill="${i % 2 ? sh : m}" transform="rotate(${ang} ${150 + side * 12} 70) translate(${len / 2} 0)"/>`;
      }
    }
    s += path("M136,62 C130,90 120,120 118,160 L182,160 C176,120 166,90 162,62 C156,56 142,56 136,62Z", m);
    for (let i = 0; i < 7; i++) s += `<path d="M${126 + i * 8},${96 + (i % 2) * 6} C${128 + i * 8},${120} ${124 + i * 8},${140} ${122 + i * 9},160" stroke="${sh}" stroke-width="1.6" fill="none"/>`;
    s += path("M118,160 C100,150 92,140 86,126 C100,132 112,140 124,148Z", m) + path("M182,160 C200,150 210,140 218,128 C204,134 190,142 176,148Z", sh);
    s += rect(142, 50, 16, 14, m, `rx="4"`);
    return s + grain(u, 0.18);
  },
  fluxus(r, u) {
    let s = bg("#1d1d1d");
    const words = ["EVENTO", "ESCUCHA", "SILENCIO", "LANZA", "ABRE", "CUENTA", "SOPLA", "ESPERA"];
    for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) {
      const x = 10 + i * 72, y = 10 + j * 62, red = r() < 0.15;
      s += rect(x, y, 66, 56, red ? "#d6261f" : "#f4f2ec");
      s += `<text x="${x + 6}" y="${y + 18}" font-family="Courier New, monospace" font-size="9" font-weight="700" fill="${red ? "#f4f2ec" : "#111"}">${P(r, words)}</text>`;
      for (let k = 0; k < 3; k++) s += rect(x + 6, y + 26 + k * 8, R(r, 20, 52), 1.6, red ? "#f4f2ec" : "#555");
    }
    return s;
  },
});

// ───────── Materiales: textura pictórica según la técnica de cada época ─────────
// warp: deformación de bordes (pincel) · streak: textura de pincelada · dab: pincelada corta (impasto)
// weave: trama de lienzo · crack: craquelado · varnish: barniz envejecido · paper: fibra de papel · chalk: enlucido
const MATERIALS = {
  oldOil: { warp: 1.8, streak: 0.2, weave: 0.1, crack: 0.35, varnish: 0.4 },
  oil: { warp: 2.2, streak: 0.24, weave: 0.1 },
  impasto: { warp: 4.2, streak: 0.36, dab: true, weave: 0.08 },
  acrylic: { warp: 1.2, streak: 0.16, weave: 0.08 },
  fresco: { warp: 1.6, streak: 0.12, crack: 0.22, chalk: 0.3 },
  stone: { warp: 1, streak: 0.1, crack: 0.25, chalk: 0.15 },
  mosaic: { warp: 0.6, streak: 0.08 },
  vellum: { warp: 0.7, paper: 0.3, crack: 0.12, varnish: 0.2 },
  paper: { warp: 0.8, streak: 0.06, paper: 0.25 },
  print: { paper: 0.14 },
  screen: {},
  cracked: { warp: 0.8, streak: 0.12, weave: 0.08, crack: 0.5 },
};
const MAT_OF = {
  cave: "fresco", handprints: "fresco", megalith: "stone", ziggurat: "stone", egypt: "fresco", greek: "stone", meander: "stone",
  kouros: "stone", frieze: "stone", neoclassic: "oldOil", baroqueStone: "stone", hellenistic: "stone", roman: "stone", byzantine: "mosaic",
  catacomb: "fresco", romanesque: "fresco", islamic: "mosaic", mudejar: "mosaic", gothic: "mosaic", illumination: "vellum",
  precolumbian: "stone", vitruvian: "vellum", perspective: "oldOil", highRen: "oldOil", flemish: "oldOil", mannerism: "oldOil",
  baroque: "oldOil", chiaroscuro: "oldOil", bodegon: "oldOil", dutch: "oldOil", rococo: "oldOil", romantic: "oldOil",
  ophelia: "oil", realism: "oil", landscape: "oil", murals: "fresco", impressionism: "impasto", pointillism: "oil",
  postimp: "impasto", symbolism: "oil", nouveau: "paper", nabis: "oil", fauve: "impasto", expression: "impasto",
  woodcut: "paper", blaue: "impasto", objectivity: "oil", cubism: "oil", cubismStill: "oil", collage: "paper", orphism: "oil",
  futurism: "oil", vortex: "print", abstract: "oil", suprematism: "cracked", constructivism: "print", destijl: "acrylic",
  bauhaus: "print", op: "print", dada: "paper", surreal: "oil", drip: "acrylic", gesture: "impasto", colorfield: "acrylic",
  informal: "impasto", klein: "paper", pop: "screen", minimal: "print", land: "stone", conceptual: "print", fluxus: "print",
  performance: "screen", povera: "stone", neoexp: "impasto", street: "acrylic", digital: "screen", ai: "screen", postmodern: "print",
};

const GRAY = `<feColorMatrix values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0 1"/>`;
const CONTRAST = (k) => `<feComponentTransfer><feFuncR type="linear" slope="${k}" intercept="${0.5 - k / 2}"/><feFuncG type="linear" slope="${k}" intercept="${0.5 - k / 2}"/><feFuncB type="linear" slope="${k}" intercept="${0.5 - k / 2}"/></feComponentTransfer>`;
const BIG = `x="-60" y="-60" width="420" height="320"`;

/** Red de grietas finas: caminos aleatorios con ramificaciones, como el craquelado del óleo o del enlucido. */
function cracks(r, op) {
  const p = (n) => n.toFixed(1);
  let d = "";
  for (let i = 0; i < 34; i++) {
    let x = r() * W, y = r() * H, a = r() * Math.PI * 2;
    d += `M${p(x)},${p(y)}`;
    const n = 4 + Math.floor(r() * 7);
    for (let k = 0; k < n; k++) {
      a += (r() - 0.5) * 1.4;
      x += Math.cos(a) * (6 + r() * 12);
      y += Math.sin(a) * (6 + r() * 12);
      d += ` L${p(x)},${p(y)}`;
      if (r() < 0.25) {
        const b = a + (r() < 0.5 ? 1 : -1) * (0.8 + r());
        d += ` l${p(Math.cos(b) * 9)},${p(Math.sin(b) * 9)} M${p(x)},${p(y)}`;
      }
    }
  }
  return (
    `<path class="ck" d="${d}" fill="none" stroke="#24160a" stroke-width=".5" stroke-linejoin="round" opacity="${op}"/>` +
    `<path class="ck" d="${d}" fill="none" stroke="#fff6e0" stroke-width=".4" opacity="${op * 0.5}" transform="translate(.5 .5)"/>`
  );
}

function applyMaterial(body, key, u, seed, r, living = false) {
  const m = MATERIALS[MAT_OF[key]] || {};
  let defs = "", over = "";
  if (m.warp) {
    defs += `<filter id="${u}W" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="${m.dab ? "0.08" : "0.035 0.06"}" numOctaves="2" seed="${seed % 997}" result="n">${living ? `<animate attributeName="baseFrequency" values="${m.dab ? "0.08;0.095;0.07;0.08" : "0.035 0.06;0.042 0.07;0.03 0.055;0.035 0.06"}" dur="5s" repeatCount="indefinite"/>` : ""}</feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="${m.warp * 2}" xChannelSelector="R" yChannelSelector="G">${living ? `<animate attributeName="scale" values="${m.warp * 2};${m.warp * 3.4};${m.warp * 2}" dur="3.2s" repeatCount="indefinite"/>` : ""}</feDisplacementMap></filter>`;
    body = `<g filter="url(#${u}W)"><g transform="translate(150 100) scale(1.05) translate(-150 -100)">${body}</g></g>`;
  }
  if (m.chalk) {
    defs += `<filter id="${u}K" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="${(seed + 3) % 997}"/>${GRAY}${CONTRAST(2.6)}</filter>`;
    over += `<rect ${BIG} filter="url(#${u}K)" style="mix-blend-mode:soft-light" opacity="${m.chalk}"/>`;
  }
  if (m.streak) {
    const freq = m.dab ? "0.05 0.16" : "0.01 0.42";
    defs += `<filter id="${u}S" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="3" seed="${(seed + 1) % 997}"/>${GRAY}${CONTRAST(2.4)}</filter>`;
    over += `<rect ${BIG} filter="url(#${u}S)" style="mix-blend-mode:overlay" opacity="${m.streak}" transform="rotate(${Math.round((r() - 0.5) * (m.dab ? 120 : 24))} 150 100)"/>`;
  }
  if (m.weave) {
    defs += `<pattern id="${u}V" width="2.6" height="2.6" patternUnits="userSpaceOnUse"><path d="M0,1.3 H2.6 M1.3,0 V2.6" stroke="#000" stroke-width=".55"/></pattern>`;
    over += `<rect width="300" height="200" fill="url(#${u}V)" style="mix-blend-mode:multiply" opacity="${m.weave}"/>`;
  }
  if (m.paper) {
    defs += `<filter id="${u}P" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.6 0.9" numOctaves="2" seed="${(seed + 4) % 997}"/>${GRAY}${CONTRAST(1.8)}</filter>`;
    over += `<rect width="300" height="200" filter="url(#${u}P)" style="mix-blend-mode:multiply" opacity="${m.paper}"/>`;
  }
  if (m.crack) {
    over += cracks(r, m.crack);
  }
  if (m.varnish) {
    defs += rad(u + "N", ["#00000000", "#5a3a1400", "#2a1806"], 0.5, 0.5, 0.75);
    over += `<rect width="300" height="200" fill="#e8c27a" style="mix-blend-mode:multiply" opacity="${m.varnish * 0.45}"/><rect width="300" height="200" fill="url(#${u}N)" opacity="${m.varnish * 1.4}"/>`;
  }
  return `<defs>${defs}</defs>${body}${over}`;
}

// ───────── Microanimaciones: versión animada de cada composición (se muestra al pasar el cursor) ─────────
const ANIM_BY_MAT = { oldOil: "light", impasto: "paint", fresco: "light", stone: "light", mosaic: "shimmer", vellum: "shimmer", paper: "jitter", print: "drift", screen: "drift", oil: "drift", acrylic: "draw", cracked: "float" };
const ANIM_OF = {
  cave: "torch", handprints: "torch", catacomb: "torch", op: "op", pointillism: "jitter", digital: "glitch", futurism: "speed", vortex: "speed",
  ai: "hue", orphism: "hue", performance: "spot", drip: "draw", gesture: "draw", land: "draw", vitruvian: "draw", street: "draw",
  abstract: "draw", meander: "draw", nouveau: "draw", perspective: "dolly", mannerism: "stretch", pop: "beat", suprematism: "float",
  constructivism: "float", bauhaus: "float", impressionism: "paint", postimp: "paint", ophelia: "paint", romantic: "paint",
  landscape: "paint", rococo: "paint", colorfield: "breathe", conceptual: "drift", islamic: "shimmer", gothic: "shimmer",
};
export const animOf = (key) => ANIM_OF[key] || ANIM_BY_MAT[MAT_OF[key]] || "drift";

const KF = {
  drift: `.b{animation:dr 7s ease-in-out infinite alternate}@keyframes dr{to{transform:scale(1.07) translate(-6px,-3px)}}`,
  dolly: `.b{animation:do 5s cubic-bezier(.4,0,.2,1) infinite alternate}@keyframes do{to{transform:scale(1.22)}}`,
  stretch: `.b{animation:st 3.4s ease-in-out infinite alternate}@keyframes st{to{transform:scale(1,1.09) translateY(-6px)}}`,
  float: `.b{animation:fl 4.2s ease-in-out infinite alternate}@keyframes fl{0%{transform:rotate(-1.4deg) translateY(2px)}100%{transform:rotate(1.4deg) translateY(-3px)}}`,
  op: `.b{animation:op 1.8s ease-in-out infinite alternate}@keyframes op{to{transform:rotate(6deg) scale(1.08)}}`,
  beat: `.b{animation:bt .9s cubic-bezier(.2,1.6,.4,1) infinite}@keyframes bt{0%,100%{transform:scale(1)}30%{transform:scale(1.07)}}`,
  jitter: `.b{animation:jt .36s steps(1) infinite}@keyframes jt{0%{transform:translate(0,0)}25%{transform:translate(.8px,-.6px)}50%{transform:translate(-.7px,.5px)}75%{transform:translate(.5px,.8px)}}`,
  draw: `.b path[stroke]:not([stroke="none"]):not(.ck){stroke-dasharray:900;stroke-dashoffset:900;animation:dw 2.6s cubic-bezier(.3,0,.2,1) forwards}.b path[stroke]:nth-of-type(3n){animation-delay:.25s}.b path[stroke]:nth-of-type(3n+1){animation-delay:.5s}@keyframes dw{to{stroke-dashoffset:0}}`,
  glitch: `.b{animation:gl .5s steps(1) infinite}@keyframes gl{0%{transform:translate(0,0)}20%{transform:translate(-3px,0)}40%{transform:translate(2px,1px)}60%{transform:translate(0,-1px)}80%{transform:translate(4px,0)}}.g1{animation:gb 1.1s steps(6) infinite}.g2{animation:gb 1.7s steps(9) infinite reverse}@keyframes gb{from{transform:translateY(-20px)}to{transform:translateY(210px)}}`,
  speed: `.b{animation:sp 1.2s cubic-bezier(.5,0,.5,1) infinite alternate}@keyframes sp{to{transform:translateX(8px) skewX(-3deg)}}.sl{animation:sl 0.9s linear infinite}@keyframes sl{from{transform:translateX(-320px)}to{transform:translateX(320px)}}`,
  torch: `.fl{animation:tc 2.2s steps(1) infinite}@keyframes tc{0%{opacity:.55}12%{opacity:.75}21%{opacity:.5}33%{opacity:.82}46%{opacity:.6}58%{opacity:.9}71%{opacity:.58}86%{opacity:.78}}`,
  light: `.lt{animation:lt 4.5s ease-in-out infinite alternate}@keyframes lt{from{transform:translate(-90px,-20px)}to{transform:translate(90px,20px)}}`,
  shimmer: `.sh{animation:sh 2.6s cubic-bezier(.4,0,.2,1) infinite}@keyframes sh{0%{transform:translateX(-360px)}70%,100%{transform:translateX(360px)}}`,
  spot: `.sp{animation:sq 2.8s ease-in-out infinite alternate}@keyframes sq{to{transform:scale(1.25)}}`,
  breathe: `.b{animation:br 5s ease-in-out infinite alternate}@keyframes br{to{transform:scale(1.04)}}.lt{animation:lb 5s ease-in-out infinite alternate}@keyframes lb{from{opacity:.0}to{opacity:.35}}`,
  paint: `.b{animation:dr 8s ease-in-out infinite alternate}@keyframes dr{to{transform:scale(1.04) translate(-3px,-2px)}}`,
  hue: ``,
};

function animLayer(kind, u) {
  const o = "transform-box:view-box;transform-origin:150px 100px";
  switch (kind) {
    case "torch":
      return `<radialGradient id="${u}T" cx=".35" cy=".4" r=".8"><stop offset="0" stop-color="#ffb347" stop-opacity=".0"/><stop offset=".55" stop-color="#3a1a00" stop-opacity=".45"/><stop offset="1" stop-color="#120600" stop-opacity=".85"/></radialGradient><rect class="fl" width="300" height="200" fill="url(#${u}T)"/>`;
    case "light":
    case "breathe":
      return `<radialGradient id="${u}L" cx=".5" cy=".4" r=".5"><stop offset="0" stop-color="#fff4d6" stop-opacity=".55"/><stop offset="1" stop-color="#fff4d6" stop-opacity="0"/></radialGradient><rect class="lt" x="-60" y="-40" width="420" height="280" fill="url(#${u}L)" style="mix-blend-mode:soft-light;${o}"/>`;
    case "shimmer":
      return `<linearGradient id="${u}H" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff8dc" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><g style="mix-blend-mode:overlay"><rect class="sh" x="-40" y="-60" width="110" height="320" fill="url(#${u}H)" transform="rotate(18 150 100)" style="${o}"/></g>`;
    case "spot":
      return `<radialGradient id="${u}P" cx=".5" cy=".58" r=".42"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient><rect class="sp" x="-150" y="-100" width="600" height="400" fill="url(#${u}P)" style="${o}"/>`;
    case "glitch":
      return `<rect class="g1" y="0" width="300" height="6" fill="#00e0ff" opacity=".55" style="mix-blend-mode:screen"/><rect class="g2" y="0" width="300" height="3" fill="#ff2bd6" opacity=".6" style="mix-blend-mode:screen"/>`;
    case "speed":
      return `<g class="sl" opacity=".5">${[30, 70, 104, 140, 176].map((y, i) => `<rect x="${i * 40}" y="${y}" width="${90 + i * 14}" height="1.2" fill="#fff"/>`).join("")}</g>`;
    default:
      return "";
  }
}

/** Composición SVG completa de una corriente. variant distingue copias en una misma página (ids únicos).
 *  animated: versión con microanimación según el estilo (para hover y panel). */
export function artSVG(mov, variant = "c", { animated = false } = {}) {
  const seed = hashStr(mov.id);
  const r = rng(seed);
  const u = variant + seed.toString(36);
  const gen = GEN[mov.art] || GEN.abstract;
  const kind = animated ? animOf(mov.art) : null;
  let inner = applyMaterial(gen(r, u), mov.art, u, seed, rng(seed + 7), kind === "paint");
  if (animated) {
    const o = "transform-box:view-box;transform-origin:150px 100px";
    let wrapOpen = `<g class="b" style="${o}">`, wrapClose = "</g>";
    if (kind === "hue") {
      wrapOpen = `<filter id="${u}U"><feColorMatrix type="hueRotate" values="0"><animate attributeName="values" values="0;${mov.art === "ai" ? 360 : 50};0" dur="${mov.art === "ai" ? 6 : 3}s" repeatCount="indefinite"/></feColorMatrix></filter><g filter="url(#${u}U)">${wrapOpen}`;
      wrapClose += "</g>";
    }
    inner = `<style>${KF[kind]}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>${wrapOpen}${inner}${wrapClose}${animLayer(kind, u)}`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}

// ───────── Paleta y anclas (se calculan en el servidor) ─────────
const hexRgb = (h) => {
  h = h.slice(1);
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const rgbHex = (c) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

/** Paleta de la composición: colores ponderados por la superficie aproximada de cada forma, agrupando tonos cercanos. */
export function artPalette(mov, max = 6) {
  const svg = (GEN[mov.art] || GEN.abstract)(rng(hashStr(mov.id)), "x");
  const tally = new Map();
  const add = (hex, w) => { if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) return; hex = rgbHex(hexRgb(hex)); tally.set(hex, (tally.get(hex) || 0) + w); };
  for (const [, tag, attrs] of svg.matchAll(/<(rect|circle|ellipse|path|polygon|stop|line)\b([^>]*)>/g)) {
    const a = (k) => (attrs.match(new RegExp(`\\b${k}="([^"]+)"`)) || [])[1];
    if (a("filter") && /^#0{3,6}$/.test(a("fill") || "")) continue; // capa de grano, no es color de la obra
    const op = parseFloat(a("opacity") ?? "1");
    let w = 500;
    if (tag === "rect") w = (parseFloat(a("width")) || 0) * (parseFloat(a("height")) || 0);
    else if (tag === "circle") w = Math.PI * (parseFloat(a("r")) || 0) ** 2;
    else if (tag === "ellipse") w = Math.PI * (parseFloat(a("rx")) || 0) * (parseFloat(a("ry")) || 0);
    else if (tag === "stop") w = 9000;
    else if (tag === "line") w = 60;
    w *= Math.min(1, Math.max(op, 0.15));
    const fill = tag === "stop" ? a("stop-color") : a("fill");
    if (fill) add(fill, w);
    const stroke = a("stroke");
    if (stroke) add(stroke, Math.min(w, 300) * 0.6);
  }
  const groups = [];
  [...tally].sort((x, y) => y[1] - x[1]).forEach(([hex, w]) => {
    const c = hexRgb(hex);
    const g = groups.find((g) => Math.hypot(g.c[0] - c[0], g.c[1] - c[1], g.c[2] - c[2]) < 38);
    if (g) g.w += w;
    else groups.push({ c, w, hex });
  });
  const top = groups.sort((x, y) => y.w - x.w).slice(0, max);
  const total = top.reduce((t, g) => t + g.w, 0);
  return top.map((g) => ({ hex: g.hex, share: g.w / total }));
}

/** Posiciones registradas por el generador (anclas) para las anotaciones. */
export function artAnchors(mov) {
  ANCH = {};
  (GEN[mov.art] || GEN.abstract)(rng(hashStr(mov.id)), "x");
  const out = ANCH;
  ANCH = null;
  return out;
}
