import { ERAS, MOVEMENTS, type Era, type Movement } from "./data";

// ───────── Escala temporal no lineal (año → px) ─────────
// La prehistoria se comprime; los siglos XIX y XX se expanden porque concentran más corrientes.
export const STOPS: [number, number][] = [
  [-40000, 0], [-3500, 900], [-1000, 1800], [0, 2500], [500, 3150], [1000, 3850],
  [1400, 4800], [1600, 6000], [1750, 7100], [1850, 8400], [1900, 9700],
  [1925, 12200], [1950, 14000], [1975, 15900], [2000, 17200], [2026, 18400],
];
export const TOTAL_X = STOPS[STOPS.length - 1][1];

export function yearToX(y: number) {
  if (y <= STOPS[0][0]) return STOPS[0][1];
  for (let i = 1; i < STOPS.length; i++) {
    const [y1, x1] = STOPS[i], [y0, x0] = STOPS[i - 1];
    if (y <= y1) return x0 + ((y - y0) / (y1 - y0)) * (x1 - x0);
  }
  return TOTAL_X;
}
export function xToYear(x: number) {
  if (x <= STOPS[0][1]) return STOPS[0][0];
  for (let i = 1; i < STOPS.length; i++) {
    const [y1, x1] = STOPS[i], [y0, x0] = STOPS[i - 1];
    if (x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return STOPS[STOPS.length - 1][0];
}

export const fmtYear = (y: number) => {
  y = Math.round(y);
  if (y < 0) return `${Math.abs(y).toLocaleString("es-ES")} a.C.`;
  if (y < 1000) return `${y} d.C.`;
  return String(y);
};
export const fmtRange = (m: Movement) => `${fmtYear(m.start)} — ${m.end >= 2026 ? "hoy" : fmtYear(m.end)}`;
export const eraOf = (year: number): Era => [...ERAS].reverse().find((e) => year >= e.start) || ERAS[0];
export const eraIndexOf = (year: number) => ERAS.indexOf(eraOf(year));
/** Época de una corriente: la explícita si la tiene, si no la de su año de inicio. */
export const eraFor = (m: Movement): Era => (m.era && ERAS.find((e) => e.id === m.era)) || eraOf(m.start);

// ───────── Nodos posicionados ─────────
export type Node = Movement & {
  n?: string; // número de corriente principal ("01")
  children: Node[];
  x: number; y: number; w: number; h: number;
};

const SIZE = { p: { w: 260, h: 173 + 20 + 58 }, s: { w: 180, h: 120 + 12 + 46 } };
const GAP = 26;

function computeLayout() {
  const nodes: Node[] = MOVEMENTS.map((m) => ({ ...m, children: [], x: 0, y: 0, w: 0, h: 0 }));
  const byId: Record<string, Node> = Object.fromEntries(nodes.map((m) => [m.id, m]));
  const principals = nodes.filter((m) => !m.parent).sort((a, b) => a.start - b.start);
  const secondaries = nodes.filter((m) => m.parent).sort((a, b) => a.start - b.start);
  principals.forEach((m, i) => (m.n = String(i + 1).padStart(2, "0")));
  secondaries.forEach((m) => byId[m.parent!].children.push(m));

  // Principales en la banda central; derivadas hacia fuera de su corriente madre.
  const placed: Node[] = [];
  const fits = (x: number, y: number, w: number, h: number) =>
    !placed.some((o) => x < o.x + o.w + GAP && x + w + GAP > o.x && y < o.y + o.h + GAP && y + h + GAP > o.y);

  principals.forEach((m) => {
    const { w, h } = SIZE.p;
    const x = yearToX(m.start);
    for (const lane of [0, -1, 1, -2, 2, -3, 3]) {
      const y = lane * (h + GAP + 8) - h / 2;
      if (fits(x, y, w, h)) { Object.assign(m, { x, y, w, h }); placed.push(m); return; }
    }
  });

  let sideToggle = 1;
  secondaries.forEach((m) => {
    const { w, h } = SIZE.s;
    const p = byId[m.parent!];
    const dir = Math.sign(p.y + p.h / 2) || (sideToggle *= -1);
    const x = yearToX(m.start);
    const tryDir = (d: number) => {
      for (let k = 0; k < 14; k++) {
        const y = d > 0 ? p.y + p.h + 40 + k * (h + GAP) : p.y - 40 - h - k * (h + GAP);
        if (fits(x, y, w, h)) return { y, k };
      }
      return null;
    };
    const a = tryDir(dir), b = tryDir(-dir);
    const best = (!a ? b : !b ? a : b.k < a.k ? b : a)!;
    Object.assign(m, { x, y: best.y, w, h });
    placed.push(m);
  });

  const bounds = {
    minX: -1100,
    maxX: Math.max(...nodes.map((m) => m.x + m.w)) + 300,
    minY: Math.min(...nodes.map((m) => m.y)) - 120,
    maxY: Math.max(...nodes.map((m) => m.y + m.h)) + 120,
  };

  const links = secondaries.map((m) => {
    const p = byId[m.parent!];
    const below = m.y > p.y;
    const x1 = p.x + p.w / 2, y1 = below ? p.y + p.h - 50 : p.y;
    const x2 = m.x + m.w / 2, y2 = below ? m.y : m.y + m.h - 40;
    const my = (y1 + y2) / 2;
    return { id: m.id, d: `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}` };
  });

  return { nodes, byId, principals, secondaries, bounds, links };
}

export const LAYOUT = computeLayout();

export const TICKS = [
  -40000, -35000, -30000, -25000, -20000, -15000, -10000, -5000, -3500, -3000, -2500, -2000, -1500, -1000, -750, -500, -250, 0,
  250, 500, 750, 1000, 1100, 1200, 1300, 1400, 1450, 1500, 1550, 1600, 1650, 1700, 1750, 1800, 1825, 1850, 1875, 1900,
  1905, 1910, 1915, 1920, 1925, 1930, 1935, 1940, 1945, 1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2010, 2020,
];
export const MAJOR_TICKS = new Set([-40000, -30000, -20000, -10000, -3000, -2000, -1000, 0, 500, 1000, 1200, 1400, 1500, 1600, 1700, 1800, 1850, 1900, 1910, 1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020]);

/** Familia de una corriente: su principal y todas las derivadas de esa principal. */
export function familyIds(id: string) {
  const m = LAYOUT.byId[id];
  const root = m.parent ? LAYOUT.byId[m.parent] : m;
  return [root.id, ...root.children.map((c) => c.id)];
}

export { ERAS };

/** Marco de la tarjeta según la época: cada era se presenta como se exhibía (o se exhibe) su arte. */
const FRAME_OF_ERA: Record<string, string> = {
  prehistoria: "rock", antiguedad: "tablet", medieval: "gilt", moderna: "ornate",
  xix: "salon", vanguardias: "strip", posguerra: "float", contemporaneo: "bezel",
};
export const frameOf = (m: Movement) => FRAME_OF_ERA[eraFor(m).id];
