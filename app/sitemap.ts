import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { ARTISTS } from "@/lib/artists";
import { LAYOUT } from "@/lib/timeline";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    ...LAYOUT.nodes.map((m) => ({ url: `${SITE_URL}/corriente/${m.id}`, priority: m.parent ? 0.6 : 0.8 })),
    ...ARTISTS.map((a) => ({ url: `${SITE_URL}/artista/${a.slug}`, priority: 0.6 })),
  ];
}
