import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Timeline from "@/components/Timeline";
import { getExtras } from "@/lib/extras";
import { LAYOUT, fmtRange } from "@/lib/timeline";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LAYOUT.nodes.map((m) => ({ id: m.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = LAYOUT.byId[(await params).id];
  if (!m) return {};
  const description = `${fmtRange(m)} · ${m.place}. ${m.desc}`;
  return {
    title: m.name,
    description,
    alternates: { canonical: `/corriente/${m.id}` },
    openGraph: { title: m.name, description, url: `/corriente/${m.id}` },
  };
}

export default async function CorrientePage({ params }: Props) {
  const { id } = await params;
  if (!LAYOUT.byId[id]) notFound();
  return <Timeline initialId={id} extras={getExtras()} />;
}
