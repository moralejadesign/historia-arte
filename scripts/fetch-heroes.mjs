// Descarga las obras de scripts/heroes.mjs, guarda en public/obras una versión recortada (tarjeta) y otra completa (panel)
// y escribe lib/heroes.json con los créditos. Uso: node scripts/fetch-heroes.mjs [id1,id2…] [--recortar]
// --recortar rehace solo los recortes a partir de la versión completa, sin descargar nada.
import fs from "node:fs";
import sharp from "sharp"; // viene con Next
import { HEROES } from "./heroes.mjs";

const OUT = new URL("../lib/heroes.json", import.meta.url);
const DIR = new URL("../public/obras/", import.meta.url);
const WORKS = JSON.parse(fs.readFileSync(new URL("../lib/works.json", import.meta.url), "utf8"));
const UA = { "User-Agent": "art-timeline-script/1.0" };
const CARD = { w: 720, h: 480 }, FULL = 1400;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const args = process.argv.slice(2);
const cropOnly = args.includes("--recortar");
const only = args.find((a) => !a.startsWith("--"))?.split(",");

async function get(url) {
  for (let i = 0; i < 4; i++) {
    const res = await fetch(url, { headers: UA });
    if (res.ok) return res;
    if (res.status !== 429 && res.status < 500) throw new Error(`${res.status} ${url}`);
    await sleep(1000 * Math.min(20, Number(res.headers.get("retry-after")) || 4 * (i + 1)));
  }
  throw new Error(`Sin respuesta: ${url}`);
}

/** Licencia, autoría de la foto y miniatura de cada archivo, en lotes para no saturar la API. */
async function commons(files) {
  const info = {};
  for (let i = 0; i < files.length; i += 25) {
    const q = new URLSearchParams({
      action: "query", format: "json", formatversion: "2", prop: "imageinfo", iiurlwidth: "1920",
      iiprop: "url|size|extmetadata", iiextmetadatafilter: "LicenseShortName|LicenseUrl|Artist",
      titles: files.slice(i, i + 25).map((f) => `File:${f}`).join("|"),
    });
    const j = await (await get(`https://commons.wikimedia.org/w/api.php?${q}`)).json();
    for (const p of j.query.pages) if (p.imageinfo) info[p.title.slice(5)] = p.imageinfo[0];
  }
  return info;
}
const plain = (html = "") => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

async function crop(id, { c: [cx, cy], z, whole }) {
  const src = sharp(fs.readFileSync(new URL(`${id}.webp`, DIR)));
  const { width: W, height: H } = await src.metadata();
  if (whole) {
    const side = Math.round((H * 1.5 - W) / 2);
    const wide = await src.extend({ left: side, right: side, extendWith: "copy" }).toBuffer();
    await sharp(wide).resize(CARD.w, CARD.h).webp({ quality: 78 }).toFile(new URL(`${id}-tarjeta.webp`, DIR).pathname);
    return;
  }
  const w = Math.round(Math.min(W, H * 1.5) / z), h = Math.round(w / 1.5);
  const at = (c, size, max) => Math.round(Math.min(Math.max(c * max - size / 2, 0), max - size));
  await src.extract({ left: at(cx, w, W), top: at(cy, h, H), width: w, height: Math.min(h, H) })
    .resize(CARD.w, CARD.h).webp({ quality: 78 }).toFile(new URL(`${id}-tarjeta.webp`, DIR).pathname);
}

fs.mkdirSync(DIR, { recursive: true });
const result = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
const todo = Object.entries(HEROES).filter(([id]) => !only || only.includes(id));
if (cropOnly) {
  await Promise.all(todo.map(([id, x]) => crop(id, x)));
} else {
  const info = await commons(todo.filter(([, x]) => !x.met).map(([, x]) => x.f));
  for (const [id, x] of todo) {
    try {
      const i = x.met ? null : info[x.f];
      if (!x.met && !i) throw new Error("no está en Commons");
      const met = x.met && WORKS[x.met][0];
      const license = met ? "CC0" : i.extmetadata.LicenseShortName?.value ?? "";
      if (!/^(public domain|cc0|cc by(-sa)? \d)/i.test(license)) throw new Error(`licencia no admitida: ${license}`);
      const buf = Buffer.from(await (await get(met ? met.image : i.thumburl)).arrayBuffer());
      const full = await sharp(buf).rotate().resize(FULL, FULL, { fit: "inside", withoutEnlargement: true })
        .webp({ quality: 80 }).toFile(new URL(`${id}.webp`, DIR).pathname);
      await crop(id, x);
      result[id] = {
        title: x.title, artist: x.artist, date: x.date, museum: x.museum,
        url: met ? met.url : i.descriptionurl, image: `/obras/${id}.webp`, thumb: `/obras/${id}-tarjeta.webp`,
        w: full.width, h: full.height,
        // Las licencias CC BY obligan a citar a quien hizo la foto
        ...(x.photo ? { photo: x.photo, license: x.license } : /^cc by/i.test(license) ? { photo: `Foto: ${plain(i.extmetadata.Artist?.value)}, ${license}`, license: i.extmetadata.LicenseUrl?.value }
          : {}),
      };
      console.log(id.padEnd(20), `${full.width}x${full.height}`, `${Math.round(full.size / 1024)} KB`, result[id].photo ?? license);
    } catch (e) {
      console.warn(`! ${id}: ${e.message}`);
    }
    await sleep(250);
  }
  fs.writeFileSync(OUT, JSON.stringify(Object.fromEntries(Object.keys(HEROES).filter((k) => result[k]).map((k) => [k, result[k]])), null, 2) + "\n");
}
