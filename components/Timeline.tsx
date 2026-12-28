"use client";

import { memo, useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import {
  ERAS, LAYOUT, MAJOR_TICKS, TICKS, TOTAL_X, eraFor, fmtRange, fmtYear, frameOf, yearToX, type Node,
} from "@/lib/timeline";
import type { Extra, Work } from "@/lib/extras";
import { createEngine, type Engine } from "./engine";
import { sfx } from "@/lib/sound";

const { byId, principals, secondaries, links } = LAYOUT;
const SITE_TITLE = "Historia del Arte";
const artSrc = (id: string, animated = false) => `/art/${id}${animated ? ".anim" : ""}.svg`;
const pathFor = (id: string | null) => (id ? `/corriente/${id}` : "/");
const idFromPath = (p: string) => {
  const m = p.match(/^\/corriente\/([^/]+)/);
  return m && byId[m[1]] ? m[1] : null;
};

// ───────── Lienzo estático (nunca se vuelve a renderizar; el motor lo mueve) ─────────
const Canvas = memo(function Canvas() {
  const ordered = [...principals, ...secondaries];
  return (
    <>
      <svg className="links" aria-hidden="true">
        {links.map((l) => <path key={l.id} data-id={l.id} d={l.d} />)}
      </svg>

      <div className="intro" style={{ left: LAYOUT.bounds.minX + 100, top: 0 }}>
        <span className="mono">
          40.000 años · {principals.length} corrientes principales · {secondaries.length} derivadas
        </span>
        <h1>Historia<br />del arte</h1>
        <p>
          De las paredes de una cueva a los modelos generativos. Las tarjetas grandes son corrientes principales;
          las pequeñas nacieron de ellas y se conectan con una línea. Cada marco cambia con la época.
        </p>
        <div className="legend">
          <span><i className="lp" />Principal</span>
          <span><i className="ls" />Derivada</span>
          <span><i className="ll" />Linaje</span>
        </div>
      </div>

      {ordered.map((m, i) => (
        <a
          key={m.id}
          href={pathFor(m.id)}
          className={"card" + (m.parent ? " sec" : "")}
          data-id={m.id}
          draggable={false}
          aria-label={`${m.name}, ${fmtRange(m)}`}
          style={{ left: m.x, top: m.y, width: m.w, animationDelay: `${Math.min(i * 25, 900)}ms` }}
          onClick={(e) => {
            // El clic de ratón lo resuelve el motor (distingue arrastre de clic). Aquí solo teclado y ⌘/Ctrl+clic.
            if (e.metaKey || e.ctrlKey) return;
            e.preventDefault();
            if (e.detail === 0) window.dispatchEvent(new CustomEvent("timeline:open", { detail: m.id }));
          }}
        >
          <span className="frame" data-frame={frameOf(m)}>
            <span className="pic"><img src={artSrc(m.id)} alt="" width={300} height={200} decoding="async" draggable={false} /></span>
          </span>
          <span className="cap">
            <span className="cap-meta">
              {m.parent ? (
                <span>↳ {byId[m.parent].name}</span>
              ) : (
                <>
                  <b>{m.n}</b>
                  <span>{fmtRange(m)}</span>
                </>
              )}
            </span>
            <span className="cap-name">{m.name}</span>
          </span>
        </a>
      ))}
    </>
  );
});

const Ruler = memo(function Ruler() {
  return (
    <>
      {TICKS.map((t) => (
        <div key={t} className={"tick" + (MAJOR_TICKS.has(t) ? " major" : "")} data-x={yearToX(t)}>
          <span>{fmtYear(t)}</span>
        </div>
      ))}
    </>
  );
});

const EraMarks = memo(function EraMarks() {
  return (
    <>
      {ERAS.map((e, i) => (
        <div key={e.id} className="era" data-x={yearToX(e.start) - (i === 0 ? 0 : 40)}>
          <span className="era-label">
            {String(i + 1).padStart(2, "0")} / {e.name} · {fmtYear(e.start)}
          </span>
          <span className="era-big">{e.name}</span>
        </div>
      ))}
    </>
  );
});

// ───────── Panel de detalle ─────────
function Chip({ m, onGo }: { m: Node; onGo: (id: string) => void }) {
  return (
    <a className="chip" href={pathFor(m.id)} onClick={(e) => go(e, m.id, onGo)}>
      {m.name}
      <small>{fmtYear(m.start)}</small>
    </a>
  );
}
function go(e: MouseEvent, id: string, onGo: (id: string) => void) {
  if (e.metaKey || e.ctrlKey) return;
  e.preventDefault();
  onGo(id);
}

// ───────── Ancho del panel: riel arrastrable medido en caracteres ─────────
const PANEL_DEFAULT = 460, PANEL_MIN = 380, PANEL_PAD = 56; // PANEL_PAD = relleno horizontal del cuerpo
const WIDTH_KEY = "historia-arte:panel-width";

function usePanelWidth(onResized: () => void) {
  const [width, setWidth] = useState(PANEL_DEFAULT);
  const [dragging, setDragging] = useState(false);
  const chPx = useRef(8.6);
  const maxW = () => Math.max(PANEL_MIN, Math.min(innerWidth - 120, 1200));
  // Ajusta al carácter entero más cercano para que el ancho avance "por muescas"
  const snap = (w: number) => {
    const c = chPx.current;
    return Math.round(PANEL_PAD + Math.round((Math.min(Math.max(w, PANEL_MIN), maxW()) - PANEL_PAD) / c) * c);
  };
  const toCh = (w: number) => Math.round((w - PANEL_PAD) / chPx.current);

  useEffect(() => {
    // Ancho real de 1ch con la tipografía del panel
    const probe = document.createElement("span");
    probe.style.cssText = "position:absolute;visibility:hidden;font:16px var(--sans);width:10ch";
    document.body.appendChild(probe);
    chPx.current = probe.getBoundingClientRect().width / 10 || 8.6;
    probe.remove();
    try {
      const saved = Number(localStorage.getItem(WIDTH_KEY));
      if (saved) setWidth(snap(saved));
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const commit = (w: number) => {
    try { localStorage.setItem(WIDTH_KEY, String(w)); } catch {}
    onResized();
  };
  const set = (w: number, sound = true) => {
    setWidth((cur) => {
      const next = snap(w);
      if (next !== cur && sound) sfx().play(toCh(next) % 10 === 0 ? "tickMajor" : "tick", { minGap: 0.012 });
      return next;
    });
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    e.preventDefault();
    sfx().unlock();
    const startX = e.clientX, startW = width;
    let last = startW;
    setDragging(true);
    const move = (ev: PointerEvent) => {
      last = snap(startW + (startX - ev.clientX));
      set(last);
    };
    const up = () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      setDragging(false);
      commit(last);
    };
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = (e.shiftKey ? 10 : 1) * chPx.current;
    if (e.key === "ArrowLeft") { e.preventDefault(); e.stopPropagation(); const w = snap(width + step); set(w); commit(w); }
    if (e.key === "ArrowRight") { e.preventDefault(); e.stopPropagation(); const w = snap(width - step); set(w); commit(w); }
  };
  const reset = () => { set(PANEL_DEFAULT); commit(PANEL_DEFAULT); };

  return { width, ch: toCh(width), dragging, onPointerDown, onKeyDown, reset, maxCh: () => toCh(maxW()) };
}

function Panel({ id, extras, onGo, onClose, onResized }: { id: string | null; extras: Record<string, Extra>; onGo: (id: string) => void; onClose: () => void; onResized: () => void }) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const size = usePanelWidth(onResized);
  const [spot, setSpot] = useState<number | null>(null);
  const [shown, setShown] = useState(id);
  const [prev, setPrev] = useState<string | null>(null);
  if (id && id !== shown) { // conserva el contenido durante la animación de cierre
    setPrev(shown);
    setShown(id);
    setSpot(null);
  }
  useEffect(() => { bodyRef.current?.scrollTo(0, 0); }, [id]);
  const m = shown ? byId[shown] : null;
  // El barrido de la imagen sigue el sentido del tiempo: hacia adelante entra desde la izquierda.
  const dir = m && prev ? (m.start >= byId[prev].start ? "fwd" : "rev") : "";
  const ex = m ? extras[m.id] : null;
  const s0 = m ? yearToX(m.start) / TOTAL_X : 0, s1 = m ? yearToX(m.end) / TOTAL_X : 0;

  return (
    <aside
      className={"panel" + (id ? " open" : "") + (size.dragging ? " resizing" : "")}
      style={{ "--pw": `${size.width}px` } as React.CSSProperties}
      inert={!id}
      aria-labelledby="pTitle"
    >
      <div className="p-rail" onPointerDown={size.onPointerDown} onDoubleClick={size.reset}>
        <span
          className="p-handle"
          role="separator"
          aria-orientation="vertical"
          aria-label="Ancho del panel"
          aria-valuenow={size.ch}
          aria-valuemin={Math.round((PANEL_MIN - PANEL_PAD) / 8.6)}
          tabIndex={0}
          onKeyDown={size.onKeyDown}
          title="Arrastra para ampliar · doble clic para restablecer"
        />
        <span className="p-readout">{size.ch}ch</span>
      </div>
      <button className="panel-close" onClick={onClose} aria-label="Cerrar">×</button>
      <div className="panel-body" ref={bodyRef} tabIndex={-1}>
        {m && (
          <>
            <header className="p-head">
            <div className="p-meta mono">
              <span className="tag">{m.parent ? "Derivada" : `Principal ${m.n}`}</span>
              <span>{eraFor(m).name}</span>
            </div>
            <h2 className="p-title" id="pTitle">{m.name}</h2>
            <div className="p-dates">{fmtRange(m)}</div>
            <div className="p-place">{m.place}</div>
            <div className="p-bar" title="Posición en la línea de tiempo">
              <i style={{ left: `${(s0 * 100).toFixed(2)}%`, width: `${((s1 - s0) * 100).toFixed(2)}%` }} />
            </div>
            </header>
            <div className="p-cols">
            <div className="p-visual">
            <div className="p-art frame" data-frame={frameOf(m)}>
              <div className="pic p-pic">
                {prev && prev !== m.id && (
                  <img key={`out-${prev}`} className="out" src={artSrc(prev, true)} alt="" width={300} height={200} onAnimationEnd={() => setPrev(null)} />
                )}
                <img key={m.id} className={dir ? `in ${dir}` : ""} src={artSrc(m.id, true)} alt={`Composición que evoca ${m.name}`} width={300} height={200} />
              </div>
              <div className="hotspots" key={`hs-${m.id}`}>
                {ex?.ann.map((a, i) => (
                  <button
                    key={i}
                    className={"hs" + (spot === i ? " on" : "")}
                    style={{ left: `${a.x}%`, top: `${a.y}%`, animationDelay: `${500 + i * 120}ms` }}
                    onPointerEnter={() => setSpot(i)}
                    onPointerLeave={() => setSpot(null)}
                    onFocus={() => setSpot(i)}
                    onBlur={() => setSpot(null)}
                    aria-label={`${i + 1}. ${a.title}`}
                  >
                    {i + 1}
                    <span className="hs-tip" data-side={a.x > 60 ? "l" : "r"}>{a.title}</span>
                  </button>
                ))}
              </div>
            </div>
            {ex && ex.palette.length > 0 && <Palette colors={ex.palette} />}
            </div>
            <div className="p-text">
            <p className="p-desc">{m.desc}</p>
            {ex && ex.ann.length > 0 && (
              <div className="p-sec">
                <h3>Qué mirar</h3>
                <ol className="p-ann">
                  {ex.ann.map((a, i) => (
                    <li key={`${m.id}-${i}`} className={spot === i ? "on" : ""} onPointerEnter={() => setSpot(i)} onPointerLeave={() => setSpot(null)}>
                      <b>{i + 1}</b>
                      <span><strong>{a.title}</strong>{a.note}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {m.parent && (
              <div className="p-sec">
                <h3>Nace de</h3>
                <div className="chips"><Chip m={byId[m.parent]} onGo={onGo} /></div>
              </div>
            )}
            {m.children.length > 0 && (
              <div className="p-sec">
                <h3>Corrientes que derivan</h3>
                <div className="chips">{m.children.map((c) => <Chip key={c.id} m={c} onGo={onGo} />)}</div>
              </div>
            )}
            <Works works={ex?.works ?? []} empty={ex?.noWorks} />
            <List title="Rasgos" items={m.traits} />
            <List title="Artistas" items={m.artists} />
            <List title="Obras clave" items={m.works} />
            </div>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
function Palette({ colors }: { colors: Extra["palette"] }) {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = (hex: string) => {
    navigator.clipboard?.writeText(hex).then(() => {
      setCopied(hex);
      setTimeout(() => setCopied((c) => (c === hex ? null : c)), 1200);
    });
  };
  return (
    <div className="palette" aria-label="Paleta de la composición">
      <div className="pal-bar">
        {colors.map((c) => (
          <button key={c.hex} style={{ background: c.hex, flexGrow: Math.max(c.share, 0.06) }} onClick={() => copy(c.hex)} title={`Copiar ${c.hex}`} aria-label={`Copiar ${c.hex}`} />
        ))}
      </div>
      <div className="pal-hex">
        {colors.map((c) => (
          <button key={c.hex} onClick={() => copy(c.hex)}>
            <i style={{ background: c.hex }} />
            {copied === c.hex ? "Copiado" : c.hex}
          </button>
        ))}
      </div>
    </div>
  );
}

// ───────── Obras reales de dominio público ─────────
function Works({ works, empty }: { works: Work[]; empty?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => setOpen(null), [works]);
  useEffect(() => {
    if (open === null) return;
    // Captura: Esc y flechas se resuelven aquí antes que el lienzo y el panel
    const onKey = (e: KeyboardEvent) => {
      if (!["Escape", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
      e.stopImmediatePropagation();
      e.preventDefault();
      if (e.key === "Escape") setOpen(null);
      else setOpen((i) => (i === null ? i : (i + (e.key === "ArrowRight" ? 1 : -1) + works.length) % works.length));
    };
    addEventListener("keydown", onKey, true);
    return () => removeEventListener("keydown", onKey, true);
  }, [open, works.length]);
  const w = open !== null ? works[open] : null;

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
                <span className="work-meta">{[wk.artist, wk.date].filter(Boolean).join(" · ")}</span>
              </button>
            ))}
          </div>
          <p className="works-credit">Imágenes de dominio público (CC0) de The Met y el Cleveland Museum of Art.</p>
        </>
      )}
      {w && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={w.title} onClick={() => setOpen(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img key={w.image} src={w.image} alt={w.title} />
            <figcaption>
              <div>
                <strong>{w.title}</strong>
                <span>{[w.artist, w.date].filter(Boolean).join(" · ")}</span>
              </div>
              <a href={w.url} target="_blank" rel="noopener noreferrer">{w.museum} ↗</a>
            </figcaption>
          </figure>
          {works.length > 1 && (
            <>
              <button className="lb-nav prev" aria-label="Anterior" onClick={(e) => { e.stopPropagation(); setOpen((open! - 1 + works.length) % works.length); }}>‹</button>
              <button className="lb-nav next" aria-label="Siguiente" onClick={(e) => { e.stopPropagation(); setOpen((open! + 1) % works.length); }}>›</button>
            </>
          )}
          <button className="panel-close lb-close" aria-label="Cerrar" onClick={() => setOpen(null)}>×</button>
          <span className="lb-count mono">{open! + 1} / {works.length}</span>
        </div>
      )}
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="p-sec">
      <h3>{title}</h3>
      <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

// ───────── Índice ─────────
const IndexList = memo(function IndexList({ onGo }: { onGo: (id: string) => void }) {
  return (
    <>
      {ERAS.map((era, i) => {
        const ps = principals.filter((p) => eraFor(p).id === era.id);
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

// ───────── Sonido ─────────
function SoundToggle() {
  const [on, setOn] = useState(true);
  useEffect(() => setOn(sfx().enabled), []);
  return (
    <button
      className={"sound" + (on ? " on" : "")}
      aria-pressed={on}
      aria-label={on ? "Silenciar sonido" : "Activar sonido"}
      title={on ? "Silenciar" : "Activar sonido"}
      onClick={() => {
        const next = !on;
        sfx().setEnabled(next);
        setOn(next);
        if (next) setTimeout(() => sfx().play("tickMajor", { minGap: 0 }), 30);
      }}
    >
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <path d="M2 6h3l4-3v10L5 10H2z" fill="currentColor" />
        {on ? (
          <path d="M11 5.5a3.5 3.5 0 0 1 0 5M12.8 3.6a6 6 0 0 1 0 8.8" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        ) : (
          <path d="M11 6l4 4M15 6l-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        )}
      </svg>
    </button>
  );
}

// ───────── Componente principal ─────────
export default function Timeline({ initialId = null, extras }: { initialId?: string | null; extras: Record<string, Extra> }) {
  const [activeId, setActiveId] = useState<string | null>(initialId);
  const [indexOpen, setIndexOpen] = useState(false);
  const [hideSec, setHideSec] = useState(false);

  const engine = useRef<Engine | null>(null);
  const stage = useRef<HTMLElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const rulerTrack = useRef<HTMLDivElement>(null);
  const eraLayer = useRef<HTMLDivElement>(null);
  const hudYear = useRef<HTMLSpanElement>(null);
  const zoomVal = useRef<HTMLSpanElement>(null);
  const eraNav = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const state = useRef({ activeId, indexOpen, hideSec });
  state.current = { activeId, indexOpen, hideSec };

  const open = useCallback((id: string | null, push = true) => {
    if (id && state.current.hideSec && byId[id].parent) setHideSec(false);
    // Al cerrar, el panel queda inerte: si tenía el foco, vuelve a la tarjeta
    if (!id && state.current.activeId && document.activeElement?.closest(".panel")) {
      world.current?.querySelector<HTMLElement>(`.card[data-id="${state.current.activeId}"]`)?.focus({ preventScroll: true });
    }
    setIndexOpen(false);
    setActiveId(id);
    if (push && location.pathname !== pathFor(id)) history.pushState(null, "", pathFor(id));
    document.title = id ? `${byId[id].name} · ${SITE_TITLE}` : SITE_TITLE;
  }, []);
  const close = useCallback(() => open(null), [open]);

  // Motor
  useEffect(() => {
    const e = createEngine(
      {
        stage: stage.current!, world: world.current!, rulerTrack: rulerTrack.current!, eraLayer: eraLayer.current!,
        hudYear: hudYear.current!, zoomVal: zoomVal.current!, eraNav: eraNav.current!,
      },
      {
        onOpen: (id) => open(id),
        onEscape: () => (state.current.indexOpen ? setIndexOpen(false) : open(null)),
        isBlocked: () => state.current.indexOpen,
        panelWidth: () => panelRef.current?.querySelector<HTMLElement>(".panel")?.offsetWidth ?? 460,
      },
    );
    engine.current = e;
    // Se espera a que el panel aplique su ancho guardado antes de centrar la tarjeta
    if (initialId) requestAnimationFrame(() => requestAnimationFrame(() => e.setActive(initialId, { instant: true })));
    const onKeyOpen = (ev: Event) => open((ev as CustomEvent<string>).detail);
    const onPop = () => open(idFromPath(location.pathname), false);
    addEventListener("timeline:open", onKeyOpen);
    addEventListener("popstate", onPop);
    return () => {
      e.destroy();
      removeEventListener("timeline:open", onKeyOpen);
      removeEventListener("popstate", onPop);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sincroniza la tarjeta activa con el motor
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    engine.current?.setActive(activeId);
  }, [activeId]);

  // Si se ocultan las derivadas con una derivada abierta, se cierra
  useEffect(() => {
    if (hideSec && activeId && byId[activeId].parent) close();
  }, [hideSec, activeId, close]);

  return (
    <div className={"app" + (hideSec ? " hide-sec" : "")}>
      <header className="topbar">
        <a className="brand" href="/" aria-label="Volver al inicio" onClick={(e) => { e.preventDefault(); close(); engine.current?.goHome(); }}>
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-name">{SITE_TITLE}</span>
        </a>
        <nav className="eras" ref={eraNav} aria-label="Épocas">
          {ERAS.map((e, i) => (
            <button key={e.id} onClick={() => engine.current?.goEra(i)}>{e.name}</button>
          ))}
        </nav>
        <div className="actions">
          <button className="btn-ghost" aria-pressed={hideSec} onClick={() => setHideSec((v) => !v)}>
            Solo principales
          </button>
          <button className="btn-primary" onClick={() => setIndexOpen(true)}>
            Índice <span aria-hidden="true">›</span>
          </button>
        </div>
      </header>

      <div className="era-layer" ref={eraLayer} aria-hidden="true"><EraMarks /></div>

      <main className="stage" ref={stage} tabIndex={0} aria-label="Línea de tiempo. Arrastra o usa la rueda para moverte.">
        <div className="world" ref={world}><Canvas /></div>
      </main>

      <div className="ruler" aria-hidden="true">
        <div className="ruler-track" ref={rulerTrack}><Ruler /></div>
        <div className="ruler-needle" />
      </div>

      <div className="hud">
        <span className="hud-swipe">Desliza <i aria-hidden="true">→</i></span>
        <span className="hud-hint">Arrastra / scroll para moverte</span>
        <span className="hud-sep">/</span>
        <span className="hud-year" ref={hudYear}>—</span>
      </div>

      <div className="zoom" aria-label="Zoom">
        <button onClick={() => engine.current?.zoomBy(0.8)} aria-label="Alejar">−</button>
        <span ref={zoomVal}>100%</span>
        <button onClick={() => engine.current?.zoomBy(1.25)} aria-label="Acercar">+</button>
        <SoundToggle />
      </div>

      <div ref={panelRef}>
        <Panel id={activeId} extras={extras} onGo={open} onClose={close} onResized={() => engine.current?.refocus()} />
      </div>

      <div className={"index" + (indexOpen ? " open" : "")} aria-hidden={!indexOpen}>
        <div className="index-head">
          <span className="mono">Índice de corrientes</span>
          <button className="panel-close" onClick={() => setIndexOpen(false)} aria-label="Cerrar índice">×</button>
        </div>
        <div className="index-body"><IndexList onGo={open} /></div>
      </div>
    </div>
  );
}
