import { artSVG } from "@/lib/art";
import { LAYOUT } from "@/lib/timeline";

// Cada composición se publica como archivo SVG estático (/art/<id>.svg).
// Como <img>, el navegador la rasteriza una vez y los filtros de textura no se recalculan al arrastrar.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return LAYOUT.nodes.map((m) => ({ file: `${m.id}.svg` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const id = (await params).file.replace(/\.svg$/, "");
  const m = LAYOUT.byId[id];
  if (!m) return new Response("No encontrado", { status: 404 });
  return new Response(artSVG(m), {
    headers: { "Content-Type": "image/svg+xml; charset=utf-8" },
  });
}
