// Vanguardias y arte contemporáneo. Lienzo de 300×200.
// Las posiciones principales son fijas porque las anotaciones de annotations.ts apuntan a ellas.
import { G, H, P, R, W, bg, blur, circ, el, f, face, grain, lin, path, poly, rad, rect, shade, st } from "./art-kit.js";

const txt = (x, y, size, fill, t, font = "Arial Black, Arial, sans-serif", extra = "") => `<text x="${x}" y="${y}" font-family="${font}" font-weight="900" font-size="${size}" fill="${fill}" ${extra}>${t}</text>`;
const SERIF = "Georgia, Times New Roman, serif", MONO = "Courier New, Courier, monospace";
/** Columnas de texto impreso simulado. */
const news = (r, x, y, w, h, c = "#4a463e") => { let d = ""; for (let k = y + 3; k < y + h - 1; k += 3.4) d += `M${f(x + 2)},${f(k)} h${f((w - 4) * R(r, 0.7, 1))} `; return path(d, "none", `stroke="${c}" stroke-width="1.1" opacity=".75"`); };
/** Sector anular entre dos ángulos (radianes). */
const sector = (x, y, q0, q1, a, b) => { const c = (q, t) => `${f(x + Math.cos(t) * q)},${f(y + Math.sin(t) * q)}`, big = b - a > Math.PI ? 1 : 0; return `M${c(q1, a)} A${q1},${q1} 0 ${big} 1 ${c(q1, b)} L${c(q0, b)} A${q0},${q0} 0 ${big} 0 ${c(q0, a)}Z`; };
/** Brochazo con cerdas: líneas paralelas de tono variable a lo largo de una cúbica. */
const brush = (r, [x0, y0, x1, y1, x2, y2, x3, y3], w, cols) => {
  let o = ""; const n = Math.round(w / 2.2);
  for (let i = 0; i < n; i++) { const t = (i / (n - 1) - 0.5) * w, a = R(r, -4, 4), nx = -(y3 - y0), ny = x3 - x0, l = Math.hypot(nx, ny) || 1, dx = (nx / l) * t, dy = (ny / l) * t; o += st(`M${f(x0 + dx + a)},${f(y0 + dy + a)} C${f(x1 + dx)},${f(y1 + dy)} ${f(x2 + dx)},${f(y2 + dy)} ${f(x3 + dx + R(r, -9, 9))},${f(y3 + dy + R(r, -5, 5))}`, P(r, cols), R(r, 2, 3.8)); }
  return o;
};

export const MODERN = {
  woodcut(r, u) {
    const k = "#15100e", p = "#efe6d2", red = "#c8301f";
    let s = bg(p) + circ(250, 40, 25, red);
    for (let i = 0; i < 12; i++) { const a = i * 0.524; s += st(`M${f(250 + Math.cos(a) * 31)},${f(40 + Math.sin(a) * 31)} L${f(250 + Math.cos(a) * R(r, 40, 54))},${f(40 + Math.sin(a) * R(r, 40, 54))}`, k, 3.4); }
    // Calle quebrada
    s += poly([[-4, 60], [22, 18], [44, 52], [40, 150], [-4, 150]], k) + poly([[40, 78], [62, 40], [84, 74], [80, 150], [38, 150]], red) + poly([[40, 78], [62, 40], [84, 74], [78, 78], [62, 52], [46, 82]], k) + poly([[226, 92], [252, 74], [276, 90], [276, 150], [222, 150]], k) + poly([[270, 104], [304, 84], [304, 150], [268, 150]], red);
    for (const [x, y] of [[8, 70], [24, 66], [8, 96], [24, 94], [236, 104], [254, 102], [236, 124], [254, 124]]) s += poly([[x, y], [x + 8, y - 3], [x + 9, y + 11], [x + 1, y + 12]], p);
    for (const [x, y] of [[50, 90], [64, 88], [51, 112], [66, 110], [282, 108], [282, 126]]) s += poly([[x, y], [x + 8, y - 2], [x + 8, y + 10], [x, y + 11]], k);
    s += poly([[-4, 146], [304, 140], [304, 204], [-4, 204]], k);
    // Dos figuras tensas: cabezas talladas a golpes
    s += poly([[84, 204], [92, 146], [122, 128], [158, 130], [180, 150], [188, 204]], k) + poly([[120, 130], [138, 158], [158, 131], [152, 204], [126, 204]], red) + poly([[112, 38], [140, 24], [168, 40], [172, 84], [158, 118], [138, 130], [120, 112], [108, 78]], p, `stroke="${k}" stroke-width="4"`) + poly([[140, 24], [168, 40], [172, 84], [158, 118], [138, 130], [146, 96], [138, 72]], k);
    s += poly([[104, 44], [116, 16], [146, 8], [176, 24], [178, 48], [160, 38], [140, 34], [116, 44], [110, 66]], k) + poly([[114, 66], [134, 60], [136, 70], [118, 74]], k) + poly([[120, 67], [130, 65], [128, 70], [121, 71]], red) + poly([[148, 62], [166, 66], [164, 74], [150, 71]], p) + poly([[153, 65], [161, 67], [158, 71]], red) + poly([[136, 70], [128, 94], [142, 96], [146, 94], [138, 90]], k) + poly([[122, 106], [138, 101], [156, 107], [140, 114]], red, `stroke="${k}" stroke-width="2"`) + st("M150,82 L162,86 M150,90 L160,96 M150,118 L156,110", p, 2.4) + st("M114,82 L124,88 M115,90 L123,96", k, 2.4);
    s += poly([[190, 204], [194, 164], [212, 148], [236, 150], [254, 168], [258, 204]], k) + poly([[204, 98], [224, 88], [242, 100], [244, 126], [226, 152], [208, 136]], p, `stroke="${k}" stroke-width="3.4"`) + poly([[198, 104], [206, 80], [230, 74], [250, 92], [248, 118], [240, 100], [222, 94]], k) + st("M210,114 L220,111 M230,111 L240,115 M224,114 L219,128 L227,129 M216,138 L234,137", k, 3) + poly([[196, 84], [248, 74], [252, 82], [196, 92]], red);
    // Golpes de gubia
    for (let i = 0; i < 120; i++) { const x = R(r, 0, W), y = R(r, 152, 198), a = -0.5 + Math.sin(x / 30) * 0.5; s += st(`M${f(x)},${f(y)} l${f(Math.cos(a) * R(r, 5, 13))},${f(Math.sin(a) * 9)}`, p, R(r, 0.9, 2)); }
    for (let i = 0; i < 26; i++) s += st(`M${f(R(r, 190, 296))},${f(R(r, 4, 80))} l${f(R(r, 5, 11))},${f(R(r, -5, 3))}`, k, 1.2, `opacity=".8"`);
    return s;
  },
  cubismStill(r, u) {
    const k = "#1c1714", oc = "#c8902f", br = "#7a4e2c", bl = "#4a6a86", gr = "#3f6a54", cr = "#ece0c2";
    const ln = `stroke="${k}" stroke-width="2"`;
    let s = bg("#a89878");
    for (const [pts, c] of [[[[0, 0], [90, 0], [60, 70], [0, 90]], "#8a9a94"], [[[90, 0], [190, 0], [170, 60], [60, 70]], "#cdb98c"], [[[190, 0], [300, 0], [300, 60], [170, 60]], "#6a7f8a"], [[[0, 90], [60, 70], [84, 200], [0, 200]], "#5f5446"], [[[230, 60], [300, 60], [300, 200], [246, 200]], "#7a6a52"], [[[60, 70], [170, 60], [230, 60], [246, 200], [84, 200]], "#b8a478"]]) s += poly(pts, c);
    // Mesa abatida hacia el plano
    s += poly([[26, 120], [150, 86], [284, 112], [262, 190], [70, 196]], br, ln) + poly([[26, 120], [150, 86], [166, 192], [70, 196]], oc, ln);
    for (let i = 0; i < 9; i++) s += st(`M${40 + i * 13},${118 - i * 3.4} C${50 + i * 12},140 ${54 + i * 12},170 ${76 + i * 10},194`, "#8a5a24", 1, `opacity=".7"`);
    // Guitarra partida: dos mitades desplazadas, de frente y de perfil
    s += poly([[104, 6], [120, 2], [128, 66], [112, 68]], k) + poly([[98, -2], [124, -6], [126, 12], [102, 16]], br, ln) + [0, 1, 2].map((i) => circ(98, 1 + i * 5, 2, cr) + circ(128, -1 + i * 5, 2, cr)).join("");
    s += path("M118,58 C92,54 82,70 92,90 C72,100 66,130 84,148 C94,158 108,160 118,158Z", oc, ln) + path("M120,66 C142,60 152,74 144,94 C166,102 172,136 152,154 C142,162 130,164 120,162Z", "#e6c884", ln) + path("M120,66 C142,60 152,74 144,94 C154,98 160,108 162,118 L120,112Z", bl, ln) + path("M150,96 C168,104 176,134 158,156 L152,154 C168,136 164,108 144,94Z", br, ln);
    s += path("M118,98 A15,15 0 0 0 118,128Z", k) + path("M120,104 A15,15 0 0 1 120,134Z", k) + rect(98, 142, 22, 5, k) + rect(120, 148, 22, 5, k);
    for (let i = 0; i < 4; i++) s += st(`M${112 + i * 1.8},10 L${108 + i * 3},144 M${120 + i * 1.6},64 L${124 + i * 4},150`, cr, 0.9);
    // Periódico, botella y copa
    s += G("rotate(8 226 62)", rect(180, 40, 86, 44, cr, ln) + txt(185, 63, 21, k, "LE JOU", SERIF) + news(r, 184, 66, 36, 17) + news(r, 224, 66, 38, 17)) + poly([[196, 82], [252, 92], [240, 128], [190, 116]], "#d8cba6", ln) + news(r, 200, 92, 36, 22);
    s += path("M216,92 L218,112 C206,118 204,128 204,140 V182 H228 V92Z", gr, ln) + path("M228,92 H236 L236,112 C246,118 248,128 248,140 L246,184 H228Z", "#8fae94", ln) + rect(204, 142, 24, 22, cr, ln) + txt(207, 158, 11, k, "VIN", SERIF) + poly([[228, 146], [247, 150], [246, 170], [228, 166]], oc, ln) + rect(214, 84, 22, 9, k);
    s += poly([[262, 118], [286, 114], [282, 142], [272, 150], [264, 142]], "#cfdcd8", ln) + poly([[264, 130], [283, 126], [281, 142], [272, 150], [265, 142]], "#8c2f28", ln) + st("M272,150 V172 M260,174 L286,170", k, 2.4) + path("M262,118 A12,5 0 0 1 286,114", "none", ln);
    // Pipa, naipe y sombras en rejilla
    s += path("M50,172 L82,164 C84,158 94,158 96,164 L94,178 C90,184 82,182 82,174 L52,178Z", k) + st("M84,162 h10", oc, 2) + G("rotate(-16 44 146)", rect(32, 130, 24, 32, cr, ln) + path("M44,138 C40,132 34,138 44,152 C54,138 48,132 44,138Z", "#b83226"));
    for (let i = 0; i < 9; i++) s += st(`M${8 + i * 6},100 l-14,34 M${250 + i * 6},176 l8,24`, k, 0.9, `opacity=".5"`);
    return s + st("M60,70 L84,200 M170,60 L246,200 M0,90 L60,70 L170,60 H300", k, 1.6);
  },
  cubism(r, u) {
    // Retrato con violín: una pirámide de planos translúcidos, casi monocroma
    const k = "#2a2018", tones = ["#d2bb8c", "#a08a64", "#75674c", "#e6d6ae", "#5a503e", "#8f8f82", "#bd9a5c", "#40382c"];
    let s = `<defs>${rad(u + "b", ["#c4b08a", "#8f7f62", "#574c3c"], 0.5, 0.45, 0.8)}`, body = "", n = 0;
    const plane = (pts, a, b, dir = 1, op = 0.9) => { const id = `${u}p${n++}`; s += lin(id, [a, b], dir, 1 - dir * 0.6); body += poly(pts, `url(#${id})`, `opacity="${op}" stroke="${k}" stroke-width="1.1"`); };
    for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) { const x = i * 42 - 10 + R(r, -8, 8), y = j * 44 - 8 + R(r, -8, 8); plane([[x, y], [x + R(r, 30, 60), y + R(r, -14, 10)], [x + R(r, 26, 54), y + R(r, 34, 58)], [x + R(r, -14, 8), y + R(r, 28, 50)]], P(r, tones), P(r, tones), r() < 0.5 ? 1 : 0, 0.72); }
    // Hombros, torso y cabeza
    for (const [pts, a, b, d] of [
      [[[60, 200], [96, 122], [140, 112], [128, 200]], "#6a5f4c", "#b8a27a", 1], [[[240, 200], [208, 120], [160, 110], [176, 200]], "#d2bf96", "#5f5442", 1], [[[116, 200], [138, 112], [172, 112], [190, 200]], "#dccba4", "#8f7c58", 0],
      [[[120, 60], [134, 26], [154, 20], [150, 84], [126, 96]], "#e6d8b2", "#9a8660", 1], [[[154, 20], [176, 32], [184, 66], [170, 96], [150, 84]], "#a08a64", "#4a4032", 1], [[[126, 96], [150, 84], [148, 118], [134, 116]], "#c4ae80", "#6f6148", 0], [[[150, 84], [170, 96], [164, 116], [148, 118]], "#e0d0a8", "#8a7856", 1], [[[136, 48], [152, 44], [146, 74], [134, 72]], "#f0e4c4", "#b59e74", 0], [[[96, 122], [138, 112], [122, 156], [90, 152]], "#c8b488", "#5a4f3e", 0], [[[208, 120], [172, 112], [186, 158], [220, 156]], "#7a6b52", "#cdb98e", 0],
    ]) plane(pts, a, b, d, 0.94);
    s += "</defs>" + rect(0, 0, W, H, `url(#${u}b)`) + body;
    const l = (d, w = 1.6, o = 0.95) => st(d, k, w, `opacity="${o}"`);
    s += l("M134,26 L120,62 L128,96 L148,118 L170,96 L184,64 L176,32 L154,18 Z", 1.8) + l("M150,40 L142,74 L154,78 M126,54 C130,48 138,48 142,54 C138,59 130,59 126,54Z M158,52 C164,46 172,48 176,55 C170,60 162,58 158,52Z", 1.8) + circ(134, 54, 2.4, k) + circ(167, 53, 2.6, k) + l("M124,46 L143,43 M157,42 L178,48", 2.4) + l("M138,88 L150,84 L166,90 M140,94 C148,98 158,98 164,95", 2.2) + l("M130,30 C136,18 150,12 162,16 M136,24 C142,14 156,12 170,24 M178,60 C186,56 188,68 180,74", 1.6);
    // Violín: efes, puente, cuerdas y arco
    s += l("M118,140 C104,140 100,154 110,162 C96,170 98,192 116,196 M138,138 C152,140 154,154 144,162 C160,170 158,192 140,196", 2.2) + path("M120,142 H136 L144,162 L140,194 H116 L112,162Z", "#b88a48", `opacity=".55"`) + l("M118,166 C114,170 122,178 118,184 M138,166 C142,170 134,178 138,184", 2.4) + [0, 1, 2, 3].map((i) => l(`M${124 + i * 2.8},192 L${134 + i * 3.4},104`, 0.9)).join("") + rect(120, 174, 18, 3, k) + l("M92,184 L214,130 M96,188 L216,134", 1.4) + l("M196,132 C204,128 212,130 214,136 M198,138 C206,134 213,136 213,141 M200,144 C206,140 211,142 210,146", 2.2);
    s += l("M60,200 L96,122 L70,60 L30,30 M240,200 L208,120 L236,58 L280,34 M96,122 L40,140 M208,120 L262,146 M70,60 L120,62 M236,58 L184,64 M154,18 L150,0 M20,170 L90,152 M282,172 L220,156", 1.3, 0.8);
    // Grisalla de toques cortos y letras de estarcido
    for (let i = 0; i < 210; i++) { const x = R(r, 0, W), y = R(r, 0, H); s += st(`M${f(x)},${f(y)} h${f(R(r, 4, 9))}`, P(r, ["#efe2c0", "#3a3024", "#d2be92"]), 1.6, `opacity="${f(R(r, 0.2, 0.5))}"`); }
    return s + txt(30, 184, 17, k, "MA JO", SERIF, `opacity=".8"`) + l("M246,96 C238,88 240,76 250,76 C260,76 262,90 254,96 C248,102 250,110 256,110 M44,92 h26 M44,96 h26 M44,100 h26", 1.6, 0.75);
  },
  collage(r, u) {
    const k = "#1b1815";
    let s = `<defs><pattern id="${u}w" width="14" height="14" patternUnits="userSpaceOnUse">${rect(0, 0, 14, 14, "#c9a25c")}${path("M7,1 C10,4 10,6 7,8 C4,6 4,4 7,1Z", "#8a4a2c")}${circ(0, 11, 1.8, "#4f6a4a")}${circ(14, 11, 1.8, "#4f6a4a")}</pattern><pattern id="${u}c" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">${rect(0, 0, 9, 9, "#ddd0ae")}${path("M0,4.5 H9 M4.5,0 V9", "none", `stroke="#a8884c" stroke-width="1.6"`)}</pattern>${blur(u + "s", 1.8)}</defs>` + bg("#d9ceb4");
    const paper = (d, fill, extra = "") => `<g filter="url(#${u}s)" opacity=".4">${G("translate(2,3)", path(d, "#2a2018"))}</g>` + path(d, fill, extra);
    // Fondo: papel pintado, tablero y servilleta
    s += paper("M0,0 H124 L118,112 H0Z", `url(#${u}w)`) + paper("M20,118 L296,106 L300,200 H12Z", "#7a4e2c");
    let wood = ""; for (let i = 0; i < 15; i++) wood += `M14,${124 + i * 5.4} C80,${118 + i * 5} 130,${130 + i * 5} 190,${120 + i * 5} S270,${116 + i * 5.4} 300,${112 + i * 5.8} `;
    s += st(wood, "#4f2f18", 1.1, `opacity=".7"`) + el(248, 158, 9, 5, "none", `stroke="#4f2f18" stroke-width="1.3"`) + el(248, 158, 4, 2, "#4f2f18") + paper("M206,16 L292,8 L296,88 L214,98Z", `url(#${u}c)`);
    // Guitarra de papeles: periódico, partitura, papel azul y cartón
    s += paper("M150,48 C126,42 112,56 120,76 C94,84 86,122 104,142 C118,156 138,156 150,152Z", "#f0e8d4") + `<clipPath id="${u}g"><path d="M150,48 C126,42 112,56 120,76 C94,84 86,122 104,142 C118,156 138,156 150,152Z"/></clipPath><g clip-path="url(#${u}g)">${news(r, 92, 44, 28, 112)}${news(r, 122, 44, 28, 112)}</g>`;
    s += paper("M150,44 C176,38 190,54 180,74 C206,84 212,124 194,144 C180,158 162,158 150,154Z", "#2f5a8a") + paper("M150,82 L206,96 C208,116 204,134 194,144 C180,158 162,158 150,154Z", "#b5533a");
    s += paper("M139,-4 H161 L158,66 H142Z", k) + [0, 1, 2, 3, 4].map((i) => st(`M141,${10 + i * 11} H159`, "#b8a070", 1.2)).join("") + circ(150, 100, 17, "#f6efdc") + circ(150, 100, 13, k) + rect(130, 136, 40, 6, k) + [0, 1, 2, 3, 4, 5].map((i) => st(`M${144 + i * 2.4},4 L${142 + i * 3.2},138`, "#efe6d0", 0.9)).join("");
    // Partitura y cabecera de diario
    s += G("rotate(9 236 128)", paper("M206,104 H274 V152 H206Z", "#f6efdc") + [0, 1].map((j) => [0, 1, 2, 3, 4].map((i) => st(`M210,${112 + j * 20 + i * 2.8} H270`, k, 0.7)).join("") + [0, 1, 2, 3, 4].map((i) => el(218 + i * 11, 114 + j * 20 + ((i * 5 + j * 3) % 9), 2.4, 1.8, k) + st(`M${220 + i * 11},${114 + j * 20 + ((i * 5 + j * 3) % 9)} v-9`, k, 1.1)).join("")).join(""));
    s += G("rotate(-7 72 140)", paper("M18,112 H126 V166 H18Z", "#ece2c8") + txt(24, 146, 36, k, "JOU", SERIF) + news(r, 22, 150, 32, 14) + news(r, 56, 150, 32, 14) + news(r, 90, 150, 32, 14));
    // Copa a carboncillo sobre papel recortado, y trazos que ordenan el conjunto
    s += paper("M232,30 L270,26 L264,72 L238,74Z", "#f6efdc") + st("M238,36 C238,56 244,62 252,62 C260,62 266,54 264,33 M252,62 V80 M242,82 H263 M238,37 C246,41 258,39 264,34 M241,48 C248,52 257,51 263,46", k, 2) + G("rotate(12 38 60)", paper("M22,36 H54 V80 H22Z", "#fbf6e6") + path("M38,50 C32,42 24,52 38,66 C52,52 44,42 38,50Z M36,64 h4 l3,8 h-10Z", k) + txt(25, 48, 9, k, "A", SERIF));
    return s + st("M108,38 C96,60 104,74 112,80 C82,92 76,130 100,152 M190,38 C204,58 196,74 188,80 C222,96 220,140 196,158", k, 1.8, `opacity=".7"`);
  },
  orphism(r, u) {
    let s = bg("#f4e2b4");
    // Fondo de bandas: la luz se rompe en el espectro
    const sp = ["#f6c22e", "#ef7a28", "#e23b3b", "#c7378e", "#6a3fb0", "#2b5fc4", "#1f9ac0", "#2ea866", "#a4c83a"];
    for (let i = 0; i < 13; i++) s += poly([[i * 30 - 60, 0], [i * 30 - 28, 0], [i * 30 + 14, 200], [i * 30 - 18, 200]], sp[(i * 2) % 9], `opacity=".55"`);
    const disc = (x, y, radii, off, rot) => {
      let o = "";
      radii.forEach((q, j) => { const n = j % 2 ? 4 : 2, q0 = radii[j + 1] ?? 0; for (let k = 0; k < n; k++) { const a = rot + (k * 2 * Math.PI) / n, base = off + j * 3 + (k % 2) * 4 + (k > 1 ? 1 : 0); o += path(q0 ? sector(x, y, q0, q, a, a + (2 * Math.PI) / n) : `M${x},${y} L${f(x + Math.cos(a) * q)},${f(y + Math.sin(a) * q)} A${q},${q} 0 0 1 ${f(x + Math.cos(a + (2 * Math.PI) / n) * q)},${f(y + Math.sin(a + (2 * Math.PI) / n) * q)}Z`, sp[base % 9]); } });
      return o;
    };
    s += disc(28, 26, [38, 30, 22, 14, 7], 5, 0.5) + disc(196, 172, [44, 36, 28, 20, 12, 6], 2, -0.4) + disc(282, 146, [42, 33, 25, 17, 9], 7, 0.9) + disc(20, 172, [40, 31, 22, 13], 3, 0.2);
    s += circ(110, 100, 78, "#f8efd4") + disc(110, 100, [75, 64, 54, 44, 34, 24, 14, 7], 0, -Math.PI / 2 + 0.35) + circ(240, 60, 55, "#f8efd4") + disc(240, 60, [52, 43, 34, 25, 16, 8], 4, 0.25);
    // Arcos que enlazan los discos
    s += path(sector(166, 66, 28, 38, 1.2, 3.1), "#1c1c3a") + path(sector(166, 66, 38, 46, 1.4, 2.8), "#f6c22e") + path(sector(178, 122, 22, 32, -2.6, -0.5), "#f8efd4") + path(sector(178, 122, 32, 40, -2.4, -0.7), "#e23b3b");
    return s;
  },
  futurism(r, u) {
    let s = `<defs>${lin(u + "b", ["#141a30", "#24304e", "#5a3a3c"], 1, 0.7)}</defs>${rect(0, 0, W, H, `url(#${u}b)`)}`;
    // Líneas de fuerza: haces que empujan hacia delante
    const c = ["#e8482c", "#f2a02e", "#f4e2b0", "#3f7ab0", "#8a94a8", "#c42f3a", "#2a4a7a"];
    for (let i = 0; i < 26; i++) { const y = R(r, -30, 230), l = R(r, 80, 240), x = R(r, -90, 240), w = R(r, 5, 18); s += poly([[x, y], [x + l, y - l * 0.36], [x + l + 22, y - l * 0.36 + 2], [x + w * 0.6, y + w]], P(r, c), `opacity="${f(R(r, 0.25, 0.6))}"`); }
    for (let i = 0; i < 7; i++) s += poly([[300, 14 + i * 5], [210 - i * 30, 200], [226 - i * 30, 200]], i % 2 ? "#f4e2b0" : "#e8482c", `opacity=".2"`);
    // Ciclista en fases superpuestas; las piernas, repetidas en abanico
    const wheel = (x, y, q, o) => circ(x, y, q, "none", `stroke="#f8efd8" stroke-width="3" opacity="${o}"`) + [0, 1, 2, 3, 4].map((i) => st(`M${f(x + Math.cos(i * 0.63 + x) * q)},${f(y + Math.sin(i * 0.63 + x) * q)} L${f(x - Math.cos(i * 0.63 + x) * q)},${f(y - Math.sin(i * 0.63 + x) * q)}`, "#f8efd8", 0.9, `opacity="${o * 0.7}"`)).join("");
    const rider = (dx, dy, o, ph, main) => G(`translate(${dx},${dy})`, wheel(-36, 28, 25, main ? 1 : 0.75) + wheel(38, 22, 25, main ? 1 : 0.75) + st("M-36,28 L-10,-4 L28,-8 L4,28 L-36,28 M4,28 L-10,-4 M28,-8 L38,22", main ? "#e8482c" : "#f2a02e", 3.4) +
      (main ? [0, 1, 2, 3] : [0]).map((i) => { const a = ph + i * 0.8, X = 4 + Math.cos(a) * 11, Y = 28 + Math.sin(a) * 11; return st(`M-10,-10 L${f(12 + Math.cos(a) * 7)},${f(4 + Math.sin(a) * 6)} L${f(X)},${f(Y)} l7,1`, i ? "#f2a02e" : "#f4c89a", i ? 4 : 6.4, `opacity="${i ? 0.6 : 1}"`); }).join("") +
      path("M-18,-10 C-14,-30 6,-44 28,-42 L32,-34 C18,-30 4,-20 -4,-4Z", main ? "#3f7ab0" : "#8a94a8") + path("M-4,-30 C6,-38 18,-42 28,-42 L32,-34 C22,-32 12,-26 6,-20Z", main ? "#f4e2b0" : "#5a6a8a") + st("M24,-36 C30,-26 30,-18 33,-10", main ? "#f4c89a" : "#8a94a8", 5) + path("M30,-46 C30,-56 42,-58 47,-50 L52,-45 L46,-39 L36,-38Z", main ? "#f4c89a" : "#8a94a8") + path("M27,-46 C27,-60 44,-61 48,-51 L38,-50Z", main ? "#c42f3a" : "#5a6a8a") + st("M27,-10 l12,-4", "#1a1f38", 4), `opacity="${o}"`);
    s += rider(74, 142, 0.34, 0.4) + rider(102, 131, 0.48, 1.3) + rider(130, 120, 0.64, 2.2) + rider(166, 108, 1, 3, true);
    // Aristas de velocidad delante y estela
    for (let i = 0; i < 6; i++) s += poly([[214 + i * 14, 54 - i * 7], [252 + i * 12, 88 - i * 6], [216 + i * 14, 128 - i * 5], [242 + i * 12, 88 - i * 6]], i % 2 ? "#f2a02e" : "#f8efd8", `opacity="${f(0.75 - i * 0.09)}"`);
    for (let i = 0; i < 14; i++) s += st(`M${f(R(r, -10, 90))},${f(60 + i * 10)} l${f(R(r, 40, 90))},${f(-R(r, 14, 30))}`, "#f8efd8", R(r, 0.8, 1.8), `opacity=".6"`);
    return s + poly([[0, 200], [300, 128], [300, 140], [20, 200]], "#141a30", `opacity=".7"`);
  },
  vortex(r, u) {
    const k = "#16161a", cr = "#ede2c8", red = "#cc3b28", oc = "#d29a2c", bl = "#33557c", gy = "#8a8f98", vx = 196, vy = 76;
    let s = bg(cr);
    // Dientes escalonados que giran hacia un centro inmóvil
    const cols = [k, oc, cr, bl, k, red, gy, cr];
    const at = (a, q) => [vx + Math.cos(a) * q, vy + Math.sin(a) * q];
    const N = 18;
    for (let ring = 0; ring < 7; ring++) {
      const q0 = 12 * Math.pow(1.62, ring), q1 = q0 * 1.62, tw = ring * 0.26;
      for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2 + tw, b = a + (Math.PI * 2) / N; s += poly([at(a, q0), at(b, q0), at(b + 0.26, q1), at(a + 0.26, q1)], cols[(i + ring * 3) % 8]); if ((i + ring) % 3 === 0) s += poly([at(a + 0.04, q0 * 1.06), at((a + b) / 2, q0 * 1.06), at((a + b) / 2 + 0.2, q1 * 0.94), at(a + 0.24, q1 * 0.94)], cols[(i + ring * 3 + 4) % 8]); }
    }
    // Estructuras de máquina y andamio, en diagonal
    const beam = (x, y, l, w, rot, c, n) => G(`translate(${x},${y}) rotate(${rot})`, rect(0, 0, l, w, c, `stroke="${k}" stroke-width="2"`) + Array.from({ length: n }, (_, i) => rect(6 + (i * (l - 8)) / n, w * 0.24, ((l - 8) / n) * 0.55, w * 0.52, c === k ? cr : k)).join(""));
    s += beam(-14, 186, 176, 17, -29, red, 11) + beam(-16, 150, 150, 11, -29, k, 14) + beam(44, 206, 150, 13, -40, oc, 9) + beam(248, 204, 124, 15, -112, bl, 8);
    for (let i = 0; i < 6; i++) s += poly([[4 + i * 15, 64 - i * 9], [19 + i * 15, 55 - i * 9], [19 + i * 15, 6], [4 + i * 15, 6]], i % 2 ? k : cr, `stroke="${k}" stroke-width="1.6"`);
    return s + circ(vx, vy, 13, k) + circ(vx, vy, 7, cr) + circ(vx, vy, 3, red) + grain(u, 0.08);
  },
  abstract(r, u) {
    const k = "#17151c";
    let s = `<defs>${rad(u + "b", ["#fbf4e2", "#f0e4c8", "#e0cfae"], 0.5, 0.45, 0.8)}${blur(u + "h", 7)}</defs>${rect(0, 0, W, H, `url(#${u}b)`)}<g filter="url(#${u}h)" opacity=".7">${circ(84, 74, 50, "#f6c84a")}${circ(214, 128, 44, "#f0a0b0")}${circ(250, 44, 30, "#9cc8e0")}${el(60, 168, 40, 20, "#a8d0b0")}</g>`;
    // Gran círculo con aura y núcleo
    s += circ(84, 74, 44, k) + circ(84, 74, 40, "#2450b8") + circ(84, 74, 30, "#7a2f8a") + circ(84, 74, 20, "#e8482c") + circ(84, 74, 11, "#f8c832") + circ(84, 74, 4.6, k) + path(sector(84, 74, 47, 52, 2.4, 5.2), "#e8482c");
    // Tablero en fuga, triángulos y semicírculos
    for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const q = (x, y) => [168 + x * 12 + y * 5, 24 + y * 11 - x * 2.4]; s += poly([q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1)], (i + j) % 2 ? k : ["#f6c84a", "#e8482c", "#f4ecd8", "#2f9a8a"][(i * 2 + j) % 4]); }
    s += poly([[120, 188], [206, 46], [236, 182]], "#f2b430", `opacity=".78"`) + poly([[166, 188], [206, 46], [236, 182]], "#e8742c", `opacity=".6"`) + poly([[36, 150], [108, 118], [92, 184]], "#2f9a8a", `opacity=".85"`) + poly([[52, 156], [92, 138], [84, 172]], "#f4ecd8");
    s += circ(214, 128, 27, "#1c3a8a", `opacity=".9"`) + circ(214, 128, 19, "#4a9ad0") + circ(208, 122, 10, "#f4ecd8") + circ(208, 122, 5, "#e8482c") + path("M256,150 A20,20 0 0 1 296,150Z", "#c8305a") + path("M262,150 A14,14 0 0 1 290,150Z", "#f6c84a") + path("M252,166 A16,16 0 0 0 284,166Z", "#2450b8");
    // Líneas: rectas, látigos y notas sueltas
    s += st("M10,196 L286,10", k, 4.4) + st("M4,120 L190,196", k, 2.4) + st("M126,8 L166,194", k, 1.8) + st("M136,6 L176,192", "#e8482c", 1.6) + st("M20,20 C60,-6 120,8 134,40 S186,96 228,84 S286,96 294,72", k, 2.6) + st("M108,150 c8,-14 16,14 24,0 s16,14 24,0 s16,14 24,0", "#2450b8", 3) + path("M12,40 L22,16 L30,42Z", "none", `stroke="${k}" stroke-width="2"`);
    for (let i = 0; i < 7; i++) s += st(`M${246 + i * 6},${20 + i * 1.4} L${240 + i * 6},${64 + i * 1.4}`, i % 2 ? "#e8482c" : k, 1.6);
    for (const [x, y, q, c] of [[146, 30, 7, "#e8482c"], [272, 104, 8, "#2f9a8a"], [24, 98, 6, "#f2b430"], [136, 92, 5, "#1c3a8a"], [188, 172, 6, "#c8305a"], [108, 176, 5, "#7a2f8a"], [30, 184, 8, "#2450b8"], [158, 118, 4, k], [284, 34, 5, "#7a2f8a"]]) s += circ(x, y, q, c) + circ(x, y, q + 2.6, "none", `stroke="${k}" stroke-width="1.1"`);
    return s + st("M46,128 A26,26 0 0 1 98,128 M54,128 A18,18 0 0 1 90,128", k, 2) + poly([[256, 186], [276, 178], [282, 194], [262, 198]], "#f2b430", `stroke="${k}" stroke-width="1.6"`);
  },
  suprematism(r, u) {
    const k = "#181616", red = "#c62a1e", ye = "#e6b02a", bl = "#24509a", gr = "#2f7a5a", gy = "#9a968c";
    let s = `<defs>${rad(u + "b", ["#faf7ef", "#efeade", "#ddd6c6"], 0.45, 0.4, 0.8)}</defs>${rect(0, 0, W, H, `url(#${u}b)`)}`;
    const q = (x, y, w, h, a, c, o = 1) => rect(-w / 2, -h / 2, w, h, c, `transform="translate(${x} ${y}) rotate(${a})" opacity="${o}"`);
    // Constelación diagonal: planos sin peso que orbitan el cuadrado
    s += q(232, 128, 92, 40, -24, ye) + q(150, 80, 78, 76, -6, k) + q(206, 98, 96, 15, -24, red) + q(214, 122, 70, 7, -24, k) + q(240, 146, 58, 9, -24, bl) + q(262, 104, 9, 62, -24, gy);
    s += q(74, 146, 66, 26, 34, red) + q(60, 164, 74, 6, 34, k) + q(98, 162, 22, 22, 34, bl) + q(110, 178, 46, 4, 34, ye) + q(36, 126, 26, 7, 34, gr);
    s += q(250, 40, 38, 13, 16, bl) + q(262, 56, 46, 4, 16, k) + q(236, 58, 11, 11, 16, red) + q(278, 32, 8, 26, 16, ye) + q(72, 74, 44, 5, -6, k) + q(66, 86, 24, 10, -6, ye) + q(160, 170, 40, 11, -12, gr) + q(176, 184, 60, 3.6, -12, k);
    return s + circ(204, 172, 9, k) + circ(82, 34, 6.4, red) + st("M22,96 L112,16", k, 1.4) + st("M190,24 L296,82", gy, 1.4) + poly([[14, 178], [30, 164], [34, 188]], k);
  },
  constructivism(r, u) {
    const k = "#171412", red = "#d2281a", p = "#ecdfc2", gy = "#8f8878";
    let s = bg(p) + poly([[-10, -10], [120, -10], [-10, 74]], k) + circ(190, 70, 62, red) + circ(190, 70, 46, "none", `stroke="${p}" stroke-width="3"`);
    // Rayos y banda diagonal con la consigna
    for (let i = 0; i < 9; i++) { const a = -2.6 + i * 0.13; s += poly([[112, 112], [112 + Math.cos(a) * 200, 112 + Math.sin(a) * 200], [112 + Math.cos(a + 0.055) * 200, 112 + Math.sin(a + 0.055) * 200]], i % 2 ? red : gy); }
    // Fábrica y engranaje
    s += rect(236, 78, 80, 74, k) + poly([[236, 78], [236, 62], [254, 78], [254, 62], [272, 78], [272, 62], [290, 78], [304, 66], [304, 80]], k) + rect(246, 26, 9, 40, k) + rect(264, 16, 9, 48, k) + [0, 1, 2, 3, 4].map((i) => rect(242 + i * 12, 90, 7, 12, p) + rect(242 + i * 12, 108, 7, 12, i % 2 ? red : p)).join("");
    // Rostro que grita y megáfono, reducidos a planos
    s += poly([[92, 34], [126, 24], [150, 40], [152, 58], [162, 70], [152, 76], [156, 84], [140, 92], [138, 108], [108, 116], [84, 96], [80, 60]], p, `stroke="${k}" stroke-width="2.4"`) + poly([[92, 34], [104, 30], [112, 60], [106, 84], [116, 114], [108, 116], [84, 96], [80, 60]], gy) + poly([[78, 62], [84, 26], [122, 12], [154, 34], [150, 42], [122, 34], [106, 42], [102, 66]], red) + rect(112, 24, 18, 7, k, `transform="rotate(8 120 28)"`) + poly([[128, 54], [146, 52], [142, 60], [130, 61]], k) + poly([[154, 76], [138, 80], [140, 90], [156, 84]], k) + st("M126,47 L148,44", k, 3.4);
    s += poly([[158, 74], [236, 38], [250, 98], [162, 90]], k) + poly([[236, 38], [250, 98], [258, 96], [244, 36]], red, `stroke="${p}" stroke-width="1.6"`) + rect(178, 88, 8, 22, k, `transform="rotate(-12 182 98)"`) + poly([[166, 76], [232, 48], [236, 60], [166, 81]], gy);
    s += G("translate(150,127) rotate(-13)", rect(-190, -17, 390, 35, k) + rect(-190, -21, 390, 2.6, red) + rect(-190, 20, 390, 2.6, red) + txt(-128, 12, 33, p, "ARTE ÚTIL", undefined, `textLength="256" lengthAdjust="spacingAndGlyphs"`));
    s += rect(20, 164, 120, 26, red) + txt(26, 184, 20, p, "¡A LA CALLE!", undefined, `textLength="108" lengthAdjust="spacingAndGlyphs"`) + rect(148, 164, 6, 26, k) + rect(158, 164, 6, 26, k) + rect(168, 164, 110, 4, k) + txt(168, 188, 17, k, "1923", undefined, `textLength="60" lengthAdjust="spacingAndGlyphs"`);
    return s + poly([[250, 190], [292, 190], [271, 172]], red) + grain(u, 0.12);
  },
  destijl(r, u) {
    const k = "#14141a", red = "#d8281e", bl = "#1f3f9a", ye = "#f0c62a", g1 = "#e4e4e0", wh = "#f8f6ee";
    let s = bg(wh);
    for (const [x, y, w, h, c] of [[104, 0, 128, 112, red], [0, 146, 58, 54, bl], [232, 158, 68, 42, ye], [0, 0, 44, 62, ye], [58, 112, 46, 34, g1], [232, 62, 40, 50, g1], [272, 0, 28, 62, bl], [104, 176, 78, 24, k], [0, 62, 104, 50, wh], [182, 112, 50, 46, g1]]) s += rect(x, y, w, h, c);
    for (const [x, y, w, h] of [[100, 0, 8, 200], [228, 0, 8, 200], [0, 108, 300, 8], [0, 58, 100, 6], [40, 0, 6, 60], [55, 112, 6, 88], [0, 143, 104, 6], [228, 154, 72, 9], [232, 58, 68, 6], [269, 0, 6, 112], [104, 172, 128, 7], [179, 112, 6, 88]]) s += rect(x, y, w, h, k);
    return s;
  },
  bauhaus(r, u) {
    const k = "#16161a", bl = "#1f3f9e", red = "#d22a20", ye = "#efbe1e", p = "#ece4d0", gy = "#a8a498";
    let s = bg(p);
    // Retícula y formas primarias que se solapan
    s += rect(30, 30, 90, 90, bl) + path("M30,120 A90,90 0 0 1 120,30 V120Z", "#3f66c8") + path("M60,120 A60,60 0 0 1 120,60 V120Z", p) + path("M90,120 A30,30 0 0 1 120,90 V120Z", k);
    s += circ(190, 76, 46, red) + path("M190,30 A46,46 0 0 1 190,122Z", "#a81c18") + circ(190, 76, 24, p) + path("M190,52 A24,24 0 0 0 190,100Z", k) + circ(190, 76, 8, ye);
    s += poly([[154, 188], [210, 100], [266, 188]], ye) + poly([[210, 100], [266, 188], [210, 188]], "#d29a10") + poly([[188, 135], [210, 100], [226, 125], [210, 122]], "#c8501a") + rect(206, 100, 4, 88, k);
    // Escalera, líneas en serie, semicírculos y tipografía de palo seco
    for (let i = 0; i < 7; i++) s += rect(30 + i * 13, 178 - i * 7, 13, 12 + i * 7, i % 2 ? gy : k);
    for (let i = 0; i < 8; i++) s += rect(248, 24 + i * 7, 40 - i * 3, 3.4, k);
    s += circ(276, 104, 13, k) + path("M263,130 A13,13 0 0 1 289,130Z M263,146 A13,13 0 0 1 289,146Z", red) + rect(14, 14, 3.4, 176, k) + rect(14, 14, 200, 3.4, k);
    return s + txt(126, 144, 14, k, "form", "Futura, Avenir Next, Arial, sans-serif") + grain(u, 0.1);
  },
  op(r, u) {
    // Damero sobre el que presiona una esfera: solo cambia el tamaño de cada casilla
    const cx = 150, cy = 100, q = 92, c = 12;
    const m = (x, y) => { const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy); if (d >= q || d === 0) return [x, y]; const t = Math.sin((d / q) * (Math.PI / 2)), n = d * 0.12 + q * t * 0.88; return [cx + (dx / d) * n, cy + (dy / d) * n]; };
    let d = "";
    for (let j = -1; j < 19; j++) for (let i = -1; i < 27; i++) if ((i + j) % 2 === 0) { const x = i * c - 6, y = j * c - 8, pts = []; for (const [a, b, e, g] of [[0, 0, 1, 0], [1, 0, 0, 1], [1, 1, -1, 0], [0, 1, 0, -1]]) for (let k = 0; k < 3; k++) pts.push(m(x + (a + (e * k) / 3) * c, y + (b + (g * k) / 3) * c)); d += "M" + pts.map((p) => p.map(f).join(",")).join("L") + "Z"; }
    return `<defs>${rad(u + "s", ["#ffffff00", "#00000000", "#00000066"], 0.5, 0.5, 0.5)}${rad(u + "h", ["#ffffffaa", "#ffffff00"], 0.5, 0.5, 0.5)}</defs>` + bg("#f8f6f0") + path(d, "#0c0c0e") + circ(cx, cy, q, `url(#${u}s)`) + el(118, 62, 30, 20, `url(#${u}h)`, `transform="rotate(-35 118 62)"`);
  },
  dada(r, u) {
    const k = "#171412", red = "#c62d22", p = "#eee4cc";
    let s = `<defs>${blur(u + "s", 1.6)}${shade(u + "g", ["#efe6d4", "#b8ad98", "#5a5246"], 1, 0.3)}<pattern id="${u}d" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">${circ(2, 2, 1, k)}</pattern></defs>` + bg("#cfc09c");
    const cut = (pts, c, extra = "") => `<g filter="url(#${u}s)" opacity=".45">${G("translate(2,3)", poly(pts, "#1a1208"))}</g>` + poly(pts, c, extra);
    s += cut([[-4, -4], [116, -4], [104, 74], [-4, 88]], "#b8402c") + cut([[196, -4], [304, -4], [304, 70], [214, 60]], "#3f5f78") + cut([[-4, 132], [74, 118], [92, 204], [-4, 204]], p) + news(r, 4, 134, 34, 62) + news(r, 42, 132, 34, 66) + cut([[206, 128], [304, 112], [304, 204], [196, 204]], "#d9a83c");
    // Cabeza-máquina: perfil de maniquí con engranaje, regla y ojo ajeno
    s += cut([[104, 30], [150, 14], [196, 26], [212, 62], [206, 78], [218, 98], [206, 104], [208, 122], [194, 134], [186, 134], [188, 176], [120, 176], [118, 136], [100, 106], [94, 66]], `url(#${u}g)`);
    s += path("M104,30 L150,14 L196,26 L204,44 L98,54Z", `url(#${u}d)`, `opacity=".5"`);
    const gear = (x, y, q, n, c, hole) => { let o = ""; for (let i = 0; i < n; i++) o += rect(-q * 0.17, -q * 1.22, q * 0.34, q * 0.4, c, `transform="translate(${x} ${y}) rotate(${(i / n) * 360})"`); return o + circ(x, y, q, c) + circ(x, y, q * 0.62, hole) + [0, 1, 2].map((i) => rect(-q * 0.09, -q * 0.9, q * 0.18, q * 1.8, c, `transform="translate(${x} ${y}) rotate(${i * 60})"`)).join("") + circ(x, y, q * 0.24, c) + circ(x, y, q * 0.1, hole); };
    s += gear(134, 62, 23, 11, k, "#d9a83c") + gear(166, 38, 12, 9, red, p) + cut([[172, 58], [216, 54], [218, 78], [174, 80]], p) + path("M178,68 C184,59 202,58 211,66 C202,75 186,76 178,68Z", "#fffaf0", `stroke="${k}" stroke-width="1.8"`) + circ(195, 67, 5.6, "#3f5f78") + circ(195, 67, 2.6, k) + st("M177,62 C186,54 202,53 212,60", k, 2.4) + path("M186,112 C194,106 202,108 209,110 C204,120 192,120 186,112Z", red) + st("M187,112 L208,111", k, 1.2);
    s += G("rotate(-10 140 120)", rect(100, 112, 78, 13, "#e6bd5a", `stroke="${k}" stroke-width="1"`) + Array.from({ length: 13 }, (_, i) => st(`M${103 + i * 6},112 v${i % 2 ? 4 : 7}`, k, 0.9)).join("")) + rect(112, 152, 84, 7, k) + circ(128, 166, 3, k) + circ(154, 168, 3, k) + circ(178, 166, 3, k);
    // Mano que señala, rueda, letras disparadas
    s += G("translate(70,104) rotate(-14)", `<g filter="url(#${u}s)" opacity=".4">${rect(-54, -4, 72, 24, "#1a1208")}</g>` + rect(-64, -10, 26, 24, k) + rect(-40, -8, 7, 20, p, `stroke="${k}" stroke-width="1"`) + path("M-34,-7 C-24,-12 -14,-11 -8,-9 L20,-8 C25,-8 25,-1 20,-1 L-2,0 C4,1 4,6 -1,6 C2,8 1,12 -4,11 C-4,15 -9,16 -13,14 L-34,12Z", "#f2dfc0", `stroke="${k}" stroke-width="1.6"`) + st("M-14,0 H-2 M-14,6 H-2 M-14,11 H-5", k, 1.2));
    s += circ(256, 156, 27, "none", `stroke="${k}" stroke-width="4.4"`) + circ(256, 156, 5, k) + Array.from({ length: 10 }, (_, i) => st(`M256,156 L${f(256 + Math.cos(i * 0.628) * 26)},${f(156 + Math.sin(i * 0.628) * 26)}`, k, 1.1)).join("");
    s += txt(10, 44, 40, p, "DA", SERIF, `transform="rotate(-9 30 40)"`) + txt(222, 44, 34, p, "da?", MONO, `transform="rotate(8 240 40)"`) + txt(18, 184, 30, red, "ANTI", undefined, `transform="rotate(-8 40 180)"`) + txt(226, 96, 32, k, "&amp;", SERIF, `transform="rotate(14 236 90)"`) + txt(262, 112, 15, red, "BUM", MONO, `transform="rotate(-18 270 106)"`) + txt(84, 24, 15, k, "nº 391", MONO, `transform="rotate(6 100 20)"`) + txt(208, 193, 9.5, k, "ESTO ES TODO", undefined, `textLength="80" lengthAdjust="spacingAndGlyphs"`);
    return s + st("M84,196 L112,186 L108,178 M288,12 L272,28", k, 2.4);
  },
  gesture(r, u) {
    let s = bg("#efe6d2");
    // Capas: primero color roto, después blancos que tapan, al final el gesto negro
    const bk = ["#141216", "#26222a", "#0c0a0e", "#3a343c"], wh = ["#fbf6ea", "#efe6d4", "#ffffff", "#e0d6c2"];
    s += brush(r, [-10, 40, 60, 10, 130, 60, 200, 20], 46, ["#e2a24a", "#f0c070", "#d08434"]) + brush(r, [190, 190, 220, 130, 270, 150, 310, 90], 60, ["#4a7fa8", "#7fb0cc", "#33608a"]) + brush(r, [-10, 176, 40, 130, 90, 190, 150, 170], 44, ["#d2705c", "#e89a84", "#b84a3a"]) + brush(r, [210, 10, 240, 60, 270, 10, 310, 50], 38, ["#e8b8b0", "#d98f8a", "#f4d4c8"]);
    s += brush(r, [20, 110, 90, 70, 170, 150, 290, 100], 40, wh) + brush(r, [120, 6, 150, 60, 110, 110, 150, 190], 26, wh) + brush(r, [186, 60, 214, 80, 200, 110, 236, 130], 18, ["#e8482c", "#c8301f", "#f07048"]) + brush(r, [46, 60, 70, 80, 84, 60, 108, 86], 16, ["#f2c62e", "#e0a81e"]);
    s += brush(r, [40, 16, 80, 70, 60, 130, 104, 188], 25, bk) + brush(r, [18, 128, 100, 96, 190, 110, 276, 62], 28, bk) + brush(r, [214, 8, 186, 60, 230, 130, 190, 196], 21, bk) + brush(r, [110, 60, 130, 40, 160, 46, 178, 30], 11, bk) + brush(r, [226, 158, 246, 150, 264, 160, 288, 148], 10, bk);
    for (let i = 0; i < 46; i++) { const a = R(r, 0, W), b = R(r, 0, H); s += circ(a, b, R(r, 0.6, 2.8), P(r, ["#141216", "#141216", "#c8301f", "#fbf6ea"])); }
    for (const [x, y, h] of [[76, 146, 40], [98, 180, 26], [150, 112, 46], [196, 100, 60], [244, 84, 36], [128, 110, 24]]) s += st(`M${x},${y} q${f(R(r, -1.5, 1.5))},${h / 2} 0,${h}`, "#141216", 1.7);
    return s;
  },
  drip(r, u) {
    let s = bg("#d9cbaa");
    for (let i = 0; i < 26; i++) s += el(R(r, 0, W), R(r, 0, H), R(r, 8, 30), R(r, 5, 18), P(r, ["#b8a684", "#8a8878", "#efe6cf", "#a08a64"]), `opacity=".5"`);
    // Hilos de esmalte: curvas continuas que engordan al frenar la mano
    const skein = (c, w, n, o = 1) => { let out = ""; for (let i = 0; i < n; i++) { let x = R(r, -10, 310), y = R(r, -10, 210), a = r() * 6.28, turn = R(r, -0.7, 0.7), d = `M${f(x)},${f(y)}`; const k = 4 + Math.floor(r() * 4); for (let j = 0; j < k; j++) { const l = R(r, 14, 36), nx = x + Math.cos(a) * l, ny = y + Math.sin(a) * l, b = a + turn; d += ` Q${f(nx)},${f(ny)} ${f((x = nx + Math.cos(b) * l * 0.6))},${f((y = ny + Math.sin(b) * l * 0.6))}`; a = b + turn * 0.6; if (r() < 0.35) turn = R(r, -1.3, 1.3); if (r() < 0.3) out += circ(x, y, w * R(r, 0.8, 1.5), c); } out += st(d, c, w * R(r, 0.6, 1.5), `opacity="${o}"`); } return out; };
    s += skein("#7f8a88", 3, 22, 0.9) + skein("#5a3c28", 2.4, 20) + skein("#141214", 3.2, 30) + skein("#f8f2e2", 2.4, 34) + skein("#b8402a", 1.7, 11) + skein("#d8a22c", 1.7, 10) + skein("#141214", 1.6, 34) + skein("#f8f2e2", 1.1, 28) + skein("#2f5a7a", 1.5, 8);
    for (let i = 0; i < 170; i++) s += circ(R(r, 0, W), R(r, 0, H), Math.pow(r(), 3) * 3.4 + 0.5, P(r, ["#141214", "#141214", "#f8f2e2", "#b8402a", "#d8a22c", "#7f8a88"]));
    return s;
  },
  colorfield(r, u) {
    let s = `<defs>${lin(u + "b", ["#6a1414", "#8a1c18", "#54100f"])}${lin(u + "o", ["#f0742a", "#e8521c", "#d63c18"])}${lin(u + "y", ["#f8bc4a", "#f0a02c", "#e07c22"])}${blur(u + "e", 4.4)}${blur(u + "f", 9)}</defs>${rect(0, 0, W, H, `url(#${u}b)`)}`;
    // Tres campos con borde respirado: un halo ancho debajo y el color encima
    s += `<g filter="url(#${u}f)" opacity=".75">${rect(24, 14, 252, 88, "#c83c1c")}${rect(24, 112, 252, 58, "#d8761e")}${rect(28, 176, 244, 14, "#2a0a12")}</g><g filter="url(#${u}e)">${rect(30, 18, 240, 82, `url(#${u}o)`)}${rect(30, 112, 240, 54, `url(#${u}y)`)}${rect(34, 176, 232, 13, "#3a0e1a")}${rect(34, 103.6, 232, 3.6, "#f6a878", `opacity=".6"`)}</g><g filter="url(#${u}e)">`;
    // Veladuras apenas visibles
    for (let i = 0; i < 46; i++) { const top = i % 2; s += el(R(r, 46, 254), top ? R(r, 26, 92) : R(r, 118, 160), R(r, 18, 48), R(r, 3, 9), top ? P(r, ["#f89a4a", "#d23a18", "#f4682a"]) : P(r, ["#fcd47a", "#e88a24", "#f8b03c"]), `opacity="${f(R(r, 0.18, 0.4))}"`); }
    return s + "</g>";
  },
  informal(r, u) {
    const lit = "#c8b08a", dk = "#120d0a";
    let s = `<defs>${lin(u + "b", ["#5a4a3a", "#3a2e25", "#241b16"], 0.6, 1)}<filter id="${u}t" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".09 .12" numOctaves="4" seed="8"/><feDiffuseLighting surfaceScale="5" lighting-color="#e8cfa4"><feDistantLight azimuth="225" elevation="42"/></feDiffuseLighting></filter>${blur(u + "s", 2.4)}</defs>${rect(0, 0, W, H, `url(#${u}b)`)}`;
    // Muro de arena y ocre, con un desconchado rojo
    s += path("M0,0 H300 V58 C250,70 220,48 170,60 C120,72 60,52 0,66Z", "#7a6248") + path("M0,150 C70,136 130,160 190,146 C240,138 270,150 300,144 V200 H0Z", "#1a1310") + path("M196,70 C226,58 274,66 284,92 C290,122 262,138 230,134 C202,132 184,112 188,92Z", "#7a2418") + path("M206,80 C228,70 262,76 270,94 C274,114 254,124 232,122 C212,120 198,106 200,94Z", "#a83a20") + path("M20,74 C44,64 74,70 80,90 C82,112 58,122 36,116 C16,110 10,88 20,74Z", "#8f7450");
    s += rect(0, 0, W, H, "#fff", `filter="url(#${u}t)" style="mix-blend-mode:multiply" opacity=".85"`);
    const relief = (d, w) => `<g filter="url(#${u}s)" opacity=".8">${G("translate(2.5,3.5)", st(d, "#000000", w))}</g>` + st(d, dk, w + 1.6) + st(d, lit, w) + G("translate(-1,-1.4)", st(d, "#efe0c0", w * 0.3));
    // Signo: una cruz en relieve, arrastrada con la mano
    s += relief("M92,40 C116,70 176,118 212,162", 13) + relief("M214,46 C178,78 122,120 88,164", 13);
    // Incisiones, sutura de arpillera y huellas de dedos
    s += st("M16,20 h34 M16,27 h28 M250,168 v22 M257,166 v24 M264,168 v22 M271,166 v24 M246,184 L278,172", "#e8d6b0", 2.2, `opacity=".85"`) + st("M8,136 C70,128 130,146 292,132", dk, 3);
    for (let i = 0; i < 20; i++) { const x = 14 + i * 14.4; s += st(`M${f(x)},${f(128 + Math.sin(i) * 2)} l${f(R(r, -3, 4))},14`, "#d8c096", 2); }
    for (const [x, y] of [[36, 90], [48, 86], [60, 92], [232, 96], [246, 98]]) s += el(x + 1, y + 1.6, 5.4, 6.6, "#000", `opacity=".5"`) + el(x, y, 5, 6, dk);
    for (let i = 0; i < 130; i++) s += circ(R(r, 0, W), R(r, 0, H), R(r, 0.5, 1.5), P(r, ["#e8d6b0", dk, "#8a6a48"]), `opacity=".7"`);
    return s;
  },
  pop(r, u) {
    const k = "#14121a";
    let s = `<defs>` + [["a", "#ffd83a", "#ff8a2c"], ["b", "#48c4f0", "#1f74d0"], ["c", "#ff7ab0", "#e0286a"], ["d", "#7ae0a0", "#1f9a5a"]].map(([id, a, b], i) => `<pattern id="${u}${id}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(${15 + i * 15})">${rect(0, 0, 7, 7, a)}${circ(3.5, 3.5, 1.9, b)}</pattern>`).join("") + `<pattern id="${u}k" width="4.4" height="4.4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">${rect(0, 0, 4.4, 4.4, "#ffe2cc")}${circ(2.2, 2.2, 1.1, "#f07a6a")}</pattern></defs>`;
    s += rect(0, 0, 150, 100, `url(#${u}a)`) + rect(150, 0, 150, 100, `url(#${u}b)`) + rect(0, 100, 150, 100, `url(#${u}c)`) + rect(150, 100, 150, 100, `url(#${u}d)`);
    const ln = (w = 3) => `stroke="${k}" stroke-width="${w}" stroke-linejoin="round"`;
    // Viñetas: labios, ojo con lágrima, lata y rayo
    s += path("M20,66 C32,50 44,46 54,54 C64,46 78,50 90,64 C78,84 66,92 54,92 C42,92 30,84 20,66Z", "#e8203a", ln()) + path("M30,67 C42,62 66,62 80,66 C70,76 40,78 30,67Z", "#fff", ln(2)) + st("M42,64 V73 M54,63 V75 M66,64 V73", k, 1.2) + st("M34,58 C38,54 42,53 46,55 M42,86 C46,88 52,88 56,87", "#ffb8c4", 2.6);
    s += path("M196,0 H300 V84 C270,96 226,88 206,62 C196,44 194,20 196,0Z", `url(#${u}k)`, ln()) + path("M214,44 C228,22 266,20 288,42 C268,60 234,62 214,44Z", "#fff", ln()) + circ(252, 41, 14, "#1f74d0", ln(2.4)) + circ(252, 41, 6.6, k) + circ(247, 36, 3, "#fff") + st("M214,44 L204,36 M222,34 L214,24 M236,26 L231,14 M254,23 L254,10 M272,28 L279,16", k, 3.4) + st("M212,12 C232,-4 268,-4 296,14", k, 6) + path("M268,58 C278,72 277,84 268,85 C259,84 259,72 268,58Z", "#8fe0ff", ln(2.4));
    s += el(42, 186, 25, 7, "#c8c8cc", ln()) + rect(17, 124, 50, 62, "#fff", ln()) + rect(18.4, 125, 47.2, 29, "#e8203a") + el(42, 124, 25, 7, "#dcdce0", ln()) + el(42, 124, 18, 4, "#a8a8b0") + circ(42, 155, 10, "#f0c030", ln(2)) + txt(21, 143, 12, "#fff", "SOPA", undefined, `textLength="42" lengthAdjust="spacingAndGlyphs"`) + st("M24,176 h36", "#e8203a", 3) + rect(58, 128, 5, 56, "#000", `opacity=".14"`);
    s += path("M262,116 L228,160 H250 L236,196 L284,146 H260 L280,116Z", "#ffe23a", ln());
    // Onomatopeya
    const burst = (q, n) => poly(Array.from({ length: 26 }, (_, i) => { const a = (i / 26) * Math.PI * 2 - 0.1, k2 = i % 2 ? n : q * (i % 4 ? 1 : 0.88); return [150 + Math.cos(a) * k2 * 1.32, 105 + Math.sin(a) * k2 * 0.86]; }), "X");
    s += G("translate(5,6)", burst(72, 48).replace('fill="X"', `fill="${k}"`)) + burst(72, 48).replace('fill="X"', `fill="#e8203a" ${ln(3.4)}`) + burst(58, 42).replace('fill="X"', `fill="#fff" ${ln(2.4)}`);
    s += G("rotate(-7 150 105)", txt(104, 124, 43, k, "¡POP!", undefined, `textLength="100" lengthAdjust="spacingAndGlyphs" stroke="${k}" stroke-width="5" stroke-linejoin="round"`) + txt(101, 120, 43, "#ffd83a", "¡POP!", undefined, `textLength="100" lengthAdjust="spacingAndGlyphs" stroke="${k}" stroke-width="2.6" stroke-linejoin="round"`));
    return s + st("M150,-2 V52 M150,152 V202 M-2,100 H66 M236,100 H302", k, 4);
  },
  klein(r, u) {
    const b = "#0a2fb8";
    let s = `<defs>${blur(u + "a", 1.1)}${blur(u + "b", 6)}<filter id="${u}t" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".11 .07" numOctaves="3" seed="5"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 4.3"/><feComposite in="SourceGraphic" operator="in"/></filter></defs>` + bg("#efeade");
    // Huellas: bultos de cuerpo impresos por contacto, con zonas donde no llegó la pintura
    const body = (x, y, k, rot, o, arms, legs) => G(`translate(${x},${y}) rotate(${rot}) scale(${k})`, `<g filter="url(#${u}b)" opacity=".35">${el(0, 0, 26, 50, b)}</g><g filter="url(#${u}a)"><g filter="url(#${u}t)">` + el(0, -56, 9, 11, b) + path("M-19,-38 C-12,-46 12,-46 19,-38 C21,-24 13,-12 12,-2 C18,8 18,18 13,26 H-13 C-18,18 -18,8 -12,-2 C-13,-12 -21,-24 -19,-38Z", b) + arms.map((d) => st(d, b, 9)).join("") + legs.map((d) => st(d, b, 13)).join("") + "</g></g>", `opacity="${o}"`);
    s += body(66, 88, 0.92, -8, 0.96, ["M-16,-36 C-32,-44 -36,-60 -30,-78", "M16,-36 C32,-30 40,-18 42,-4"], ["M-7,26 C-10,44 -16,56 -14,82", "M7,26 C16,42 14,60 24,80"]);
    s += body(150, 90, 1, 5, 1, ["M-16,-36 C-30,-48 -34,-62 -22,-80", "M16,-36 C32,-46 36,-62 24,-80"], ["M-7,26 C-14,44 -10,62 -16,86", "M7,26 C12,46 10,62 16,86"]);
    s += body(228, 82, 0.86, 16, 0.92, ["M-16,-36 C-30,-26 -36,-12 -46,-8", "M16,-36 C30,-44 42,-54 44,-70"], ["M-7,26 C-18,38 -30,48 -28,68", "M7,26 C14,44 10,60 16,84"]);
    // Arrastres, gotas y el pigmento puro
    for (let i = 0; i < 18; i++) { const x = R(r, 14, 230), y = R(r, 150, 190); s += st(`M${f(x)},${f(y)} q${f(R(r, 8, 20))},${f(R(r, -5, 5))} ${f(R(r, 24, 52))},${f(R(r, -4, 4))}`, b, R(r, 0.8, 2.6), `opacity="${f(R(r, 0.2, 0.55))}"`); }
    for (let i = 0; i < 70; i++) s += circ(R(r, 0, W), R(r, 0, H), Math.pow(r(), 3) * 3.4 + 0.5, b, `opacity="${f(R(r, 0.5, 1))}"`);
    return s + rect(238, 144, 48, 46, "#d8d2c2") + rect(235, 141, 48, 46, b) + rect(235, 141, 48, 46, "#1c4ae0", `filter="url(#${u}t)" opacity=".5"`);
  },
  minimal(r, u) {
    let s = `<defs>${lin(u + "w", ["#e6e4de", "#f4f2ec"], 1, 0.3)}${lin(u + "f", ["#b8b4aa", "#d2cec4"])}${blur(u + "s", 3.4)}</defs>${rect(0, 0, W, 150, `url(#${u}w)`)}${rect(0, 150, W, 50, `url(#${u}f)`)}${rect(0, 148, W, 2.4, "#a8a49a")}`;
    // Seis cajas idénticas; solo cambia la luz
    for (let i = 0; i < 6; i++) { const x = 25 + i * 43, y = 84; s += `<g filter="url(#${u}s)" opacity=".34">${poly([[x + 8, y + 14], [x + 42, y + 14], [x + 42, y + 52], [x + 8, y + 52]], "#2a2824")}</g>` + rect(x, y, 27, 34, "#c4461f") + poly([[x, y], [x + 8, y - 8], [x + 35, y - 8], [x + 27, y]], "#ea7a48") + poly([[x + 27, y], [x + 35, y - 8], [x + 35, y + 26], [x + 27, y + 34]], "#7f2a12") + rect(x + 3, y + 3, 21, 28, "#8f3016") + poly([[x + 3, y + 3], [x + 9, y + 8], [x + 9, y + 26], [x + 3, y + 31]], "#6a2010") + poly([[x + 3, y + 31], [x + 9, y + 26], [x + 24, y + 26], [x + 24, y + 31]], "#d8602f"); }
    // Tubo de luz y visitante que mide la sala
    s += rect(24, 26, 252, 3.4, "#ffffff") + `<g filter="url(#${u}s)">${rect(20, 22, 260, 12, "#ffffff", `opacity=".8"`)}</g>` + `<g filter="url(#${u}s)" opacity=".3">${el(150, 186, 130, 5, "#ffffff")}${el(272, 190, 20, 3, "#1a1816")}</g>`;
    return s + path("M254,190 L256,162 C256,154 268,154 268,162 L270,190 H264 L262,172 L260,190Z", "#33343a") + circ(262, 149.6, 4.6, "#33343a") + grain(u, 0.06);
  },
  land(r, u) {
    let s = `<defs>${lin(u + "s", ["#7fa4b4", "#e8d2b4", "#f0b890"])}${lin(u + "w", ["#e0a48c", "#c27a70", "#7a4a5a"])}</defs>${rect(0, 0, W, 42, `url(#${u}s)`)}` + path("M0,40 L26,26 L50,34 L84,18 L118,34 L160,24 L200,36 L236,20 L268,32 L300,24 V46 H0Z", "#8a6a78") + path("M84,18 L118,34 L104,40 L90,30Z M236,20 L268,32 L250,40Z", "#b58a86") + rect(0, 42, W, 158, `url(#${u}w)`) + rect(0, 41, W, 1.8, "#f8dcc0");
    for (let i = 0; i < 80; i++) { const t = r(), y = 45 + t * 150; s += st(`M${f(R(r, -10, 290))},${f(y)} h${f(R(r, 8, 20) * (0.6 + t))}`, P(r, ["#f4c8ac", "#9a5a60", "#e8b098"]), 0.7 + t, `opacity=".5"`); }
    // Orilla y espigón que se enrosca, piedra a piedra
    s += path("M300,150 C276,146 262,160 236,172 C212,184 196,188 180,200 H300Z", "#6a5240") + path("M300,150 C276,146 262,160 236,172 L246,176 C268,164 284,158 300,160Z", "#efe0c8");
    const pts = []; for (let k = 6; k <= 116; k++) { const a = k * 0.155 + 0.55, q = k * 0.86; pts.push([142 + Math.cos(a) * q * 1.12, 106 + Math.sin(a) * q * 0.62]); }
    const [ex, ey] = pts.at(-1); for (let i = 1; i <= 12; i++) { const t = i / 12, q = 1 - t; pts.push([q * q * ex + 2 * q * t * (ex + 2) + t * t * 276, q * q * ey + 2 * q * t * (ey + 34) + t * t * 160]); }
    const seg = (c, w, dy) => { let o = ""; for (let i = 0; i < pts.length - 1; i += 16) o += st("M" + pts.slice(i, i + 17).map(([x, y]) => `${f(x)},${f(y + dy)}`).join("L"), c, w); return o; };
    s += seg("#5a3440", 11, 2.6) + seg("#fbe8d4", 11.6, 0.4) + seg("#2f2624", 8.6, 0) + seg("#6a5648", 5, -0.8);
    for (const [x, y] of pts) for (let i = 0; i < 5; i++) s += el(x + R(r, -4.6, 4.6), y + R(r, -3.6, 3), R(r, 1.1, 2.3), R(r, 0.8, 1.6), P(r, ["#3a2e2a", "#8a705c", "#b8977a", "#201a1a", "#d8bc9a"]));
    return s + G("translate(196,136)", st("M-1,0 V-5 M1,0 V-5", "#1a1614", 1.2) + rect(-1.8, -10, 3.6, 5.4, "#c8402c") + circ(0, -11.6, 1.6, "#1a1614") + st("M2,0 L12,5", "#4a2a34", 1.6, `opacity=".6"`)) + grain(u, 0.18);
  },
  conceptual(r, u) {
    const k = "#1c1a18";
    let s = `<defs>${lin(u + "w", ["#e8e5dd", "#f6f4ee"])}${lin(u + "f", ["#a8947a", "#c4b092"])}${blur(u + "s", 2.6)}${rad(u + "a", ["#f8a08a", "#d2342a", "#7a1418"], 0.36, 0.3, 0.75)}</defs>${rect(0, 0, W, 158, `url(#${u}w)`)}${rect(0, 158, W, 42, `url(#${u}f)`)}${rect(0, 155, W, 3, "#cfcabd")}`;
    // La palabra
    s += `<g filter="url(#${u}s)" opacity=".3">${rect(22, 36, 100, 96, "#000")}</g>` + rect(18, 32, 100, 96, "#fdfcf8", `stroke="#d8d4c8" stroke-width="1"`);
    const t = (y, a, w = 400, size = 8) => `<text x="26" y="${y}" font-family="${SERIF}" font-weight="${w}" font-size="${size}" fill="${k}">${a}</text>`;
    s += t(50, "man·za·na", 700, 13) + t(63, "(del lat. mattiana) f.") + t(77, "1. Fruto del manzano, de") + t(87, "piel fina y pulpa jugosa.") + t(101, "2. Idea de ese fruto, aun") + t(111, "cuando no hay ninguno.");
    // La cosa, sobre su peana
    const apple = (fill, extra = "") => path("M0,-14 C-7,-20 -22,-17 -22,1 C-22,16 -10,25 0,20 C10,25 22,16 22,1 C22,-17 7,-20 0,-14Z", fill, extra);
    s += `<g filter="url(#${u}s)" opacity=".4">${poly([[138, 184], [196, 184], [214, 192], [150, 192]], "#2a1a0e")}</g>` + rect(138, 112, 46, 72, "#fbfaf5") + poly([[184, 112], [192, 106], [192, 176], [184, 184]], "#bdb8aa") + poly([[138, 112], [146, 106], [192, 106], [184, 112]], "#ffffff") + el(166, 108.6, 17, 2.4, "#6a655a", `opacity=".55"`) + G("translate(164,90) scale(.86)", apple(`url(#${u}a)`) + st("M0,-13 C0,-20 2,-24 5,-27", "#4a3018", 2.6) + path("M3,-19 C9,-28 18,-27 21,-24 C16,-17 9,-16 3,-19Z", "#4f8a3a") + el(-9, -5, 4, 6.4, "#ffffff", `opacity=".55" transform="rotate(24 -9 -5)"`));
    // La imagen
    s += `<g filter="url(#${u}s)" opacity=".3">${rect(214, 40, 66, 82, "#000")}</g>` + rect(209, 35, 66, 82, k) + rect(213, 39, 58, 74, "#fdfcf8") + rect(219, 46, 46, 58, "#cfccc4") + rect(219, 88, 46, 16, "#8f8c84") + el(243, 93, 16, 2.6, "#3a3834") + G("translate(242,76) scale(.8)", apple("#6a6862") + path("M0,-14 C-7,-20 -22,-17 -22,1 C-22,12 -16,20 -9,21 C-14,8 -10,-8 0,-14Z", "#b0ada4") + st("M0,-13 C0,-20 2,-24 5,-27", "#2a2826", 2.6) + path("M3,-19 C9,-28 18,-27 21,-24 C16,-17 9,-16 3,-19Z", "#4a4844"));
    return s + rect(209, 123, 20, 7, "#fdfcf8") + st("M211,125.4 h14 M211,127.8 h10", "#8a867a", 0.7) + grain(u, 0.05);
  },
  fluxus(r, u) {
    const k = "#1a1714", p = "#f2ead6", red = "#d2301f";
    let s = `<defs>${blur(u + "s", 2)}${lin(u + "m", ["#a8743c", "#7a4e24"])}</defs>` + bg("#2a2622");
    // Maletín abierto por compartimentos
    s += rect(6, 6, 288, 188, `url(#${u}m)`, `rx="5"`) + rect(12, 12, 276, 176, "#1c1814");
    const cell = (x, y, w, h, c) => rect(x, y, w, h, c) + rect(x, y, w, 4, "#000", `opacity=".28"`) + rect(x, y, 4, h, "#000", `opacity=".18"`);
    const card = (x, y, t, lines, inv, rot = 0) => G(`rotate(${rot} ${x + 30} ${y + 22})`, `<g filter="url(#${u}s)" opacity=".5">${rect(x + 1, y + 3, 60, 44, "#000")}</g>` + rect(x, y, 60, 44, inv ? red : p) + `<text x="${x + 5}" y="${y + 13}" font-family="${MONO}" font-weight="700" font-size="9" fill="${inv ? p : k}">${t}</text>` + lines.map((l, i) => `<text x="${x + 5}" y="${y + 24 + i * 8}" font-family="${MONO}" font-size="6.4" fill="${inv ? p : k}">${l}</text>`).join(""));
    for (const [x, y, w, h, c] of [[16, 16, 72, 54, "#3f6a5a"], [92, 16, 72, 54, "#e0b23a"], [168, 16, 56, 54, "#d8cdb4"], [228, 16, 56, 54, "#2f5a8a"], [16, 74, 56, 54, "#d8cdb4"], [76, 74, 88, 54, "#8c2f26"], [168, 74, 116, 54, "#3f6a5a"], [16, 132, 88, 52, "#2f5a8a"], [108, 132, 56, 52, "#e0b23a"], [168, 132, 72, 52, "#d8cdb4"], [244, 132, 40, 52, "#8c2f26"]]) s += cell(x, y, w, h, c);
    s += card(22, 21, "PIEZA 1", ["Abre una", "ventana."], false, -3) + card(82, 79, "SOLO", ["Escucha", "la lluvia."], true, 4) + card(174, 136, "EVENTO", ["Enciende.", "Apaga."], false, -3) + card(216, 79, "JUEGO", ["Cuenta", "hasta azul."], false, 3);
    // Objetos encontrados: reloj, huevo, ojo, cerillas, pelota, llave, nota y dado
    s += circ(128, 43, 21, p, `stroke="${k}" stroke-width="3"`) + Array.from({ length: 12 }, (_, i) => circ(128 + Math.cos(i * 0.5236) * 16, 43 + Math.sin(i * 0.5236) * 16, 1.2, k)).join("") + st("M128,43 V31 M128,43 L138,48", k, 2.2) + el(196, 47, 13, 17, "#000", `opacity=".35"`) + el(194, 43, 13, 17, "#fffaf0") + el(190, 37, 4, 6, "#ffffff");
    s += path("M234,43 C244,28 268,28 278,43 C268,58 244,58 234,43Z", p, `stroke="${k}" stroke-width="2"`) + circ(256, 43, 9, "#4a9a8a") + circ(256, 43, 4.4, k) + circ(253, 40, 1.8, "#fff") + circ(45, 102, 19, "#000", `opacity=".3"`) + circ(43, 99, 19, red) + path("M27,90 C36,100 50,102 61,93 M29,110 C38,104 50,106 57,112", "none", `stroke="${p}" stroke-width="2"`) + rect(180, 86, 24, 34, "#e8c878", `stroke="${k}" stroke-width="1.4"`) + [0, 1, 2, 3].map((i) => st(`M${184 + i * 5},88 v-11`, "#d8b070", 2) + circ(184 + i * 5, 76.6, 2.1, red)).join("");
    s += el(48, 170, 8, 6, p, `transform="rotate(-18 48 170)"`) + el(80, 164, 8, 6, p, `transform="rotate(-18 80 164)"`) + st("M55,168 V143 L87,137 V162 M55,149 L87,143", p, 3) + circ(126, 146, 8, "none", `stroke="${k}" stroke-width="4"`) + st("M131,152 L150,174 M146,169 l5,-4 M141,163 l5,-4", k, 4) + rect(251, 146, 26, 26, "#fffaf0", `rx="4"`) + [[257, 152], [271, 152], [264, 159], [257, 166], [271, 166]].map(([x, y]) => circ(x, y, 2.3, k)).join("");
    return s + grain(u, 0.12);
  },
  performance(r, u) {
    let s = `<defs>${lin(u + "b", ["#0c0c12", "#191822", "#08080c"])}${lin(u + "c", ["#fff6dc55", "#fff0c822"])}${rad(u + "f", ["#f8e8c4", "#b89f74", "#2a241f00"], 0.5, 0.5, 0.5)}${blur(u + "s", 3)}</defs>${rect(0, 0, W, H, `url(#${u}b)`)}`;
    for (let i = 0; i < 16; i++) s += rect(i * 19, 0, 1.4, 144, "#24222e");
    // Foco: cono de luz y charco en el suelo
    s += rect(0, 146, W, 54, "#14121a") + el(150, 158, 112, 22, `url(#${u}f)`) + `<g filter="url(#${u}s)">${poly([[142, -6], [158, -6], [240, 158], [60, 158]], `url(#${u}c)`)}</g>` + rect(138, -4, 24, 11, "#3a3844") + el(150, 8, 10, 3, "#fffbe8");
    // Artista en cuerpo presente: túnica blanca, brazos abiertos, hilo rojo
    s += el(154, 163, 30, 4.4, "#1a120c", `opacity=".6"`) + st("M143,140 L141,161 h-6 M157,140 L160,161 h6", "#d9a884", 5) + path("M138,78 C142,74 158,74 162,78 L168,146 C158,150 142,150 132,146Z", "#f6f0e2") + path("M154,75 C158,75 161,76 162,78 L168,146 C164,148 160,149 156,149Z", "#b8ad98") + st("M144,84 C142,106 140,126 139,144 M150,84 V146", "#cfc4ae", 1.3) + st("M141,81 C126,86 112,82 98,72", "#e2b48e", 5.4) + st("M159,81 C174,86 188,82 202,72", "#c89470", 5.4) + circ(97, 71, 3.4, "#e2b48e") + circ(203, 71, 3.4, "#c89470") + rect(146.4, 66, 7.4, 11, "#c89470");
    s += face(u + "f1", { x: 150, y: 57, s: 0.48, skin: ["#f6d4b0", "#dca680", "#7a4a34"], lip: "#a83a34", down: true, brow: "#1a1214" }) + path("M139,60 C136,42 144,38 150,38 C156,38 164,42 161,60 C160,50 156,46 150,46 C144,46 140,50 139,60Z", "#1a1214");
    s += st("M97,72 C84,108 70,96 58,124 S40,140 44,152 M203,72 C216,108 230,96 242,124 S260,140 256,152 M97,72 C120,104 180,104 203,72", "#d8281e", 1.9) + circ(44, 154, 7, "#d8281e") + st("M38,152 q6,-5 12,0 M39,157 q6,4 11,-1", "#8a1410", 1.2) + circ(256, 154, 7, "#d8281e") + st("M250,152 q6,-5 12,0 M251,157 q6,4 11,-1", "#8a1410", 1.2);
    // El público completa la obra
    const heads = [[14, 184, 13], [44, 190, 12], [76, 183, 13], [108, 191, 12], [140, 187, 13], [172, 192, 12], [204, 184, 13], [236, 190, 12], [266, 183, 13], [294, 189, 12]];
    for (const [x, y, q] of heads) s += path(`M${x - 24},206 C${x - 22},${y + 8} ${x - 10},${y + 9} ${x},${y + 9} C${x + 10},${y + 9} ${x + 22},${y + 8} ${x + 24},206Z`, "#060508") + el(x, y - 4, q * 0.72, q * 0.86, "#060508") + st(`M${x - 6},${y - 12} Q${x},${y - 17} ${x + 6},${y - 12}`, "#c4a878", 1.3, `opacity=".7"`);
    return s + rect(222, 158, 8, 13, "#060508") + rect(223, 159.4, 6, 9.6, "#8fc4e8") + grain(u, 0.14);
  },
  povera(r, u) {
    let s = `<defs>${lin(u + "w", ["#cfc6b4", "#b5aa94"])}${lin(u + "f", ["#8a7c66", "#5f5444"])}${blur(u + "s", 3.4)}${blur(u + "n", 4)}<pattern id="${u}j" width="4" height="4" patternUnits="userSpaceOnUse">${path("M0,1 H4 M0,3 H4 M1,0 V4 M3,0 V4", "none", `stroke="#6a5030" stroke-width=".7"`)}</pattern></defs>${rect(0, 0, W, 140, `url(#${u}w)`)}${rect(0, 138, W, 62, `url(#${u}f)`)}`;
    // Arpillera clavada y ramas
    s += `<g filter="url(#${u}s)" opacity=".4">${path("M20,22 L112,18 L108,118 L16,112Z", "#000")}</g>` + path("M16,18 L108,14 L112,60 L104,114 L60,108 L12,112 L18,64Z", "#b08a54") + path("M16,18 L108,14 L112,60 L104,114 L60,108 L12,112 L18,64Z", `url(#${u}j)`) + st("M40,18 C44,50 38,80 42,108 M78,16 C72,48 80,80 76,110", "#6a4c28", 2, `opacity=".5"`) + [[20, 21], [104, 18], [62, 17]].map(([x, y]) => circ(x, y, 2, "#2a241c")).join("");
    s += st("M52,176 C58,130 48,80 66,30 M58,120 C44,100 36,92 28,66 M60,84 C76,66 84,60 90,38 M59,142 C76,122 90,112 100,92 M36,90 L22,84 M80,62 L92,62", "#4a3420", 5) + st("M54,170 C59,130 50,80 66,34", "#8a6a44", 1.6, `opacity=".8"`);
    // Neón que garabatea sobre el muro
    const neon = "M140,46 C150,18 172,18 170,36 C168,52 150,50 158,34 C168,14 190,16 190,32 C190,50 172,50 178,34 C186,14 210,14 210,30 C210,48 192,48 198,32 C206,12 232,14 232,28 C232,46 216,46 220,32 C226,16 254,18 270,40";
    s += `<g filter="url(#${u}n)">${st(neon, "#38c8f0", 9, `opacity=".75"`)}</g>` + st(neon, "#9ceaff", 4) + st(neon, "#ffffff", 1.7) + rect(136, 44, 7, 9, "#22242a") + rect(267, 38, 7, 9, "#22242a") + st("M270,47 C274,80 290,96 284,138 M139,53 C134,80 142,110 134,138", "#22242a", 1.4);
    // Montaña de trapos
    s += `<g filter="url(#${u}s)" opacity=".5">${el(204, 184, 84, 10, "#1a140c")}</g>`;
    const cols = [["#c8382a", "#7a1c18"], ["#e8c04a", "#a87a1c"], ["#3f6aa8", "#1f3a68"], ["#f0e6d2", "#b0a488"], ["#d87a9a", "#94405e"], ["#4a8a6a", "#24543c"], ["#7a4a9a", "#482860"], ["#e88a3a", "#a2521a"], ["#8a9aa8", "#54626e"]];
    let n = 0;
    for (const [y, x0, x1, c] of [[94, 196, 214, 2], [110, 178, 232, 4], [127, 160, 248, 6], [145, 144, 264, 8], [163, 130, 276, 9], [179, 124, 284, 10]]) for (let i = 0; i < c; i++) {
      const x = x0 + ((x1 - x0) * i) / Math.max(1, c - 1), [a, b] = cols[(n++ * 4 + i) % 9], w = R(r, 13, 18), h = R(r, 10, 13);
      s += G(`translate(${f(x)},${y}) rotate(${f(R(r, -24, 24))})`, path(`M${f(-w)},${f(h * 0.3)} C${f(-w * 1.1)},${f(-h * 0.7)} ${f(-w * 0.3)},${f(-h * 1.1)} ${f(w * 0.2)},${f(-h * 0.9)} C${f(w)},${f(-h)} ${f(w * 1.2)},${f(-h * 0.1)} ${f(w)},${f(h * 0.6)} C${f(w * 0.4)},${f(h * 1.1)} ${f(-w * 0.6)},${f(h * 1.1)} ${f(-w)},${f(h * 0.3)}Z`, a) + st(`M${f(-w * 0.8)},${f(h * 0.3)} C${f(-w * 0.2)},${f(-h * 0.4)} ${f(w * 0.3)},${f(h * 0.5)} ${f(w * 0.9)},${f(-h * 0.1)} M${f(-w * 0.4)},${f(-h * 0.7)} C0,${f(-h * 0.2)} ${f(w * 0.2)},${f(-h * 0.4)} ${f(w * 0.6)},${f(-h * 0.8)}`, b, 2));
    }
    // Piedras
    for (const [x, y, w, h, c, d] of [[40, 180, 20, 12, "#8f8a80", "#4a4640"], [84, 184, 19, 11, "#a8a296", "#5a564e"], [62, 166, 21, 13, "#77736a", "#3a3732"], [104, 190, 11, 7, "#8f8a80", "#4a4640"], [22, 191, 12, 7, "#a8a296", "#5a564e"]]) s += el(x + 3, y + h * 0.8, w, h * 0.4, "#1a140c", `opacity=".45"`) + path(`M${x - w},${y + 3} C${x - w},${y - h} ${x - w * 0.3},${y - h * 1.1} ${x + w * 0.2},${y - h} C${x + w * 0.9},${y - h * 0.9} ${x + w * 1.1},${y} ${x + w * 0.8},${y + h * 0.6} C${x},${y + h} ${x - w * 0.7},${y + h * 0.9} ${x - w},${y + 3}Z`, c) + path(`M${x + w * 0.2},${y - h} C${x + w * 0.9},${y - h * 0.9} ${x + w * 1.1},${y} ${x + w * 0.8},${y + h * 0.6} C${x + w * 0.3},${y + h * 0.9} ${x - w * 0.3},${y + h} ${x - w * 0.6},${y + h * 0.7} C${x + w * 0.4},${y + h * 0.4} ${x + w * 0.5},${y - h * 0.3} ${x + w * 0.2},${y - h}Z`, d) + st(`M${x - w * 0.6},${y - h * 0.3} C${x - w * 0.3},${y - h * 0.8} ${x},${y - h * 0.8} ${x + w * 0.1},${y - h * 0.8}`, "#d8d4c8", 1.4, `opacity=".7"`);
    return s + grain(u, 0.18);
  },
  postmodern(r, u) {
    const k = "#1a1722", pk = "#f58ab0", mint = "#7fd8c4", ye = "#f8cc3a", vi = "#6a4ad0", or = "#f4703a";
    let s = `<defs>${lin(u + "b", ["#ffd8c8", "#f8b8d0", "#a8b8f0"])}${shade(u + "c", ["#fffdf6", "#e6e0d4", "#9a94a4"], 1, 0)}<pattern id="${u}t" width="16" height="16" patternUnits="userSpaceOnUse">${rect(0, 0, 16, 16, "#fff4d8")}${st("M2,4 l5,3 M10,11 l4,-4 M4,13 l3,-1 M12,2 l1,3", k, 1.8)}</pattern></defs>${rect(0, 0, W, H, `url(#${u}b)`)}`;
    // Suelo en damero, muro de trazos y arco a destiempo
    s += path("M8,150 V56 A32,32 0 0 1 72,56 V150Z", `url(#${u}t)`, `stroke="${k}" stroke-width="2.4"`) + path("M22,150 V60 A18,18 0 0 1 58,60 V150Z", vi) + circ(40, 74, 10, ye) + circ(238, 62, 48, or) + [0, 1, 2, 3, 4, 5].map((i) => rect(186, 70 + i * 7.4, 104, 2 + i * 0.7, "#f8b8d0")).join("");
    for (let j = 0; j < 4; j++) for (let i = -9; i < 9; i++) { const a = 150 + 50 * Math.pow(j / 4, 1.5), b = 150 + 50 * Math.pow((j + 1) / 4, 1.5), q = (n, y) => 150 + n * (22 + (y - 150) * 0.5); s += poly([[q(i, a), a], [q(i + 1, a), a], [q(i + 1, b), b], [q(i, b), b]], (i + j) % 2 ? k : mint); }
    // Columna jónica partida, con una rebanada fluorescente
    const flutes = (y0, y1) => rect(108, y0, 34, y1 - y0, `url(#${u}c)`) + [114, 120, 126, 132, 137].map((x) => st(`M${x},${y0 + 1} V${y1 - 1}`, "#a8a2b0", 1.4)).join("");
    s += el(128, 180, 34, 5, "#0c0a14", `opacity=".5"`) + flutes(52, 88) + G("translate(7,0)", rect(108, 88, 34, 14, pk) + st("M108,95 h34", "#fff", 2)) + flutes(102, 164) + rect(103, 164, 44, 6, "#fffdf6") + rect(99, 170, 52, 9, ye, `stroke="${k}" stroke-width="1.6"`);
    s += rect(98, 32, 54, 7, "#fffdf6", `stroke="${k}" stroke-width="1.4"`) + path("M100,39 H150 V48 C146,54 104,54 100,48Z", "#ece6da") + [[102, 1], [148, -1]].map(([x, q]) => circ(x, 47, 8.6, "#fffdf6", `stroke="${k}" stroke-width="1.4"`) + path(`M${x + 5 * q},47 A5,5 0 1 0 ${x},52 A3,3 0 0 0 ${x + 2 * q},47`, "none", `stroke="${k}" stroke-width="1.5"`)).join("");
    // Busto clásico con banda de color sobre los ojos
    s += path("M196,172 C198,150 214,142 226,140 L250,140 C262,142 278,150 280,172Z", `url(#${u}c)`) + st("M206,166 C214,154 226,152 238,160 C250,152 262,154 270,166", "#a8a2b0", 1.8) + path("M226,118 H250 V142 C246,150 230,150 226,142Z", "#cfc8c4") + rect(204, 172, 68, 9, vi, `stroke="${k}" stroke-width="1.6"`);
    s += path("M208,92 C202,56 222,48 238,48 C256,48 274,58 268,92 C270,104 264,110 260,112 L216,112 C210,108 206,102 208,92Z", "#d6d0ce") + face(u + "f", { x: 238, y: 92, s: 1.12, skin: ["#fffdf8", "#e6e0da", "#9a94a4"], lip: "#c4bcbc", brow: "#a8a2b0", iris: "#d8d2d0" });
    for (let i = 0; i < 7; i++) s += circ(214 + i * 8, 66 - Math.sin((i / 6) * Math.PI) * 11, 6.4, i % 2 ? "#e6e0da" : "#fffdf8", `stroke="#a8a2b0" stroke-width="1.2"`);
    s += poly([[204, 80], [272, 74], [273, 92], [205, 98]], pk) + poly([[204, 80], [272, 74], [272.4, 80], [204.4, 86]], "#ffc0d8") + txt(212, 94, 11, k, "¿ORIGINAL?", undefined, `textLength="54" lengthAdjust="spacingAndGlyphs" transform="rotate(-5 238 90)"`);
    // Garabato, cono y pelota
    return s + st("M84,26 l10,-12 l10,12 l10,-12 l10,12 l10,-12 l10,12 l10,-12", vi, 5) + poly([[60, 182], [78, 132], [96, 182]], or, `stroke="${k}" stroke-width="1.6"`) + el(78, 182, 18, 4, "#b8481c", `stroke="${k}" stroke-width="1.6"`) + circ(174, 176, 13, ye, `stroke="${k}" stroke-width="1.6"`) + path("M162,172 C170,180 180,180 187,174", "none", `stroke="${k}" stroke-width="1.6"`);
  },
  neoexp(r, u) {
    const k = "#120e10", cr = "#f4e8cc", ye = "#f8cc2a", red = "#d82a1e", bl = "#2a62b8";
    let s = bg("#e8702a") + brush(r, [-10, 20, 60, 40, 90, 0, 140, 30], 60, [bl, "#3f86d0", "#1f4a94"]) + brush(r, [190, 30, 230, 10, 260, 50, 310, 20], 66, [ye, "#f0a82a", "#fbe070"]) + brush(r, [-10, 170, 40, 150, 70, 190, 110, 170], 58, [cr, "#e0d0ac", "#ffffff"]) + brush(r, [200, 170, 230, 150, 270, 190, 310, 160], 56, ["#2f8a6a", "#4fb08a", "#1f6a50"]) + brush(r, [110, 60, 150, 90, 150, 130, 190, 170], 90, [red, "#e84a30", "#b81e18"]);
    // Cabeza: cráneo abierto a tiras, ojos desiguales, dientes
    s += path("M104,82 C100,58 124,54 150,54 C180,52 200,60 198,86 C200,110 196,124 186,132 L184,158 C174,170 128,170 118,158 L114,134 C104,124 104,106 104,82Z", cr, `stroke="${k}" stroke-width="6" stroke-linejoin="round"`) + path("M152,57 C178,55 196,62 194,86 C196,108 192,120 183,129 L181,156 C174,163 162,165 152,165Z", "#5aa0c8") + path("M108,84 C106,66 126,60 148,59 L146,76 C132,74 118,76 108,84Z", ye);
    s += circ(130, 94, 14, "#ffffff", `stroke="${k}" stroke-width="5"`) + circ(132, 95, 5, red) + circ(132, 95, 2, k) + path("M160,82 L186,80 L188,104 L162,106Z", k) + circ(174, 93, 7, ye) + circ(174, 93, 2.8, k) + st("M112,76 L142,80 M160,74 L190,68", k, 5) + st("M148,92 L142,118 L156,119 M118,116 L128,122 M118,124 L126,128 M172,116 L186,112", k, 4);
    s += path("M120,134 C140,128 164,128 182,134 L178,152 C164,158 138,158 124,152Z", k) + [0, 1, 2, 3, 4, 5, 6].map((i) => rect(125 + i * 7.6, 134 - Math.sin((i / 6) * Math.PI) * 2, 5.6, 8, "#ffffff") + rect(126 + i * 7.3, 145 + Math.sin((i / 6) * Math.PI) * 2, 5.4, 7, cr)).join("");
    s += st("M106,96 h-10 M106,106 h-12 M198,96 h12 M197,108 h10 M154,60 l4,14 M166,58 l3,12 M178,60 l0,10", k, 3.6);
    // Corona de tres puntas, flechas, tachones y listas
    s += path("M120,50 L114,20 L134,36 L150,8 L164,36 L186,18 L180,50Z", ye, `stroke="${k}" stroke-width="5" stroke-linejoin="round"`) + st("M122,43 L179,43", red, 3.4) + st("M20,60 L76,96 M76,96 L62,96 M76,96 L70,84", k, 4.4) + st("M282,70 L226,100 M226,100 L240,102 M226,100 L232,88", k, 4.4);
    const scr = (x, y, t, z, c) => `<text x="${x}" y="${y}" font-family="Chalkduster, Marker Felt, Comic Sans MS, sans-serif" font-weight="700" font-size="${z}" fill="${c}">${t}</text>`;
    s += scr(14, 162, "HUESO", 17, k) + scr(16, 182, "ORO ORO", 14, red) + st("M12,157 H76", k, 3) + scr(222, 158, "CALLE", 18, cr) + scr(228, 178, "1 2 3 4", 14, k) + scr(14, 28, "REY", 22, cr) + scr(236, 40, "¿?", 26, k);
    return s + st("M222,50 l10,10 l10,-10 l10,10 l10,-10 l10,10 M20,112 q8,-10 16,0 t16,0 t16,0 M216,124 v18 M224,122 v20 M232,124 v18 M212,136 L238,128", k, 3) + st("M86,186 L210,178 M96,192 L200,186", "#ffffff", 3) + circ(262, 122, 12, "none", `stroke="${k}" stroke-width="4"`) + st("M254,114 L270,130 M270,114 L254,130", red, 4);
  },
  digital(r, u) {
    const c = 4, cols = 75, rows = 50;
    // Escena en rejilla de 4 px: ocaso sintético, sierra, mar y una figura; varias filas se desplazan
    const sky = ["#140a38", "#1e0f4c", "#321364", "#521a7a", "#7c2288", "#a82c8a", "#d23c80", "#f05a6c", "#fb8458", "#fdb04e"], sun = ["#fff07a", "#ffd84e", "#ffb440", "#ff8a4a", "#ff5a68", "#f23a86"];
    const ridge = (x) => 32 - Math.round(Math.abs(Math.sin(x * 0.11 + 0.6)) * 8 + Math.abs(Math.sin(x * 0.27)) * 4), hero = ["..1111..", ".122221.", ".123231.", ".122221.", "..1441..", ".144441.", "1.4444.1", "..5555..", "..5..5..", ".55..55."], hc = { 1: "#120a2a", 2: "#ffd2a8", 3: "#120a2a", 4: "#28e0d0", 5: "#f8f4ff" };
    const px = (x, y) => {
      const h = hero[(y - 27) >> 1]?.[(x - 30) >> 1]; if (h && h !== ".") return hc[h];
      const d = Math.hypot(x - 37.5, y - 22);
      if (y >= 34) { const w = Math.abs(x - 37.5) < 13 - (y - 34) * 0.35; return (y * 7 + x * 3) % 11 < 3 && w ? sun[Math.min(5, (y - 34) >> 1)] : (x + y * 5) % 9 < 2 ? "#5a3aa8" : y % 3 ? "#1a1250" : "#241a68"; }
      if (y >= ridge(x)) return y === ridge(x) ? "#28e0d0" : (x + y) % 4 ? "#1a0e3e" : "#2c1860";
      if (d < 13 && !(y > 20 && y % 4 === 0)) return sun[Math.min(5, Math.floor((y - 9) / 4.4))];
      if ((x * 37 + y * 91) % 97 === 0 && y < 18) return "#ffffff";
      return sky[Math.min(9, Math.floor(y / 3.5 + (x % 2 === y % 2 ? 0.45 : 0)))];
    };
    const shift = { 8: 5, 9: 5, 10: -4, 19: -7, 20: -7, 21: 9, 28: 6, 37: -5, 38: -5, 44: 8 };
    const by = {};
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; ) { const o = shift[y] ?? 0, k = px((x - o + cols) % cols, y); let n = 1; while (x + n < cols && px((x + n - o + cols) % cols, y) === k) n++; (by[k] ??= []).push(`M${x * c},${y * c}h${n * c}v${c}h${-n * c}z`); x += n; }
    let s = bg("#140a38"); for (const k in by) s += path(by[k].join(""), k, `shape-rendering="crispEdges"`);
    // Desfase de canales y bloques corruptos
    for (const [x, y, w, h, k] of [[0, 32, 128, 3, "#00f0ff"], [150, 38, 150, 2, "#ff2bd6"], [40, 76, 190, 3, "#ff2bd6"], [80, 86, 220, 2, "#00f0ff"], [0, 114, 90, 3, "#7cff4a"], [170, 150, 130, 3, "#00f0ff"], [20, 178, 110, 2, "#ff2bd6"]]) s += rect(x, y, w, h, k, `opacity=".8"`);
    for (let i = 0; i < 34; i++) s += rect(Math.floor(r() * 75) * 4, P(r, [8, 9, 19, 20, 21, 28, 37, 44]) * 4, 4 * (1 + Math.floor(r() * 4)), 4, P(r, ["#00f0ff", "#ff2bd6", "#7cff4a", "#ffffff", "#140a38"]));
    // Ventana de selección
    return s + path("M112,100 h14 M112,100 v14 M192,100 h-14 M192,100 v14 M112,194 h14 M112,194 v-14 M192,194 h-14 M192,194 v-14", "none", `stroke="#7cff4a" stroke-width="2.4"`) + path("M204,160 l0,17 l4,-4 l4,8 l4,-2 l-4,-8 l6,0Z", "#ffffff", `stroke="#120a2a" stroke-width="1.4"`);
  },
  ai(r, u) {
    let s = `<defs>${rad(u + "b", ["#1c1440", "#0c0a22", "#050510"], 0.5, 0.5, 0.75)}${blur(u + "h", 20)}<linearGradient id="${u}l" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="0"><stop offset="0" stop-color="#28c8e0"/><stop offset=".34" stop-color="#7a6af8"/><stop offset=".52" stop-color="#ff8ad0"/><stop offset=".68" stop-color="#ffc46a"/><stop offset="1" stop-color="#2ae0a8"/></linearGradient></defs>${rect(0, 0, W, H, `url(#${u}b)`)}<g filter="url(#${u}h)" opacity=".7">${el(96, 70, 50, 42, "#4a2ac0")}${el(206, 120, 54, 46, "#c02a80")}${el(150, 170, 80, 24, "#107a80")}${el(238, 40, 36, 26, "#b06a1c")}</g>`;
    s += path(Array.from({ length: 16 }, (_, i) => `M${i * 20},0 V200`).join("") + Array.from({ length: 11 }, (_, i) => `M0,${i * 20} H300`).join(""), "none", `stroke="#8a8ae0" stroke-width=".5" opacity=".3"`);
    // Un rostro que emerge del ruido: cada línea es un corte del relieve
    const g = (x, y, cx, cy, a, b) => Math.exp(-(((x - cx) / a) ** 2 + ((y - cy) / b) ** 2));
    const relief = (x, y) => { const t = ((x - 150) / 46) ** 2 + ((y - 100) / 74) ** 2, head = t < 1 ? Math.sqrt(1 - t) * 20 : 0; if (!head) return 0; return head + g(x, y, 150, 100, 6.5, 24) * 13 + g(x, y, 150, 116, 9, 7) * 9 - g(x, y, 131, 86, 11, 7) * 13 - g(x, y, 169, 86, 11, 7) * 13 + g(x, y, 131, 87, 6, 4) * 8 + g(x, y, 169, 87, 6, 4) * 8 + g(x, y, 131, 74, 13, 4) * 6 + g(x, y, 169, 74, 13, 4) * 6 + g(x, y, 150, 137, 13, 4) * 9 - g(x, y, 150, 142, 14, 2.4) * 9 + g(x, y, 150, 148, 11, 4) * 7 + g(x, y, 150, 164, 10, 7) * 5; };
    for (let j = 0; j < 50; j++) {
      const y = 16 + j * 3.9, ph = r() * 6.28; let d = "";
      for (let x = -4; x <= 304; x += 3) { const z = relief(x, y), out = z ? 0 : Math.min(1, Math.max(0, Math.hypot((x - 150) / 46, (y - 100) / 74) - 1)); d += `${d ? "L" : "M"}${x},${f(y - z * 0.62 + out * (Math.sin(x * 0.11 + ph) * 2.2 + (r() - 0.5) * 3.4))}`; }
      s += path(d, j % 2 ? "none" : "#0a081e", `fill-opacity=".35" stroke="url(#${u}l)" stroke-width="1.25"`);
    }
    // Nodos del espacio latente
    const nodes = [[26, 40], [54, 92], [30, 148], [78, 32], [82, 168], [272, 58], [248, 104], [276, 152], [226, 30], [218, 172]], links = [[0, 1], [1, 2], [0, 3], [2, 4], [1, 4], [5, 6], [6, 7], [5, 8], [7, 9], [6, 9]];
    s += links.map(([a, b]) => st(`M${nodes[a]} L${nodes[b]}`, "#ffffff", 0.9, `opacity=".7"`)).join("") + nodes.map(([x, y], i) => circ(x, y, 6, i < 5 ? "#28c8e0" : "#ffc46a", `opacity=".35"`) + circ(x, y, 3, "#ffffff")).join("");
    for (const [x, y] of [[131, 82], [169, 82], [150, 107], [150, 134]]) s += circ(x, y, 2, "#ffffff") + st(`M${x - 7},${y - 4} v-3 h3 M${x + 7},${y + 4} v3 h-3`, "#ffffff", 0.9, `opacity=".8"`);
    return s;
  },
};
