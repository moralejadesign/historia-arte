import { movementOG, OG_SIZE } from "@/lib/og";
import { LAYOUT } from "@/lib/timeline";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Corriente artística en la línea de tiempo de la historia del arte";

export function generateStaticParams() {
  return LAYOUT.nodes.map((m) => ({ id: m.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const m = LAYOUT.byId[(await params).id];
  return movementOG(m, m.parent ? LAYOUT.byId[m.parent].name : undefined);
}
