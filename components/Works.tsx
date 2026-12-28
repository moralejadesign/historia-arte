"use client";

import { getImageProps } from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Work } from "@/lib/extras";

const credit = (w: Work) => [w.artist, w.date].filter(Boolean).join(" · ");

// ───────── Obras reales de dominio público ─────────
export function Works({ works, empty }: { works: Work[]; empty?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => setOpen(null), [works]);

  return (
    <div className="p-sec">
      <h3>Obras en museos</h3>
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
          <p className="works-credit">Imágenes de dominio público (CC0) de The Met y el Cleveland Museum of Art.</p>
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
            <span>{credit(w)}</span>
          </div>
          <a href={w.url} target="_blank" rel="noopener noreferrer">{w.museum} ↗</a>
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
