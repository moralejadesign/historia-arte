// Paleta de cada obra representativa: agrupa sus píxeles en OKLab y guarda hasta 6 colores con su proporción
// en lib/palettes.json. Uso: node scripts/palettes.mjs
import fs from "node:fs";
import sharp from "sharp"; // viene con Next

const HEROES = JSON.parse(fs.readFileSync(new URL("../lib/heroes.json", import.meta.url), "utf8"));
const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const gam = (c) => Math.round(255 * Math.min(1, Math.max(0, c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055)));
function toLab(r, g, b) {
  [r, g, b] = [lin(r), lin(g), lin(b)];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function toHex([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return "#" + [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]
    .map((c) => gam(c).toString(16).padStart(2, "0")).join("");
}
const d2 = (p, q) => (p[0] - q[0]) ** 2 + 4 * ((p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2); // el tono pesa más que la luz

function clusters(px, k) {
  const c = [px[px.length >> 1]];
  while (c.length < k) c.push(px.reduce((best, p) => { const d = Math.min(...c.map((q) => d2(p, q))); return d > best[0] ? [d, p] : best; }, [-1])[1]);
  let groups;
  for (let n = 0; n < 16; n++) {
    groups = c.map(() => [0, 0, 0, 0]);
    for (const p of px) {
      let j = 0, min = Infinity;
      c.forEach((q, i) => { const d = d2(p, q); if (d < min) [min, j] = [d, i]; });
      const g = groups[j]; g[0] += p[0]; g[1] += p[1]; g[2] += p[2]; g[3]++;
    }
    groups.forEach((g, i) => { if (g[3]) c[i] = [g[0] / g[3], g[1] / g[3], g[2] / g[3]]; });
  }
  return c.map((lab, i) => ({ lab, n: groups[i][3] })).filter((x) => x.n);
}

const out = {};
for (const [id, h] of Object.entries(HEROES)) {
  const { data } = await sharp(new URL(`../public${h.image}`, import.meta.url).pathname).resize(90, 90, { fit: "inside" }).removeAlpha().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
  const px = [];
  for (let i = 0; i < data.length; i += 3) px.push(toLab(data[i], data[i + 1], data[i + 2]));
  let cs = clusters(px, 9);
  for (;;) { // une los tonos casi iguales
    let pair = null, min = 0.006;
    for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) { const d = d2(cs[i].lab, cs[j].lab); if (d < min) [min, pair] = [d, [i, j]]; }
    if (!pair) break;
    const [a, b] = pair.map((i) => cs[i]), n = a.n + b.n;
    cs = [...cs.filter((x) => x !== a && x !== b), { n, lab: a.lab.map((v, i) => (v * a.n + b.lab[i] * b.n) / n) }];
  }
  cs = cs.filter((x) => x.n / px.length > 0.008).sort((a, b) => b.n - a.n).slice(0, 6);
  const total = cs.reduce((s, x) => s + x.n, 0);
  out[id] = cs.map((x) => ({ hex: toHex(x.lab), share: +(x.n / total).toFixed(3) }));
}
fs.writeFileSync(new URL("../lib/palettes.json", import.meta.url), "{\n" + Object.entries(out).map(([k, v]) => `  "${k}": ${JSON.stringify(v)}`).join(",\n") + "\n}\n");
