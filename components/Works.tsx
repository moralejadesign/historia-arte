"use client";

import { getImageProps } from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Extra, Work } from "@/lib/extras";
import { Credit } from "./ArtistLink";
import { Hotspots, type SpotProps } from "./Hotspots";

const onCommons = (w: Work) => w.url.includes("wikimedia.org");

/** Crédito de la foto, cuando su licencia obliga a citarla. */
export function PhotoCredit({ work }: { work: Pick<Work, "photo" | "license"> }) {
  if (!work.photo) return null;
  return work.license
    ? <a className="photo-credit" href={work.license} target="_blank" rel="noopener noreferrer">{work.photo}</a>
    : <span className="photo-credit">{work.photo}</span>;
}

/** Señal de que la imagen se abre a tamaño completo. */
const Expand = () => (
  <span className="expand" aria-hidden="true">
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9" />
    </svg>
  </span>
);

// ───────── Obra que representa a la corriente, entera y enmarcada ─────────
export function Hero({ hero, works, frame, ...spots }: { hero: NonNullable<Extra["hero"]>; works: Work[]; frame: string } & SpotProps) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <figure className="hero">
      <div className="p-art frame hero-frame" data-frame={frame} style={{ "--ar": hero.w / hero.h } as React.CSSProperties}>
        <button className="hero-open" onClick={() => setOpen(0)} aria-label={`Ampliar ${hero.title}`} title="Ver a tamaño completo">
          <span className="pic"><img src={hero.image} alt="" width={hero.w} height={hero.h} decoding="async" /></span>
          <Expand />
        </button>
        <Hotspots {...spots} />
      </div>
      <figcaption>
        <strong>{hero.title}</strong>
        {(hero.artist || hero.date) && <span><Credit work={hero} /></span>}
        <span>{hero.museum}</span>
        <PhotoCredit work={hero} />
      </figcaption>
      {open !== null && <Lightbox works={works} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </figure>
  );
}

// ───────── Obras reales de dominio público ─────────
export function Works({ works, empty, title = "Obras en museos" }: { works: Work[]; empty?: string; title?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => setOpen(null), [works]);

  return (
    <div className="p-sec">
      <h3>{title}</h3>
      {works.length === 0 ? (
        <p className="works-empty">{empty}</p>
      ) : (
        <>
          <div className="works">
            {works.map((wk, i) => (
              <div key={wk.url} className="work">
                <button className="work-open" onClick={() => setOpen(i)} aria-label={`Ver ${wk.title}`}>
                  <span className="work-img"><img src={wk.thumb} alt="" loading="lazy" decoding="async" /><Expand /></span>
                  <span className="work-title">{wk.title}</span>
                </button>
                <span className="work-meta"><Credit work={wk} /></span>
              </div>
            ))}
          </div>
          <p className="works-credit">Imágenes de dominio público o con licencia abierta: The Met, Cleveland Museum of Art y Wikimedia Commons.</p>
        </>
      )}
      {open !== null && works[open] && <Lightbox works={works} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
}

function Lightbox({ works, index, onIndex, onClose }: { works: Work[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const w = works[index];
  const step = (d: number) => onIndex((index + d + works.length) % works.length);

  // Diálogo modal nativo: retiene el foco dentro y lo devuelve a la miniatura al cerrarse
  useLayoutEffect(() => {
    const d = dialog.current!;
    d.showModal();
    closeBtn.current?.focus();
    return () => d.close();
  }, []);

  useEffect(() => {
    // Captura: Esc y flechas se resuelven aquí antes que el lienzo y el panel
    const onKey = (e: KeyboardEvent) => {
      if (!["Escape", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
      e.stopImmediatePropagation();
      e.preventDefault();
      if (e.key === "Escape") onClose();
      else step(e.key === "ArrowRight" ? 1 : -1);
    };
    addEventListener("keydown", onKey, true);
    return () => removeEventListener("keydown", onKey, true);
  });

  return (
    <dialog ref={dialog} className="lightbox" aria-label={w.title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={onClose}>
      <figure onClick={(e) => e.stopPropagation()}>
        <WorkImage key={w.image} work={w} />
        <figcaption>
          <div>
            <strong>{w.title}</strong>
            <span><Credit work={w} extra={onCommons(w) && w.museum} /></span>
            <PhotoCredit work={w} />
          </div>
          <a href={w.url} target="_blank" rel="noopener noreferrer">{onCommons(w) ? "Wikimedia Commons" : w.museum} ↗</a>
        </figcaption>
      </figure>
      {works.length > 1 && (
        <>
          <button className="lb-nav prev" aria-label="Anterior" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
          <button className="lb-nav next" aria-label="Siguiente" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
        </>
      )}
      <button ref={closeBtn} className="panel-close lb-close" aria-label="Cerrar" onClick={onClose}>×</button>
      <span className="lb-count mono">{index + 1} / {works.length}</span>
    </dialog>
  );
}

// Los originales de los museos pesan varios MB: se pide una versión optimizada y el original queda como respaldo.
function WorkImage({ work }: { work: Work }) {
  // Las obras representativas ya están optimizadas en el propio sitio
  if (work.image.startsWith("/")) return <img src={work.image} alt={work.title} />;
  return onCommons(work) ? <CommonsImage work={work} /> : <RemoteImage work={work} />;
}
// Commons ya entrega un tamaño moderado; si falla, queda la miniatura.
function CommonsImage({ work }: { work: Work }) {
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  return (
    <>
      {state === "loading" && <span className="lb-wait mono" role="status">Cargando…</span>}
      <img
        src={state === "failed" ? work.thumb : work.image}
        alt={work.title}
        referrerPolicy="no-referrer"
        onLoad={() => setState((s) => (s === "loading" ? "ready" : s))}
        onError={() => setState("failed")}
      />
    </>
  );
}
function RemoteImage({ work }: { work: Work }) {
  const [state, setState] = useState<"loading" | "ready" | "original">("loading");
  const { props } = getImageProps({
    src: work.image, alt: work.title, width: 1200, height: 1200, sizes: "(max-width: 900px) 100vw, 900px", loading: "eager",
  });
  return (
    <>
      {state === "loading" && <span className="lb-wait mono" role="status">Cargando…</span>}
      {state === "original"
        ? <img src={work.image} alt={work.title} />
        : <img {...props} onLoad={() => setState("ready")} onError={() => setState("original")} />}
    </>
  );
}
