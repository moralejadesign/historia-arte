"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import type { Extra } from "@/lib/extras";
import { search, searchArtists, type Hit } from "@/lib/search";
import { ERAS, LAYOUT, eraFor, fmtYear } from "@/lib/timeline";
import { artistThumb } from "./ArtistSheet";
import { artistPath, go, pathFor } from "./nav";

export function IndexPanel({ open, extras, onGo, onArtist, onClose }: { open: boolean; onArtist: (slug: string) => void; extras: Record<string, Extra>; onGo: (id: string) => void; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const hits = useMemo(() => search(query, extras), [query, extras]);
  const people = useMemo(() => searchArtists(query), [query]);
  // Primero las corrientes que coinciden por nombre, luego los artistas y después el resto
  const named = hits.filter((h) => !h.why), rest = hits.filter((h) => h.why);
  const total = hits.length + people.length;
  const goFirst = () => {
    if (named[0]) onGo(named[0].m.id);
    else if (people[0]) onArtist(people[0].slug);
    else if (rest[0]) onGo(rest[0].m.id);
  };
  const row = ({ m, why }: Hit) => (
    <a key={m.id} className="ix-hit" href={pathFor(m.id)} onClick={(e) => go(e, m.id, onGo)}>
      <img src={extras[m.id].hero?.thumb ?? `/art/${m.id}.svg`} alt="" width={60} height={40} decoding="async" />
      <span className="ix-hit-name">{m.name}{why && <small>{why}</small>}</span>
      <span className="ix-hit-year">{fmtYear(m.start)}</span>
    </a>
  );
  const searching = query.trim() !== "";

  useEffect(() => {
    if (!open) return;
    setQuery("");
    body.current?.scrollTo(0, 0);
    // En pantallas táctiles no se enfoca solo, para que el teclado no tape el índice
    if (matchMedia("(hover: hover)").matches) input.current?.focus();
  }, [open]);

  return (
    <div className={"index" + (open ? " open" : "")} inert={!open} role="dialog" aria-label="Índice de corrientes">
      <div className="index-head">
        <form className="ix-search" role="search" onSubmit={(e) => { e.preventDefault(); goFirst(); }}>
          <input
            ref={input}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Corriente, artista, obra o lugar"
            aria-label="Buscar en la línea de tiempo"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="go"
          />
        </form>
        <span className="mono ix-count" role="status">
          {searching ? `${total} ${total === 1 ? "resultado" : "resultados"}` : `${LAYOUT.nodes.length} corrientes`}
        </span>
        <button className="panel-close" onClick={onClose} aria-label="Cerrar índice">×</button>
      </div>
      <div className="index-body" ref={body}>
        {!searching ? <div className="ix-cols"><IndexList onGo={onGo} /></div> : total === 0 ? (
          <p className="ix-empty">Nada coincide con «{query.trim()}». Prueba con otro artista, obra o lugar.</p>
        ) : (
          <>
            {named.map(row)}
            {people.map((a) => (
              <a key={a.slug} className="ix-hit" href={artistPath(a.slug)} onClick={(e) => go(e, a.slug, onArtist)}>
                <img src={artistThumb(a, extras)} alt="" width={60} height={40} decoding="async" />
                <span className="ix-hit-name">{a.name}<small>Artista</small></span>
                <span className="ix-hit-year">{a.dates}</span>
              </a>
            ))}
            {rest.map(row)}
          </>
        )}
      </div>
    </div>
  );
}

const IndexList = memo(function IndexList({ onGo }: { onGo: (id: string) => void }) {
  return (
    <>
      {ERAS.map((era, i) => {
        const ps = LAYOUT.principals.filter((p) => eraFor(p).id === era.id);
        if (!ps.length) return null;
        return (
          <div className="ix-era" key={era.id}>
            <span className="mono">{String(i + 1).padStart(2, "0")} / {era.name}</span>
            {ps.map((p) => (
              <div key={p.id}>
                <a className="ix-row" href={pathFor(p.id)} onClick={(e) => go(e, p.id, onGo)}>
                  <span>{p.name}</span><span>{fmtYear(p.start)}</span>
                </a>
                {p.children.map((c) => (
                  <a key={c.id} className="ix-row sec" href={pathFor(c.id)} onClick={(e) => go(e, c.id, onGo)}>
                    <span>{c.name}</span><span>{fmtYear(c.start)}</span>
                  </a>
                ))}
              </div>
            ))}
          </div>
        );
      })}
    </>
  );
});
