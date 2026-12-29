"use client";

import { useMemo } from "react";
import { artistFor, movementsOf, portraits, worksOf, type Artist } from "@/lib/artists";
import type { Extra } from "@/lib/extras";
import type { Node } from "@/lib/timeline";
import { Prose } from "./ArtistLink";
import { artistPath, go } from "./nav";
import { PhotoCredit, Works } from "./Works";

type Extras = Record<string, Extra>;

/** Imagen que identifica al artista: su retrato o, si no hay, una de sus obras. */
export const artistThumb = (a: Artist, extras: Extras) => portraits[a.slug]?.src ?? worksOf(a, extras)[0]?.thumb;

/** Lista de artistas de una corriente: quienes tienen ficha llevan a ella. */
export function ArtistList({ names, extras, onArtist }: { names: string[]; extras: Extras; onArtist: (slug: string) => void }) {
  return (
    <div className="p-sec">
      <h3>Artistas</h3>
      <ul className="artists">
        {names.map((n) => {
          const a = artistFor(n);
          if (!a) return <li key={n}>{n}</li>;
          return (
            <li key={n} className="has-sheet">
              <a href={artistPath(a.slug)} onClick={(e) => go(e, a.slug, onArtist)}>
                <img src={artistThumb(a, extras)} alt="" width={60} height={60} loading="lazy" decoding="async" />
                <span>{a.name}<small>{a.dates}</small></span>
                <i aria-hidden="true">→</i>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Ficha de un artista: retrato, biografía, obras y corrientes en las que aparece. */
export function ArtistSheet({ a, from, extras, Title, chip, onBack }: {
  a: Artist; from: Node; extras: Extras; Title: "h1" | "h2"; chip: (m: Node) => React.ReactNode; onBack: (e: React.MouseEvent) => void;
}) {
  const works = useMemo(() => worksOf(a, extras), [a, extras]);
  const movements = useMemo(() => movementsOf(a, extras), [a, extras]);
  const portrait = portraits[a.slug];
  return (
    <>
      <header className="p-head">
        <a className="a-back mono" href={`/corriente/${from.id}`} onClick={onBack}>← {from.name}</a>
        <Title className="p-title" id="pTitle">{a.name}</Title>
        <div className="p-dates">{a.dates}</div>
        <div className="p-place">{a.places}</div>
      </header>
      <div className={"a-top" + (portrait ? "" : " solo")}>
        {portrait && (
          <figure className="a-portrait">
            <img src={portrait.src} alt={`Retrato de ${a.name}`} decoding="async" />
            {portrait.photo && <figcaption><PhotoCredit work={portrait} /></figcaption>}
          </figure>
        )}
        <div>
          <p className="p-desc"><Prose>{a.bio}</Prose></p>
          <div className="p-sec">
            <h3>Aparece en</h3>
            <div className="chips">{movements.map(chip)}</div>
          </div>
        </div>
      </div>
      <Works title="Obras principales" works={works} />
      <div className="p-sec">
        <h3>Otras obras clave</h3>
        <ul>{a.key.map((k) => <li key={k}>{k}</li>)}</ul>
      </div>
    </>
  );
}
