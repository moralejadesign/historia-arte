import { ARTISTS, artistBySlug } from "@/lib/artists";
import { artistOG, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Retrato en píxeles del artista, con su nombre y sus fechas";

export function generateStaticParams() {
  return ARTISTS.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return artistOG(artistBySlug[(await params).slug]);
}
