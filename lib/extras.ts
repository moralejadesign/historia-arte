// Datos derivados de cada composición que se calculan en el servidor y se envían al cliente:
// paleta ponderada y anotaciones con su posición resuelta (en % del lienzo).
import { artPalette } from "./art";
import { ANNOTATIONS } from "./annotations";
import HEROES from "./heroes.json";
import WORKS from "./works.json";
import { LAYOUT } from "./timeline";

export type Extra = {
  palette: { hex: string; share: number }[];
  ann: { x: number; y: number; title: string; note: string }[];
  /** Todas las obras; si hay obra representativa, es la primera. */
  works: Work[];
  hero?: Work & { w: number; h: number };
  /** Por qué no hay obras reales, cuando no las hay. */
  noWorks?: string;
};
export type Work = { title: string; artist: string; date: string; museum: string; url: string; thumb: string; image: string; photo?: string; license?: string };

const heroes = HEROES as Record<string, Extra["hero"]>;
const works = WORKS as Record<string, Work[]>;
const RIGHTS = "Las obras de esta corriente aún tienen derechos de autor, así que no se pueden mostrar libremente aquí.";

let cache: Record<string, Extra> | null = null;

export function getExtras(): Record<string, Extra> {
  if (cache) return cache;
  cache = Object.fromEntries(
    LAYOUT.nodes.map((m) => {
      const ann = (ANNOTATIONS[m.id] ?? []).map(({ at: [x, y], title, note }) => ({ x: +((x / 300) * 100).toFixed(2), y: +((y / 200) * 100).toFixed(2), title, note }));
      const hero = heroes[m.id];
      const ws = [...(hero ? [hero] : []), ...(works[m.id] ?? []).filter((w) => w.url !== hero?.url)];
      return [m.id, { palette: artPalette(m), ann, hero, works: ws, noWorks: ws.length ? undefined : RIGHTS }];
    }),
  );
  return cache;
}
