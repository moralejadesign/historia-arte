import { portraits, worksOf, type Artist } from "@/lib/artists";
import type { Extra } from "@/lib/extras";

// Letras de 5 × 7 píxeles: cada fila es un número de cinco bits
const FONT: Record<string, number[]> = {
  A: [14, 17, 17, 31, 17, 17, 17], B: [30, 17, 17, 30, 17, 17, 30], C: [14, 17, 16, 16, 16, 17, 14], D: [30, 17, 17, 17, 17, 17, 30],
  E: [31, 16, 16, 30, 16, 16, 31], F: [31, 16, 16, 30, 16, 16, 16], G: [14, 17, 16, 23, 17, 17, 14], H: [17, 17, 17, 31, 17, 17, 17],
  I: [14, 4, 4, 4, 4, 4, 14], J: [7, 2, 2, 2, 2, 18, 12], K: [17, 18, 20, 24, 20, 18, 17], L: [16, 16, 16, 16, 16, 16, 31],
  M: [17, 27, 21, 21, 17, 17, 17], N: [17, 25, 21, 19, 17, 17, 17], O: [14, 17, 17, 17, 17, 17, 14], P: [30, 17, 17, 30, 16, 16, 16],
  Q: [14, 17, 17, 17, 21, 18, 13], R: [30, 17, 17, 30, 20, 18, 17], S: [15, 16, 16, 14, 1, 1, 30], T: [31, 4, 4, 4, 4, 4, 4],
  U: [17, 17, 17, 17, 17, 17, 14], V: [17, 17, 17, 17, 17, 10, 4], W: [17, 17, 17, 21, 21, 27, 17], X: [17, 17, 10, 4, 10, 17, 17],
  Y: [17, 17, 10, 4, 4, 4, 4], Z: [31, 1, 2, 4, 8, 16, 31],
};

const SMALL = new Set(["de", "del", "la", "y"]);
/** Primera y última inicial: "Lee Krasner" → LK. */
function initials(name: string) {
  const words = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/\s+/).filter((w) => !SMALL.has(w));
  return [words[0], ...(words.length > 1 ? [words[words.length - 1]] : [])].map((w) => w[0].toUpperCase());
}

/** Iniciales en píxeles, centradas en una rejilla de 20 × 20. */
export function initialsPath(name: string) {
  const letters = initials(name);
  const x0 = letters.length > 1 ? 4.5 : 7.5;
  return letters.flatMap((l, i) => FONT[l].flatMap((row, y) =>
    [0, 1, 2, 3, 4].filter((x) => row & (16 >> x)).map((x) => `M${x0 + i * 6 + x} ${6.5 + y}h1v1h-1z`))).join("");
}

/** Imagen que identifica al artista en las listas: su retrato, una de sus obras o sus iniciales en píxeles. */
export function ArtistThumb({ a, extras, width, height }: { a: Artist; extras: Record<string, Extra>; width: number; height: number }) {
  const src = portraits[a.slug]?.src ?? worksOf(a, extras)[0]?.thumb;
  if (src) return <img src={src} alt="" width={width} height={height} loading="lazy" decoding="async" />;
  return (
    <svg className="initials" viewBox="0 0 20 20" width={width} height={height} aria-hidden="true" shapeRendering="crispEdges">
      <path d={initialsPath(a.name)} fill="currentColor" />
    </svg>
  );
}
