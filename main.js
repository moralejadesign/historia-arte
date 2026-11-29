import { ERAS, MOVEMENTS } from "./data.js";
import { artSVG } from "./art.js";

{
  // ───────── Escala temporal no lineal (año → px) ─────────
  // La prehistoria se comprime; los siglos XIX y XX se expanden porque concentran más corrientes.
  const STOPS = [
    [-40000, 0], [-3500, 900], [-1000, 1800], [0, 2500], [500, 3150], [1000, 3850],
    [1400, 4800], [1600, 6000], [1750, 7100], [1850, 8400], [1900, 9700],
    [1925, 12200], [1950, 14000], [1975, 15900], [2000, 17200], [2026, 18400],
  ];
  function yearToX(y) {
    if (y <= STOPS[0][0]) return STOPS[0][1];
    for (let i = 1; i < STOPS.length; i++) {
      const [y1, x1] = STOPS[i], [y0, x0] = STOPS[i - 1];
      if (y <= y1) return x0 + ((y - y0) / (y1 - y0)) * (x1 - x0);
    }
    return STOPS[STOPS.length - 1][1];
  }
  function xToYear(x) {
    if (x <= STOPS[0][1]) return STOPS[0][0];
    for (let i = 1; i < STOPS.length; i++) {
      const [y1, x1] = STOPS[i], [y0, x0] = STOPS[i - 1];
      if (x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
    }
    return STOPS[STOPS.length - 1][0];
  }
  const fmtYear = (y) => {
    y = Math.round(y);
    if (y < 0) return `${Math.abs(y).toLocaleString("es-ES")} a.C.`;
    if (y < 1000) return `${y} d.C.`;
    return String(y);
  };
  const fmtRange = (m) => `${fmtYear(m.start)} — ${m.end >= 2026 ? "hoy" : fmtYear(m.end)}`;

  // ───────── Datos derivados ─────────
  const byId = Object.fromEntries(MOVEMENTS.map((m) => [m.id, m]));
  const principals = MOVEMENTS.filter((m) => !m.parent).sort((a, b) => a.start - b.start);
  principals.forEach((m, i) => (m.n = String(i + 1).padStart(2, "0")));
  MOVEMENTS.forEach((m) => (m.children = MOVEMENTS.filter((c) => c.parent === m.id).sort((a, b) => a.start - b.start)));
  const eraOf = (year) => [...ERAS].reverse().find((e) => year >= e.start) || ERAS[0];

  // ───────── Layout: principales en la banda central, secundarias hacia fuera ─────────
  const SIZE = { p: { w: 260, h: 173 + 20 + 58 }, s: { w: 180, h: 120 + 12 + 46 } };
  const GAP = 26;
  const placed = [];
  const fits = (x, y, w, h) =>
    !placed.some((o) => x < o.x + o.w + GAP && x + w + GAP > o.x && y < o.y + o.h + GAP && y + h + GAP > o.y);

  principals.forEach((m) => {
    const { w, h } = SIZE.p;
    const x = yearToX(m.start);
    for (const lane of [0, -1, 1, -2, 2, -3, 3]) {
      const y = lane * (h + GAP + 8) - h / 2;
      if (fits(x, y, w, h)) { Object.assign(m, { x, y, w, h }); placed.push(m); return; }
    }
  });

  let sideToggle = 1;
  MOVEMENTS.filter((m) => m.parent).sort((a, b) => a.start - b.start).forEach((m) => {
    const { w, h } = SIZE.s;
    const p = byId[m.parent];
    const pc = p.y + p.h / 2;
    let dir = Math.sign(pc) || (sideToggle *= -1);
    const x = yearToX(m.start);
    const tryDir = (d) => {
      for (let k = 0; k < 14; k++) {
        const y = d > 0 ? p.y + p.h + 40 + k * (h + GAP) : p.y - 40 - h - k * (h + GAP);
        if (fits(x, y, w, h)) return { y, k };
      }
      return null;
    };
    const a = tryDir(dir), b = tryDir(-dir);
    const best = !a ? b : !b ? a : b.k < a.k ? b : a;
    Object.assign(m, { x, y: best.y, w, h });
    placed.push(m);
  });

  const minX = -1100, maxX = Math.max(...MOVEMENTS.map((m) => m.x + m.w)) + 300;
  const minY = Math.min(...MOVEMENTS.map((m) => m.y)) - 120, maxY = Math.max(...MOVEMENTS.map((m) => m.y + m.h)) + 120;

  // ───────── Render ─────────
  const stage = document.getElementById("stage");
  const world = document.getElementById("world");
  const links = document.getElementById("links");

  // Intro
  const intro = document.createElement("div");
  intro.className = "intro";
  intro.style.left = `${minX + 100}px`;
  intro.style.top = `0px`;
  intro.innerHTML = `
    <span class="mono">40.000 años · ${principals.length} corrientes principales · ${MOVEMENTS.length - principals.length} derivadas</span>
    <h1>Historia<br/>del arte</h1>
    <p>De las paredes de una cueva a los modelos generativos. Cada tarjeta clara es una corriente principal; las oscuras nacieron de ella y se conectan con una línea.</p>
    <div class="legend"><span><i class="lp"></i>Principal</span><span><i class="ls"></i>Derivada</span><span><i class="ll"></i>Linaje</span></div>`;
  world.appendChild(intro);

  // Épocas (capa fija detrás del lienzo: solo se desplaza en X)
  const eraLayer = document.getElementById("eraLayer");
  const eraEls = ERAS.map((e, i) => {
    const el = document.createElement("div");
    el.className = "era";
    el.dataset.x = yearToX(e.start) - (i === 0 ? 0 : 40);
    el.innerHTML = `<span class="era-label">${String(i + 1).padStart(2, "0")} / ${e.name} · ${fmtYear(e.start)}</span><span class="era-big">${e.name}</span>`;
    eraLayer.appendChild(el);
    return el;
  });

  // Conexiones
  const linkEls = {};
  MOVEMENTS.filter((m) => m.parent).forEach((m) => {
    const p = byId[m.parent];
    const below = m.y > p.y;
    const x1 = p.x + p.w / 2, y1 = below ? p.y + p.h - 50 : p.y;
    const x2 = m.x + m.w / 2, y2 = below ? m.y : m.y + m.h - 40;
    const my = (y1 + y2) / 2;
    const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
    el.setAttribute("d", `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`);
    links.appendChild(el);
    linkEls[m.id] = el;
  });

  // Tarjetas
  const cardEls = {};
  [...principals, ...MOVEMENTS.filter((m) => m.parent)].forEach((m, i) => {
    const el = document.createElement("button");
    el.className = "card" + (m.parent ? " sec" : "");
    el.style.left = `${m.x}px`;
    el.style.top = `${m.y}px`;
    el.style.width = `${m.w}px`;
    el.style.animationDelay = `${Math.min(i * 25, 900)}ms`;
    el.dataset.id = m.id;
    const meta = m.parent
      ? `<span>↳ ${byId[m.parent].name}</span>`
      : `<b>${m.n}</b><span>${fmtYear(m.start)} — ${m.end >= 2026 ? "hoy" : fmtYear(m.end)}</span>`;
    el.innerHTML = `<span class="frame">${artSVG(m)}</span><span class="cap"><span class="cap-meta">${meta}</span><span class="cap-name">${m.name}</span></span>`;
    el.setAttribute("aria-label", `${m.name}, ${fmtRange(m)}`);
    world.appendChild(el);
    cardEls[m.id] = el;
  });

  // Familia (para el resaltado)
  const familyOf = (m) => {
    const root = m.parent ? byId[m.parent] : m;
    return [root, ...root.children];
  };
  function setFocus(m) {
    Object.values(cardEls).forEach((e) => e.classList.remove("rel"));
    Object.values(linkEls).forEach((e) => e.classList.remove("rel"));
    if (!m) return world.classList.remove("focus");
    world.classList.add("focus");
    familyOf(m).forEach((f) => {
      cardEls[f.id].classList.add("rel");
      if (linkEls[f.id]) linkEls[f.id].classList.add("rel");
    });
  }

  // ───────── Regla inferior ─────────
  const rulerTrack = document.getElementById("rulerTrack");
  const TICKS = [
    -40000, -35000, -30000, -25000, -20000, -15000, -10000, -5000, -3500, -3000, -2500, -2000, -1500, -1000, -750, -500, -250, 0,
    250, 500, 750, 1000, 1100, 1200, 1300, 1400, 1450, 1500, 1550, 1600, 1650, 1700, 1750, 1800, 1825, 1850, 1875, 1900,
    1905, 1910, 1915, 1920, 1925, 1930, 1935, 1940, 1945, 1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2010, 2020,
  ];
  const MAJOR = new Set([-40000, -30000, -20000, -10000, -3000, -2000, -1000, 0, 500, 1000, 1200, 1400, 1500, 1600, 1700, 1800, 1850, 1900, 1910, 1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020]);
  const tickEls = TICKS.map((t) => {
    const el = document.createElement("div");
    el.className = "tick" + (MAJOR.has(t) ? " major" : "");
    el.dataset.x = yearToX(t);
    el.innerHTML = `<span>${fmtYear(t)}</span>`;
    rulerTrack.appendChild(el);
    return el;
  });
  // Reposiciona regla y épocas cuando cambia el zoom; oculta etiquetas menores si se amontonan
  let laidScale = 0;
  function layoutScaled(s) {
    let lastX = -Infinity;
    tickEls.forEach((el) => {
      const x = el.dataset.x * s;
      el.style.left = `${x}px`;
      const show = el.classList.contains("major") || x - lastX > 64;
      el.style.visibility = show ? "visible" : "hidden";
      if (show) lastX = x;
    });
    eraEls.forEach((el) => (el.style.left = `${el.dataset.x * s}px`));
    laidScale = s;
  }

  // ───────── Navegación por épocas ─────────
  const eraNav = document.getElementById("eraNav");
  const eraBtns = ERAS.map((e) => {
    const b = document.createElement("button");
    b.textContent = e.name;
    b.addEventListener("click", () => flyTo(yearToX(e.start) + innerWidth / 2 / cam.s - 120, 0));
    eraNav.appendChild(b);
    return b;
  });

  // ───────── Cámara ─────────
  const cam = { x: 0, y: 0, s: 1 };
  const tgt = { x: 0, y: 0, s: 1 };
  const startX = minX + 100 + innerWidth / 2 - Math.min(innerWidth * 0.08, 120);
  cam.x = tgt.x = startX;

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function clampTarget() {
    const hw = innerWidth / 2 / tgt.s, hh = innerHeight / 2 / tgt.s;
    tgt.x = clamp(tgt.x, minX + hw * 0.5, maxX - hw * 0.5);
    const yMin = minY + hh - 60, yMax = maxY - hh + 60;
    tgt.y = yMin > yMax ? 0 : clamp(tgt.y, yMin, yMax);
  }
  function flyTo(x, y, s) {
    if (s) tgt.s = s;
    tgt.x = x; tgt.y = y;
    clampTarget();
  }

  const hudYear = document.getElementById("hudYear");
  const zoomVal = document.getElementById("zoomVal");
  let lastEra = -1, lastYearTxt = "";
  let vel = 0;

  function frame() {
    const px = cam.x;
    cam.x += (tgt.x - cam.x) * 0.1;
    cam.y += (tgt.y - cam.y) * 0.1;
    cam.s += (tgt.s - cam.s) * 0.12;
    vel = vel * 0.8 + (cam.x - px) * 0.2;

    const k = 1 - Math.min(Math.abs(vel) * 0.0025, 0.06);
    world.style.transform = `translate3d(${innerWidth / 2 - cam.x * cam.s}px, ${innerHeight / 2 + 8 - cam.y * cam.s}px, 0) scale(${cam.s})`;
    world.style.setProperty("--k", k.toFixed(4));
    if (Math.abs(cam.s - laidScale) > 0.0008) layoutScaled(cam.s);
    const sx = `translate3d(${innerWidth / 2 - cam.x * cam.s}px,0,0)`;
    rulerTrack.style.transform = sx;
    eraLayer.style.transform = sx;

    const year = xToYear(cam.x);
    const txt = cam.x < 0 ? "Inicio" : fmtYear(year);
    if (txt !== lastYearTxt) { hudYear.textContent = txt; lastYearTxt = txt; }
    const ei = cam.x < 0 ? -1 : ERAS.indexOf(eraOf(year));
    if (ei !== lastEra) { eraBtns.forEach((b, i) => b.classList.toggle("active", i === ei)); lastEra = ei; }
    zoomVal.textContent = `${Math.round(cam.s * 100)}%`;
    requestAnimationFrame(frame);
  }

  // ───────── Entrada: arrastre, rueda, teclado ─────────
  let drag = null;
  const pointers = new Map();
  stage.addEventListener("pointerdown", (e) => {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      drag = { pinch: Math.hypot(a.x - b.x, a.y - b.y), s0: tgt.s };
      return;
    }
    drag = { sx: e.clientX, sy: e.clientY, tx: tgt.x, ty: tgt.y, moved: 0, lx: e.clientX, lt: performance.now(), v: 0 };
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (!drag) return;
    if (drag.pinch) {
      const [a, b] = [...pointers.values()];
      tgt.s = clamp(drag.s0 * (Math.hypot(a.x - b.x, a.y - b.y) / drag.pinch), 0.3, 1.4);
      clampTarget();
      return;
    }
    const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
    if (drag.moved > 4) stage.classList.add("dragging");
    tgt.x = drag.tx - dx / tgt.s;
    tgt.y = drag.ty - dy / tgt.s;
    const now = performance.now();
    drag.v = (e.clientX - drag.lx) / Math.max(now - drag.lt, 1);
    drag.lx = e.clientX; drag.lt = now;
    clampTarget();
  });
  const endDrag = (e) => {
    pointers.delete(e.pointerId);
    if (!drag) return;
    const d = drag;
    drag = null;
    stage.classList.remove("dragging");
    if (d.pinch) return;
    if (d.moved > 4) {
      tgt.x -= (d.v * 260) / tgt.s;
      clampTarget();
    } else {
      const card = document.elementFromPoint(e.clientX, e.clientY)?.closest(".card");
      if (card) openPanel(byId[card.dataset.id]);
    }
  };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  stage.addEventListener("wheel", (e) => {
    e.preventDefault();
    if (e.ctrlKey || e.metaKey) {
      zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.01));
      return;
    }
    const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    if (e.shiftKey && !horizontal) tgt.y += e.deltaY / tgt.s;
    else tgt.x += (horizontal ? e.deltaX : e.deltaY) / tgt.s;
    clampTarget();
  }, { passive: false });

  function zoomAt(cx, cy, factor) {
    const s0 = tgt.s, s1 = clamp(s0 * factor, 0.3, 1.4);
    const wx = tgt.x + (cx - innerWidth / 2) / s0, wy = tgt.y + (cy - innerHeight / 2) / s0;
    tgt.s = s1;
    tgt.x = wx - (cx - innerWidth / 2) / s1;
    tgt.y = wy - (cy - innerHeight / 2) / s1;
    clampTarget();
  }
  document.getElementById("zoomIn").onclick = () => zoomAt(innerWidth / 2, innerHeight / 2, 1.25);
  document.getElementById("zoomOut").onclick = () => zoomAt(innerWidth / 2, innerHeight / 2, 0.8);

  // Hover de familia
  world.addEventListener("pointerover", (e) => {
    if (drag) return;
    const c = e.target.closest(".card");
    if (c) setFocus(byId[c.dataset.id]);
  });
  world.addEventListener("pointerout", (e) => {
    const c = e.target.closest(".card");
    if (c && !c.contains(e.relatedTarget)) setFocus(activeId ? byId[activeId] : null);
  });

  // Teclado
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeIndex(); closePanel(); return; }
    if (indexEl.classList.contains("open")) return;
    const step = 420 / tgt.s;
    if (e.key === "ArrowRight") { tgt.x += step; clampTarget(); }
    if (e.key === "ArrowLeft") { tgt.x -= step; clampTarget(); }
    if (e.key === "ArrowDown") { tgt.y += step * 0.5; clampTarget(); }
    if (e.key === "ArrowUp") { tgt.y -= step * 0.5; clampTarget(); }
    if (e.key === "+" || e.key === "=") zoomAt(innerWidth / 2, innerHeight / 2, 1.25);
    if (e.key === "-") zoomAt(innerWidth / 2, innerHeight / 2, 0.8);
    if (e.key === "Enter" && document.activeElement?.classList.contains("card")) openPanel(byId[document.activeElement.dataset.id]);
  });

  // ───────── Panel de detalle ─────────
  const panel = document.getElementById("panel");
  const panelBody = document.getElementById("panelBody");
  let activeId = null;
  const chip = (m) => `<button class="chip" data-go="${m.id}">${m.name}<small>${fmtYear(m.start)}</small></button>`;

  function openPanel(m) {
    if (activeId) cardEls[activeId].classList.remove("active");
    activeId = m.id;
    cardEls[m.id].classList.add("active");
    setFocus(m);
    const era = eraOf(m.start);
    const span0 = yearToX(m.start) / STOPS[STOPS.length - 1][1], span1 = yearToX(m.end) / STOPS[STOPS.length - 1][1];
    panelBody.innerHTML = `
      <div class="p-meta mono"><span class="tag">${m.parent ? "Derivada" : "Principal " + m.n}</span><span>${era.name}</span></div>
      <h2 class="p-title" id="pTitle">${m.name}</h2>
      <div class="p-dates">${fmtRange(m)}</div>
      <div class="p-place">${m.place}</div>
      <div class="p-bar" title="Posición en la línea de tiempo"><i style="left:${(span0 * 100).toFixed(2)}%;width:${((span1 - span0) * 100).toFixed(2)}%"></i></div>
      <div class="p-art">${artSVG(m)}</div>
      <p class="p-desc">${m.desc}</p>
      ${m.parent ? `<div class="p-sec"><h3>Nace de</h3><div class="chips">${chip(byId[m.parent])}</div></div>` : ""}
      ${m.children.length ? `<div class="p-sec"><h3>Corrientes que derivan</h3><div class="chips">${m.children.map(chip).join("")}</div></div>` : ""}
      <div class="p-sec"><h3>Rasgos</h3><ul>${m.traits.map((t) => `<li>${t}</li>`).join("")}</ul></div>
      <div class="p-sec"><h3>Artistas</h3><ul>${m.artists.map((t) => `<li>${t}</li>`).join("")}</ul></div>
      <div class="p-sec"><h3>Obras clave</h3><ul>${m.works.map((t) => `<li>${t}</li>`).join("")}</ul></div>`;
    panelBody.scrollTop = 0;
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    // Centrar la tarjeta en el espacio visible a la izquierda del panel
    const pw = innerWidth > 700 ? panel.offsetWidth : 0;
    flyTo(m.x + m.w / 2 + pw / 2 / tgt.s, m.y + m.h / 2 - 20);
  }
  function closePanel() {
    if (!activeId) return;
    cardEls[activeId].classList.remove("active");
    activeId = null;
    setFocus(null);
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
  }
  panelBody.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (b) openPanel(byId[b.dataset.go]);
  });
  document.getElementById("panelClose").onclick = closePanel;

  // ───────── Índice ─────────
  const indexEl = document.getElementById("index");
  const indexBody = document.getElementById("indexBody");
  indexBody.innerHTML = ERAS.map((era, i) => {
    const next = ERAS[i + 1]?.start ?? Infinity;
    const ps = principals.filter((p) => p.start >= era.start && p.start < next);
    if (!ps.length) return "";
    return `<div class="ix-era"><span class="mono">${String(i + 1).padStart(2, "0")} / ${era.name}</span>${ps
      .map((p) => `<button class="ix-row" data-go="${p.id}"><span>${p.name}</span><span>${fmtYear(p.start)}</span></button>` +
        p.children.map((c) => `<button class="ix-row sec" data-go="${c.id}"><span>${c.name}</span><span>${fmtYear(c.start)}</span></button>`).join(""))
      .join("")}</div>`;
  }).join("");
  function closeIndex() { indexEl.classList.remove("open"); indexEl.setAttribute("aria-hidden", "true"); }
  document.getElementById("openIndex").onclick = () => { indexEl.classList.add("open"); indexEl.setAttribute("aria-hidden", "false"); };
  document.getElementById("indexClose").onclick = closeIndex;
  indexBody.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (!b) return;
    closeIndex();
    const m = byId[b.dataset.go];
    if (world.classList.contains("hide-sec") && m.parent) toggleSec();
    openPanel(m);
  });

  // ───────── Filtro: solo principales ─────────
  const toggleBtn = document.getElementById("toggleSecondary");
  function toggleSec() {
    const on = world.classList.toggle("hide-sec");
    toggleBtn.setAttribute("aria-pressed", String(on));
    if (on && activeId && byId[activeId].parent) closePanel();
  }
  toggleBtn.onclick = toggleSec;

  document.querySelector("[data-home]").addEventListener("click", (e) => {
    e.preventDefault();
    closePanel();
    flyTo(startX, 0, 1);
  });

  addEventListener("resize", clampTarget);
  clampTarget();
  cam.x = tgt.x; cam.y = tgt.y;
  requestAnimationFrame(frame);
}
