import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Timeline from "@/components/Timeline";
import { ARTISTS, artistBySlug } from "@/lib/artists";
import { getExtras } from "@/lib/extras";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTISTS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = artistBySlug[(await params).slug];
  if (!a) return {};
  const description = `${a.dates} · ${a.places}. ${a.bio}`;
  return {
    title: a.name,
    description,
    alternates: { canonical: `/artista/${a.slug}` },
    openGraph: { title: a.name, description, url: `/artista/${a.slug}`, type: "profile" },
  };
}

export default async function ArtistaPage({ params }: Props) {
  const { slug } = await params;
  if (!artistBySlug[slug]) notFound();
  return <Timeline initialArtist={slug} extras={getExtras()} />;
}
