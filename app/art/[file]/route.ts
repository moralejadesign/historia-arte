import { artSVG } from "@/lib/art";
import { LAYOUT } from "@/lib/timeline";

// Cada composición se publica como archivo SVG estático: /art/<id>.svg (fija) y /art/<id>.anim.svg (animada).
// Como <img>, el navegador la rasteriza una vez y los filtros de textura no se recalculan al arrastrar.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return LAYOUT.nodes.flatMap((m) => [{ file: `${m.id}.svg` }, { file: `${m.id}.anim.svg` }]);
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const file = (await params).file;
  const animated = file.endsWith(".anim.svg");
  const m = LAYOUT.byId[file.replace(/(\.anim)?\.svg$/, "")];
  if (!m) return new Response("No encontrado", { status: 404 });
  return new Response(artSVG(m, "c", { animated }), {
    headers: { "Content-Type": "image/svg+xml; charset=utf-8" },
  });
}
