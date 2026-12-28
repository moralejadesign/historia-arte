// Utilidades de dibujo compartidas por los generadores: azar determinista, formas SVG, degradados y rasgos.

export const W = 300, H = 200;

export function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
export function rng(seed) {
  let a = seed;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const R = (r, a, b) => a + r() * (b - a);
export const P = (r, arr) => arr[Math.floor(r() * arr.length)];
export const f = (n) => Math.round(n * 10) / 10;
export const rect = (x, y, w, h, fill, extra = "") => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" ${extra}/>`;
export const circ = (cx, cy, rr, fill, extra = "") => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(rr)}" fill="${fill}" ${extra}/>`;
export const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
export const poly = (pts, fill, extra = "") => `<polygon points="${pts.map((p) => p.map(f).join(",")).join(" ")}" fill="${fill}" ${extra}/>`;
export const bg = (c) => rect(0, 0, W, H, c);
export const lin = (id, stops, x2 = 0, y2 = 1) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map((s, i) => `<stop offset="${(i / (stops.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join("")}</linearGradient>`;
export const rad = (id, stops, cx = 0.5, cy = 0.5, r = 0.6) =>
  `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map((s, i) => `<stop offset="${(i / (stops.length - 1)).toFixed(2)}" stop-color="${s}"/>`).join("")}</radialGradient>`;
export const grain = (u, o = 0.18) =>
  `<filter id="${u}grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${o} 0"/></filter>${rect(0, 0, W, H, "#000", `filter="url(#${u}grain)"`)}`;

export function meanderBand(y, h, color, step = 20) {
  let d = "";
  for (let x = 0; x < W; x += step) {
    const s = step, q = h;
    d += `M${x},${y + q} L${x},${y} L${x + s * 0.75},${y} L${x + s * 0.75},${y + q * 0.75} L${x + s * 0.25},${y + q * 0.75} L${x + s * 0.25},${y + q * 0.4} L${x + s * 0.5},${y + q * 0.4} `;
  }
  return path(d, "none", `stroke="${color}" stroke-width="2.4"`);
}

export function arches(n, y, h, color, pointed, stroke) {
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


export const st = (d, c, w = 1.5, extra = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
export const el = (cx, cy, rx, ry, fill, extra = "") => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" ${extra}/>`;
export const G = (t, body, extra = "") => `<g transform="${t}" ${extra}>${body}</g>`;
export const blur = (id, sd) => `<filter id="${id}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="${sd}"/></filter>`;
// Degradados de modelado (piel, telas…): con alfa explícito para que no cuenten como color dominante en la paleta.
export const shade = (id, stops, x2 = 1, y2 = 0) => lin(id, stops.map((c) => (c.length === 7 ? c + "ff" : c)), x2, y2);

/** Rostro frontal modelado, de unos 40×58 a escala 1 y centrado en (0,0). La luz viene de la izquierda; flip la invierte. */
export function face(id, { x, y, s = 1, rot = 0, flip = false, skin = ["#f3d9b8", "#dcae86", "#8f5b3a"], lip = "#a8483c", iris = "#3a2a1c", brow = "#5a3a22", down = false, look = 0, line = "" }) {
  const dark = skin[2];
  const eye = (k) => {
    const e = down
      ? path("M-12,-4 C-10,-7 -6,-7 -4,-4 C-6,-.6 -10,-.6 -12,-4Z", skin[1]) + st("M-12,-3.6 C-10,-.4 -6,-.4 -4,-3.6", dark, 1.1)
      : path("M-12.4,-3 C-10,-6.8 -6,-6.8 -3.8,-3 C-6,-.8 -10,-.8 -12.4,-3Z", "#f6efe2") + circ(-8 + look * k, -3.7, 2.1, iris) + st("M-12.6,-3 C-10,-7 -6,-7 -3.6,-3", dark, 1.1);
    return G(`scale(${k},1)`, e + st("M-13.4,-9.4 C-10.5,-12.6 -6.5,-12.4 -3.6,-10.4", brow, 1.3, `opacity=".8"`));
  };
  const head = "M-20,-8 C-21,-32 21,-32 20,-8 C20,8 12,24 0,28 C-12,24 -20,8 -20,-8Z";
  return G(`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`,
    `<defs>${shade(id, [skin[0], skin[0], skin[1], dark], 1, 0.25)}</defs>` +
    path(head, `url(#${id})`, line ? `stroke="${line}" stroke-width="1.6"` : "") +
    el(-10, 7, 5, 3.4, lip, `opacity=".16"`) + el(9, 7, 4.4, 3.2, lip, `opacity=".14"`) + eye(1) + eye(-1) +
    st("M2,-9 C3,-2 4.6,4 4.4,7.4 C2.4,10 -2,10 -3.4,8.2", dark, 1.1, `opacity=".65"`) +
    path("M-6.6,15.4 C-4,13 -1.4,13.1 0,14.1 C1.4,13.1 4,13 6.6,15.4 C4,16.2 -4,16.2 -6.6,15.4Z", lip) +
    path("M-6,15.8 C-3,16.5 3,16.5 6,15.8 C4,19.8 -4,19.8 -6,15.8Z", lip, `opacity=".7"`) + st("M-3.4,22 C-1,23 1,23 3.4,22", dark, 0.8, `opacity=".35"`));
}

/** Mano extendida hacia la derecha desde la muñeca (0,0), de unos 29×15 a escala 1. */
export const hand = (x, y, s, rot, fill, line, sy = s) =>
  G(`translate(${x},${y}) rotate(${rot}) scale(${s},${sy})`,
    path("M-2,-5 C3,-7 8,-8 12,-7 C15,-11 19,-12 20,-10 C20,-8 17,-6 16,-5 L27,-4.4 C29.4,-4 29.4,-1.6 27,-1.4 L28,-.8 C30,0 29.6,2.2 27.4,2.2 C28.4,3.4 27.6,5 25.6,4.8 C26,6.4 24.6,7.4 22.6,7 L12,7.4 C6,7.6 2,6.6 -2,5.6Z", fill) +
    st("M16,-1.6 L26.6,-1.4 M16,1.8 L26.8,2.2 M15.6,4.6 L24.8,4.8", line, 0.7, `opacity=".55"`));
