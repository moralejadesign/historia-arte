"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import {
  ERAS, LAYOUT, MAJOR_TICKS, TICKS, TOTAL_X, eraFor, fmtRange, fmtYear, frameOf, yearToX, type Node,
} from "@/lib/timeline";
import type { Extra } from "@/lib/extras";
import { createEngine, type Engine } from "./engine";
import { sfx } from "@/lib/sound";
import { IndexPanel } from "./IndexPanel";
import { artistPath, go, pathFor } from "./nav";
import { artistBySlug, artistOf, mainMovement, movementsOf } from "@/lib/artists";
import { ArtistNav, Prose } from "./ArtistLink";
import { ArtistList, ArtistSheet } from "./ArtistSheet";
import { Hero, Works } from "./Works";
import { Hotspots } from "./Hotspots";

const { byId, principals, secondaries, links } = LAYOUT;
// Orden cronológico para pasar de una corriente a la anterior o la siguiente
const CHRONO = [...principals, ...secondaries].sort((a, b) => a.start - b.start);
const SITE_TITLE = "Historia del Arte";
const NOTICE = "Página educativa sin ánimo de lucro, creada solo para aprender sobre historia del arte.";
const artSrc = (id: string, animated = false) => `/art/${id}${animated ? ".anim" : ""}.svg`;
const artistFromPath = (p: string) => {
  const m = p.match(/^\/artista\/([^/]+)/);
  return m && artistBySlug[m[1]] ? m[1] : null;
};
const idFromPath = (p: string) => {
  const m = p.match(/^\/corriente\/([^/]+)/);
  return m && byId[m[1]] ? m[1] : null;
};

// ───────── Lienzo estático (nunca se vuelve a renderizar; el motor lo mueve) ─────────
const Canvas = memo(function Canvas({ home, extras }: { home: boolean; extras: Record<string, Extra> }) {
  // Cada página tiene un solo h1: el título del sitio en la portada, el de la corriente en su página
  const Title = home ? "h1" : "div";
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
        <Title className="intro-title">Historia<br />del arte</Title>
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

      {ordered.map((m, i) => {
        const hero = extras[m.id].hero;
        return (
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
            <span className="pic" data-real={hero ? "" : undefined}>
              <img src={`/obras/${m.id}-ascii.webp`} alt="" width={300} height={200} loading="lazy" decoding="async" draggable={false} />
              {hero && <span className="pic-credit">{hero.title}{hero.artist && <> · <span data-artist={artistOf(hero)?.slug}>{hero.artist}</span></>}</span>}
            </span>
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
        );
      })}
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
/** Composición animada, o fija si se prefiere menos movimiento (algunas se animan dentro del propio SVG). */
function Art({ id, ...img }: { id: string } & React.ComponentProps<"img">) {
  return (
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcSet={artSrc(id)} />
      <img {...img} src={artSrc(id, true)} width={300} height={200} />
    </picture>
  );
}
function Step({ m, dir, onGo }: { m?: Node; dir: "prev" | "next"; onGo: (id: string) => void }) {
  if (!m) return <span />;
  const label = dir === "prev" ? "Anterior" : "Siguiente";
  return (
    <a className={`p-step ${dir}`} href={pathFor(m.id)} aria-label={`${label}: ${m.name}`} onClick={(e) => go(e, m.id, onGo)}>
      <small>{dir === "prev" ? `← ${label}` : `${label} →`}</small>
      <span>{m.name}</span>
    </a>
  );
}
function Chip({ m, onGo }: { m: Node; onGo: (id: string) => void }) {
  return (
    <a className="chip" href={pathFor(m.id)} onClick={(e) => go(e, m.id, onGo)}>
      {m.name}
      <small>{fmtYear(m.start)}</small>
    </a>
  );
}
// ───────── Ancho del panel: riel arrastrable medido en caracteres ─────────
// Por defecto ocupa media pantalla (lo resuelve el CSS); al arrastrar el riel pasa a un ancho propio que se recuerda.
const PANEL_MIN = 380, PANEL_PAD = 56; // PANEL_PAD = relleno horizontal del cuerpo
const WIDTH_KEY = "historia-arte:panel-width-2";

function usePanelWidth(onResized: () => void) {
  const [custom, setCustom] = useState<number | null>(null);
  const [half, setHalf] = useState(720);
  const width = custom ?? half;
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
    const measure = () => setHalf(Math.max(PANEL_MIN, innerWidth / 2));
    measure();
    addEventListener("resize", measure);
    try {
      const saved = Number(localStorage.getItem(WIDTH_KEY));
      if (saved) setCustom(snap(saved));
    } catch {}
    return () => removeEventListener("resize", measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const commit = (w: number) => {
    try { localStorage.setItem(WIDTH_KEY, String(w)); } catch {}
    onResized();
  };
  const set = (w: number, sound = true) => {
    setCustom((cur) => {
      const next = snap(w);
      if (next !== (cur ?? half) && sound) sfx().play(toCh(next) % 10 === 0 ? "tickMajor" : "tick", { minGap: 0.012 });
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
  const reset = () => {
    setCustom(null);
    try { localStorage.removeItem(WIDTH_KEY); } catch {}
    requestAnimationFrame(onResized); // con el nuevo ancho ya aplicado
  };

  return { custom, ch: toCh(width), dragging, onPointerDown, onKeyDown, reset, maxCh: () => toCh(maxW()) };
}

function Panel({ id, artist, asPage, onlyMain, extras, onGo, onArtist, onClose, onResized }: { id: string | null; artist: string | null; onArtist: (slug: string) => void; asPage: boolean; onlyMain: boolean; extras: Record<string, Extra>; onGo: (id: string) => void; onClose: () => void; onResized: () => void }) {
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
  const [sheet, setSheet] = useState(artist);
  if (id && artist !== sheet) setSheet(artist); // igual: la ficha no cambia mientras el panel se cierra
  const a = sheet ? artistBySlug[sheet] : null;
  // Al volver de una ficha se recupera la posición que tenía la corriente
  const last = useRef({ id, artist, top: 0 });
  const openArtist = (slug: string) => {
    if (!artist) last.current.top = bodyRef.current?.scrollTop ?? 0;
    onArtist(slug);
  };
  useEffect(() => {
    const was = last.current, back = !artist && !!was.artist && was.id === id;
    if (was.id === id && was.artist === artist) return;
    bodyRef.current?.scrollTo(0, back ? was.top : 0);
    // El enlace pulsado desaparece con el cambio de contenido: el foco pasa al panel
    if (id && was.artist !== artist && document.activeElement === document.body) bodyRef.current?.focus({ preventScroll: true });
    last.current = { id, artist, top: artist ? was.top : 0 };
  }, [id, artist]);
  const m = shown ? byId[shown] : null;
  const ex = m ? extras[m.id] : null;
  const hero = ex?.hero;
  // Solo hay barrido entre dos ilustraciones; las obras reales se muestran sin transición.
  const from = m && prev && prev !== m.id && !hero && !extras[prev].hero ? prev : null;
  // El barrido de la imagen sigue el sentido del tiempo: hacia adelante entra desde la izquierda.
  const dir = m && from ? (m.start >= byId[from].start ? "fwd" : "rev") : "";
  const order = onlyMain ? principals : CHRONO;
  const at = m ? order.indexOf(m) : -1;
  const Title = asPage ? "h1" : "h2";
  const s0 = m ? yearToX(m.start) / TOTAL_X : 0, s1 = m ? yearToX(m.end) / TOTAL_X : 0;

  return (
    <aside
      className={"panel" + (id ? " open" : "") + (size.dragging ? " resizing" : "")}
      style={size.custom ? { "--pw": `${size.custom}px` } as React.CSSProperties : undefined}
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
      <ArtistNav value={{ onArtist: openArtist, current: a?.slug ?? null }}>
      <div className="panel-body" ref={bodyRef} tabIndex={-1}>
        {m && a && (
          <>
            <ArtistSheet
              key={a.slug} a={a} from={m} extras={extras} Title={Title}
              chip={(x) => <Chip key={x.id} m={x} onGo={onGo} />}
              onBack={(e) => go(e, m.id, onGo)}
            />
            <p className="p-notice">{NOTICE}</p>
          </>
        )}
        {m && !a && (
          <>
            <header className="p-head">
            <div className="p-meta mono">
              <span className="tag">{m.parent ? "Derivada" : `Principal ${m.n}`}</span>
              <span>{eraFor(m).name}</span>
            </div>
            <Title className="p-title" id="pTitle">{m.name}</Title>
            <div className="p-dates">{fmtRange(m)}</div>
            <div className="p-place">{m.place}</div>
            <div className="p-bar" title="Posición en la línea de tiempo">
              <i style={{ left: `${(s0 * 100).toFixed(2)}%`, width: `${((s1 - s0) * 100).toFixed(2)}%` }} />
            </div>
            </header>
            <div className="p-cols">
            <div className="p-visual">
            {hero && ex ? (
              <Hero key={`obra-${m.id}`} hero={hero} works={ex.works} frame={frameOf(m)} ann={ex.ann} spot={spot} setSpot={setSpot} />
            ) : (
              <div className="p-art frame" data-frame={frameOf(m)}>
                <div className="pic p-pic">
                  {from && <Art key={`out-${from}`} id={from} className="out" alt="" onAnimationEnd={() => setPrev(null)} />}
                  <Art key={m.id} id={m.id} className={from ? `in ${dir}` : ""} alt={`Composición que evoca ${m.name}`} />
                </div>
                {ex && <Hotspots key={`hs-${m.id}`} ann={ex.ann} spot={spot} setSpot={setSpot} />}
              </div>
            )}
            {ex && ex.palette.length > 0 && <Palette colors={ex.palette} />}
            </div>
            <div className="p-text">
            <p className="p-desc"><Prose>{m.desc}</Prose></p>
            {ex && ex.ann.length > 0 && (
              <div className="p-sec">
                <h3>Qué mirar</h3>
                <ol className="p-ann">
                  {ex.ann.map((a, i) => (
                    <li key={`${m.id}-${i}`} className={spot === i ? "on" : ""} onPointerEnter={() => setSpot(i)} onPointerLeave={() => setSpot(null)}>
                      <b>{i + 1}</b>
                      <span><strong>{a.title}</strong><Prose>{a.note}</Prose></span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {!hero ? <Works works={ex?.works ?? []} empty={ex?.noWorks} />
              : ex && ex.works.length > 1 && <Works title="Más obras" works={ex.works.slice(1)} />}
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
            <List title="Rasgos" items={m.traits} />
            <ArtistList names={m.artists} extras={extras} onArtist={openArtist} />
            <List title="Obras clave" items={m.works} />
            </div>
            </div>
            <p className="p-notice">{NOTICE}</p>
          </>
        )}
      </div>
      </ArtistNav>
      {at >= 0 && !a && (
        <nav className="p-steps" aria-label="Recorrer en orden cronológico">
          <Step m={order[at - 1]} dir="prev" onGo={onGo} />
          <Step m={order[at + 1]} dir="next" onGo={onGo} />
        </nav>
      )}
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
    <div className="palette" aria-label="Paleta de colores">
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

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="p-sec">
      <h3>{title}</h3>
      <ul>{items.map((t) => <li key={t}><Prose>{t}</Prose></li>)}</ul>
    </div>
  );
}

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
      <svg viewBox="0 0 16 16" width="17" height="17" aria-hidden="true">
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
export default function Timeline({ initialId: initialMovement = null, initialArtist = null, extras }: { initialId?: string | null; initialArtist?: string | null; extras: Record<string, Extra> }) {
  const initialId = initialArtist ? mainMovement(artistBySlug[initialArtist]) : initialMovement;
  const [activeId, setActiveId] = useState<string | null>(initialId);
  const [artist, setArtist] = useState<string | null>(initialArtist);
  const [indexOpen, setIndexOpen] = useState(false);
  const [hideSec, setHideSec] = useState(false);

  const engine = useRef<Engine | null>(null);
  const stage = useRef<HTMLElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const rulerTrack = useRef<HTMLDivElement>(null);
  const eraLayer = useRef<HTMLDivElement>(null);
  const dots = useRef<HTMLDivElement>(null);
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
    setArtist(null);
    if (push && location.pathname !== pathFor(id)) history.pushState(null, "", pathFor(id));
    document.title = id ? `${byId[id].name} · ${SITE_TITLE}` : SITE_TITLE;
  }, []);
  const openArtist = useCallback((slug: string, push = true) => {
    const a = artistBySlug[slug], cur = state.current.activeId;
    // Se queda en la corriente abierta si el artista pertenece a ella; si no, va a la suya
    const id = cur && movementsOf(a, extras).some((m) => m.id === cur) ? cur : mainMovement(a);
    if (state.current.hideSec && byId[id].parent) setHideSec(false);
    setIndexOpen(false);
    setActiveId(id);
    setArtist(slug);
    if (push && location.pathname !== artistPath(slug)) history.pushState(null, "", artistPath(slug));
    document.title = `${a.name} · ${SITE_TITLE}`;
  }, [extras]);
  const close = useCallback(() => open(null), [open]);
  const indexBtn = useRef<HTMLButtonElement>(null);
  const closeIndex = useCallback(() => {
    setIndexOpen(false);
    indexBtn.current?.focus();
  }, []);

  // Motor
  useEffect(() => {
    const e = createEngine(
      {
        stage: stage.current!, world: world.current!, rulerTrack: rulerTrack.current!, eraLayer: eraLayer.current!, dots: dots.current!,
        hudYear: hudYear.current!, zoomVal: zoomVal.current!, eraNav: eraNav.current!,
      },
      {
        onOpen: (id) => open(id),
        onArtist: (slug) => openArtist(slug),
        onEscape: () => (state.current.indexOpen ? closeIndex() : open(null)),
        isBlocked: () => state.current.indexOpen,
        panelWidth: () => panelRef.current?.querySelector<HTMLElement>(".panel")?.offsetWidth ?? 460,
      },
    );
    engine.current = e;
    // Se espera a que el panel aplique su ancho guardado antes de centrar la tarjeta
    if (initialId) requestAnimationFrame(() => requestAnimationFrame(() => e.setActive(initialId, { instant: true })));
    const onKeyOpen = (ev: Event) => open((ev as CustomEvent<string>).detail);
    const onPop = () => {
      const slug = artistFromPath(location.pathname);
      if (slug) openArtist(slug, false);
      else open(idFromPath(location.pathname), false);
    };
    addEventListener("timeline:open", onKeyOpen);
    addEventListener("popstate", onPop);
    // "/" abre el buscador desde cualquier parte
    const onSlash = (ev: KeyboardEvent) => {
      if (ev.key !== "/" || ev.metaKey || ev.ctrlKey || state.current.indexOpen || document.querySelector("dialog[open]")) return;
      ev.preventDefault();
      setIndexOpen(true);
    };
    addEventListener("keydown", onSlash);
    return () => {
      e.destroy();
      removeEventListener("timeline:open", onKeyOpen);
      removeEventListener("popstate", onPop);
      removeEventListener("keydown", onSlash);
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
          <img className="brand-mark" src="/icon.svg" alt="" width={26} height={26} />
          <span className="brand-name">{SITE_TITLE}</span>
        </a>
        <nav className="eras" ref={eraNav} aria-label="Épocas">
          {ERAS.map((e, i) => (
            <button key={e.id} onClick={() => engine.current?.goEra(i)}>{e.name}</button>
          ))}
        </nav>
        <div className="actions">
          <button className="switch" role="switch" aria-checked={hideSec} title="Oculta las corrientes derivadas" onClick={() => setHideSec((v) => !v)}>
            <i aria-hidden="true" /><span>Solo principales</span>
          </button>
          <button className="btn-search" ref={indexBtn} aria-label="Buscar corriente, artista u obra" onClick={() => setIndexOpen(true)}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M7 2.5a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9M10.4 10.4L14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            <span>Buscar</span><kbd>/</kbd>
          </button>
        </div>
      </header>

      <div className="dots" ref={dots} aria-hidden="true"><i /><i /></div>
      <div className="era-layer" ref={eraLayer} aria-hidden="true"><EraMarks /></div>

      <main className="stage" ref={stage} tabIndex={0} aria-label="Línea de tiempo. Arrastra o usa la rueda para moverte.">
        <div className="world" ref={world}><Canvas home={!initialId} extras={extras} /></div>
      </main>

      <div className="ruler" aria-hidden="true">
        <div className="ruler-track" ref={rulerTrack}><Ruler /></div>
        <div className="ruler-needle" />
      </div>

      <p className="notice">{NOTICE}</p>

      <div className="hud">
        <span className="hud-swipe">Desliza <i aria-hidden="true">→</i></span>
        <span className="hud-hint">Arrastra / scroll para moverte</span>
        <span className="hud-sep">/</span>
        <span className="hud-year" ref={hudYear}>—</span>
      </div>

      <div className="zoom" role="group" aria-label="Zoom y sonido">
        <button onClick={() => engine.current?.zoomBy(0.8)} aria-label="Alejar" title="Alejar">−</button>
        <button className="zoom-reset" title="Volver al 100 %" onClick={() => engine.current?.zoomBy(100 / (parseInt(zoomVal.current!.textContent!) || 100))}>
          <span ref={zoomVal}>100%</span>
        </button>
        <button onClick={() => engine.current?.zoomBy(1.25)} aria-label="Acercar" title="Acercar">+</button>
        <SoundToggle />
      </div>

      <div ref={panelRef}>
        <Panel id={activeId} artist={artist} onArtist={openArtist} asPage={!!initialId} onlyMain={hideSec} extras={extras} onGo={open} onClose={close} onResized={() => engine.current?.refocus()} />
      </div>

      <IndexPanel open={indexOpen} extras={extras} onGo={open} onArtist={openArtist} onClose={closeIndex} />
    </div>
  );
}
