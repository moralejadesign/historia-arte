// Descarga las miniaturas de scripts/more-works.mjs en public/obras/mas y escribe lib/more-works.json.
// La versión grande se sirve desde Wikimedia Commons. Uso: node scripts/fetch-more-works.mjs [id1,id2…]
import fs from "node:fs";
import sharp from "sharp"; // viene con Next
import { MORE } from "./more-works.mjs";

const OUT = new URL("../lib/more-works.json", import.meta.url);
const DIR = new URL("../public/obras/mas/", import.meta.url);
const UA = { "User-Agent": "art-timeline-script/1.0" };
const THUMB = 500, LARGE = 1920; // anchos estándar de Commons
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const only = process.argv[2]?.split(",");
const plain = (html = "") => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#0?39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();

async function get(url) {
  for (let i = 0; i < 5; i++) {
    const res = await fetch(url, { headers: UA });
    if (res.ok) return res;
    if (res.status !== 429 && res.status < 500) throw new Error(`${res.status} ${url}`);
    await sleep(1000 * Math.min(20, Number(res.headers.get("retry-after")) || 4 * (i + 1)));
  }
  throw new Error(`Sin respuesta: ${url}`);
}
const chunks = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));

/** Archivo de Commons de cada elemento de Wikidata; `file` en la lista lo sustituye. */
async function files(works) {
  const out = Object.fromEntries(works.filter((w) => w.file).map((w) => [w.q, w.file]));
  for (const ids of chunks([...new Set(works.filter((w) => !w.file).map((w) => w.q))], 50)) {
    const q = new URLSearchParams({ action: "wbgetentities", format: "json", props: "claims", ids: ids.join("|") });
    const j = await (await get(`https://www.wikidata.org/w/api.php?${q}`)).json();
    for (const id of ids) {
      const c = j.entities[id]?.claims?.P18 ?? [];
      out[id] = (c.find((x) => x.rank === "preferred") ?? c[0])?.mainsnak.datavalue?.value;
    }
  }
  return out;
}
async function commons(names) {
  const info = {};
  for (const part of chunks([...new Set(names)], 25)) {
    const q = new URLSearchParams({
      action: "query", format: "json", formatversion: "2", prop: "imageinfo", iiurlwidth: String(LARGE),
      iiprop: "url|size|extmetadata", iiextmetadatafilter: "LicenseShortName|LicenseUrl|Artist", titles: part.map((f) => `File:${f}`).join("|"),
    });
    const j = await (await get(`https://commons.wikimedia.org/w/api.php?${q}`)).json();
    for (const p of j.query.pages) if (p.imageinfo) info[p.title.slice(5)] = p.imageinfo[0];
  }
  return info;
}

fs.mkdirSync(DIR, { recursive: true });
const result = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
const todo = Object.entries(MORE).filter(([id]) => !only || only.includes(id));
const all = todo.flatMap(([, l]) => l);
const byQ = await files(all);
const info = await commons(Object.values(byQ).filter(Boolean));

const made = {};
async function make(w) {
  const i = info[byQ[w.q]];
  if (!i) throw new Error("sin archivo en Commons");
  const license = i.extmetadata.LicenseShortName?.value ?? "";
  if (!/^(public domain|pd|cc0|no restrictions|cc[ -]by(-sa)?[ -]\d|attribution)/i.test(license)) throw new Error(`licencia no admitida: ${license}`);
  const large = i.thumburl.split("?")[0];
  const out = new URL(`${w.q}.webp`, DIR);
  if (!fs.existsSync(out)) {
    const small = i.width <= THUMB ? large
      : large.includes("/thumb/") ? large.replace(/\/\d+px-/, `/${THUMB}px-`)
      : large.replace("/commons/", "/commons/thumb/") + `/${THUMB}px-${large.split("/").pop()}`; // más estrecha que LARGE: Commons da el original
    const buf = Buffer.from(await (await get(small)).arrayBuffer());
    await sharp(buf).rotate().resize(480, 640, { fit: "inside", withoutEnlargement: true }).webp({ quality: 74 }).toFile(out.pathname);
    await sleep(500);
  }
  const by = /^(cc[ -]by|attribution)/i.test(license);
  made[w.q] = {
    title: w.title, artist: w.artist, date: w.date, museum: w.museum, url: i.descriptionurl, thumb: `/obras/mas/${w.q}.webp`, image: large,
    ...(by ? { photo: `Foto: ${plain(i.extmetadata.Artist?.value).replace(/\s(This|Please)\b.*/, "") || "Wikimedia Commons"}, ${license}`, license: i.extmetadata.LicenseUrl?.value } : {}),
  };
}
// De una en una y con pausa: Commons corta las descargas en paralelo
for (const w of all) {
  try { await make(w); } catch (e) { console.warn(`! ${w.q} ${w.title}: ${e.message}`); }
}
for (const [id, l] of todo) result[id] = l.map((w) => made[w.q]).filter(Boolean);
fs.writeFileSync(OUT, JSON.stringify(Object.fromEntries(Object.keys(MORE).filter((k) => result[k]).map((k) => [k, result[k]])), null, 2) + "\n");
console.log(`→ lib/more-works.json: ${Object.values(result).flat().length} obras`);
