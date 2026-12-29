// Versión ASCII de cada tarjeta para el lienzo: public/obras/{id}-ascii.webp.
// Cada celda de la obra pasa a ser un carácter de píxeles: su densidad da la luz y su color es el de la pintura.
// Uso: node scripts/ascii.mjs [columnas]
import fs from "node:fs";
import sharp from "sharp"; // viene con Next
import { registerHooks } from "node:module";
// Los módulos del sitio se importan entre sí sin extensión: aquí se les añade
registerHooks({ resolve: (s, c, next) => next(s.startsWith(".") && !/\.\w+$/.test(s) ? `${s}.ts` : s, c) });
const { artSVG } = await import("../lib/art.js"), { LAYOUT } = await import("../lib/timeline.ts");

const HEROES = JSON.parse(fs.readFileSync(new URL("../lib/heroes.json", import.meta.url), "utf8"));
const COLS = Number(process.argv[2]) || 51, ROWS = Math.round(COLS / 1.5);
const CELL = 6, SCALE = 3; // glifos de 5×5 con un píxel de separación; se amplían para que el navegador no los emborrone
// De menos a más tinta: · : - + o x % # * @
const GLYPHS = [
  "..... ..... ..#.. ..... .....", "..... ..#.. ..... ..#.. .....", "..... ..... .###. ..... .....", "..... ..#.. .###. ..#.. .....",
  "#...# .#.#. ..#.. .#.#. #...#", "..... .###. .#.#. .###. .....", "#.#.# .###. ##### .###. #.#.#", "##..# ##.#. ..#.. .#.## #..##",
  ".#.#. ##### .#.#. ##### .#.#.", ".###. #.### #.### #.... .####",
].map((g) => g.replaceAll(" ", "")).sort((a, b) => a.split("#").length - b.split("#").length);
const W = COLS * CELL, H = ROWS * CELL;

// Las corrientes sin obra libre parten de su ilustración
const file = (p) => new URL(`../public${p}`, import.meta.url).pathname;
const drawn = LAYOUT.nodes.filter((m) => !HEROES[m.id]).map((m) => [m.id, Buffer.from(artSVG(m, "c"))]);
await Promise.all([...Object.entries(HEROES).map(([id, h]) => [id, file(h.thumb)]), ...drawn].map(async ([id, src]) => {
  const px = await sharp(src).resize(COLS, ROWS, { fit: "cover" }).removeAlpha().toColourspace("srgb").sharpen().raw().toBuffer();
  const luma = Array.from({ length: COLS * ROWS }, (_, i) => 0.3 * px[i * 3] + 0.59 * px[i * 3 + 1] + 0.11 * px[i * 3 + 2]);
  const sorted = [...luma].sort((a, b) => a - b), p2 = sorted[Math.floor(sorted.length * 0.02)], p98 = sorted[Math.floor(sorted.length * 0.98)];
  // Las obras de poco contraste no se estiran del todo: si no, cada matiz salta a otro carácter y la imagen se pierde
  const range = Math.max(p98 - p2, 170), lo = (p2 + p98 - range) / 2, hi = lo + range;
  const out = Buffer.alloc(W * H * 3);
  luma.forEach((l, i) => {
    const t = Math.min(1, Math.max(0, (l - lo) / (hi - lo || 1)));
    const glyph = GLYPHS[Math.min(GLYPHS.length - 1, Math.floor(t * GLYPHS.length))];
    const rgb = [px[i * 3], px[i * 3 + 1], px[i * 3 + 2]].map((c) => Math.min(255, Math.max(0, l + (c - l) * 1.35)));
    // El carácter lleva el color avivado; el fondo de la celda, el mismo color apagado, para que la obra se siga reconociendo
    const gain = Math.min(1.7, 255 / Math.max(...rgb, 1)), ink = rgb.map((c) => Math.min(255, c * gain + 14)), paper = rgb.map((c) => c * 0.42);
    const cx = (i % COLS) * CELL, cy = Math.floor(i / COLS) * CELL;
    for (let y = 0; y < CELL; y++) for (let x = 0; x < CELL; x++) out.set(x < 5 && y < 5 && glyph[y * 5 + x] === "#" ? ink : paper, ((cy + y) * W + cx + x) * 3);
  });
  await sharp(out, { raw: { width: W, height: H, channels: 3 } }).resize(W * SCALE, H * SCALE, { kernel: "nearest" }).webp({ lossless: true, effort: 6 }).toFile(file(`/obras/${id}-ascii.webp`));
}));
