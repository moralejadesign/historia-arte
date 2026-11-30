// Resuelve las obras de scripts/works-queries.mjs contra las APIs abiertas del Met y del Cleveland Museum of Art
// y escribe lib/works.json. Solo guarda obras marcadas como dominio público y con imagen.
// (El Art Institute of Chicago bloquea las imágenes con un desafío anti-bots, por eso no se usa.)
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

// Cleveland Museum of Art: API abierta y CDN de imágenes sin restricciones (CC0)
async function fromCma(q, want, seen) {
  const s = await json(`https://openaccess-api.clevelandart.org/api/artworks/?q=${encodeURIComponent(q)}&cc0=1&has_image=1&limit=25`);
  for (const o of s?.data ?? []) {
    const img = o.images?.web?.url;
    if (o.share_license_status !== "CC0" || !img) continue;
    const artist = (o.creators?.[0]?.description || "").replace(/\s*\(.*$/, "");
    const f = { title: o.title, artist: o.creators?.map((c) => c.description).join(" ") || "", context: [o.culture?.join(" "), o.department, o.type, o.title].join(" ") };
    if (!matches(f, want) || seen.has(o.url)) continue;
    return {
      title: o.title,
      artist: artist || o.culture?.[0] || "",
      date: o.creation_date,
      museum: "Cleveland Museum of Art",
      url: o.url,
      thumb: img,
      image: o.images?.print?.url || img,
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
      const w = museum === "met" ? await fromMet(q, want, seen) : await fromCma(q, want, seen);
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
