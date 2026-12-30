// Caras en píxeles de 1 bit (30×30, fondo transparente) para las fichas de artistas: public/artistas/{artista}.png.
// Cada cara se compone con los rasgos descritos en faces.txt. Uso: node scripts/faces/draw.mjs [artista…]
import fs from "node:fs";
import sharp from "sharp"; // viene con Next

const N = 30, C = 14.5;
const at = (p) => new URL(p, import.meta.url);
const only = process.argv.slice(2);

/** Medio ancho de la cara por fila, de la 4 a la 26. */
const FACE = {
  oval: [5, 7, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 8, 8, 8, 7, 6, 5, 4, 3],
  round: [6, 8, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 9, 9, 8, 8, 7, 6, 4],
  square: [6, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 8, 8, 7, 6, 5],
  long: [5, 6, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 7, 7, 6, 5, 4, 3],
  point: [5, 7, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 8, 8, 7, 7, 6, 5, 4, 3, 2],
};

const noise = (x, y) => { const v = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return v - Math.floor(v); };

export function draw(spec) {
  const o = Object.fromEntries(spec.split(/\s+/).map((t) => { const [k, v = "1"] = t.split(":"); return [k, v]; }));
  const face = FACE[o.f ?? "oval"], half = (y) => face[Math.max(0, Math.min(22, y - 4))];
  const P = new Uint8Array(N * N), get = (x, y) => (x >= 0 && y >= 0 && x < N && y < N ? P[y * N + x] : 0);
  const set = (x, y, v = 1) => { if (x >= 0 && y >= 0 && x < N && y < N) P[y * N + x] = v; };
  const row = (y, a, b, v = 1) => { for (let x = a; x <= b; x++) set(x, y, v); };
  const pair = (x, y, v = 1) => { set(x, y, v); set(29 - x, y, v); };
  const each = (fn) => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) fn(x, y, Math.abs(x - C), x - C); };
  const inFace = (x, y) => y >= 4 && y <= 26 && Math.abs(x - C) < half(y);
  const mask = (test) => { const m = new Uint8Array(N * N); each((x, y, d, s) => { if (test(x, y, d, s)) m[y * N + x] = 1; }); return m; };
  const has = (m, x, y) => x >= 0 && y >= 0 && x < N && y < N && m[y * N + x];
  const edge = (m, x, y) => has(m, x, y) && !(has(m, x - 1, y) && has(m, x + 1, y) && has(m, x, y - 1) && has(m, x, y + 1));
  /** Pinta una zona: maciza, o solo contorno y mechones si el pelo es claro. */
  const paint = (m, light) => each((x, y) => { if (has(m, x, y)) set(x, y, !light || edge(m, x, y) || (x % 4 === 1 && (y + x * 3) % 7 < 4) ? 1 : 0); });

  // Contorno y orejas
  const F = mask((x, y) => inFace(x, y));
  each((x, y) => { if (edge(F, x, y)) set(x, y); });
  const [style, vol, side, end, line] = (o.h ?? "none").split("/").map((v, i) => (i ? Number(v) : v));
  if (style === "none" || style === "bald" || (end <= 16 && side < 2)) { const e = 15 - half(14); for (const y of [13, 14, 15, 16]) pair(e - 1, y); pair(e, 14, 0); pair(e, 15, 0); }

  // Barba
  if (o.b) {
    const kinds = o.b.split(","), long = kinds.includes("long");
    const B = mask((x, y, d) => {
      if (kinds.includes("goatee")) return (d < 3 && y >= 24 && y <= 26) || (d < 2 && y === 27) || (d < 1 && y === 28);
      if (kinds.includes("tip")) return d < 2 && y >= 24 && y <= 28;
      const w = y <= 26 ? half(y) + (long && y > 20 ? Math.min(y - 20, 9 - half(y) > 0 ? 9 - half(y) : 0) : 0) : long ? [8, 7, 5][y - 27] : 0;
      return d < w && y >= 15 && (d > w - 2.6 && y < 20 ? d > half(y) - (y < 17 ? 2 : 3) : y >= 20);
    });
    const light = kinds.includes("light"), soft = kinds.includes("soft");
    if (soft) each((x, y) => { if (has(B, x, y)) set(x, y, edge(B, x, y) && !inFace(x, y - 1) ? 1 : edge(F, x, y) || (x + y) % 2); });
    else paint(B, light);
    if (!kinds.includes("goatee") && !kinds.includes("tip")) { row(21, 12, 17, 0); row(22, 11, 18, 0); row(23, 12, 17, 0); }
  }

  // Pelo
  if (style !== "none" && o.h) {
    const top = 4 - vol, W = half(12) + side;
    const outer = (d, y) => (y < top ? false : d < (y < 12 ? W * (1 - ((12 - y) / (12.6 - top)) ** 2.6) ** (1 / 2.6) : W - (side > 1 && y > end - 2 ? y - end + 2 : 0)));
    const hairline = (d, s) => ({
      flat: line, round: line + Math.floor((d / 8) ** 2 * 3), M: d > 6.5 ? 11 : d > 2.6 ? line - 2 - (d > 4 ? 1 : 0) : line, peak: d < 1.6 ? line + 1 : line - 1 + Math.floor(d / 4),
      partL: s < -4 ? line - 1 : line - 2 + Math.floor((s + 4) * 0.33), partR: s > 4 ? line - 1 : line - 2 + Math.floor((4 - s) * 0.33),
      center: line - 2 + Math.floor(d * 0.6), fringe: line + (Math.round(s + 20) % 3 === 0 ? 1 : 0), sweepL: line - 2 + Math.floor((s + 9) * 0.3), sweepR: line - 2 + Math.floor((9 - s) * 0.3),
    })[style];
    const thick = Number(o.t ?? (side > 1 ? 2 : 1.4));
    let H = mask((x, y, d, s) => {
      if (y > end || !outer(d, y)) return false;
      if (style === "bald") return y >= line && d > half(y) - (y > 11 ? 1.6 : 1);
      return y < hairline(d, s) || d > half(y) - thick;
    });
    if (o.curly) H = H.map((v, i) => { const x = i % N, y = (i / N) | 0; return v && !(edge(H, x, y) && !(x > 6 && x < 23 && y > 6) && noise(x + 40, y) < 0.34); });
    paint(H, o.light);
    if (o.curly && !o.light) each((x, y) => { if (has(H, x, y) && !edge(H, x, y) && noise(x, y) < 0.09) set(x, y, 0); });
    if (!o.light && !o.curly && vol && style !== "bald") {
      if (style === "center") for (let y = top + 1; y < line - 1; y++) row(y, 14, 15, 0);
      else if (/L$/.test(style)) { row(top + 2, 11, 13, 0); row(top + 3, 14, 15, 0); }
      else if (/R$/.test(style)) { row(top + 2, 16, 18, 0); row(top + 3, 14, 15, 0); }
      else { row(top + 2, 15, 17, 0); row(top + 3, 18, 19, 0); }
    }
  }
  if (o.bun) { each((x, y) => { if ((x - C) ** 2 / 16 + (y - 1.6) ** 2 / 5 < 1) set(x, y); }); row(4, 11, 18, 0); }
  if (o.locks) for (const s0 of [-8, -5.5, -3, 0, 3, 5.5, 8]) for (let y = Math.abs(s0) > 6 ? 4 : Math.abs(s0) > 4 ? 1 : 0; y < 8; y++) { const x = Math.round(C + s0 * (1 + (8 - y) * 0.06)); set(x, y); if (Math.abs(s0) < 6) set(x + 1, y); }

  // Cejas, ojos, nariz, boca
  const g = o.g, by = g ? 10 : 12;
  const brow = g && style !== "none" && style !== "bald" ? "none" : o.br ?? "flat"; // bajo el pelo, la montura ya hace de ceja
  if (brow === "flat") { row(by, 9, 12); row(by, 17, 20); }
  if (brow === "thick") for (const y of [by - 1, by]) { row(y, 9, 12); row(y, 17, 20); }
  if (brow === "thin") { row(by, 9, 11); row(by, 18, 20); }
  if (brow === "arch") { row(by - 1, 10, 12); row(by - 1, 17, 19); pair(9, by); }
  if (brow === "angry") { pair(9, by - 1); pair(10, by - 1); pair(11, by); pair(12, by); }
  if (brow === "sad") { pair(9, by); pair(10, by); pair(11, by - 1); pair(12, by - 1); }
  const eye = o.e ?? "dot";
  if (eye === "dot") { pair(10, 14); pair(11, 14); }
  if (eye === "big") { pair(10, 14); pair(11, 14); pair(10, 15); pair(11, 15); }
  if (eye === "lid") { pair(9, 13); pair(10, 13); pair(11, 13); pair(12, 13); pair(11, 14); }
  if (eye === "shut") { pair(9, 14); pair(10, 15); pair(11, 15); pair(12, 14); }
  if (eye === "gap") { pair(9, 14); pair(11, 14); }
  if (o.bags) { pair(10, 16); pair(11, 16); }
  const nose = o.n ?? "std";
  if (nose === "std") { pair(13, 17); row(18, 14, 15); }
  if (nose === "small") row(18, 14, 15);
  if (nose === "big") { pair(12, 17); row(18, 13, 16); }
  if (nose === "long") { set(16, 14); set(16, 15); set(16, 16); set(17, 17); row(18, 14, 16); set(13, 17); }
  if (o.w) { pair(9, 18); pair(8, 19); }
  const m = o.m;
  if (m === "thin") row(20, 12, 17);
  if (m === "thick") { row(20, 11, 18); row(21, 11, 18); row(20, 14, 15, 1); }
  if (m === "walrus") { row(20, 11, 18); row(21, 10, 19); row(22, 10, 11); row(22, 18, 19); }
  if (m === "handle") { row(19, 13, 16); row(20, 11, 18); pair(10, 19); pair(9, 18); }
  if (m === "dali") { row(19, 14, 15); row(20, 12, 17); pair(11, 20); pair(10, 19); pair(9, 18); pair(9, 17); pair(9, 16); }
  if (m === "down") { row(20, 12, 17); pair(11, 21); pair(11, 22); }
  if (m === "brush") { row(20, 13, 16); row(21, 13, 16); }
  if (m === "thick" || m === "handle" || m === "brush") row(22, 11, 18, 0);
  const low = m === "thick" || m === "handle" || m === "brush" || m === "dali" ? 1 : 0; // el bigote empuja la boca
  const mouth = o.o ?? "line";
  if (mouth === "line" && !(o.b && !/goatee|tip/.test(o.b))) row(22 + low, 13, 16);
  if (mouth === "wide") row(22, 12, 17);
  if (mouth === "smile") { row(23, 13, 16); pair(12, 22); }
  if (mouth === "sad") { row(22, 13, 16); pair(12, 23); }
  if (mouth === "lips") { row(22, 12, 17); row(23, 13, 16); }
  if (o.b && !/goatee|tip/.test(o.b)) { row(22, 11, 18, 0); row(23, 12, 17, 0); row(22 + low, 13, 16); }
  if (mouth === "smirk") { row(22, 12, 16); set(17, 21); }
  if (o.cig) { row(21, 17, 25, 0); row(23, 17, 25, 0); row(22, 16, 25); set(26, 19); set(27, 17); set(26, 15); }
  if (o.chin) row(24, 14, 15);

  // Gafas
  const ring = (x0, y0, x1, y1, cut) => { row(y0, x0 + cut, x1 - cut); row(y1, x0 + cut, x1 - cut); for (let y = y0 + cut; y <= y1 - cut; y++) { set(x0, y); set(x1, y); } };
  if (g === "round") { ring(8, 12, 13, 16, 1); ring(16, 12, 21, 16, 1); row(13, 14, 15); }
  if (g === "rect") { ring(8, 12, 13, 16, 0); ring(16, 12, 21, 16, 0); row(13, 14, 15); }
  if (g === "small") { pair(10, 14, 0); ring(9, 12, 12, 16, 1); ring(17, 12, 20, 16, 1); row(13, 13, 16); }
  if (g === "dark") { for (let y = 12; y <= 16; y++) { const c = y === 12 || y === 16 ? 1 : 0; row(y, 8 + c, 13 - c); row(y, 16 + c, 21 - c); } row(13, 14, 15); }
  if (g === "mono") { ring(8, 12, 13, 16, 1); set(8, 17); set(8, 18); set(7, 19); }
  if (g && g !== "mono") pair(7, 13);

  // Sombreros: macizos y separados del pelo por una línea oscura
  if (o.hat) {
    const el = (cx, cy, rx, ry) => (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1;
    const T = {
      bowler: (x, y, d) => (y >= 1 && y <= 6 && d < [5, 7, 8, 8, 8, 8][y - 1]) || (y === 8 && d < 12) || (y === 7 && d < 13),
      wide: (x, y, d) => (y >= 0 && y <= 5 && d < [6, 7, 7, 8, 8, 8][y]) || ((y === 7 || y === 8) && d < 14.6),
      beretL: el(11.5, 5, 11.6, 4.6), beretR: el(17.5, 5, 11.6, 4.6),
      cap: (x, y) => el(15.5, 4, 11.6, 3.9)(x, y) || (y >= 9 && y <= 10 && x > 1 + (y - 9) * 2 && x < 22 - (y - 9) * 3),
      army: (x, y, d) => (y >= 1 && y <= 4 && d < [9, 12, 12, 11][y - 1]) || (y >= 6 && y <= 8 && d < 9) || (y === 9 && d < 10),
      turban: (x, y) => el(15, 5, 12.5, 6.2)(x, y),
      skull: (x, y, d) => y >= 2 && y <= 8 && d < [6, 8, 9, 9, 10, 10, 10][y - 2],
      hood: (x, y, d) => y >= 1 && d < (y < 11 ? 13 * (1 - ((11 - y) / 10.8) ** 2.4) ** (1 / 2.4) : 13) && !(inFace(x, y) && y > 6),
    }[o.hat];
    const H = mask(T);
    each((x, y) => { if (!has(H, x, y) && (has(H, x, y - 1) || has(H, x - 1, y) || has(H, x + 1, y)) && y < 12) set(x, y, 0); });
    paint(H, false);
    if (o.hat === "hood") each((x, y) => { if (has(H, x, y) && !edge(H, x, y)) set(x, y, 0); });
    if (o.hat === "bowler") row(6, 7, 22, 0), pair(6, 6);
    if (o.hat === "turban") each((x, y) => { if (has(H, x, y) && !edge(H, x, y) && Math.abs(((x + (y * y) / 4) % 7) - 3) < 0.6) set(x, y, 0); });
    if (o.hat === "army") row(7, 8, 21, 0);
    if (o.hat === "skull") row(6, 6, 23, 0);
  }
  // Retoques: +x,y;x,y y -x,y;x,y
  for (const [k, v] of [["+", 1], ["-", 0]]) if (o[k]) for (const p of o[k].split(";")) { const [x, y] = p.split(",").map(Number); set(x, y, v); }
  const dy = Number(o.dy ?? 0);
  return dy ? P.map((_, i) => get(i % N, ((i / N) | 0) - dy)) : P;
}

if (process.argv[1] === at("draw.mjs").pathname) {
  const specs = fs.readFileSync(at("faces.txt"), "utf8").split("\n").filter((l) => l && !l.startsWith("#")).map((l) => l.split(/ \| /));
  const DEST = at("../../public/artistas/");
  await Promise.all(specs.filter(([id]) => !only.length || only.includes(id)).map(([id, spec]) =>
    // Lo claro usa el --fg del sitio; lo oscuro queda transparente
    sharp(Buffer.from([...draw(spec)].flatMap((v) => [0xf2, 0xf2, 0xef, v ? 255 : 0])), { raw: { width: N, height: N, channels: 4 } })
      .png({ compressionLevel: 9 }).toFile(new URL(`${id}.png`, DEST).pathname)));
  console.log(specs.length, "caras descritas");
}
