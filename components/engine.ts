// Motor del lienzo: cámara con inercia, arrastre, rueda, pellizco, zoom y teclado.
// Trabaja directamente sobre el DOM que renderiza React para mantener 60 fps sin re-renders.
import { LAYOUT, ERAS, MAJOR_TICKS, TICKS, familyIds, fmtYear, xToYear, yearToX, eraIndexOf } from "@/lib/timeline";
import { sfx } from "@/lib/sound";

export type EngineEls = {
  stage: HTMLElement;
  world: HTMLElement;
  rulerTrack: HTMLElement;
  eraLayer: HTMLElement;
  dots: HTMLElement;
  hudYear: HTMLElement;
  zoomVal: HTMLElement;
  eraNav: HTMLElement;
};
export type EngineCallbacks = {
  onOpen: (id: string) => void;
  onArtist: (slug: string) => void;
  onEscape: () => void;
  isBlocked: () => boolean; // índice abierto: ignora teclado
  panelWidth: () => number;
};
export type Engine = ReturnType<typeof createEngine>;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export function createEngine(els: EngineEls, cb: EngineCallbacks) {
  const { stage, world, rulerTrack, eraLayer, dots, hudYear, zoomVal, eraNav } = els;
  const { maxX, minY, maxY } = LAYOUT.bounds;
  const cards = new Map<string, HTMLElement>();
  world.querySelectorAll<HTMLElement>(".card").forEach((el) => cards.set(el.dataset.id!, el));
  const linkEls = new Map<string, Element>();
  world.querySelectorAll<SVGPathElement>(".links path").forEach((el) => linkEls.set(el.dataset.id!, el));
  const ticks = [...rulerTrack.querySelectorAll<HTMLElement>(".tick")];
  const eras = [...eraLayer.querySelectorAll<HTMLElement>(".era")];
  const eraBtns = [...eraNav.querySelectorAll<HTMLElement>("button")];

  // ───────── Cámara ─────────
  // La posición de la portada depende del ancho de pantalla (en móvil se acerca a la primera tarjeta)
  const intro = world.querySelector<HTMLElement>(".intro")!;
  let introX = intro.offsetLeft;
  const homeX = () => introX + innerWidth / 2 - Math.min(innerWidth * 0.08, 120);
  const cam = { x: homeX(), y: 0, s: 1 };
  const tgt = { ...cam };

  let activeId: string | null = null;
  const openPanel = () => (activeId && innerWidth > 700 ? cb.panelWidth() : 0);
  function clampTarget() {
    const hw = innerWidth / 2 / tgt.s, hh = innerHeight / 2 / tgt.s;
    tgt.x = clamp(tgt.x, introX - 100 + hw * 0.5, maxX - hw * 0.5 + openPanel() / tgt.s); // el panel tapa la derecha: deja sacar de ahí las últimas tarjetas
    const yMin = minY + hh - 60, yMax = maxY - hh + 60;
    tgt.y = yMin > yMax ? 0 : clamp(tgt.y, yMin, yMax);
    wake();
  }
  function flyTo(x: number, y: number, s?: number) {
    if (s) tgt.s = s;
    tgt.x = x; tgt.y = y;
    clampTarget();
  }
  function zoomAt(cx: number, cy: number, factor: number) {
    const s0 = tgt.s, s1 = clamp(s0 * factor, 0.3, 1.4);
    const wx = tgt.x + (cx - innerWidth / 2) / s0, wy = tgt.y + (cy - innerHeight / 2) / s0;
    tgt.s = s1;
    tgt.x = wx - (cx - innerWidth / 2) / s1;
    tgt.y = wy - (cy - innerHeight / 2) / s1;
    clampTarget();
  }

  // ───────── Resaltado de familia y tarjeta activa ─────────
  function setFocus(id: string | null) {
    cards.forEach((e) => e.classList.remove("rel"));
    linkEls.forEach((e) => e.classList.remove("rel"));
    if (!id) return world.classList.remove("focus");
    world.classList.add("focus");
    familyIds(id).forEach((f) => {
      cards.get(f)?.classList.add("rel");
      linkEls.get(f)?.classList.add("rel");
    });
  }
  // ───────── Pulso de linaje: una luz recorre la conexión entre madre y derivada ─────────
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function pulse(childId: string, dir: "fwd" | "rev", delay = 0) {
    const base = linkEls.get(childId);
    if (!base || reduced) return;
    const p = base.cloneNode() as SVGPathElement;
    p.setAttribute("class", `pulse ${dir}`);
    p.setAttribute("pathLength", "1000");
    p.style.animationDelay = `${delay}ms`;
    p.addEventListener("animationend", () => p.remove(), { once: true });
    base.parentNode!.appendChild(p);
  }
  function lineage(from: string, to: string) {
    const a = LAYOUT.byId[from], b = LAYOUT.byId[to];
    if (b.parent === a.id) pulse(b.id, "fwd");
    else if (a.parent === b.id) pulse(a.id, "rev");
    else if (a.parent && a.parent === b.parent) { pulse(a.id, "rev"); pulse(b.id, "fwd", 650); }
  }

  function setActive(id: string | null, { instant = false } = {}) {
    if (activeId) cards.get(activeId)?.classList.remove("active");
    if (activeId && id && activeId !== id) lineage(activeId, id);
    activeId = id;
    setFocus(id);
    if (!id) return;
    cards.get(id)?.classList.add("active");
    centerOn(id);
    if (instant) Object.assign(cam, tgt);
  }
  /** Centra una tarjeta en el espacio que deja libre el panel, si está abierto. */
  function centerOn(id: string) {
    const m = LAYOUT.byId[id];
    flyTo(m.x + m.w / 2 + openPanel() / 2 / tgt.s, m.y + m.h / 2 - 20);
  }

  // ───────── Regla y épocas escaladas ─────────
  let laidScale = 0;
  function layoutScaled(s: number) {
    let lastX = -Infinity;
    ticks.forEach((el) => {
      const x = Number(el.dataset.x) * s;
      el.style.left = `${x}px`;
      const show = el.classList.contains("major") || x - lastX > 64;
      el.style.visibility = show ? "visible" : "hidden";
      if (show) lastX = x;
    });
    eras.forEach((el, i) => {
      const x = Number(el.dataset.x) * s;
      el.style.left = `${x}px`;
      // Cada época se recorta a su propio tramo para que los nombres no se solapen al alejar el zoom
      el.style.width = eras[i + 1] ? `${Number(eras[i + 1].dataset.x) * s - x}px` : "";
    });
    laidScale = s;
  }

  // ───────── Bucle ─────────
  // Se detiene cuando la cámara llega a su destino; cualquier cambio de destino lo despierta.
  let lastEra = -2, lastYearTxt = "", lastZoom = "", vel = 0, raf = 0, dead = false;
  const ease = reduced ? { pos: 1, zoom: 1 } : { pos: 0.1, zoom: 0.12 };
  function wake() {
    if (!raf && !dead) raf = requestAnimationFrame(frame);
  }

  // ───────── Sonido: un tic cada vez que la aguja cruza una marca de la regla ─────────
  const tickXs = TICKS.map((t) => ({ x: yearToX(t), major: MAJOR_TICKS.has(t) }));
  const sound = sfx();
  function soundCrossings(from: number, to: number) {
    if (from === to) return;
    const lo = Math.min(from, to), hi = Math.max(from, to);
    let hit: { major: boolean } | null = null;
    for (const t of tickXs) if (t.x > lo && t.x <= hi) { hit = t; if (t.major) break; }
    if (!hit) return;
    const speed = Math.min(Math.abs(to - from) / 60, 1);
    sound.play(hit.major ? "tickMajor" : "tick", { pitch: 1 + speed * 0.12, volume: 0.75 + speed * 0.25 });
  }
  // Trama de puntos del fondo: sigue a la cámara y, al alejar, los puntos intermedios se desvanecen para que no se amontone
  let dotStep = 0;
  function moveDots(x: number, y: number) {
    let step = 16 * cam.s;
    while (step < 12) step *= 2;
    if (step !== dotStep) {
      dotStep = step;
      dots.style.setProperty("--step", `${step}px`);
      dots.style.setProperty("--fine", clamp((step - 12) / 3, 0, 1).toFixed(3));
    }
    const tile = step * 2, wrap = (v: number) => ((v % tile) + tile) % tile;
    dots.style.transform = `translate3d(${wrap(x)}px, ${wrap(y)}px, 0)`;
  }
  function frame() {
    const px = cam.x;
    cam.x += (tgt.x - cam.x) * ease.pos;
    cam.y += (tgt.y - cam.y) * ease.pos;
    cam.s += (tgt.s - cam.s) * ease.zoom;
    vel = vel * 0.8 + (cam.x - px) * 0.2;
    const still = Math.abs(tgt.x - cam.x) < 0.05 && Math.abs(tgt.y - cam.y) < 0.05 && Math.abs(tgt.s - cam.s) < 0.0002 && Math.abs(vel) < 0.05;
    if (still) { Object.assign(cam, tgt); vel = 0; }

    const k = reduced ? 1 : 1 - Math.min(Math.abs(vel) * 0.0025, 0.06);
    const ox = innerWidth / 2 - cam.x * cam.s, oy = innerHeight / 2 + 8 - cam.y * cam.s;
    world.style.transform = `translate3d(${ox}px, ${oy}px, 0) scale(${cam.s})`;
    moveDots(ox, oy);
    world.style.setProperty("--k", k.toFixed(4));
    if (Math.abs(cam.s - laidScale) > 0.0008) layoutScaled(cam.s);
    const sx = `translate3d(${ox}px,0,0)`;
    rulerTrack.style.transform = sx;
    eraLayer.style.transform = sx;

    const year = xToYear(cam.x);
    const txt = cam.x < 0 ? "Inicio" : fmtYear(year);
    if (txt !== lastYearTxt) {
      hudYear.textContent = txt;
      hudYear.parentElement!.classList.toggle("home", cam.x < 0);
      lastYearTxt = txt;
    }
    const ei = cam.x < 0 ? -1 : eraIndexOf(year);
    if (ei !== lastEra) {
      eraBtns.forEach((b, i) => b.classList.toggle("active", i === ei));
      // En pantallas estrechas el menú se desplaza: mantiene centrada la época activa
      const btn = eraBtns[ei];
      eraNav.scrollTo({ left: btn ? btn.offsetLeft - (eraNav.clientWidth - btn.offsetWidth) / 2 : 0, behavior: reduced ? "auto" : "smooth" });
      if (lastEra !== -2) sound.play("era", { minGap: 0 });
      lastEra = ei;
    } else soundCrossings(px, cam.x);
    const z = `${Math.round(cam.s * 100)}%`;
    if (z !== lastZoom) { zoomVal.textContent = z; lastZoom = z; }
    raf = still ? 0 : requestAnimationFrame(frame);
  }

  // ───────── Entrada ─────────
  type Drag =
    | { pinch: number; s0: number }
    | { pinch?: undefined; sx: number; sy: number; tx: number; ty: number; moved: number; lx: number; lt: number; v: number };
  let drag: Drag | null = null;
  const pointers = new Map<number, { x: number; y: number }>();

  const unlockAudio = () => sound.unlock();
  // Se anota al pulsar: con el puntero capturado la tarjeta pierde el :hover y el nombre deja de ser pulsable
  let pressedArtist: string | undefined;
  const onDown = (e: PointerEvent) => {
    pressedArtist = (e.target as HTMLElement).closest<HTMLElement>("[data-artist]")?.dataset.artist;
    unlockAudio();
    if (e.button !== 0 && e.pointerType === "mouse") return;
    // ⌘/Ctrl+clic es del navegador (abrir en otra pestaña): capturar el puntero le quitaría el clic al enlace
    if (e.pointerType === "mouse" && (e.metaKey || e.ctrlKey)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      drag = { pinch: Math.hypot(a.x - b.x, a.y - b.y), s0: tgt.s };
      return;
    }
    drag = { sx: e.clientX, sy: e.clientY, tx: tgt.x, ty: tgt.y, moved: 0, lx: e.clientX, lt: performance.now(), v: 0 };
    stage.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (!drag) return;
    if (drag.pinch) {
      const [a, b] = [...pointers.values()];
      tgt.s = clamp(drag.s0 * (Math.hypot(a.x - b.x, a.y - b.y) / drag.pinch), 0.3, 1.4);
      clampTarget();
      return;
    }
    const d = drag as Extract<Drag, { sx: number }>;
    const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
    d.moved = Math.max(d.moved, Math.hypot(dx, dy));
    if (d.moved > 4) stage.classList.add("dragging");
    tgt.x = d.tx - dx / tgt.s;
    tgt.y = d.ty - dy / tgt.s;
    const now = performance.now();
    d.v = (e.clientX - d.lx) / Math.max(now - d.lt, 1);
    d.lx = e.clientX; d.lt = now;
    clampTarget();
  };
  const onUp = (e: PointerEvent) => {
    pointers.delete(e.pointerId);
    if (!drag) return;
    const d = drag;
    drag = null;
    stage.classList.remove("dragging");
    if (d.pinch) return;
    const dd = d as Extract<Drag, { sx: number }>;
    if (dd.moved > 4) {
      tgt.x -= (dd.v * 260) / tgt.s;
      clampTarget();
    } else {
      const at = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      const card = at?.closest<HTMLElement>(".card");
      if (pressedArtist && !e.metaKey && !e.ctrlKey) cb.onArtist(pressedArtist);
      else if (card && !e.metaKey && !e.ctrlKey) cb.onOpen(card.dataset.id!);
    }
  };
  const onWheel = (e: WheelEvent) => {
    e.preventDefault();
    if (e.ctrlKey || e.metaKey) return zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.01));
    const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (e.shiftKey && !horizontal) tgt.y += e.deltaY / tgt.s;
    else tgt.x += (horizontal ? e.deltaX : e.deltaY) / tgt.s;
    clampTarget();
  };
  // ───────── Hover: familia, versión animada y parallax ─────────
  // La versión animada se superpone a la imagen fija y se funde al cargar; al salir se desvanece y se elimina.
  function showAnim(card: HTMLElement) {
    if (reduced || card.querySelector(".anim")) return;
    const pic = card.querySelector(".pic");
    if (!pic || pic.hasAttribute("data-real")) return; // las obras reales no se animan
    const img = document.createElement("img");
    img.className = "anim";
    img.alt = "";
    img.decoding = "async";
    img.draggable = false;
    img.onload = () => requestAnimationFrame(() => img.classList.add("on"));
    img.src = `/art/${card.dataset.id}.anim.svg`;
    pic.appendChild(img);
  }
  function hideAnim(card: HTMLElement) {
    card.querySelectorAll<HTMLImageElement>(".anim").forEach((img) => {
      img.classList.remove("on");
      setTimeout(() => img.remove(), 450);
    });
  }
  function tilt(card: HTMLElement, e: PointerEvent) {
    const r = card.querySelector(".frame")!.getBoundingClientRect();
    const nx = clamp((e.clientX - r.left) / r.width, 0, 1) - 0.5;
    const ny = clamp((e.clientY - r.top) / r.height, 0, 1) - 0.5;
    const s = card.style;
    s.setProperty("--rx", `${(-ny * 9).toFixed(2)}deg`);
    s.setProperty("--ry", `${(nx * 11).toFixed(2)}deg`);
    s.setProperty("--px", `${(-nx * 10).toFixed(1)}px`);
    s.setProperty("--py", `${(-ny * 8).toFixed(1)}px`);
    s.setProperty("--gx", `${((nx + 0.5) * 100).toFixed(1)}%`);
    s.setProperty("--gy", `${((ny + 0.5) * 100).toFixed(1)}%`);
  }
  function untilt(card: HTMLElement) {
    ["--rx", "--ry", "--px", "--py"].forEach((v) => card.style.removeProperty(v));
  }

  const onResize = () => {
    introX = intro.offsetLeft;
    clampTarget();
  };
  const onOver = (e: PointerEvent) => {
    if (drag) return;
    const c = (e.target as HTMLElement).closest<HTMLElement>(".card");
    if (!c) return;
    setFocus(c.dataset.id!);
    if (e.pointerType === "mouse") showAnim(c);
  };
  const onOut = (e: PointerEvent) => {
    const c = (e.target as HTMLElement).closest<HTMLElement>(".card");
    if (c && !c.contains(e.relatedTarget as Node | null)) {
      setFocus(activeId);
      hideAnim(c);
      untilt(c);
    }
  };
  const onHoverMove = (e: PointerEvent) => {
    if (drag || reduced || e.pointerType !== "mouse") return;
    const c = (e.target as HTMLElement).closest<HTMLElement>(".card");
    if (c) tilt(c, e);
  };
  // Al recorrer las tarjetas con el teclado, la cámara sigue al foco
  const onFocusIn = (e: FocusEvent) => {
    const c = (e.target as HTMLElement).closest<HTMLElement>(".card");
    if (c && !drag && c.matches(":focus-visible")) centerOn(c.dataset.id!);
  };
  const onKey = (e: KeyboardEvent) => {
    unlockAudio();
    if (e.key === "Escape") return cb.onEscape();
    if (cb.isBlocked()) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return; // atajos del navegador (zoom, atrás…)
    if (e.target instanceof Element && e.target.closest(".panel")) return; // leyendo el panel: las flechas lo desplazan a él
    const step = 420 / tgt.s;
    if (e.key === "ArrowRight") { tgt.x += step; clampTarget(); }
    if (e.key === "ArrowLeft") { tgt.x -= step; clampTarget(); }
    if (e.key === "ArrowDown") { tgt.y += step * 0.5; clampTarget(); }
    if (e.key === "ArrowUp") { tgt.y -= step * 0.5; clampTarget(); }
    if (e.key === "+" || e.key === "=") zoomAt(innerWidth / 2, innerHeight / 2, 1.25);
    if (e.key === "-") zoomAt(innerWidth / 2, innerHeight / 2, 0.8);
  };

  stage.addEventListener("pointerdown", onDown);
  stage.addEventListener("pointermove", onMove);
  stage.addEventListener("pointerup", onUp);
  stage.addEventListener("pointercancel", onUp);
  stage.addEventListener("wheel", onWheel, { passive: false });
  world.addEventListener("pointerover", onOver);
  world.addEventListener("pointerout", onOut);
  world.addEventListener("pointermove", onHoverMove);
  world.addEventListener("focusin", onFocusIn);
  addEventListener("keydown", onKey);
  addEventListener("resize", onResize);
  // Cualquier clic en la página (panel, menú) habilita el audio; la rueda lo intenta, aunque no siempre cuenta como gesto
  document.addEventListener("pointerdown", unlockAudio, { capture: true, passive: true });
  stage.addEventListener("wheel", unlockAudio, { passive: true });

  clampTarget();
  Object.assign(cam, tgt);

  return {
    setActive,
    zoomBy: (f: number) => zoomAt(innerWidth / 2, innerHeight / 2, f),
    goEra: (i: number) => flyTo(yearToX(ERAS[i].start) + innerWidth / 2 / tgt.s - 120, 0),
    goHome: () => flyTo(homeX(), 0, 1),
    /** Vuelve a centrar la tarjeta activa en el espacio libre (p. ej. tras cambiar el ancho del panel). */
    refocus: () => { if (activeId) { const id = activeId; setActive(null); setActive(id); } },
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("wheel", onWheel);
      world.removeEventListener("pointerover", onOver);
      world.removeEventListener("pointerout", onOut);
      world.removeEventListener("pointermove", onHoverMove);
      world.removeEventListener("focusin", onFocusIn);
      removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", unlockAudio, { capture: true });
      stage.removeEventListener("wheel", unlockAudio);
      removeEventListener("resize", onResize);
    },
  };
}
