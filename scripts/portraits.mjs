// Busca en Wikidata las fechas y el retrato de cada artista de lib/artists.ts, guarda los originales en .cache/retratos
// y sus créditos en lib/portraits.json. Solo se usan imágenes de dominio público o con licencia abierta.
// Sirven de referencia para describir los rasgos en scripts/faces/faces.txt, con los que faces/draw.mjs dibuja las caras del sitio.
// Uso: node scripts/portraits.mjs [--fechas | --lista] · --fechas solo compara los años; --lista muestra los archivos que faltan por descargar.
import fs from "node:fs";
import sharp from "sharp"; // viene con Next

const UA = { "User-Agent": "art-timeline-script/1.0" };
const OUT = new URL("../lib/portraits.json", import.meta.url);
const DIR = new URL("../.cache/retratos/", import.meta.url);
const onlyDates = process.argv.includes("--fechas");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Títulos en Wikipedia en español cuando no coinciden con el nombre de la ficha
const TITLES = {
  tutmose: "Tutmose (escultor)", "ustad-ahmad-lahauri": "Ustad Ahmad Lahauri", "maestro-de-taull": "Maestro de Tahull", "hermanos-limbourg": "Hermanos Limbourg",
  "el-bosco": "El Bosco", "jose-de-ribera": "José de Ribera", exequias: "Exekias", rafael: "Rafael Sanzio", "j-m-w-turner": "Joseph Mallord William Turner",
  "vasili-kandinsky": "Vasili Kandinski", "maestro-mateo": "Maestro Mateo", "richard-hamilton": "Richard Hamilton (artista)", 
  "beatriz-gonzalez": "Beatriz González (artista)", "marisol-escobar": "Marisol Escobar", "pintor-del-dipylon": "Maestro del Dípilon", "liubov-popova": "Liubov Popova",
};
// Elementos de Wikidata de quienes no tienen artículo con ese título en español
const ITEMS = {
  "david-bomberg": "Q734355", "richard-long": "Q368645", "os-gemeos": "Q6159029", "holly-herndon": "Q16203447", "sougwen-chung": "Q28871477",
};
// Sin retrato fiable: no se conserva ninguno o la imagen disponible es inventada
const NO_PORTRAIT = new Set((process.env.SIN_RETRATO ?? "fidias,policleto,praxiteles,miron,agesandro,exequias,tutmose,ustad-ahmad-lahauri,maestro-de-taull,hermanos-limbourg,maestro-mateo,andrei-rubliov,imhotep,pintor-del-dipylon,lisipo,vitruvio,apolodoro-de-damasco,sinan,banksy,anni-albers,os-gemeos,christo-y-jeanne-claude,george-maciunas,leonora-carrington,david-alfaro-siqueiros,david-bomberg").split(","));

const src = fs.readFileSync(new URL("../lib/artists.ts", import.meta.url), "utf8");
const artists = src.split("const TEXT = `")[1].split("`;")[0].trim().split(/\n\n+/).map((b) => {
  const [slug, name, dates] = b.split("\n")[0].split(" | ");
  return { slug, name, dates, title: TITLES[slug] ?? name };
});

async function get(url) {
  for (let i = 0; i < 6; i++) {
    const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(30000) });
    if (res.ok) return res;
    if (res.status !== 429 && res.status < 500) throw new Error(`${res.status} ${url}`);
    await sleep(1000 * Math.min(30, Number(res.headers.get("retry-after")) || 5 * (i + 1)));
  }
  throw new Error(`Sin respuesta: ${url}`);
}
const api = async (host, params) => (await get(`https://${host}/w/api.php?${new URLSearchParams({ format: "json", formatversion: "2", ...params })}`)).json();
const chunk = (xs, n) => xs.length ? [xs.slice(0, n), ...chunk(xs.slice(n), n)] : [];
const plain = (html = "") => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

// Título → elemento de Wikidata
for (const part of chunk(artists, 40)) {
  const { query } = await api("es.wikipedia.org", { action: "query", prop: "pageprops", ppprop: "wikibase_item", redirects: "1", titles: part.map((a) => a.title).join("|") });
  const hop = Object.fromEntries([...(query.normalized ?? []), ...(query.redirects ?? [])].map((r) => [r.from, r.to]));
  const qid = Object.fromEntries(query.pages.map((p) => [p.title, p.pageprops?.wikibase_item]));
  for (const a of part) { let t = a.title; while (hop[t]) t = hop[t]; a.qid = ITEMS[a.slug] ?? qid[t]; }
}
const year = (c) => { const t = c?.mainsnak?.datavalue?.value; return t ? Number(t.time.slice(0, 5)) : null; };
for (const part of chunk(artists.filter((a) => a.qid), 40)) {
  const { entities } = await api("www.wikidata.org", { action: "wbgetentities", props: "claims|descriptions", languages: "es|en", ids: part.map((a) => a.qid).join("|") });
  for (const a of part) {
    const e = entities[a.qid], cl = e.claims;
    const best = (p) => (cl[p] ?? []).filter((c) => c.rank !== "deprecated").sort((x, y) => (y.rank === "preferred") - (x.rank === "preferred"));
    a.born = best("P569").map(year); a.died = best("P570").map(year);
    a.file = best("P18")[0]?.mainsnak?.datavalue?.value;
    a.what = (e.descriptions.es ?? e.descriptions.en)?.value;
  }
}
for (const a of artists) {
  const [b, d] = [...a.dates.matchAll(/\d{3,4}/g)].map((x) => Number(x[0]));
  const ok = a.born?.includes(b) && (a.dates.startsWith("n. ") ? !a.died?.length : a.died?.includes(d));
  if (!ok) console.log("REVISAR", a.slug, "|", a.dates, "| Wikidata", a.born?.join("/"), "–", a.died?.join("/"), "|", a.qid, a.what);
}
if (onlyDates) process.exit();

fs.mkdirSync(DIR, { recursive: true });
const out = JSON.parse(fs.readFileSync(OUT, "utf8"));
const want = artists.filter((a) => a.file && !NO_PORTRAIT.has(a.slug));
if (process.argv.includes("--lista")) { for (const a of want) if (!out[a.slug]) console.log(a.slug, "|", a.file); process.exit(); }
const info = {};
for (const part of chunk(want, 25)) {
  const { query } = await api("commons.wikimedia.org", { action: "query", prop: "imageinfo", iiprop: "url|size|extmetadata", iiurlwidth: "1280", iiextmetadatafilter: "LicenseShortName|LicenseUrl|Artist", titles: part.map((a) => `File:${a.file}`).join("|") });
  for (const p of query.pages) if (p.imageinfo) info[p.title.slice(5)] = p.imageinfo[0];
}
for (const a of want) {
  const file = new URL(`${a.slug}.webp`, DIR);
  if (out[a.slug] && fs.existsSync(file)) continue;
  const i = info[a.file.replaceAll("_", " ")], lic = i?.extmetadata.LicenseShortName?.value ?? "";
  if (!i || !/public domain|^pd|cc0|no restrictions|^cc by/i.test(lic)) { console.log("SIN LICENCIA", a.slug, lic); continue; }
  try {
    // Si el original mide menos de 1280 px, se pide la miniatura estándar más ancha: Commons limita mucho las descargas de originales
    const url = i.thumburl.split("?")[0], w = [960, 500, 330].find((n) => n < i.width);
    const small = !url.includes("/thumb/") && w ? url.replace("/commons/", "/commons/thumb/") + `/${w}px-${url.split("/").pop()}` : url;
    const buf = Buffer.from(await (await get(small)).arrayBuffer());
    await sharp(buf).resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 80 }).toFile(file.pathname);
    out[a.slug] = { src: `/artistas/${a.slug}.png` };
    if (/^cc by/i.test(lic)) Object.assign(out[a.slug], { photo: `Basado en: ${plain(i.extmetadata.Artist?.value).slice(0, 60)}, ${lic}`, license: i.extmetadata.LicenseUrl?.value });
    fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + "\n");
    console.log("ok", a.slug, lic, "|", a.file);
  } catch (e) { console.log("FALLO", a.slug, e.message); }
  await sleep(1500);
}
console.log("FIN", Object.keys(out).length);
