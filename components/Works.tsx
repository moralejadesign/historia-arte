"use client";

import { getImageProps } from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Extra, Work } from "@/lib/extras";

const credit = (w: Work) => [w.artist, w.date].filter(Boolean).join(" · ");
const onCommons = (w: Work) => w.url.includes("wikimedia.org");

/** Crédito de la foto, cuando su licencia obliga a citarla. */
function PhotoCredit({ work }: { work: Work }) {
  if (!work.photo) return null;
  return work.license
    ? <a className="photo-credit" href={work.license} target="_blank" rel="noopener noreferrer">{work.photo}</a>
    : <span className="photo-credit">{work.photo}</span>;
}

// ───────── Obra que representa a la corriente, entera y enmarcada ─────────
export function Hero({ hero, works, frame }: { hero: NonNullable<Extra["hero"]>; works: Work[]; frame: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <figure className="hero">
      <button
        className="p-art frame hero-frame"
        data-frame={frame}
        style={{ "--ar": hero.w / hero.h } as React.CSSProperties}
        onClick={() => setOpen(0)}
        aria-label={`Ampliar ${hero.title}`}
      >
        <span className="pic"><img src={hero.image} alt="" width={hero.w} height={hero.h} decoding="async" /></span>
      </button>
      <figcaption>
        <strong>{hero.title}</strong>
        {credit(hero) && <span>{credit(hero)}</span>}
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
              <button key={wk.url} className="work" onClick={() => setOpen(i)} aria-label={`Ver ${wk.title}`}>
                <span className="work-img"><img src={wk.thumb} alt="" loading="lazy" decoding="async" /></span>
                <span className="work-title">{wk.title}</span>
                <span className="work-meta">{credit(wk)}</span>
              </button>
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
            <span>{[credit(w), onCommons(w) && w.museum].filter(Boolean).join(" · ")}</span>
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
  return work.image.startsWith("/") ? <img src={work.image} alt={work.title} /> : <RemoteImage work={work} />;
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
