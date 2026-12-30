import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { initialsPath } from "@/components/ArtistThumb";
import { LINES, PIXELS } from "@/components/Headline";
import { ARTISTS, artistFor, mainMovement, portraits, type Artist } from "./artists";
import { getExtras } from "./extras";
import { LAYOUT, fmtRange, type Node } from "./timeline";

export const OG_SIZE = { width: 1200, height: 630 };

const FG = "#f2f2ef", MUTED = "#a3a39e", ACCENT = "#2456ff", KICKER = "#4d74ff"; // el azul del sitio, más claro para leerse en pequeño
const PAD = 56, PANEL = 560;

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));
const fonts = Promise.all([font("Inter-Regular.ttf"), font("Inter-SemiBold.ttf"), font("Inter-SemiBold-ext.ttf"), font("GeistMono-Regular.ttf")])
  .then(([regular, semi, ext, mono]) => [
    { name: "Inter", data: regular, weight: 400 as const },
    { name: "Inter", data: semi, weight: 600 as const },
    { name: "Inter Ext", data: ext, weight: 600 as const }, // ć, č, ğ, ș…
    { name: "Geist Mono", data: mono, weight: 400 as const },
  ]);

const file = (src: string) => join(process.cwd(), "public", src);
const dataURL = (buf: Buffer, type: string) => `data:image/${type};base64,${buf.toString("base64")}`;
const svgURL = (svg: string) => dataURL(Buffer.from(svg), "svg+xml");

/** Cara del artista ampliada sin suavizar; si no tiene, sus iniciales en píxeles. */
async function face(a: Artist, size: number) {
  const p = portraits[a.slug];
  if (p) return dataURL(await sharp(file(p.src)).resize(size, size, { kernel: "nearest" }).png().toBuffer(), "png");
  return svgURL(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="3 3 14 14" width="${size}" height="${size}" shape-rendering="crispEdges"><path d="${initialsPath(a.name)}" fill="${FG}"/></svg>`);
}

/** Texto con letras en píxeles, como el titular del sitio. */
function Mixed({ text, size }: { text: string; size: number }) {
  return (
    <div style={{ display: "flex", fontSize: size, lineHeight: 1, height: size * 0.88, letterSpacing: -0.02 * size }}>
      {text.split(/\[|\]/).map((part, i) => {
        if (i % 2 === 0) return part && <div key={i} style={{ whiteSpace: "pre" }}>{part}</div>;
        const rows = PIXELS[part], w = rows[0].length;
        return (
          <svg key={i} viewBox={`0 0 ${w} 8`} width={(w / 11) * size} height={(8 / 11) * size} shapeRendering="crispEdges"
            style={{ marginTop: 0.137 * size, marginLeft: 0.045 * size, marginRight: 0.065 * size }}>
            <path d={rows.flatMap((row, y) => [...row].map((c, x) => (c === "#" ? `M${x} ${y}h1v1h-1z` : ""))).join("")} fill={FG} />
          </svg>
        );
      })}
    </div>
  );
}

const Mono = ({ children, color = MUTED }: { children: string; color?: string }) => (
  <div style={{ fontFamily: "Geist Mono", fontSize: 22, lineHeight: 1.45, letterSpacing: 0.4, textTransform: "uppercase", color }}>{children}</div>
);

/** El cuerpo más grande con el que el título cabe en la columna; las palabras también se parten por el guion. */
function fit(title: string, width: number, height: number, max: number) {
  for (let size = max; size > 44; size -= 4) {
    const chars = width / (size * 0.56);
    let lines = 1, used = 0, fits = true;
    for (const word of title.split(/(?<=[ -])/)) {
      const length = word.trimEnd().length;
      if (length > chars) fits = false;
      if (used && used + length > chars) { lines++; used = 0; }
      used += word.length;
    }
    if (fits && lines * size <= height) return size;
  }
  return 44;
}

/** Lienzo completo: los paneles de la derecha se colocan respecto a él. */
const Page = ({ children }: { children: React.ReactNode }) => <div style={{ display: "flex", position: "relative", width: "100%", height: "100%" }}>{children}</div>;

async function render(content: React.ReactElement) {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#000", color: FG, fontFamily: "Inter, Inter Ext" }}>{content}</div>,
    { ...OG_SIZE, fonts: await fonts },
  );
}

/** Columna de texto común a corrientes y artistas. */
function Column({ kicker, title, lines, max, height, children }: { kicker: string; title: string; lines: string[]; max: number; height: number; children?: React.ReactNode }) {
  const width = OG_SIZE.width - PANEL - PAD - 32;
  return (
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: width + PAD, paddingLeft: PAD, paddingTop: PAD - 6, paddingBottom: PAD }}>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <Mono color={KICKER}>{kicker}</Mono>
        <div style={{ fontSize: fit(title, width, height, max), fontWeight: 600, lineHeight: 0.98, letterSpacing: "-0.04em", marginTop: 16, marginLeft: -4, marginBottom: 20 }}>{title}</div>
        {lines.map((l) => <Mono key={l}>{l}</Mono>)}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {children}
        <Mixed text={LINES.join(" ")} size={33} />
      </div>
    </div>
  );
}

/** Corriente: nombre, fechas y caras de sus artistas junto a la obra que la representa. */
export async function movementOG(m: Node) {
  const art = await sharp(file(`/obras/${m.id}-ascii.webp`)).resize(PANEL, OG_SIZE.height, { fit: "cover" }).jpeg({ quality: 88, chromaSubsampling: "4:4:4" }).toBuffer();
  const artists = m.artists.map(artistFor).filter((a): a is Artist => !!a && !!portraits[a.slug]).slice(0, 4);
  const faces = await Promise.all(artists.map((a) => face(a, 120)));
  const photo = getExtras()[m.id].hero?.photo;
  const card = await render(
    <Page>
      <Column kicker={m.parent ? LAYOUT.byId[m.parent].name : `Corriente ${m.n}`} title={m.name} lines={[fmtRange(m), m.place]} max={112} height={184}>
        {faces.length > 0 && (
          <div style={{ display: "flex", marginLeft: -14, marginBottom: 24 }}>
            {faces.map((src, i) => <img key={i} src={src} width={120} height={120} alt="" />)}
          </div>
        )}
      </Column>
      <div style={{ display: "flex", position: "absolute", right: 0, top: 0 }}>
        <img src={dataURL(art, "jpeg")} width={PANEL} height={OG_SIZE.height} alt="" />
        {photo && <div style={{ position: "absolute", right: 0, bottom: 0, padding: "5px 10px", background: "#000", color: MUTED, fontSize: 15 }}>{photo}</div>}
      </div>
    </Page>,
  );
  // Con la obra en PNG pasa de 600 KB, demasiado para la vista previa de algunos chats
  const jpeg = await sharp(Buffer.from(await card.arrayBuffer())).jpeg({ quality: 84, chromaSubsampling: "4:4:4", mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "content-type": "image/jpeg" } });
}

/** Artista: su cara en grande sobre el azul del sitio. */
export async function artistOG(a: Artist) {
  return render(
    <Page>
      <Column kicker={LAYOUT.byId[mainMovement(a)].name} title={a.name} lines={[a.dates]} max={104} height={312} />
      <div style={{ display: "flex", position: "absolute", right: 0, top: 0, width: PANEL, height: OG_SIZE.height, background: ACCENT, alignItems: "center", justifyContent: "center" }}>
        <img src={await face(a, 510)} width={510} height={510} alt="" />
      </div>
    </Page>,
  );
}

/** Portada: el titular y un muro de caras, con una destacada. */
export async function homeOG(slugs: string[], featured: string) {
  const wall = await Promise.all(slugs.map(async (slug) => ({ slug, src: await face(ARTISTS.find((a) => a.slug === slug)!, 90) })));
  return render(
    <Page>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", paddingLeft: PAD, paddingTop: PAD - 6, paddingBottom: PAD - 6 }}>
        <Mono color={KICKER}>40.000 años</Mono>
        <div style={{ display: "flex", flexDirection: "column", marginLeft: -6 }}>
          {LINES.map((l) => <Mixed key={l} text={l} size={121} />)}
        </div>
        <Mono>{`${LAYOUT.nodes.length} corrientes · ${ARTISTS.length} artistas`}</Mono>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", position: "absolute", right: 0, top: 0, width: 540, height: 630 }}>
        {wall.map(({ slug, src }) => (
          <div key={slug} style={{ display: "flex", width: 108, height: 105, alignItems: "center", justifyContent: "center", background: slug === featured ? ACCENT : "#000" }}>
            <img src={src} width={90} height={90} alt="" />
          </div>
        ))}
      </div>
    </Page>,
  );
}
