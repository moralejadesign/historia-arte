// Generadores de composiciones SVG que evocan cada corriente.
// Cada generador recibe (r, u) — r: rng determinista, u: prefijo único para ids — y devuelve el contenido de un <svg viewBox="0 0 300 200">.

import { H, P, R, W, f, hashStr, path, rad, rect, rng } from "./art-kit.js";
import { MODERN } from "./art-modern.js";
import { PLACES } from "./art-places.js";
import { SCENES } from "./art-scenes.js";

const GEN = { ...PLACES, ...SCENES, ...MODERN };

// ───────── Materiales: textura pictórica según la técnica de cada época ─────────
// warp: deformación de bordes (pincel) · streak: textura de pincelada · dab: pincelada corta (impasto)
// weave: trama de lienzo · crack: craquelado · varnish: barniz envejecido · paper: fibra de papel · chalk: enlucido
const MATERIALS = {
  oldOil: { warp: 1.8, streak: 0.2, weave: 0.1, crack: 0.35, varnish: 0.4 },
  oil: { warp: 2.2, streak: 0.24, weave: 0.1 },
  impasto: { warp: 4.2, streak: 0.36, dab: true, weave: 0.08 },
  acrylic: { warp: 1.2, streak: 0.16, weave: 0.08 },
  fresco: { warp: 1.6, streak: 0.12, crack: 0.22, chalk: 0.3 },
  stone: { warp: 1, streak: 0.1, crack: 0.25, chalk: 0.15 },
  mosaic: { warp: 0.6, streak: 0.08 },
  vellum: { warp: 0.7, paper: 0.3, crack: 0.12, varnish: 0.2 },
  paper: { warp: 0.8, streak: 0.06, paper: 0.25 },
  print: { paper: 0.14 },
  screen: {},
  cracked: { warp: 0.8, streak: 0.12, weave: 0.08, crack: 0.5 },
};
const MAT_OF = {
  cave: "fresco", handprints: "fresco", megalith: "stone", ziggurat: "stone", egypt: "fresco", greek: "stone", meander: "stone",
  kouros: "stone", frieze: "stone", neoclassic: "oldOil", baroqueStone: "stone", hellenistic: "stone", roman: "stone", byzantine: "mosaic",
  catacomb: "fresco", romanesque: "fresco", islamic: "mosaic", mudejar: "mosaic", gothic: "mosaic", illumination: "vellum",
  precolumbian: "stone", vitruvian: "vellum", perspective: "oldOil", highRen: "oldOil", flemish: "oldOil", mannerism: "oldOil",
  baroque: "oldOil", chiaroscuro: "oldOil", bodegon: "oldOil", dutch: "oldOil", rococo: "oldOil", romantic: "oldOil",
  ophelia: "oil", realism: "oil", landscape: "oil", murals: "fresco", impressionism: "impasto", pointillism: "oil",
  postimp: "impasto", symbolism: "oil", nouveau: "paper", nabis: "oil", fauve: "impasto", expression: "impasto",
  woodcut: "paper", blaue: "impasto", objectivity: "oil", cubism: "oil", cubismStill: "oil", collage: "paper", orphism: "oil",
  futurism: "oil", vortex: "print", abstract: "oil", suprematism: "cracked", constructivism: "print", destijl: "acrylic",
  bauhaus: "print", op: "print", dada: "paper", surreal: "oil", drip: "acrylic", gesture: "impasto", colorfield: "acrylic",
  informal: "impasto", klein: "paper", pop: "screen", minimal: "print", land: "stone", conceptual: "print", fluxus: "print",
  performance: "screen", povera: "stone", neoexp: "impasto", street: "acrylic", digital: "screen", ai: "screen", postmodern: "print",
};

const GRAY = `<feColorMatrix values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0 1"/>`;
const CONTRAST = (k) => `<feComponentTransfer><feFuncR type="linear" slope="${k}" intercept="${0.5 - k / 2}"/><feFuncG type="linear" slope="${k}" intercept="${0.5 - k / 2}"/><feFuncB type="linear" slope="${k}" intercept="${0.5 - k / 2}"/></feComponentTransfer>`;
const BIG = `x="-60" y="-60" width="420" height="320"`;

/** Red de grietas finas: caminos aleatorios con ramificaciones, como el craquelado del óleo o del enlucido. */
function cracks(r, op) {
  const p = (n) => n.toFixed(1);
  let d = "";
  for (let i = 0; i < 34; i++) {
    let x = r() * W, y = r() * H, a = r() * Math.PI * 2;
    d += `M${p(x)},${p(y)}`;
    const n = 4 + Math.floor(r() * 7);
    for (let k = 0; k < n; k++) {
      a += (r() - 0.5) * 1.4;
      x += Math.cos(a) * (6 + r() * 12);
      y += Math.sin(a) * (6 + r() * 12);
      d += ` L${p(x)},${p(y)}`;
      if (r() < 0.25) {
        const b = a + (r() < 0.5 ? 1 : -1) * (0.8 + r());
        d += ` l${p(Math.cos(b) * 9)},${p(Math.sin(b) * 9)} M${p(x)},${p(y)}`;
      }
    }
  }
  return (
    `<path class="ck" d="${d}" fill="none" stroke="#24160a" stroke-width=".5" stroke-linejoin="round" opacity="${op}"/>` +
    `<path class="ck" d="${d}" fill="none" stroke="#fff6e0" stroke-width=".4" opacity="${op * 0.5}" transform="translate(.5 .5)"/>`
  );
}

function applyMaterial(body, key, u, seed, r, living = false) {
  const m = MATERIALS[MAT_OF[key]] || {};
  let defs = "", over = "";
  if (m.warp) {
    defs += `<filter id="${u}W" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="${m.dab ? "0.08" : "0.035 0.06"}" numOctaves="2" seed="${seed % 997}" result="n">${living ? `<animate attributeName="baseFrequency" values="${m.dab ? "0.08;0.095;0.07;0.08" : "0.035 0.06;0.042 0.07;0.03 0.055;0.035 0.06"}" dur="5s" repeatCount="indefinite"/>` : ""}</feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="${m.warp * 2}" xChannelSelector="R" yChannelSelector="G">${living ? `<animate attributeName="scale" values="${m.warp * 2};${m.warp * 3.4};${m.warp * 2}" dur="3.2s" repeatCount="indefinite"/>` : ""}</feDisplacementMap></filter>`;
    body = `<g filter="url(#${u}W)"><g transform="translate(150 100) scale(1.05) translate(-150 -100)">${body}</g></g>`;
  }
  if (m.chalk) {
    defs += `<filter id="${u}K" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="${(seed + 3) % 997}"/>${GRAY}${CONTRAST(2.6)}</filter>`;
    over += `<rect ${BIG} filter="url(#${u}K)" style="mix-blend-mode:soft-light" opacity="${m.chalk}"/>`;
  }
  if (m.streak) {
    const freq = m.dab ? "0.05 0.16" : "0.01 0.42";
    defs += `<filter id="${u}S" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="3" seed="${(seed + 1) % 997}"/>${GRAY}${CONTRAST(2.4)}</filter>`;
    over += `<rect ${BIG} filter="url(#${u}S)" style="mix-blend-mode:overlay" opacity="${m.streak}" transform="rotate(${Math.round((r() - 0.5) * (m.dab ? 120 : 24))} 150 100)"/>`;
  }
  if (m.weave) {
    defs += `<pattern id="${u}V" width="2.6" height="2.6" patternUnits="userSpaceOnUse"><path d="M0,1.3 H2.6 M1.3,0 V2.6" stroke="#000" stroke-width=".55"/></pattern>`;
    over += `<rect width="300" height="200" fill="url(#${u}V)" style="mix-blend-mode:multiply" opacity="${m.weave}"/>`;
  }
  if (m.paper) {
    defs += `<filter id="${u}P" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.6 0.9" numOctaves="2" seed="${(seed + 4) % 997}"/>${GRAY}${CONTRAST(1.8)}</filter>`;
    over += `<rect width="300" height="200" filter="url(#${u}P)" style="mix-blend-mode:multiply" opacity="${m.paper}"/>`;
  }
  if (m.crack) {
    over += cracks(r, m.crack);
  }
  if (m.varnish) {
    defs += rad(u + "N", ["#00000000", "#5a3a1400", "#2a1806"], 0.5, 0.5, 0.75);
    over += `<rect width="300" height="200" fill="#e8c27a" style="mix-blend-mode:multiply" opacity="${m.varnish * 0.45}"/><rect width="300" height="200" fill="url(#${u}N)" opacity="${m.varnish * 1.4}"/>`;
  }
  return `<defs>${defs}</defs>${body}${over}`;
}

// ───────── Microanimaciones: versión animada de cada composición (se muestra al pasar el cursor) ─────────
const ANIM_BY_MAT = { oldOil: "light", impasto: "paint", fresco: "light", stone: "light", mosaic: "shimmer", vellum: "shimmer", paper: "jitter", print: "drift", screen: "drift", oil: "drift", acrylic: "draw", cracked: "float" };
const ANIM_OF = {
  cave: "torch", handprints: "torch", catacomb: "torch", op: "op", pointillism: "jitter", digital: "glitch", futurism: "speed", vortex: "speed",
  ai: "hue", orphism: "hue", performance: "spot", drip: "draw", gesture: "draw", land: "draw", vitruvian: "draw", street: "draw",
  abstract: "draw", meander: "draw", nouveau: "draw", perspective: "dolly", mannerism: "stretch", pop: "beat", suprematism: "float",
  constructivism: "float", bauhaus: "float", impressionism: "paint", postimp: "paint", ophelia: "paint", romantic: "paint",
  landscape: "paint", rococo: "paint", colorfield: "breathe", conceptual: "drift", islamic: "shimmer", gothic: "shimmer",
};
export const animOf = (key) => ANIM_OF[key] || ANIM_BY_MAT[MAT_OF[key]] || "drift";

const KF = {
  drift: `.b{animation:dr 7s ease-in-out infinite alternate}@keyframes dr{to{transform:scale(1.07) translate(-6px,-3px)}}`,
  dolly: `.b{animation:do 5s cubic-bezier(.4,0,.2,1) infinite alternate}@keyframes do{to{transform:scale(1.22)}}`,
  stretch: `.b{animation:st 3.4s ease-in-out infinite alternate}@keyframes st{to{transform:scale(1,1.09) translateY(-6px)}}`,
  float: `.b{animation:fl 4.2s ease-in-out infinite alternate}@keyframes fl{0%{transform:rotate(-1.4deg) translateY(2px)}100%{transform:rotate(1.4deg) translateY(-3px)}}`,
  op: `.b{animation:op 1.8s ease-in-out infinite alternate}@keyframes op{to{transform:rotate(6deg) scale(1.08)}}`,
  beat: `.b{animation:bt .9s cubic-bezier(.2,1.6,.4,1) infinite}@keyframes bt{0%,100%{transform:scale(1)}30%{transform:scale(1.07)}}`,
  jitter: `.b{animation:jt .36s steps(1) infinite}@keyframes jt{0%{transform:translate(0,0)}25%{transform:translate(.8px,-.6px)}50%{transform:translate(-.7px,.5px)}75%{transform:translate(.5px,.8px)}}`,
  draw: `.b path[stroke]:not([stroke="none"]):not(.ck){stroke-dasharray:900;stroke-dashoffset:900;animation:dw 2.6s cubic-bezier(.3,0,.2,1) forwards}.b path[stroke]:nth-of-type(3n){animation-delay:.25s}.b path[stroke]:nth-of-type(3n+1){animation-delay:.5s}@keyframes dw{to{stroke-dashoffset:0}}`,
  glitch: `.b{animation:gl .5s steps(1) infinite}@keyframes gl{0%{transform:translate(0,0)}20%{transform:translate(-3px,0)}40%{transform:translate(2px,1px)}60%{transform:translate(0,-1px)}80%{transform:translate(4px,0)}}.g1{animation:gb 1.1s steps(6) infinite}.g2{animation:gb 1.7s steps(9) infinite reverse}@keyframes gb{from{transform:translateY(-20px)}to{transform:translateY(210px)}}`,
  speed: `.b{animation:sp 1.2s cubic-bezier(.5,0,.5,1) infinite alternate}@keyframes sp{to{transform:translateX(8px) skewX(-3deg)}}.sl{animation:sl 0.9s linear infinite}@keyframes sl{from{transform:translateX(-320px)}to{transform:translateX(320px)}}`,
  torch: `.fl{animation:tc 2.2s steps(1) infinite}@keyframes tc{0%{opacity:.55}12%{opacity:.75}21%{opacity:.5}33%{opacity:.82}46%{opacity:.6}58%{opacity:.9}71%{opacity:.58}86%{opacity:.78}}`,
  light: `.lt{animation:lt 4.5s ease-in-out infinite alternate}@keyframes lt{from{transform:translate(-90px,-20px)}to{transform:translate(90px,20px)}}`,
  shimmer: `.sh{animation:sh 2.6s cubic-bezier(.4,0,.2,1) infinite}@keyframes sh{0%{transform:translateX(-360px)}70%,100%{transform:translateX(360px)}}`,
  spot: `.sp{animation:sq 2.8s ease-in-out infinite alternate}@keyframes sq{to{transform:scale(1.25)}}`,
  breathe: `.b{animation:br 5s ease-in-out infinite alternate}@keyframes br{to{transform:scale(1.04)}}.lt{animation:lb 5s ease-in-out infinite alternate}@keyframes lb{from{opacity:.0}to{opacity:.35}}`,
  paint: `.b{animation:dr 8s ease-in-out infinite alternate}@keyframes dr{to{transform:scale(1.04) translate(-3px,-2px)}}`,
  hue: ``,
};

function animLayer(kind, u) {
  const o = "transform-box:view-box;transform-origin:150px 100px";
  switch (kind) {
    case "torch":
      return `<radialGradient id="${u}T" cx=".35" cy=".4" r=".8"><stop offset="0" stop-color="#ffb347" stop-opacity=".0"/><stop offset=".55" stop-color="#3a1a00" stop-opacity=".45"/><stop offset="1" stop-color="#120600" stop-opacity=".85"/></radialGradient><rect class="fl" width="300" height="200" fill="url(#${u}T)"/>`;
    case "light":
    case "breathe":
      return `<radialGradient id="${u}L" cx=".5" cy=".4" r=".5"><stop offset="0" stop-color="#fff4d6" stop-opacity=".55"/><stop offset="1" stop-color="#fff4d6" stop-opacity="0"/></radialGradient><rect class="lt" x="-60" y="-40" width="420" height="280" fill="url(#${u}L)" style="mix-blend-mode:soft-light;${o}"/>`;
    case "shimmer":
      return `<linearGradient id="${u}H" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff8dc" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><g style="mix-blend-mode:overlay"><rect class="sh" x="-40" y="-60" width="110" height="320" fill="url(#${u}H)" transform="rotate(18 150 100)" style="${o}"/></g>`;
    case "spot":
      return `<radialGradient id="${u}P" cx=".5" cy=".58" r=".42"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient><rect class="sp" x="-150" y="-100" width="600" height="400" fill="url(#${u}P)" style="${o}"/>`;
    case "glitch":
      return `<rect class="g1" y="0" width="300" height="6" fill="#00e0ff" opacity=".55" style="mix-blend-mode:screen"/><rect class="g2" y="0" width="300" height="3" fill="#ff2bd6" opacity=".6" style="mix-blend-mode:screen"/>`;
    case "speed":
      return `<g class="sl" opacity=".5">${[30, 70, 104, 140, 176].map((y, i) => `<rect x="${i * 40}" y="${y}" width="${90 + i * 14}" height="1.2" fill="#fff"/>`).join("")}</g>`;
    default:
      return "";
  }
}

/** Composición SVG completa de una corriente. variant distingue copias en una misma página (ids únicos).
 *  animated: versión con microanimación según el estilo (para hover y panel). */
export function artSVG(mov, variant = "c", { animated = false } = {}) {
  const seed = hashStr(mov.id);
  const r = rng(seed);
  const u = variant + seed.toString(36);
  const gen = GEN[mov.art] || GEN.abstract;
  const kind = animated ? animOf(mov.art) : null;
  let inner = applyMaterial(gen(r, u), mov.art, u, seed, rng(seed + 7), kind === "paint");
  if (animated) {
    const o = "transform-box:view-box;transform-origin:150px 100px";
    let wrapOpen = `<g class="b" style="${o}">`, wrapClose = "</g>";
    if (kind === "hue") {
      wrapOpen = `<filter id="${u}U"><feColorMatrix type="hueRotate" values="0"><animate attributeName="values" values="0;${mov.art === "ai" ? 360 : 50};0" dur="${mov.art === "ai" ? 6 : 3}s" repeatCount="indefinite"/></feColorMatrix></filter><g filter="url(#${u}U)">${wrapOpen}`;
      wrapClose += "</g>";
    }
    inner = `<style>${KF[kind]}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>${wrapOpen}${inner}${wrapClose}${animLayer(kind, u)}`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}

// ───────── Paleta (se calcula en el servidor) ─────────
const hexRgb = (h) => {
  h = h.slice(1);
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const rgbHex = (c) => "#" + c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

/** Paleta de la composición: colores ponderados por la superficie aproximada de cada forma, agrupando tonos cercanos. */
export function artPalette(mov, max = 6) {
  const svg = (GEN[mov.art] || GEN.abstract)(rng(hashStr(mov.id)), "x");
  const tally = new Map();
  const add = (hex, w) => { if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(hex)) return; hex = rgbHex(hexRgb(hex)); tally.set(hex, (tally.get(hex) || 0) + w); };
  for (const [, tag, attrs] of svg.matchAll(/<(rect|circle|ellipse|path|polygon|stop|line)\b([^>]*)>/g)) {
    const a = (k) => (attrs.match(new RegExp(`\\b${k}="([^"]+)"`)) || [])[1];
    if (a("filter") && /^#0{3,6}$/.test(a("fill") || "")) continue; // capa de grano, no es color de la obra
    const op = parseFloat(a("opacity") ?? "1");
    let w = 500;
    if (tag === "rect") w = (parseFloat(a("width")) || 0) * (parseFloat(a("height")) || 0);
    else if (tag === "circle") w = Math.PI * (parseFloat(a("r")) || 0) ** 2;
    else if (tag === "ellipse") w = Math.PI * (parseFloat(a("rx")) || 0) * (parseFloat(a("ry")) || 0);
    else if (tag === "stop") w = 9000;
    else if (tag === "line") w = 60;
    w *= Math.min(1, Math.max(op, 0.15));
    const fill = tag === "stop" ? a("stop-color") : a("fill");
    if (fill) add(fill, w);
    const stroke = a("stroke");
    if (stroke) add(stroke, Math.min(w, 300) * 0.6);
  }
  const groups = [];
  [...tally].sort((x, y) => y[1] - x[1]).forEach(([hex, w]) => {
    const c = hexRgb(hex);
    const g = groups.find((g) => Math.hypot(g.c[0] - c[0], g.c[1] - c[1], g.c[2] - c[2]) < 38);
    if (g) g.w += w;
    else groups.push({ c, w, hex });
  });
  const top = groups.sort((x, y) => y.w - x.w).slice(0, max);
  const total = top.reduce((t, g) => t + g.w, 0);
  return top.map((g) => ({ hex: g.hex, share: g.w / total }));
}
