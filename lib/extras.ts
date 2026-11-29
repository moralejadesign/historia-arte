// Datos derivados de cada composición que se calculan en el servidor y se envían al cliente:
// paleta ponderada y anotaciones con su posición resuelta (en % del lienzo).
import { artAnchors, artPalette } from "./art";
import { ANNOTATIONS } from "./annotations";
import WORKS from "./works.json";
import { LAYOUT } from "./timeline";

export type Extra = {
  palette: { hex: string; share: number }[];
  ann: { x: number; y: number; title: string; note: string }[];
  works: Work[];
  /** Por qué no hay obras reales, cuando no las hay. */
  noWorks?: string;
};
export type Work = { title: string; artist: string; date: string; museum: string; url: string; thumb: string; image: string };

const works = WORKS as Record<string, Work[]>;
const IN_SITU = "Su arte sigue donde se hizo, en cuevas y paisajes: no está en las colecciones de los museos.";
const RIGHTS = "Las obras de esta corriente aún tienen derechos de autor, así que no se pueden mostrar libremente aquí.";

let cache: Record<string, Extra> | null = null;

export function getExtras(): Record<string, Extra> {
  if (cache) return cache;
  cache = Object.fromEntries(
    LAYOUT.nodes.map((m) => {
      const anchors: Record<string, [number, number]> = artAnchors(m);
      const ann = (ANNOTATIONS[m.id] ?? []).flatMap(({ at, title, note }) => {
        const p = typeof at === "string" ? anchors[at] : at;
        if (!p) return [];
        return [{ x: +((p[0] / 300) * 100).toFixed(2), y: +((p[1] / 200) * 100).toFixed(2), title, note }];
      });
      const ws = works[m.id] ?? [];
      return [m.id, { palette: artPalette(m), ann, works: ws, noWorks: ws.length ? undefined : m.start < -3000 ? IN_SITU : RIGHTS }];
    }),
  );
  return cache;
}
