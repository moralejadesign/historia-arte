// Resuelve las obras de scripts/works-queries.mjs contra las APIs abiertas del Met y del Art Institute of Chicago
// y escribe lib/works.json. Solo guarda obras marcadas como dominio público y con imagen.
// Uso: node scripts/fetch-works.mjs [id1,id2…]   (sin argumentos, todas las corrientes)
import fs from "node:fs";
import { QUERIES } from "./works-queries.mjs";

const OUT = new URL("../lib/works.json", import.meta.url);
const UA = "historia-arte (educational project)";
const MAX_PER_MOVEMENT = 4;
const norm = (s = "") => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function json(url, headers = {}) {
  for (let i = 0; i < 3; i++) {
    const res = await fetch(url, { headers: { "User-Agent": UA, ...headers } });
    if (res.ok) return res.json();
    await sleep(800 * (i + 1));
  }
  return null;
}

function matches(fields, want) {
  if (want.t && !norm(fields.title).includes(norm(want.t))) return false;
  if (want.a && !norm(fields.artist).includes(norm(want.a))) return false;
  if (want.c && !norm(fields.context).includes(norm(want.c))) return false;
  return true;
}

async function fromMet(q, want, seen) {
  const s = await json(`https://collectionapi.metmuseum.org/public/collection/v1.1/search?hasImages=true&limit=30&q=${encodeURIComponent(q)}`);
  for (const id of s?.objectIDs ?? []) {
    const o = await json(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`);
    await sleep(60);
    if (!o || !o.isPublicDomain || !o.primaryImageSmall) continue;
    const f = { title: o.title, artist: o.artistDisplayName, context: [o.culture, o.department, o.period, o.dynasty, o.title, o.objectName].join(" ") };
    if (!matches(f, want) || seen.has(o.objectURL)) continue;
    return {
      title: o.title,
      artist: o.artistDisplayName || o.culture || "",
      date: o.objectDate,
      museum: "The Met",
      url: o.objectURL,
      thumb: o.primaryImageSmall,
      image: o.primaryImage || o.primaryImageSmall,
    };
  }
  return null;
}

async function fromAic(q, want, seen) {
  const fields = "id,title,artist_display,artist_title,date_display,image_id,is_public_domain,place_of_origin,department_title";
  const s = await json(`https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(q)}&limit=25&fields=${fields}`, { "AIC-User-Agent": UA });
  for (const o of s?.data ?? []) {
    if (!o.is_public_domain || !o.image_id) continue;
    const f = { title: o.title, artist: o.artist_display, context: [o.place_of_origin, o.department_title, o.title].join(" ") };
    const url = `https://www.artic.edu/artworks/${o.id}`;
    if (!matches(f, want) || seen.has(url)) continue;
    const iiif = `https://www.artic.edu/iiif/2/${o.image_id}/full`;
    return {
      title: o.title,
      artist: o.artist_title || o.artist_display.split("\n")[0],
      date: o.date_display,
      museum: "Art Institute of Chicago",
      url,
      thumb: `${iiif}/400,/0/default.jpg`,
      image: `${iiif}/1200,/0/default.jpg`,
    };
  }
  return null;
}

const only = process.argv[2]?.split(",");
const existing = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
const result = { ...existing };
const seen = new Set(Object.values(existing).flat().map((w) => w.url));

for (const [id, queries] of Object.entries(QUERIES)) {
  if (only && !only.includes(id)) continue;
  (result[id] ?? []).forEach((w) => seen.delete(w.url));
  const works = [];
  for (const [museum, q, want] of queries) {
    if (works.length >= MAX_PER_MOVEMENT) break;
    try {
      const w = museum === "met" ? await fromMet(q, want, seen) : await fromAic(q, want, seen);
      if (w) { works.push(w); seen.add(w.url); }
    } catch (e) {
      console.warn(`  ! ${id}: ${q}: ${e.message}`);
    }
  }
  result[id] = works;
  console.log(`${id.padEnd(20)} ${works.length}  ${works.map((w) => `${w.artist || "—"}: ${w.title}`.slice(0, 60)).join(" | ")}`);
}

fs.writeFileSync(OUT, JSON.stringify(result, null, 2) + "\n");
console.log("→ lib/works.json");
