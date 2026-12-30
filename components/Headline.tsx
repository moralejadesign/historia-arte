// Titular en letra limpia con algunas letras en píxeles. La altura de las mayúsculas de Inter es 8/11 del cuerpo:
// con 8 píxeles de alto, cada uno mide 1/11, casi lo mismo que el trazo de las demás letras.
export const PIXELS: Record<string, string[]> = {
  O: ["..####..", ".#....#.", "#......#", "#......#", "#......#", "#......#", ".#....#.", "..####.."],
  A: ["...#...", "..#.#..", "..#.#..", ".#...#.", ".#...#.", ".#####.", "#.....#", "#.....#"],
  D: ["#####..", "#....#.", "#.....#", "#.....#", "#.....#", "#.....#", "#....#.", "#####.."],
  R: ["#####.", "#....#", "#....#", "#####.", "#..#..", "#...#.", "#...#.", "#....#"],
};

function Pixel({ letter }: { letter: string }) {
  const rows = PIXELS[letter], w = rows[0].length;
  const d = rows.flatMap((row, y) => [...row].map((c, x) => (c === "#" ? `M${x} ${y}h1v1h-1z` : ""))).join("");
  return <svg viewBox={`0 0 ${w} 8`} style={{ width: `${w / 11}em` }} shapeRendering="crispEdges"><path d={d} fill="currentColor" /></svg>;
}

/** Texto en mayúsculas; cada letra entre corchetes se dibuja en píxeles. */
const Letters = ({ text }: { text: string }) => text.split(/\[|\]/).map((part, i) => (i % 2 ? <Pixel key={i} letter={part} /> : part));

export const LINES = ["HIST[O]RI[A]", "[D]EL A[R]TE"];

export function Headline({ as: Tag }: { as: "h1" | "div" }) {
  return (
    <Tag className="intro-title mixed">
      <span className="sr-only">Historia del arte</span>
      <span aria-hidden="true">
        {LINES.map((line) => <span className="line" key={line}><Letters text={line} /></span>)}
      </span>
    </Tag>
  );
}

/** El mismo titular en una línea, para la barra superior. */
export const BrandName = () => <span className="brand-name mixed" aria-hidden="true"><Letters text={LINES.join(" ")} /></span>;
