// Generadores de composiciones SVG que evocan cada corriente.
// Cada generador recibe (r, u) — r: rng determinista, u: prefijo único para ids — y devuelve el contenido de un <svg viewBox="0 0 300 200">.

import { H, P, R, W, bg, circ, f, grain, hashStr, lin, meanderBand, path, poly, rad, rect, rng } from "./art-kit.js";
import { SCENES } from "./art-scenes.js";

// Anclas: los generadores registran dónde quedó un elemento para que las anotaciones apunten a él.
let ANCH = null;
const anchor = (k, x, y) => { if (ANCH && !ANCH[k]) ANCH[k] = [Math.round(x), Math.round(y)]; };

const GEN = {
  ...SCENES, // figuras y paisajes dibujados a mano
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
  abstract(r, u) {
    let s = bg("#efe7d6");
    const c = ["#d6322b", "#1d4fa8", "#f2b628", "#1b1b1b", "#2f9a6a", "#e67a2a", "#7a3ab0"];
    for (let i = 0; i < 3; i++) { const cx = R(r, 40, 260), cy = R(r, 30, 170), rr = R(r, 14, 40); anchor("c" + i, cx, cy); s += circ(cx, cy, rr + 6, P(r, c)) + circ(cx, cy, rr, P(r, c)); }
    for (let i = 0; i < 8; i++) s += `<line x1="${f(R(r, 0, W))}" y1="${f(R(r, 0, H))}" x2="${f(R(r, 0, W))}" y2="${f(R(r, 0, H))}" stroke="#1b1b1b" stroke-width="${f(R(r, 1, 4))}"/>`;
    for (let i = 0; i < 3; i++) { const x = R(r, 20, 260), y = R(r, 20, 160); s += poly([[x, y], [x + R(r, 20, 50), y + R(r, 10, 40)], [x + R(r, -10, 20), y + R(r, 30, 60)]], P(r, c), `opacity=".9"`); }
    for (let i = 0; i < 5; i++) s += `<path d="M${f(R(r, 0, W))},${f(R(r, 0, H))} q${f(R(r, -40, 40))},${f(R(r, -40, 40))} ${f(R(r, -60, 60))},${f(R(r, -30, 30))}" stroke="#1b1b1b" stroke-width="1.6" fill="none"/>`;
    return s + grain(u, 0.1);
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
