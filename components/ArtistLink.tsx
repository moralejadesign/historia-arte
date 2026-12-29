"use client";

import { createContext, useContext } from "react";
import { artistOf, artistsIn, type Artist } from "@/lib/artists";
import type { Work } from "@/lib/extras";
import { artistPath, go } from "./nav";

/** Qué hacer al elegir un artista y qué ficha está abierta (sus propias menciones no se enlazan). */
export const ArtistNav = createContext<{ onArtist: (slug: string) => void; current: string | null }>({ onArtist: () => {}, current: null });

/** Nombre de un artista que lleva a su biografía; sin ficha, queda como texto. */
function ArtistLink({ a, children }: { a?: Artist; children: string }) {
  const { onArtist, current } = useContext(ArtistNav);
  if (!a || a.slug === current) return <>{children}</>;
  return <a className="artist-link" href={artistPath(a.slug)} title={`Ver la biografía de ${a.name}`} onClick={(e) => go(e, a.slug, onArtist)}>{children}</a>;
}

/** Autor y fecha de una obra. */
export function Credit({ work, extra }: { work: Work; extra?: string | false }) {
  const rest = [work.date, extra].filter(Boolean).join(" · ");
  return (
    <>
      {work.artist && <ArtistLink a={artistOf(work)}>{work.artist}</ArtistLink>}
      {work.artist && rest && " · "}{rest}
    </>
  );
}

/** Texto corrido con los artistas mencionados enlazados. */
export function Prose({ children }: { children: string }) {
  return <>{artistsIn(children).map(({ text, artist }, i) => <ArtistLink key={i} a={artist}>{text}</ArtistLink>)}</>;
}
