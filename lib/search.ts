import { ARTISTS, type Artist } from "./artists";
import type { Extra } from "./extras";
import { LAYOUT, eraFor, type Node } from "./timeline";

export type Hit = { m: Node; why: string };

/** Sin tildes ni mayúsculas: "Goya", "goya" y "GÓYA" son lo mismo. */
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Coincide al comienzo de una palabra: "roma" encuentra "Arte romano" pero no "cromático". */
const starts = (s: string, q: string) => {
  const t = norm(s);
  for (let i = t.indexOf(q); i !== -1; i = t.indexOf(q, i + 1)) if (i === 0 || !/[a-z0-9]/.test(t[i - 1])) return true;
  return false;
};

/** Artistas con ficha cuyo nombre coincide. */
export function searchArtists(query: string): Artist[] {
  const q = norm(query.trim());
  return q ? ARTISTS.filter((a) => starts(a.name, q) || a.listed.some((n) => starts(n, q))) : [];
}

/** Busca por nombre, artista, obra, lugar, época y obras en museos, en ese orden de relevancia. */
export function search(query: string, extras: Record<string, Extra>): Hit[] {
  const q = norm(query.trim());
  if (!q) return [];
  const hits: (Hit & { rank: number })[] = [];
  const has = (s: string) => starts(s, q);
  for (const m of LAYOUT.nodes) {
    const add = (rank: number, why: string) => hits.push({ m, why, rank });
    const artist = m.artists.find(has), work = m.works.find(has);
    const museum = extras[m.id]?.works.find((w) => has(w.title) || has(w.artist));
    if (norm(m.name).startsWith(q)) add(0, "");
    else if (has(m.name)) add(1, "");
    else if (artist) add(2, `Artista: ${artist}`);
    else if (work) add(3, `Obra: ${work}`);
    else if (has(m.place)) add(4, m.place);
    else if (has(eraFor(m).name)) add(5, eraFor(m).name);
    else if (museum) add(6, `En museo: ${has(museum.artist) ? museum.artist : museum.title}`);
  }
  return hits.sort((a, b) => a.rank - b.rank || a.m.start - b.m.start);
}
