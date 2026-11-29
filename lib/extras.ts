// Datos derivados de cada composición que se calculan en el servidor y se envían al cliente:
// paleta ponderada y anotaciones con su posición resuelta (en % del lienzo).
import { artAnchors, artPalette } from "./art";
import { ANNOTATIONS } from "./annotations";
import { LAYOUT } from "./timeline";

export type Extra = {
  palette: { hex: string; share: number }[];
  ann: { x: number; y: number; title: string; note: string }[];
};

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
      return [m.id, { palette: artPalette(m), ann }];
    }),
  );
  return cache;
}
