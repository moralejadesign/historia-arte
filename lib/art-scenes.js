// Escenas con figuras y paisajes, dibujadas a mano en el lienzo de 300×200.
// El azar (r) solo se usa para lo accesorio —hojas, pinceladas, motas—: las posiciones importantes son fijas
// porque las anotaciones de annotations.ts apuntan a ellas.
import { G, H, P, R, W, arches, bg, blur, circ, el, f, face, grain, hand, lin, meanderBand, path, poly, rad, rect, shade, st } from "./art-kit.js";

const PALE = ["#f6e2c6", "#e3b994", "#96634a"];

export const SCENES = {
  // ───────── Prehistoria y Antigüedad ─────────
  cave(r, u) {
    let s = `<defs>${rad(u + "a", ["#dcb988", "#b0814f", "#5e3e24"], 0.45, 0.4, 0.8)}${shade(u + "h", ["#5a1c0e", "#a3451f", "#c4743a"], 0, 1)}${blur(u + "b", 5)}</defs>${rect(0, 0, W, H, `url(#${u}a)`)}`;
    s += `<g filter="url(#${u}b)">`;
    for (let i = 0; i < 22; i++) s += el(R(r, 0, W), R(r, 0, H), R(r, 10, 44), R(r, 6, 20), P(r, ["#5a3920", "#e6c899", "#7a5230"]), `opacity="${f(R(r, 0.1, 0.3))}"`);
    s += "</g>";
    const bison = (x, y, k, fill, ink) => G(`translate(${x},${y}) scale(${k})`,
      path("M-54,8 C-58,0 -54,-10 -45,-14 C-42,-22 -34,-27 -25,-31 C-12,-37 4,-31 15,-23 C28,-17 42,-19 50,-11 C57,-4 57,8 53,17 C57,22 53,28 55,37 L48,38 C46,30 44,24 40,20 C38,26 40,32 38,38 L31,38 C32,30 29,24 27,18 C14,23 -2,22 -13,18 C-15,25 -12,31 -14,38 L-21,38 C-20,30 -22,24 -24,20 L-28,22 C-29,28 -27,33 -29,38 L-35,38 C-36,30 -36,22 -38,17 C-44,20 -51,16 -54,8Z", fill) +
      st("M-54,8 C-58,0 -54,-10 -45,-14 C-42,-22 -34,-27 -25,-31 C-12,-37 4,-31 15,-23 C28,-17 42,-19 50,-11 C57,-4 57,8 53,17", ink, 2.6) +
      st("M-13,18 C-2,22 14,23 27,18 M-38,17 C-44,20 -51,16 -54,8", ink, 1.8) +
      st("M-44,-14 C-53,-15 -56,-23 -51,-29 M-38,-18 C-45,-21 -46,-29 -41,-34", ink, 2.4) + st("M51,-9 C61,-11 64,2 60,15", ink, 2.2) +
      path("M-50,13 C-48,21 -44,25 -41,19 L-38,14Z", ink) + circ(-46, -3, 1.7, ink) +
      st("M-30,-26 C-34,-14 -32,2 -26,12 M-20,-30 C-24,-18 -22,-2 -17,8", ink, 1.4, `opacity=".5"`));
    s += bison(104, 82, 1.12, `url(#${u}h)`, "#2b140c") + bison(214, 142, 0.78, "#3a2114", "#1c0f09");
    // Ciervo a línea y lanzas
    s += G("translate(52,158) scale(.8)", st("M-26,2 C-14,-8 6,-8 18,-4 L28,-18 L38,-16 L32,-8 L24,4 C22,10 20,12 18,28 M12,8 L10,28 M-22,6 L-26,28 M-14,8 L-14,28 M-26,2 L-22,8 C-8,12 4,10 14,8", "#6a2412", 2.6) + st("M30,-18 C28,-30 34,-36 32,-44 M29,-28 L22,-34 M35,-17 C38,-28 46,-32 46,-42 M40,-28 L48,-28", "#6a2412", 1.8));
    s += st("M128,30 L96,66 M150,38 L122,68", "#2b140c", 1.8, `opacity=".75"`);
    for (let i = 0; i < 4; i++) for (let k = 0; k < 5 - (i % 2); k++) s += circ(226 + k * 11 + (i % 2) * 5, 26 + i * 10, 2.6, "#8c2f17", `opacity=".85"`);
    s += st("M206,24 L206,62 M198,28 L198,58", "#8c2f17", 2.4, `opacity=".8"`);
    return s + grain(u, 0.22);
  },
  egypt(r, u) {
    const sk = "#a4532c", ink = "#2a1a10", blue = "#1f5f7a", gold = "#d9992e", white = "#f4ead2";
    let s = `<defs>${lin(u + "g", ["#f3dca0", "#e2b868"])}</defs>${rect(0, 0, W, H, `url(#${u}g)`)}`;
    s += circ(238, 44, 15, "#c2452a") + poly([[176, 150], [232, 72], [290, 150]], "#cf9a3c") + poly([[232, 72], [290, 150], [250, 150]], "#a5752a") + poly([[150, 150], [186, 104], [220, 150]], "#c08d38") + poly([[186, 104], [220, 150], [196, 150]], "#99692a");
    // Columnas de jeroglíficos
    const glyph = [
      (x, y) => st(`M${x - 6},${y} l3,-3 l3,3 l3,-3 l3,3`, blue, 1.5),
      (x, y) => el(x, y, 5, 2.6, "none", `stroke="${ink}" stroke-width="1.3"`) + circ(x, y, 1.4, ink),
      (x, y) => path(`M${x - 5},${y + 4} C${x - 5},${y - 3} ${x},${y - 6} ${x + 3},${y - 5} L${x + 6},${y - 3} L${x + 3},${y - 2} C${x + 3},${y + 3} ${x - 1},${y + 4} ${x - 5},${y + 4}Z`, "#b5482a") + st(`M${x - 1},${y + 4} v3`, ink, 1),
      (x, y) => circ(x, y, 4, "#c2452a", `stroke="${ink}" stroke-width="1"`),
      (x, y) => st(`M${x},${y + 5} v-6 M${x - 4},${y - 1} h8`, ink, 1.6) + el(x, y - 4, 2, 2.6, "none", `stroke="${ink}" stroke-width="1.4"`),
      (x, y) => path(`M${x - 5},${y + 1} A5,5 0 0 1 ${x + 5},${y + 1}Z`, blue),
      (x, y) => rect(x - 5, y - 3, 10, 6, "none", `stroke="${ink}" stroke-width="1.3"`),
      (x, y) => st(`M${x},${y + 5} C${x - 1},${y} ${x + 4},${y - 2} ${x},${y - 6}`, "#4a6a2a", 2),
    ];
    for (let c = 0; c < 3; c++) {
      const x = 22 + c * 20;
      s += rect(x - 10, 18, 20, 142, "none", `stroke="${ink}" stroke-width="1"`);
      for (let k = 0; k < 9; k++) s += glyph[(c * 3 + k * 5 + Math.floor(r() * 2)) % 8](x, 27 + k * 15.4);
    }
    // Figura: cabeza y piernas de perfil, ojo y torso de frente
    s += G("translate(122,0)",
      path("M-7,112 L-15,163 L-3,163 L-3,167 L-24,167 L-22,160 L-19,112Z", "#8a4222") + path("M6,112 L16,160 L28,163 L28,167 L6,167 L-6,112Z", sk) +
      path("M-20,58 L22,58 C20,70 14,78 12,92 L-12,92 C-13,78 -18,70 -20,58Z", sk) +
      path("M-13,90 L13,90 L24,128 L-20,126Z", white) + st("M10,92 L20,127 M4,92 L10,127 M-3,92 L0,126 M-9,92 L-11,126", "#cbb98f", 1) + rect(-13, 88, 26, 5, gold) +
      st("M-19,61 C-28,76 -28,90 -24,104", sk, 7) + st("M21,61 C32,68 40,64 48,54", sk, 7) + st("M49,168 L49,22", ink, 2.6) + path("M45,22 L49,12 L56,20 L52,24Z", gold) +
      rect(-5, 48, 10, 11, sk) + path("M-21,57 C-10,68 12,68 23,57 L18,54 C8,60 -8,60 -16,54Z", blue) + st("M-18,58 C-8,66 10,66 20,58", gold, 1.6) +
      path("M-8,30 C-6,22 8,22 11,28 L13,36 L16,41 L12,43 L12,48 C8,52 0,52 -6,50Z", sk) +
      path("M12,26 C6,14 -16,16 -18,32 L-20,56 L-6,56 L-5,38 C0,38 2,34 2,30 L12,29Z", "#1b1b2a") + st("M12,27.5 L-17,31", gold, 2.4) + st("M12,27 C18,24 14,18 18,15", gold, 2.4) +
      path("M3,35 C6,32 10,32 13,35 C10,37 6,37 3,35Z", white) + circ(8.4, 34.8, 1.5, ink) + st("M1,35.4 L-2,37 M3,31.6 C6,29.6 10,29.8 13,31.4", ink, 1.2) + st("M10,46 L14,45.6", ink, 0.9));
    s += rect(0, 167, W, 33, blue) + rect(0, 167, W, 3, gold);
    for (let x = 14; x < W; x += 26) if (x < 180 || x > 236) s += G(`translate(${x},192)`, st("M0,4 V-6", "#5a8a4a", 1.6) + path("M0,-4 C-8,-7 -9,-13 -8,-16 L-4,-11 L0,-18 L4,-11 L8,-16 C9,-13 8,-7 0,-4Z", white));
    s += path("M190,183 C200,173 218,173 230,183 C218,190 200,190 190,183Z", white) + circ(210, 182, 5, ink) + st("M186,183 C198,171 220,171 236,184 M190,175 C202,166 220,167 232,175", gold, 2) + st("M206,189 L204,197 M213,189 C216,197 226,198 226,193", gold, 2);
    return s + grain(u, 0.14);
  },
  greek(r, u) {
    const c = "#d2733b", k = "#171010";
    let s = bg(c) + rect(0, 0, W, 22, k) + rect(0, 178, W, 22, k) + meanderBand(5, 12, c, 20) + meanderBand(183, 12, c, 20);
    // Ánfora
    s += st("M122,44 C92,46 84,66 92,92 M178,44 C208,46 216,66 208,92", k, 7);
    s += path("M126,28 H174 L170,36 C166,44 166,50 170,56 C214,66 226,100 206,132 C196,150 178,160 172,166 L180,176 H120 L128,166 C122,160 104,150 94,132 C74,100 86,66 130,56 C134,50 134,44 130,36Z", k);
    // Friso naranja con dos guerreros
    s += `<clipPath id="${u}v"><path d="M95,66 C88,88 90,114 100,134 H200 C210,114 212,88 205,66Z"/></clipPath><g clip-path="url(#${u}v)">${rect(80, 66, 140, 70, c)}`;
    const warrior = G("translate(0,0)",
      path("M-4,-10 C-10,-10 -11,-2 -7,1 L-1,2 L2,-1 L0,-6Z", k) + st("M-10,-3 C-14,-14 -4,-16 2,-11", k, 3.4) + path("M-9,2 L0,2 L3,18 L-10,18Z", k) +
      st("M-4,17 L6,27 L8,40 L13,40 M-6,17 L-13,28 L-21,37 L-18,40", k, 4.4) + st("M-6,5 C-14,2 -14,-6 -8,-8", k, 3) + st("M-19,-9 L27,-20", k, 1.7) + circ(9, 10, 11, k) + circ(9, 10, 8.6, "none", `stroke="${c}" stroke-width="1"`) + poly([[9, 4], [11, 9], [15, 10], [11, 12], [9, 17], [7, 12], [3, 10], [7, 9]], c) + circ(-3.4, -5, 0.9, c));
    s += G("translate(122,92) scale(1.04)", warrior) + G("translate(178,92) scale(-1.04,1.04)", warrior) + "</g>";
    for (let i = 0; i < 9; i++) s += st(`M${132 + i * 4.5},31 v5`, c, 1.6);
    for (let i = 0; i < 11; i++) s += st(`M${f(125 + i * 5)},${f(62 - Math.sin((i / 10) * Math.PI) * 2)} v-5`, c, 1.8);
    s += st("M103,140 H197 M108,146 H192", c, 1.3);
    for (let i = 0; i < 9; i++) s += poly([[132 + i * 4.4, 166], [134.2 + i * 4.4, 152], [136.4 + i * 4.4, 166]], c);
    s += path("M96,72 C90,86 90,104 98,120 C96,100 98,84 106,68Z", "#e8a070", `opacity=".25"`);
    return s + grain(u, 0.14);
  },
  kouros(r, u) {
    const ln = "#8a7556";
    let s = `<defs>${lin(u + "s", ["#6f8396", "#c3b69c"])}${shade(u + "m", ["#f4ead6", "#e2d3b6", "#a08a66"], 1, 0.1)}${shade(u + "d", ["#cdbb98", "#8a7452"], 1, 0)}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    const m = `url(#${u}m)`, d = `url(#${u}d)`;
    s += rect(104, 186, 92, 14, "#857660") + rect(98, 193, 104, 7, "#6f624e");
    // Pierna atrasada, adelantada y torso
    s += path("M152,122 L172,120 C174,140 170,150 168,160 C168,172 166,180 168,187 L154,187 C156,176 154,164 154,152Z", d);
    s += path("M128,120 L151,123 C152,140 150,150 147,158 C147,170 144,180 146,188 L128,190 C124,190 122,187 126,185 C132,178 131,166 130,156 C126,146 127,134 128,120Z", m);
    s += path("M120,72 C130,66 140,66 143,62 H157 C160,66 170,66 180,72 C178,90 172,98 170,108 L173,124 C164,130 158,128 150,134 C142,128 136,130 127,124 L130,108 C128,98 122,90 120,72Z", m);
    // Brazos pegados al cuerpo, puños cerrados
    s += path("M130,69 C117,69 112,78 113,92 C113,104 116,114 117,124 C114,134 125,138 126,129 C126,116 124,106 124,97 C126,90 129,84 132,78Z", m) + path("M170,69 C183,69 188,78 187,92 C187,104 184,114 183,124 C186,134 175,138 174,129 C174,116 176,106 176,97 C174,90 171,84 168,78Z", d);
    s += st("M150,76 V118 M130,88 C138,95 146,93 150,89 C154,93 162,95 170,88 M136,100 C142,103 158,103 164,100 M137,109 C143,112 157,112 163,109 M130,118 C140,122 146,128 150,133 C154,128 160,122 170,118", ln, 1.3, `opacity=".7"`);
    s += st("M130,76 C136,73 144,74 148,77 M170,76 C164,73 156,74 152,77 M133,154 C137,158 143,158 146,154 M157,152 C160,155 165,155 168,152", ln, 1.1, `opacity=".6"`);
    // Melena de perlas y rostro con sonrisa
    const body = s;
    s = "";
    for (let i = 0; i < 4; i++) for (let k = 0; k < 8; k++) for (const g of [-1, 1]) s += circ(150 + g * (13 + i * 2.6), 28 + k * 5, 2.3, k % 2 ? "#b39c74" : "#d2bf98");
    s += path("M136,34 C134,10 166,10 164,34 C165,48 158,60 150,62 C142,60 135,48 136,34Z", m);
    for (let i = 0; i < 9; i++) s += circ(136.6 + i * 3.35, 24 - Math.sin((i / 8) * Math.PI) * 5, 2.4, "#c4ae84", `stroke="${ln}" stroke-width=".5"`);
    s += st("M139,33 C142,30 146,31 148,33 M161,33 C158,30 154,31 152,33", ln, 1.1) + path("M140,37 C142,34.4 146,34.4 148,37 C146,38.8 142,38.8 140,37Z M152,37 C154,34.4 158,34.4 160,37 C158,38.8 154,38.8 152,37Z", "#fbf4e4", `stroke="${ln}" stroke-width=".9"`);
    s += st("M150,34 L149,45 C150,46.6 152,46.4 153,45.4", ln, 1.1) + st("M143.6,50 C146,54 154,54 156.4,50", "#74603f", 1.5) + st("M142.6,49.4 L144.4,50.6 M157.4,49.4 L155.6,50.6", "#74603f", 1.1);
    s = body + G("translate(150,64) scale(.84) translate(-150,-62)", s);
    return s + grain(u, 0.2);
  },
  hellenistic(r, u) {
    let s = `<defs>${rad(u + "l", ["#78848c", "#363d44", "#14171b"], 0.5, 0.35, 0.8)}${shade(u + "m", ["#fbf5e8", "#e0d5bf", "#9a8d74"], 1, 0.2)}${shade(u + "w", ["#efe6d2", "#b5a98f"], 0, 1)}</defs>${rect(0, 0, W, H, `url(#${u}l)`)}`;
    const m = `url(#${u}m)`, dk = "#8f8268";
    // Proa del barco
    s += path("M60,200 L78,172 C120,178 190,174 246,154 L236,200Z", "#8d877b") + path("M78,172 C120,178 190,174 246,154 L240,163 C186,184 118,186 74,180Z", "#b3ac9d") + st("M72,186 C124,192 190,188 238,172", "#66614f", 1.4);
    // Alas: plumas largas en abanico, con coberteras
    const wing = (k) => {
      let w = "";
      for (let i = 0; i < 10; i++) w += G(`rotate(${-64 + i * 9.5})`, path(`M0,0 C-7,${-24} -7,${-68 + i * 3} 0,${-104 + i * 6} C7,${-68 + i * 3} 6,${-24} 0,0Z`, `url(#${u}w)`, `stroke="${dk}" stroke-width=".8"`) + st(`M0,-10 L0,${-94 + i * 6}`, dk, 0.6, `opacity=".6"`));
      for (let i = 0; i < 8; i++) w += G(`rotate(${-58 + i * 11})`, path("M0,0 C-7,-14 -6,-32 0,-42 C6,-32 7,-14 0,0Z", "#ece3cf", `stroke="${dk}" stroke-width=".7"`));
      return G(`translate(${150 + k * 10},76) scale(${k},1) rotate(83)`, w);
    };
    s += wing(-1) + wing(1);
    // Cuerpo en marcha con el manto al viento
    s += path("M168,112 C196,120 214,138 232,136 C220,150 204,154 190,152 C196,160 190,168 178,172 L160,150Z", "#c3b79d") + st("M172,120 C192,130 206,142 222,140 M170,132 C184,144 192,150 200,150", dk, 1.3);
    s += path("M138,58 C132,66 134,78 132,88 C130,104 118,124 112,150 C108,162 104,170 100,176 L186,174 C184,158 180,140 174,122 C170,106 170,96 168,86 C168,74 170,66 164,58 C158,52 146,52 138,58Z", m);
    s += path("M143,60 C140,48 144,46 150,47 C156,46 160,50 158,60Z", "#efe5d0") + st("M144,48 L148,50 L152,46 L157,49", dk, 1.2);
    s += st("M136,66 C144,76 158,76 166,66 M136,72 C146,84 156,84 167,74 M134,90 C146,96 158,94 169,90", dk, 1.2) + st("M132,90 C144,99 158,98 169,91", "#b8ab8f", 3);
    for (let i = 0; i < 9; i++) s += st(`M${137 + i * 3.6},98 C${134 + i * 4},${120} ${124 + i * 5.4},${140} ${108 + i * 9},173`, i % 2 ? "#fffaf0" : dk, i % 2 ? 1.6 : 1.3, `opacity=".75"`);
    s += st("M146,104 C158,122 156,146 142,172", dk, 2.4, `opacity=".55"`) + path("M148,108 C160,122 160,140 152,156 C146,146 142,124 148,108Z", "#fffaf0", `opacity=".5"`);
    return s + grain(u, 0.16);
  },
  roman(r, u) {
    let s = `<defs>${lin(u + "s", ["#7fb0cc", "#cfe0d8", "#f4dfae"])}${shade(u + "m", ["#f0d6a0", "#d6b074"], 0, 1)}${blur(u + "b", 4)}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    s += `<g filter="url(#${u}b)">${el(70, 34, 50, 7, "#ffffff", `opacity=".7"`)}${el(230, 24, 44, 6, "#ffffff", `opacity=".6"`)}</g>` + path("M0,150 C50,116 90,140 140,126 C190,110 240,136 300,118 V200 H0Z", "#8a9a6a") + path("M0,168 C80,150 200,164 300,150 V200 H0Z", "#6f8048");
    for (const [x, y, k] of [[22, 150, 1], [36, 154, 0.8], [282, 146, 1], [268, 152, 0.75]]) s += path(`M${x - 5 * k},${y} C${x - 7 * k},${y - 18 * k} ${x - 2 * k},${y - 34 * k} ${x},${y - 40 * k} C${x + 2 * k},${y - 34 * k} ${x + 7 * k},${y - 18 * k} ${x + 5 * k},${y}Z`, "#33502f");
    // Acueducto: dos pisos de arcos calados (evenodd), con el grosor de cada arco en sombra
    const tier = (y, h, w, pier, spring) => {
      let d = `M0,${y} H300 V${y + h} H0Z`, inner = "", vous = ""; const ar = (w - pier) / 2;
      for (let cx = 150 - w * Math.ceil(150 / w); cx <= 300 + w; cx += w) {
        d += ` M${cx - ar},${y + h} V${y + spring} A${ar},${ar} 0 0 1 ${cx + ar},${y + spring} V${y + h}Z`;
        inner += path(`M${cx + ar},${y + h} V${y + spring} A${ar},${ar} 0 0 0 ${cx - ar},${y + spring} L${cx - ar + 6},${y + spring + 2} A${ar - 5},${ar - 3} 0 0 1 ${cx + ar - 7},${y + spring + 2} V${y + h}Z`, "#8a6438");
        for (let i = 0; i <= 10; i++) { const a = Math.PI * (1 + i / 10), k = Math.cos(a), q = Math.sin(a); vous += `M${f(cx + k * ar)},${f(y + spring + q * ar)} L${f(cx + k * (ar + 7))},${f(y + spring + q * (ar + 7))}`; }
        inner += rect(cx + ar - 1, y + spring - 2, pier + 2, 4, "#fbe8bc");
      }
      return inner.replace(/<rect[^>]*>/g, "") + path(d, `url(#${u}m)`, `fill-rule="evenodd"`) + st(vous, "#a87c46", 1) + (inner.match(/<rect[^>]*>/g) ?? []).join("");
    };
    s += tier(56, 44, 40, 10, 26) + tier(104, 96, 80, 18, 44);
    for (let i = 0; i < 70; i++) s += rect(R(r, 0, 292), R(r, 58, 112), R(r, 5, 11), 2.4, P(r, ["#b88a50", "#fbe8bc"]), `opacity=".45"`).replace(/y="[\d.]+"/, `y="${P(r, [62, 107, 113])}"`);
    s += rect(0, 46, W, 10, "#dcb87c") + rect(0, 46, W, 2.6, "#fff0c8") + rect(0, 100, W, 5, "#fbe8bc") + rect(0, 104, W, 2, "#94703e");
    s += path("M0,194 C40,188 90,196 150,190 C210,186 250,196 300,190 V200 H0Z", "#4f6236");
    // Legionario junto al pilar, para dar la escala
    s += G("translate(104,192)", st("M-2,-8 V0 M2,-8 V0", "#c48a5a", 2) + path("M-5,-20 H5 L6,-8 H-6Z", "#b03224") + circ(0, -23, 3.2, "#d9a070") + path("M-4,-24 C-4,-30 4,-30 4,-24Z", "#8a8a80") + path("M-1,-28 C2,-33 6,-31 6,-26 L3,-27Z", "#c4362a") + rect(3, -18, 7, 13, "#8c2018", `stroke="#e6b84a" stroke-width="1"`) + st("M-7,0 V-32", "#4a3420", 1.3));
    return s + grain(u, 0.18);
  },
  // ───────── Edad Media ─────────
  byzantine(r, u) {
    let s = bg("#7a5a12");
    const golds = ["#e6be5a", "#d4a83c", "#f2d27a", "#c8962e", "#ebc66a"], ink = "#3a1f14";
    for (let y = 0; y < H; y += 7) for (let x = 0; x < W; x += 7) s += rect(x + R(r, 0, 0.8), y + R(r, 0, 0.8), 6.2, 6.2, P(r, golds));
    const ring = (rr, n, cols, k) => { let o = ""; for (let i = 0; i < n; i++) { const a = (i / n) * 360; o += rect(-k / 2, -rr - k / 2, k, k, cols[i % cols.length], `transform="translate(150 80) rotate(${f(a)})"`); } return o; };
    s += circ(150, 80, 59, "#8c1d24") + ring(56, 62, ["#b8322e", "#8c1d24"], 5) + circ(150, 80, 52, "#f7dd8c") + ring(48, 52, ["#fbe9a8", "#efcf6c"], 5) + ring(41, 44, ["#fdf0bd", "#f2d67c"], 5) + rect(143, 28, 14, 30, "#fff4d2") + rect(98, 73, 30, 14, "#fff4d2") + rect(172, 73, 30, 14, "#fff4d2");
    for (const [x, y] of [[150, 40], [111, 80], [189, 80]]) s += circ(x, y, 3.4, "#1f6a5a") + circ(x, y, 1.4, "#b8322e");
    // Túnica púrpura y manto azul con pliegues dorados
    s += path("M62,200 C66,156 100,134 132,126 L168,126 C200,134 234,156 238,200Z", "#5a1f4a") + path("M170,126 C202,134 234,156 238,200 L150,200 C156,170 184,160 170,126Z", "#1d3a7a");
    s += st("M108,142 C100,160 98,180 98,200 M126,132 C120,156 120,180 122,200 M84,156 C78,170 76,186 76,200", "#d9a83c", 1.8) + st("M186,136 C190,158 176,178 170,200 M206,146 C208,166 200,184 196,200 M224,162 C226,178 222,190 220,200", "#7fa6d9", 1.8) + st("M170,127 C184,160 156,170 150,200", "#e8c25a", 3);
    // Cabello, rostro y barba, con el trazo oscuro del mosaico
    s += path("M118,82 C114,36 186,36 182,82 C184,104 190,116 184,128 L170,120 L130,120 L116,128 C110,116 116,104 118,82Z", "#4a2a18") + rect(140, 104, 20, 26, "#c98f62");
    s += path("M126,78 C125,48 175,48 174,78 C174,98 164,114 150,118 C136,114 126,98 126,78Z", "#e6b98a", `stroke="${ink}" stroke-width="1.8"`) + path("M150,54 C172,52 174,66 174,78 C174,98 164,114 150,118 C160,100 162,74 150,54Z", "#c98f62", `opacity=".75"`);
    s += path("M127,88 C132,96 138,96 142,96 C148,93 152,93 158,96 C162,96 168,96 173,88 C172,106 162,120 150,124 C138,120 128,106 127,88Z", "#5a3420") + st("M136,106 C140,112 144,116 148,119 M164,106 C160,112 156,116 152,119", "#8a5a34", 1.2) + st("M144,101 C148,99 152,99 156,101", "#b5503c", 2.6);
    s += path("M132,75 C136,68 144,68 147,75 C143,79 136,79 132,75Z M153,75 C156,68 164,68 168,75 C164,79 157,79 153,75Z", "#fbf3e0", `stroke="${ink}" stroke-width="1.5"`) + circ(140, 74, 3.1, ink) + circ(160, 74, 3.1, ink) + st("M130,66 C136,61 144,62 148,67 L147,88 C149,91 152,91 154,89 M152,67 C156,62 164,61 170,66", ink, 1.6);
    s += st("M148,52 C140,50 132,56 128,68 M152,52 C160,50 168,56 172,68", "#7a4a28", 1.6);
    // Mano que bendice y códice
    s += path("M98,176 C92,164 94,156 98,150 L97,134 C97,130 102,130 102,134 L104,150 L105,132 C105,128 110,128 110,132 L110,152 C116,152 118,158 116,166 C114,174 110,178 108,182Z", "#e6b98a", `stroke="${ink}" stroke-width="1.4"`);
    s += G("rotate(6 196 170)", rect(176, 148, 40, 48, "#8c1d24", `stroke="${ink}" stroke-width="1.6"`) + rect(180, 152, 32, 40, "#e6be5a") + rect(193, 156, 6, 32, "#1f6a5a") + rect(184, 168, 24, 6, "#1f6a5a") + circ(196, 171, 4.4, "#b8322e"));
    return s;
  },
  romanesque(r, u) {
    const ink = "#2a1812", skin = "#ecd0a8", red = "#a63a26", blue = "#2f5a86", ochre = "#d9a640";
    let s = bg("#d8c3a0") + rect(0, 0, W, 42, "#2b4a72") + rect(0, 42, W, 44, "#c98f3a") + rect(0, 86, W, 44, "#7a2c20");
    for (let i = 0; i < 26; i++) { const x = R(r, 6, 294), y = R(r, 6, 38); s += st(`M${f(x - 2)},${f(y)} h4 M${f(x)},${f(y - 2)} v4`, "#f0e2c0", 1); }
    s += path("M150,-14 C204,20 206,98 150,134 C94,98 96,20 150,-14Z", ochre, `stroke="${ink}" stroke-width="2.4"`) + path("M150,-4 C194,26 196,92 150,125 C104,92 106,26 150,-4Z", blue, `stroke="${ink}" stroke-width="1.4"`);
    for (let i = 0; i < 9; i++) for (const k of [-1, 1]) { const a = -1.15 + i * 0.29; s += circ(150 + k * Math.cos(a) * 45, 60 + Math.sin(a) * 66, 1.6, "#f6ecd2"); }
    // Cristo en majestad, entronizado
    s += path("M118,124 C112,100 118,66 134,56 L166,56 C182,66 188,100 182,124 C172,130 128,130 118,124Z", "#e8dcc0", `stroke="${ink}" stroke-width="1.8"`) + path("M166,56 C182,66 188,100 182,124 C170,130 150,130 140,128 C156,108 142,82 166,56Z", red, `stroke="${ink}" stroke-width="1.6"`);
    s += st("M126,72 C122,88 124,104 128,124 M134,66 C132,84 134,104 138,124 M141,62 C142,72 146,80 146,90", "#8a6f4c", 1.4) + st("M170,72 C164,88 160,104 160,126 M176,86 C174,100 172,112 172,124 M164,64 C156,80 152,96 150,112", "#e8a27a", 1.3) + st("M122,100 C130,106 136,100 144,104 C152,108 150,120 144,126", ink, 1.2);
    s += circ(150, 34, 22, "#f0cf6c", `stroke="${ink}" stroke-width="1.8"`) + rect(146.4, 13, 7.2, 12, red) + rect(129, 31, 10, 7, red) + rect(161, 31, 10, 7, red);
    s += path("M136,36 C134,14 166,14 164,36 C164,46 168,52 168,60 L160,56 L140,56 L132,60 C132,52 136,46 136,36Z", "#4a2a1a") + path("M139,34 C139,18 161,18 161,34 C161,46 156,56 150,59 C144,56 139,46 139,34Z", skin, `stroke="${ink}" stroke-width="1.4"`) + path("M140,42 C144,46 147,44 150,44 C153,44 156,46 160,42 C159,52 155,58 150,62 C145,58 141,52 140,42Z", "#4a2a1a");
    s += path("M142,33 C144,30 147,30 148.4,33 C147,35 144,35 142,33Z M151.6,33 C153,30 156,30 158,33 C156,35 153,35 151.6,33Z", "#fffaf0", `stroke="${ink}" stroke-width="1"`) + circ(145.4, 32.8, 1.3, ink) + circ(154.6, 32.8, 1.3, ink) + st("M141,29 C144,26.6 147,27 148.6,29 L148.6,39 L151.4,39 M159,29 C156,26.6 153,27 151.4,29", ink, 1.1) + st("M147,48.6 h6", "#c4543c", 1.8) + circ(143, 39.6, 1.5, "#c4543c", `opacity=".6"`) + circ(157, 39.6, 1.5, "#c4543c", `opacity=".6"`);
    s += path("M116,78 C112,70 112,62 114,58 L114,44 C114,41 118,41 118,44 L119,56 L120,43 C120,40 124,40 124,43 L124,58 C130,60 128,70 124,78Z", skin, `stroke="${ink}" stroke-width="1.3"`);
    s += G("rotate(-7 184 82)", rect(170, 66, 28, 32, "#f6ecd2", `stroke="${ink}" stroke-width="1.6"`) + st("M175,73 h18 M175,79 h18 M175,85 h18 M175,91 h12", ink, 1.3)) + st("M167,88 C172,84 176,86 178,90", ink, 1.2);
    // Símbolos de los evangelistas
    const wingd = (x, y, c, k) => circ(x, y, 17, "#e8dcc0", `stroke="${ink}" stroke-width="1.6"`) + G(`translate(${x},${y}) scale(${k},1)`, path("M-2,2 C-14,-2 -13,-12 -9,-13 C-7,-7 -2,-5 2,-4Z", c, `stroke="${ink}" stroke-width="1"`) + path("M-7,10 C-7,2 0,-1 5,1 L9,10Z", c, `stroke="${ink}" stroke-width="1"`) + circ(6, -5, 4.6, skin, `stroke="${ink}" stroke-width="1"`) + circ(7, -5.6, 0.8, ink));
    s += wingd(60, 28, red, 1) + wingd(240, 28, blue, -1) + wingd(60, 104, blue, 1) + wingd(240, 104, red, -1);
    s += rect(0, 130, W, 70, "#b99d72") + rect(0, 130, W, 6, "#8f7450");
    for (let x = 0; x < W; x += 20) s += path(`M${x},136 h10 v5 h-10Z`, "#8f7450");
    s += arches(5, 150, 60, "#33251b", false, "#8f7450");
    for (let i = 0; i <= 5; i++) s += rect(i * 60 - 6, 164, 12, 5, "#e0c79c") + rect(i * 60 - 4.5, 169, 9, 31, "#cdb285");
    return s + grain(u, 0.2);
  },
  illumination(r, u) {
    const ink = "#2a1a12", gold = "#d9a93a";
    let s = bg("#f0e3c4") + `<defs>${lin(u + "k", ["#14297a", "#2f58b8", "#b9cfe6"])}</defs>`;
    // Orla de hojas y bayas
    for (let i = 0; i < 20; i++) for (const y of [8, 192]) { const x = 8 + i * 15; s += st(`M${x},${y} q7.5,${i % 2 ? -7 : 7} 15,0`, "#3f6a34", 1.2) + el(x + 5, y + (i % 2 ? 3 : -3), 2.8, 1.5, "#4f8a3f", `transform="rotate(30 ${x + 5} ${y})"`) + circ(x + 11, y + (i % 2 ? 2 : -2), 2, ["#b8322a", "#2a4ab0", gold][i % 3]); }
    for (let i = 0; i < 12; i++) for (const x of [8, 292]) { const y = 16 + i * 15; s += st(`M${x},${y} q${i % 2 ? -7 : 7},7.5 0,15`, "#3f6a34", 1.2) + circ(x + (i % 2 ? 3 : -3), y + 7, 2, ["#b8322a", gold, "#2a4ab0"][i % 3]); }
    s += `<clipPath id="${u}c"><path d="M22,182 V84 C22,14 278,14 278,84 V182Z"/></clipPath><g clip-path="url(#${u}c)">` + rect(20, 16, 260, 120, `url(#${u}k)`);
    for (let i = 0; i < 34; i++) s += circ(R(r, 34, 266), R(r, 28, 78), R(r, 0.7, 1.5), "#f4d67c");
    s += circ(84, 58, 10, gold) + circ(88, 56, 9, "#1f3f98") ;
    s += path("M20,126 C60,104 90,120 130,112 C180,102 230,116 280,104 V184 H20Z", "#8fb56a") + path("M20,146 C80,134 150,150 280,134 V184 H20Z", "#6f9c50");
    // Castillo
    const tower = (x, y, w, h, c = "#f2ebdc") => rect(x, y, w, h, c) + rect(x + w * 0.62, y, w * 0.38, h, "#cfc3ad") + poly([[x - 2, y], [x + w / 2, y - w * 1.25], [x + w + 2, y]], "#2f56a8") + poly([[x + w / 2, y - w * 1.25], [x + w + 2, y], [x + w * 0.6, y]], "#1d3a80") + rect(x + w * 0.3, y + 7, 2.4, 5, ink) + st(`M${x + w / 2},${y - w * 1.25} v-6`, ink, 0.8) + path(`M${x + w / 2},${y - w * 1.25 - 6} l6,2 l-6,2Z`, "#b8322a");
    s += rect(170, 92, 66, 30, "#ebe2cf");
    for (let i = 0; i < 8; i++) s += rect(170 + i * 8.6, 88, 5, 5, "#ebe2cf");
    s += tower(164, 78, 13, 46) + tower(230, 80, 13, 44) + tower(193, 66, 17, 56) + path("M196,122 V110 A6,6 0 0 1 208,110 V122Z", ink) + rect(181, 102, 3, 6, ink) + rect(219, 102, 3, 6, ink);
    const tree = (x, y, k) => rect(x - 1, y, 2, 9 * k, "#6a4a2a") + circ(x, y - 3 * k, 7 * k, "#3f7a3a") + circ(x - 2 * k, y - 5 * k, 3.6 * k, "#5f9c48");
    s += tree(40, 122, 1) + tree(56, 126, 0.8) + tree(256, 122, 1) + tree(140, 122, 0.7) + tree(268, 128, 0.8);
    // Cortejo: damas con tocado cónico y caballeros
    const lady = (x, c, d) => G(`translate(${x},178)`, path("M-3,-28 C-5,-20 -12,-6 -15,0 H13 C9,-10 5,-20 4,-28Z", c) + st("M-3,-20 C-5,-12 -8,-6 -9,-1 M2,-20 C3,-12 5,-6 7,-1", d, 1) + st("M-3,-26 C-8,-22 -7,-17 -1,-17 M4,-26 C9,-22 7,-17 2,-17", c, 3) + rect(-3.4, -22, 7, 1.8, gold) + circ(1, -33, 4, "#f2d6b8") + poly([[-4, -34], [2, -38], [-10, -52]], d) + st("M-10,-52 C-16,-44 -15,-32 -13,-24", "#ffffff", 1.6, `opacity=".8"`) + circ(3, -33, 0.6, ink));
    const lord = (x, c, d) => G(`translate(${x},178)`, st("M-2,-12 L-3,0 h4 M3,-12 L4,0 h4", "#b8322a", 2.4) + path("M-6,-28 H7 L9,-9 H-8Z", c) + st("M-6,-26 C-12,-20 -10,-14 -3,-15 M7,-26 C13,-22 14,-18 18,-17", c, 3.4) + rect(-7, -18, 15, 2, gold) + circ(1, -33, 4, "#f2d6b8") + path("M-5,-34 C-6,-41 7,-42 7,-35Z", d) + st("M5,-39 C10,-44 14,-40 13,-36", "#fff", 1.4) + circ(3, -33, 0.6, ink));
    s += lady(48, "#b8322a", "#7a1c1a") + lord(74, "#2a4ab0", "#1a2a6a") + lady(106, "#2f7a4a", "#184a2c") + lord(134, "#d9a93a", "#7a4a1a");
    // Caballo blanco con jinete
    s += G("translate(186,166)", path("M-22,-8 C-14,-14 8,-14 14,-10 L20,-24 L24,-27 L31,-19 L28,-15 L22,-14 L18,0 C17,4 18,8 17,12 L14,12 L12,2 C2,5 -8,4 -14,2 L-16,12 H-19 L-20,0 C-24,-2 -24,-6 -22,-8Z", "#fbf6ea", `stroke="${ink}" stroke-width=".8"`) + st("M8,0 L12,7 L9,11 M-12,1 L-9,12 M-22,-7 C-29,-6 -28,4 -26,8", "#e8dfcc", 2.6) + path("M-6,-12 L-4,-30 H6 L7,-10Z", "#b8322a") + st("M5,-27 C11,-24 14,-20 17,-18", "#b8322a", 3) + circ(2, -34, 4, "#f2d6b8") + path("M-3,-35 C-3,-42 9,-42 8,-35Z", "#2a4ab0") + st("M0,-12 L3,0", "#2a4ab0", 3) + st("M-12,-11 C-2,-6 8,-7 15,-12", gold, 1.8));
    s += "</g>" + path("M22,182 V84 C22,14 278,14 278,84 V182Z", "none", `stroke="${gold}" stroke-width="4"`) + path("M22,182 V84 C22,14 278,14 278,84 V182Z", "none", `stroke="${ink}" stroke-width=".8"`);
    return s + grain(u, 0.12);
  },
  mudejar(r, u) {
    const br = "#b5603a", dk = "#7a3820", lt = "#d98a5c", gr = "#1f7a5a", wh = "#f4ecd8";
    let s = `<defs>${lin(u + "s", ["#5f9cc4", "#b9d6dc", "#f6e0b0"])}${shade(u + "t", ["#ffffff00", "#ffffff00", "#3a140880"], 1, 0)}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    // Tejados y torre almenada al fondo
    s += rect(14, 118, 26, 82, "#c98a60") + [0, 1, 2].map((i) => rect(14 + i * 10, 112, 6, 7, "#c98a60")).join("") + path("M24,150 V138 A4,4 0 0 1 32,138 V150Z", dk);
    for (const [x, y, w, c] of [[-6, 160, 62, "#e6c08c"], [48, 168, 50, "#d9a870"], [204, 164, 52, "#e0b880"], [250, 156, 60, "#d09c68"]]) s += rect(x, y, w, 50, c) + poly([[x - 4, y], [x + w / 2, y - 14], [x + w + 4, y]], "#a84a2c") + rect(x + w * 0.4, y + 14, 8, 11, "#4a2a1a");
    // Torre de ladrillo
    s += rect(98, 30, 104, 170, br);
    for (let y = 30; y < 200; y += 5) { s += rect(98, y, 104, 0.9, dk, `opacity=".35"`); for (let x = 98 + (y % 2 ? 6 : 0); x < 200; x += 12) s += rect(x, y, 0.9, 5, dk, `opacity=".25"`); }
    // Remate: almenas y azulejos
    for (let i = 0; i < 6; i++) s += poly([[96 + i * 18.4, 14], [96 + i * 18.4, 6], [100 + i * 18.4, 6], [100 + i * 18.4, 1], [106 + i * 18.4, 1], [106 + i * 18.4, 6], [110 + i * 18.4, 6], [110 + i * 18.4, 14]], br, `stroke="${dk}" stroke-width="1"`);
    s += rect(92, 13, 116, 5, lt) + rect(92, 32, 116, 5, lt) + rect(94, 18, 112, 14, wh);
    const star = (x, y, q, c) => poly(Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, k = i % 2 ? q * 0.6 : q; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; }), c);
    for (let i = 0; i < 8; i++) s += star(101 + i * 14, 25, 6.4, i % 2 ? "#1f4f8a" : gr) + circ(101 + i * 14, 25, 1.7, "#e6b84a");
    // Paño de sebka: arquillos entrecruzados en relieve, con cerámica en el centro de cada rombo
    s += rect(108, 60, 84, 76, "#8a4428");
    s += `<clipPath id="${u}k">${rect(108, 60, 84, 76, "#000")}</clipPath><g clip-path="url(#${u}k)">`;
    let d = ""; for (let j = -1; j < 6; j++) for (let i = -1; i < 6; i++) { const x = 108 + i * 21 + (j % 2 ? 10.5 : 0), y = 60 + j * 16; d += `M${f(x)},${y + 16} C${f(x - 2)},${y + 9} ${f(x + 6)},${y + 9} ${f(x + 5)},${y + 4} C${f(x + 7)},${y + 3} ${f(x + 9)},${y + 1} ${f(x + 10.5)},${y - 2} C${f(x + 12)},${y + 1} ${f(x + 14)},${y + 3} ${f(x + 16)},${y + 4} C${f(x + 15)},${y + 9} ${f(x + 23)},${y + 9} ${f(x + 21)},${y + 16}`; s += circ(x + 10.5, y + 11, 2.6, (i + j) % 2 ? gr : wh); }
    s += G("translate(1.2,1.6)", st(d, "#5a2614", 3.4)) + st(d, lt, 3) + "</g>" + rect(106, 58, 88, 80, "none", `stroke="${lt}" stroke-width="3"`);
    // Ajimez de arcos de herradura
    s += rect(114, 146, 72, 54, wh) + rect(118, 150, 64, 50, gr) + rect(121, 153, 58, 47, lt);
    for (const x of [136, 164]) { s += path(`M${x - 8.6},200 V178 C${x - 15},170 ${x - 11},157 ${x},157 C${x + 11},157 ${x + 15},170 ${x + 8.6},178 V200Z`, "#2a120a"); for (let i = 0; i < 9; i++) { const a = Math.PI * (0.9 + i * 0.15); s += st(`M${f(x + Math.cos(a) * 11.6)},${f(169 + Math.sin(a) * 11.6)} L${f(x + Math.cos(a) * 15)},${f(169 + Math.sin(a) * 15)}`, i % 2 ? wh : "#a83a24", 3.4); } }
    s += rect(148, 178, 4, 22, wh) + rect(146, 175, 8, 4, wh);
    for (const x of [102, 198]) for (let i = 0; i < 9; i++) s += circ(x, 48 + i * 17, 2.6, i % 2 ? wh : gr);
    for (let i = 0; i < 7; i++) s += circ(114 + i * 12, 48, 3.6, i % 2 ? gr : wh);
    return s + rect(98, 38, 104, 162, `url(#${u}t)`) + grain(u, 0.16);
  },
  precolumbian(r, u) {
    const ink = "#24140a", g1 = "#f0c659", g2 = "#a8741c";
    let s = `<defs>${rad(u + "b", ["#4a2618", "#1a0f0a"], 0.5, 0.5, 0.75)}${lin(u + "g", ["#fbe08a", "#d9a23a", "#a8741c"])}${shade(u + "h", ["#c4892a", "#fbe28c", "#c4892a"], 1, 0)}</defs>${rect(0, 0, W, H, `url(#${u}b)`)}`;
    const G1 = `url(#${u}g)`, ln = `stroke="${ink}" stroke-width="1.2"`;
    // Tocado de rayos y plumas
    for (let i = 0; i < 17; i++) { const a = -78 + i * 9.75; s += G(`translate(150,104) rotate(${f(a)})`, path("M-5,-44 L-6.5,-86 C-6,-92 6,-92 6.5,-86 L5,-44Z", i % 2 ? "#c23b22" : G1, ln) + circ(0, -82, 3, i % 2 ? g1 : "#1f8a7a", ln)); }
    s += path("M96,82 C100,38 200,38 204,82 L196,86 C188,54 112,54 104,86Z", G1, `stroke="${ink}" stroke-width="1.6"`);
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1.08 + i * 0.105); s += circ(150 + Math.cos(a) * 48, 82 + Math.sin(a) * 34, 2.6, i % 2 ? "#1f8a7a" : "#c23b22", ln); }
    // Orejeras
    for (const x of [92, 208]) s += circ(x, 112, 16, G1, `stroke="${ink}" stroke-width="1.6"`) + circ(x, 112, 10.5, "#1f8a7a", ln) + circ(x, 112, 5, g1, ln) + [0, 1, 2].map((k) => st(`M${x - 6 + k * 6},128 v8`, g2, 1.4) + poly([[x - 9 + k * 6, 136], [x - 3 + k * 6, 136], [x - 6 + k * 6, 146]], g1)).join("");
    // Rostro repujado
    s += path("M108,78 C116,66 184,66 192,78 C196,104 192,130 178,146 C168,156 132,156 122,146 C108,130 104,104 108,78Z", `url(#${u}h)`, `stroke="${ink}" stroke-width="2"`);
    for (let i = 0; i < 12; i++) s += circ(118 + i * 5.8, 79 - Math.sin((i / 11) * Math.PI) * 3, 1.5, g2);
    s += st("M116,96 C124,88 136,88 143,95 M184,96 C176,88 164,88 157,95", ink, 2.6);
    for (const k of [-1, 1]) s += path(`M${150 + k * 34},104 C${150 + k * 28},96 ${150 + k * 14},96 ${150 + k * 9},104 C${150 + k * 14},111 ${150 + k * 28},111 ${150 + k * 34},104Z`, "#fbeec0", `stroke="${ink}" stroke-width="1.8"`) + circ(150 + k * 21, 103.6, 4.2, "#1f8a7a", ln) + circ(150 + k * 21, 103.6, 1.7, ink) + st(`M${150 + k * 21},113 l${k * 3},9 l${-k * 6},9`, "#b5331e", 2.4);
    s += path("M145,92 H155 L158,118 C160,124 140,124 142,118Z", G1, ln);
    // Nariguera de media luna y boca
    s += path("M138,121 C140,134 160,134 162,121 C158,126 154,125 150,125 C146,125 142,126 138,121Z", "#1f8a7a", `stroke="${ink}" stroke-width="1.5"`) + rect(136, 140, 28, 7.5, ink, `rx="3"`) + [0, 1, 2, 3, 4].map((i) => rect(138.4 + i * 4.9, 141, 3.7, 5.4, "#fbeec0")).join("");
    // Pectoral
    s += path("M84,200 C92,166 126,162 150,162 C174,162 208,166 216,200Z", G1, `stroke="${ink}" stroke-width="1.8"`) + st("M96,200 C104,176 128,172 150,172 C172,172 196,176 204,200", g2, 2);
    for (let i = 0; i < 9; i++) s += poly([[106 + i * 11, 198], [111 + i * 11, 182 - Math.sin((i / 8) * Math.PI) * 3], [116 + i * 11, 198]], i % 2 ? "#c23b22" : "#1f8a7a", ln);
    for (const cx of [38, 262]) {
      let d = `M${cx},112`; const k = cx < 150 ? 1 : -1;
      for (let i = 1; i < 30; i++) { const a = i * 0.52, rr = i * 0.92; d += ` L${f(cx + k * Math.cos(a) * rr)},${f(112 + Math.sin(a) * rr)}`; }
      s += path(d, "none", `stroke="${g1}" stroke-width="3" stroke-linecap="round"`);
      for (const y of [30, 178]) s += poly([[cx - 20, y + 10], [cx - 20, y], [cx - 10, y], [cx - 10, y - 10], [cx + 10, y - 10], [cx + 10, y], [cx + 20, y], [cx + 20, y + 10]], "#7a4a1a", `stroke="${g1}" stroke-width="1.4"`);
    }
    return s + grain(u, 0.16);
  },
  // ───────── Edad Moderna ─────────
  vitruvian(r, u) {
    const ink = "#5f3a1e", skin = "#e3c493";
    let s = bg("#e8d5ae");
    for (let i = 0; i < 10; i++) s += circ(R(r, 0, W), R(r, 0, H), R(r, 20, 60), "#c9a86a", `opacity="${f(R(r, 0.06, 0.16))}"`);
    s += circ(150, 104, 82, "none", `stroke="${ink}" stroke-width="1.5"`) + rect(80, 44, 140, 142, "none", `stroke="${ink}" stroke-width="1.5"`);
    const ol = (w = 1.2) => `stroke="${ink}" stroke-width="${w}" stroke-linejoin="round"`;
    // Extremidades en dos posturas; las de atrás, más tenues
    const arm = "M0,-6 C8,-9 14,-8 20,-6 C28,-7 38,-5 46,-3.6 L52,-4 C58,-6 64,-4 66,-2 L66,2 C62,4 56,4 52,3 L46,3 C36,5 28,6 20,5 C12,8 6,8 0,7Z";
    const leg = "M-8,0 C-11,14 -9,24 -7,32 C-9,42 -7,50 -4.6,60 L-9,66 L4,66 L3.4,58 C6,48 6,40 5,32 C8,22 9,12 8,0Z";
    const back = `opacity=".62"`;
    for (const k of [-1, 1]) s += G(`translate(${150 + k * 9},80) scale(${k},1) rotate(-27)`, path(arm, skin, ol()), back) + G(`translate(${150 + k * 7},120) scale(${k},1) rotate(-34) scale(1,1.02)`, path(leg, skin, ol()), back);
    for (const k of [-1, 1]) s += G(`translate(${150 + k * 7.6},120) scale(${k},1) rotate(-4)`, path(leg, skin, ol(1.4)) + st("M-3,30 C0,33 3,33 5,30 M-2,6 C-3,16 -3,22 -2,28", ink, 0.7, `opacity=".6"`)) + G(`translate(${150 + k * 10},78) scale(${k * 0.9},.95)`, path(arm, skin, ol(1.4)) + st("M20,-2 C28,-1 36,0 44,0", ink, 0.7, `opacity=".5"`));
    s += path("M137,70 C142,69 145,68 146,65 H154 C155,68 158,69 163,70 C169,72 170,78 167,86 C165,94 163,100 163,106 C166,114 167,119 166,124 C160,130 140,130 134,124 C133,119 134,114 137,106 C137,100 135,94 133,86 C130,78 131,72 137,70Z", skin, ol(1.5));
    s += st("M150,72 V112 M136,84 C141,89 147,88 150,85 C153,88 159,89 164,84 M141,94 H159 M142,101 H158 M143,108 C147,111 153,111 157,108 M139,114 C144,121 156,121 161,114", ink, 0.9, `opacity=".7"`) + circ(150, 105, 1, ink) + st("M146,122 L150,129 L154,122", ink, 1.1);
    s += path("M139,54 C136,40 144,40 150,40 C156,40 164,40 161,54 C164,60 163,66 159,68 L156,62 H144 L141,68 C137,66 136,60 139,54Z", "#8a5a30", ol(1)) + path("M142,54 C142,44 158,44 158,54 C158,62 154,67 150,68 C146,67 142,62 142,54Z", skin, ol(1.2)) + st("M144.4,53 h3.6 M152,53 h3.6 M150,54 L149.4,59.4 h1.8 M147.4,63 h5.4", ink, 1);
    // Rayado de sombra, regla y notas en escritura especular
    for (let i = 0; i < 9; i++) s += st(`M${157 + i * 0.9},${76 + i * 4.8} l5,-4`, ink, 0.6, `opacity=".5"`);
    s += st("M80,191 H220", ink, 0.9);
    for (let i = 0; i <= 14; i++) s += st(`M${80 + i * 10},${i % 2 ? 189 : 187} V193`, ink, 0.8);
    const script = (x, y, w) => { let d = `M${x},${y}`; for (let k = 0; k < w / 4; k++) d += ` q1,${f(R(r, -4, -1.5))} 2,0 q1,${f(R(r, 0.6, 2))} 2,0`; return st(d, ink, 0.8, `opacity=".75"`); };
    for (let k = 0; k < 4; k++) s += script(24, 12 + k * 7, k === 3 ? 150 : 252);
    for (let k = 0; k < 9; k++) s += script(12, 60 + k * 9, R(r, 38, 50)) + script(240, 60 + k * 9, R(r, 38, 50));
    return s + grain(u, 0.15);
  },
  highRen(r, u) {
    let s = `<defs>${lin(u + "s", ["#7f9bab", "#cfc9a4", "#8a9168", "#3f4a30"])}${blur(u + "b", 2.4)}${blur(u + "c", 5)}${shade(u + "r", ["#c04a40", "#8c2428", "#4a1016"], 1, 0.3)}${shade(u + "m", ["#4a72a8", "#274a80", "#11264a"], 1, 0.3)}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    // Paisaje que se azula con la distancia
    s += `<g filter="url(#${u}b)">` + path("M0,84 L24,60 L40,74 L62,48 L84,80 L104,66 L120,92 L0,100Z", "#7d9aa4") + path("M300,80 L276,56 L258,76 L238,50 L214,82 L190,72 L180,94 L300,100Z", "#88a2a6") + path("M0,96 C40,84 80,98 130,90 L130,140 L0,150Z", "#74855c") + path("M300,92 C260,86 220,98 170,92 L170,140 L300,150Z", "#6c7d56") + path("M0,132 C60,112 240,112 300,132 V200 H0Z", "#4a5636");
    s += path("M0,118 C26,112 44,120 62,112 C80,106 70,100 88,96 L92,100 C80,108 92,114 70,122 C50,130 24,124 0,130Z", "#c4d2c8") + "</g>";
    for (const [x, y, k] of [[34, 112, 1], [46, 116, 0.7], [262, 108, 1.1], [276, 114, 0.7]]) s += rect(x - 0.8, y, 1.6, 14 * k, "#4a3a26") + el(x, y - 5 * k, 6 * k, 9 * k, "#51633c");
    // Figura en pirámide: vestido rojo, manto azul, manos cruzadas
    s += path("M66,200 C76,160 98,130 122,112 C132,104 168,104 178,112 C202,130 224,160 234,200Z", `url(#${u}m)`) + path("M112,200 C112,160 122,124 134,110 H166 C178,124 188,160 186,200Z", `url(#${u}r)`);
    s += st("M96,150 C88,166 84,184 82,200 M112,130 C104,152 100,176 100,200", "#86a8cf", 1.8, `opacity=".6"`) + st("M196,140 C206,160 212,180 214,200 M184,126 C192,150 198,176 198,200", "#0c1a34", 2.4, `opacity=".6"`) + st("M128,132 C124,150 122,166 122,180 M170,132 C176,150 178,166 178,180", "#5a141a", 2, `opacity=".6"`);
    s += path("M136,112 C140,122 160,122 164,112 L160,92 H140Z", "#d9ab80") + st("M134,112 C142,126 158,126 166,112", "#e6c25a", 1.8);
    // Cabello, velo y rostro con sfumato
    s += path("M124,72 C118,28 182,28 176,72 C178,88 182,100 176,110 C168,104 166,94 165,84 L135,84 C134,94 132,104 124,110 C118,100 122,88 124,72Z", "#5a3820") + `<g filter="url(#${u}c)">` + el(150, 74, 20, 26, "#f0cfa4", `opacity=".5"`) + "</g>";
    s += face(u + "f", { x: 150, y: 70, s: 0.98, rot: -3, skin: ["#f6dcb4", "#ddb083", "#94623c"], lip: "#b0584a", brow: "#8a6240", iris: "#4a3420", look: 0.6 });
    s += path("M130,62 C132,44 144,40 150,41 C156,40 168,44 170,62 C164,50 156,46 150,46 C144,46 136,50 130,62Z", "#6a4426") + st("M126,58 C128,32 172,32 174,58", "#e6d6ac", 1.4, `opacity=".7"`);
    s += path("M124,66 C121,84 120,98 116,110 C113,98 117,82 119,66 C122,28 178,28 181,66 C183,82 187,98 184,110 C180,98 179,84 176,66 C172,36 128,36 124,66Z", "#e9dcb8", `opacity=".34"`);
    s += path("M104,176 C116,164 132,162 146,168 L142,182 C128,180 116,184 106,190Z", "#7a1f24") + path("M198,176 C186,166 172,164 160,168 L160,182 C174,182 186,186 196,190Z", "#4a1016") + hand(162, 178, 1.05, 186, "#d9a87c", "#7a4a2c") + hand(138, 174, 1.05, 10, "#edc99c", "#8a5a36");
    s += `<g filter="url(#${u}b)">${path("M156,104 C168,100 176,90 178,76 L182,104 L166,112Z", "#1a1008", `opacity=".4"`)}</g>`;
    return s + grain(u, 0.12);
  },
  flemish(r, u) {
    let s = `<defs>${lin(u + "w", ["#2a221a", "#141009"])}${rad(u + "l", ["#f1d9b0aa", "#00000000"], 0.78, 0.3, 0.55)}${shade(u + "g", ["#3f7a4a", "#23552f", "#0f2a18"], 1, 0.4)}${shade(u + "t", ["#d8442e", "#a82318", "#4a0e0c"], 1, 0.3)}${lin(u + "o", ["#b9d6e4", "#e9e6c8"])}</defs>${rect(0, 0, W, H, `url(#${u}w)`)}`;
    // Ventana con paisaje minúsculo
    s += rect(196, 16, 74, 106, "#4a3622") + rect(200, 20, 66, 98, `url(#${u}o)`) + path("M200,84 L214,74 L226,82 L244,68 L266,80 V118 H200Z", "#7fa0a4") + path("M200,94 C220,86 246,96 266,88 V118 H200Z", "#7f9a58") + st("M232,118 C226,108 240,102 232,94", "#dfe9e2", 2.6) + rect(214, 80, 4, 12, "#d8d0c0") + poly([[213, 80], [216, 73], [219, 80]], "#4a5a7a");
    s += rect(231, 20, 3.4, 98, "#4a3622") + rect(200, 58, 66, 3.4, "#4a3622") + rect(192, 118, 82, 6, "#6a4e30") + rect(0, 0, W, H, `url(#${u}l)`);
    // Retrato: turbante rojo y cuello de piel
    s += path("M36,200 C40,150 74,130 98,124 H134 C160,130 190,150 194,200Z", `url(#${u}g)`) + st("M66,146 C58,164 56,184 56,200 M86,136 C80,158 78,180 80,200 M154,140 C164,160 168,180 168,200", "#0b2012", 2, `opacity=".7"`);
    s += path("M103,106 H130 C130,120 134,128 140,134 C126,146 106,146 92,134 C99,128 103,120 103,106Z", "#b98058") + path("M88,126 C96,140 108,148 116,160 C124,148 138,140 146,126 C154,130 158,136 156,144 C140,152 126,172 118,200 H112 C106,172 92,152 76,144 C76,136 80,130 88,126Z", "#6a4a2e");
    for (let i = 0; i < 60; i++) { const t = r(), k = r() < 0.5 ? -1 : 1, x = 116 + k * (4 + t * 36), y = 190 - t * 56 + R(r, -5, 5); s += st(`M${f(x)},${f(y)} l${f(k * 2)},4`, P(r, ["#a07a50", "#3f2a18", "#c49a68"]), 0.9); }
    s += face(u + "f", { x: 116, y: 88, s: 1.12, flip: true, skin: ["#f4d6ae", "#d69e74", "#7a452c"], lip: "#a04a3c", brow: "#6a4428", iris: "#3a4a4a", look: 1.4 });
    s += st("M92,92 C94,98 97,102 98,106 M138,96 C136,102 134,104 133,107 M107,104 C104,106 102,109 101,112", "#7a452c", 0.8, `opacity=".5"`);
    s += path("M88,80 C78,44 104,26 124,30 C150,30 158,56 144,80 C140,66 128,62 116,64 C104,62 94,66 88,80Z", `url(#${u}t)`) + path("M124,30 C140,14 162,28 152,46 C166,56 162,84 166,108 C156,100 150,84 146,72 C152,54 142,38 124,30Z", `url(#${u}t)`) + st("M90,72 C96,50 118,42 142,60 M96,54 C108,38 128,36 146,48 M128,32 C140,32 150,40 152,50 M150,60 C156,74 158,88 160,98", "#5a100e", 1.8, `opacity=".75"`) + st("M94,62 C102,46 118,40 134,46", "#f08a6a", 1.4, `opacity=".8"`);
    // Mesa: jarra con lirios, naranja y libro
    s += rect(0, 180, W, 20, "#4a2f1c") + rect(0, 180, W, 2, "#8a6238") + path("M228,150 C220,158 220,176 228,181 H248 C256,176 256,158 248,150 L250,144 H226Z", "#e9e4d6") + path("M242,146 C254,156 254,174 246,181 H248 C256,176 256,158 248,150Z", "#a39a88") + st("M225,164 C234,169 244,169 252,164", "#3a5a9a", 1.8);
    for (const [x, y, c] of [[226, 130, "#f4efe2"], [240, 122, "#c23a30"], [252, 132, "#f4efe2"], [236, 136, "#4a5ab0"]]) s += st(`M238,146 Q${(x + 238) / 2},${y + 8} ${x},${y}`, "#3f6a34", 1.4) + [0, 72, 144, 216, 288].map((a) => el(x, y - 4, 2.2, 4.4, c, `transform="rotate(${a} ${x} ${y})"`)).join("") + circ(x, y, 1.6, "#e8b63a");
    s += circ(274, 174, 7, "#e08a2a") + circ(272, 171.6, 2, "#f8cf8a") + el(274, 181, 8, 1.6, "#1a0e06", `opacity=".5"`) + poly([[190, 180], [194, 174], [216, 174], [214, 180]], "#8c2a22") + rect(193, 175.6, 21, 2.6, "#ece0c2");
    return s + grain(u, 0.15);
  },
  mannerism(r, u) {
    let s = `<defs>${lin(u + "s", ["#2b3a52", "#6a8a84", "#c9b85e"], 0.4, 1)}${shade(u + "p", ["#f8cfd6", "#dd97ae", "#8a4a78"], 1, 0.2)}${shade(u + "t", ["#7fdccc", "#2f9a94", "#0f4a56"], 1, 0.3)}${shade(u + "k", ["#fae6d2", "#e8bfa4", "#a87272"], 1, 0.1)}${blur(u + "b", 5)}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    s += `<g filter="url(#${u}b)">` + el(60, 50, 56, 14, "#b9c9b4", `opacity=".6"`) + el(240, 34, 60, 12, "#16243a", `opacity=".6"`) + el(256, 78, 44, 10, "#e6d98a", `opacity=".6"`) + "</g>";
    // Columnata que no sostiene nada
    for (const [x, w] of [[254, 15], [276, 11]]) s += rect(x, 40, w, 144, "#d6cdb4") + rect(x + w * 0.6, 40, w * 0.4, 144, "#8a8670") + rect(x - 2, 36, w + 4, 5, "#e6dec6") + rect(x - 2, 182, w + 4, 6, "#a39c84");
    s += path("M0,186 C80,176 220,180 300,186 V200 H0Z", "#3f3a46");
    // Manto ácido y cuerpo en serpentina, demasiado largo
    s += path("M164,66 C196,72 212,98 208,128 C206,156 226,172 244,196 L196,200 C186,170 190,150 180,130 C172,110 176,86 164,66Z", `url(#${u}t)`) + st("M176,78 C200,98 194,130 202,150 C208,168 220,184 226,196 M172,88 C188,108 186,136 194,158 C198,176 204,188 208,198", "#0c3a44", 1.8, `opacity=".6"`) + st("M186,80 C204,96 204,122 206,140", "#c8f8ec", 1.6, `opacity=".8"`);
    s += path("M136,68 C124,80 128,96 138,106 C146,116 124,132 114,150 C106,166 108,186 100,200 H196 C198,176 192,160 180,146 C168,132 172,118 172,106 C174,92 174,78 164,68Z", `url(#${u}p)`);
    s += st("M140,84 C150,98 156,108 150,124 C142,142 124,156 120,198 M158,82 C164,100 160,116 162,130 C168,150 176,168 176,198 M150,126 C146,150 144,174 148,198 M134,138 C122,158 116,178 114,198", "#8a4a78", 1.7, `opacity=".65"`) + st("M136,78 C140,92 148,100 146,112 C136,132 120,146 112,176 M154,134 C158,156 160,178 160,198", "#fff0f2", 1.6, `opacity=".75"`);
    // Cuello, brazos y manos alargadas
    s += path("M143,70 C146,60 146,50 144,40 H157 C156,50 156,60 160,70 C156,76 148,76 143,70Z", `url(#${u}k)`) + st("M136,72 C116,84 104,96 104,110 C110,118 126,112 140,104", "#ecc6ac", 7.4) + st("M136,70 C116,82 101,95 101,109", "#fbe9d8", 1.6, `opacity=".8"`) + hand(138, 104, 1.05, -16, "#f4d6be", "#a87272", 0.62) + st("M166,72 C180,70 194,58 200,40", "#deaf98", 6.6) + hand(200, 41, 1.05, -72, "#ecc6ac", "#a87272", 0.62);
    s += path("M134,30 C130,8 170,4 170,28 C172,38 166,44 162,46 L160,24 H142 L140,44 C136,42 134,36 134,30Z", "#a8642e") + face(u + "f", { x: 151, y: 30, s: 0.66, rot: 12, skin: ["#fbe9d6", "#ecc6ac", "#a87272"], lip: "#c0505a", brow: "#9a6a4a", down: true }) + path("M136,26 C138,8 164,6 167,24 C158,14 146,16 136,26Z", "#c07a3a") + st("M138,18 C146,10 158,10 165,18", "#f4e2a0", 1.4) + [0, 1, 2, 3].map((i) => circ(140 + i * 7.4, 14.6 - Math.sin((i / 3) * Math.PI) * 2.6, 1.5, "#fffaf0")).join("");
    return s + grain(u, 0.13);
  },
  baroque(r, u) {
    let s = `<defs>${rad(u + "l", ["#fffbe0", "#f8d67c", "#c4762e", "#5a2814", "#1a0c08"], 0.72, 0.16, 0.95)}${blur(u + "b", 5)}${blur(u + "c", 1.6)}${shade(u + "r", ["#f0504a", "#b0141f", "#4a0610"], 0.6, 1)}${shade(u + "w", ["#fffdf0", "#ead6ac", "#94703e"], 0.8, 1)}</defs>${rect(0, 0, W, H, `url(#${u}l)`)}`;
    // Haces de luz
    s += `<g filter="url(#${u}c)">`;
    for (let i = 0; i < 15; i++) { const a = 1.5 + i * 0.13, b = a + R(r, 0.03, 0.07); s += poly([[222, 20], [222 + Math.cos(a) * 320, 20 + Math.sin(a) * 320], [222 + Math.cos(b) * 320, 20 + Math.sin(b) * 320]], "#ffeeb0", `opacity="${f(R(r, 0.15, 0.4))}"`); }
    s += "</g>";
    // Nubes modeladas
    const cloud = (x, y, k, a, b, n) => { let o = `<g filter="url(#${u}c)">`; for (let i = 0; i < n; i++) { const cx = x + (i - n / 2) * 15 * k, cy = y + Math.sin(i * 1.9) * 7 * k, q = (12 + ((i * 7) % 8)) * k; o += circ(cx + 2 * k, cy + 5 * k, q, b) + circ(cx, cy, q * 0.9, a); } return o + "</g>"; };
    s += cloud(264, 92, 1.1, "#f3d294", "#a8642e", 6) + cloud(50, 26, 1, "#8a5430", "#4a2412", 7) + cloud(218, 178, 1.5, "#b8763e", "#4f2412", 9) + cloud(44, 186, 1.4, "#6a3a22", "#2a120a", 7);
    // Ángel que desciende en diagonal
    const plume = (n, len, d, c1, c2) => { let o = ""; for (let i = 0; i < n; i++) o += G(`rotate(${i * d})`, path(`M0,0 C-6,${-len * 0.3} -6,${-len * 0.75} 0,${-len + i * 5} C6,${-len * 0.75} 6,${-len * 0.3} 0,0Z`, i % 2 ? c1 : c2, `stroke="#94703e" stroke-width=".6"`)); return o; };
    s += G("translate(172,62) rotate(-6)", plume(8, 74, 10, "#fff4d6", "#e8cc94")) + G("translate(150,66) rotate(-74)", plume(8, 66, 9, "#e0bd84", "#c4965a"));
    s += path("M156,58 C140,66 132,82 118,96 C100,112 84,118 72,138 C92,140 104,132 114,136 C122,140 116,154 124,160 C140,146 152,130 160,112 C168,98 178,86 176,70Z", `url(#${u}w)`) + st("M150,72 C138,92 116,108 92,130 M160,78 C150,102 132,122 120,146 M168,82 C160,104 146,126 130,146 M142,76 C130,92 112,106 90,124", "#8a6434", 1.5, `opacity=".65"`);
    s += st("M116,138 C108,150 100,154 92,166", "#dba678", 7) + path("M95,161 L84,174 L90,176 L99,168Z", "#dba678");
    s += path("M178,66 C196,84 178,104 158,112 C126,126 128,146 96,154 C64,162 36,154 -6,192 V166 C28,130 62,144 88,130 C116,116 118,102 146,96 C164,92 170,80 166,66Z", `url(#${u}r)`) + st("M172,76 C176,92 158,100 140,108 C114,120 112,138 84,144 C54,150 28,146 -4,176", "#ff9a86", 2, `opacity=".7"`) + st("M176,84 C168,102 142,112 130,126 C112,144 84,150 60,152", "#4a0610", 2.2, `opacity=".6"`);
    s += st("M172,66 C190,68 206,58 218,42", "#f0c49a", 7) + hand(217, 43, 0.85, -52, "#f8d6ae", "#94623c") + st("M156,68 C142,76 128,72 116,64", "#dba678", 6.4) + hand(118, 65, 0.8, 208, "#eabf94", "#94623c");
    s += path("M154,34 C156,20 182,20 182,38 C188,46 182,56 176,58 L158,58 C150,52 150,42 154,34Z", "#9a5a26") + face(u + "f", { x: 168, y: 46, s: 0.62, rot: 14, flip: true, skin: ["#ffe9c8", "#e8b98c", "#94582f"], lip: "#c04a3e" }) + path("M154,40 C156,24 180,22 182,40 C174,30 164,30 154,40Z", "#c07c38");
    // Querubines entre las nubes
    for (const [x, y, k] of [[258, 74, 1], [238, 146, 0.95], [40, 60, 0.8]]) s += el(x - 11 * k, y + 5 * k, 9 * k, 4 * k, "#f3dcae", `transform="rotate(-24 ${x - 11 * k} ${y})"`) + el(x + 11 * k, y + 5 * k, 9 * k, 4 * k, "#e0bd84", `transform="rotate(24 ${x + 11 * k} ${y})"`) + circ(x, y - 2, 9 * k, "#a8662e") + face(`${u}q${x}`, { x, y: y + 1, s: 0.32 * k, skin: ["#ffe6c4", "#e8b48a", "#a0643c"], lip: "#c8503e" });
    return s + grain(u, 0.16);
  },
  chiaroscuro(r, u) {
    let s = bg("#0a0705") + `<defs>${rad(u + "l", ["#c08a4a", "#5a3318", "#0a0705"], 0.2, 0.12, 0.72)}${blur(u + "b", 7)}${blur(u + "c", 2)}${shade(u + "w", ["#fffaf0", "#dcc9a4", "#4a341e", "#140c06"], 1, 0.3)}${shade(u + "r", ["#c43226", "#7a1510", "#1a0504"], 1, 0.3)}</defs>`;
    s += rect(0, 0, W, H, `url(#${u}l)`) + `<g filter="url(#${u}b)">${poly([[-10, -10], [70, -10], [210, 200], [90, 200]], "#f3d08a", `opacity=".32"`)}</g>`;
    // Camisa blanca abierta y manto rojo
    s += path("M54,200 C56,158 84,134 112,124 H152 C182,134 204,160 206,200Z", `url(#${u}w)`) + st("M84,146 C82,166 86,184 84,200 M100,136 C96,156 104,178 102,200 M118,136 C120,156 116,178 122,200 M72,160 C70,176 72,190 70,200", "#6a5030", 1.7, `opacity=".6"`);
    s += path("M126,200 C130,166 158,142 176,132 C200,144 214,170 216,200Z", `url(#${u}r)`) + st("M170,140 C152,156 142,178 140,200 M186,146 C172,164 162,184 160,200", "#f0705a", 1.5, `opacity=".45"`);
    s += path("M116,104 H146 V126 C140,140 126,142 114,126Z", "#a86a3c") + path("M112,122 C120,138 136,142 150,124 L142,150 L126,154Z", "#d9a470") + `<g filter="url(#${u}c)">${path("M130,104 C146,110 150,120 152,130 C144,142 134,140 130,134Z", "#120804", `opacity=".75"`)}</g>`;
    // Cabeza: media cara se pierde en la sombra
    s += path("M110,76 C104,40 126,32 140,34 C162,33 168,56 164,80 C166,92 162,100 156,104 L116,94Z", "#1a0d06") + face(u + "f", { x: 137, y: 80, s: 1.12, rot: 4, skin: ["#fbdcae", "#c98752", "#1c0d06"], lip: "#a63a2a", brow: "#2a1408", iris: "#140a04", look: -1.2 });
    s += `<g filter="url(#${u}c)">${path("M142,48 C166,50 164,86 154,102 C148,110 142,112 138,112 C146,96 138,72 142,48Z", "#0a0504", `opacity=".78"`)}</g>`;
    s += path("M112,74 C104,42 130,32 146,38 C162,42 166,58 162,76 C156,62 150,56 140,56 C134,62 122,58 112,74Z", "#1e1008") + st("M116,58 C120,46 130,42 138,42 M114,66 C118,54 126,48 136,48", "#8a5428", 1.3, `opacity=".8"`);
    // Frutas y copa sobre la mesa, mano hacia la luz
    s += rect(0, 184, W, 16, "#1c0f08") + st("M0,184 H220", "#8a5a2e", 1.2, `opacity=".7"`) + st("M70,182 C60,170 48,160 40,146", "#e9d8b4", 11) + hand(42, 150, 1.1, -112, "#f4cd9a", "#7a4424");
    for (const [x, y, q, c, h] of [[236, 172, 11, "#8c1f16", "#f08a5a"], [254, 176, 9, "#c4842a", "#ffe0a0"], [246, 160, 8, "#4a5a22", "#c4cf7a"], [222, 178, 6, "#3a1020", "#b05a7a"], [214, 180, 5, "#3a1020", "#b05a7a"], [227, 168, 5, "#3a1020", "#b05a7a"]]) s += circ(x, y, q, c) + circ(x + q * 0.25, y + q * 0.2, q * 0.86, "#000", `opacity=".28"`) + el(x - q * 0.36, y - q * 0.4, q * 0.3, q * 0.2, h, `opacity=".85"`);
    s += path("M240,152 C248,142 262,144 264,150 C256,152 248,154 240,152Z", "#5a6a2a") + st("M246,154 C248,148 252,146 256,146", "#c4cf7a", 0.8);
    return s + grain(u, 0.2);
  },
  dutch(r, u) {
    const yel = "#e8bf3e";
    let s = `<defs>${lin(u + "w", ["#e2dcc6", "#b9b196", "#76705c"], 1, 0.3)}${shade(u + "y", ["#fbe08a", "#dca92e", "#7a5a14"], 1, 0.2)}${shade(u + "b", ["#5a86cc", "#2c4f9e", "#13264e"], 1, 0.2)}${blur(u + "c", 5)}</defs>${rect(0, 0, W, 152, `url(#${u}w)`)}`;
    // Suelo en damero con fuga
    s += rect(0, 150, W, 50, "#d9d2bc");
    for (let j = 0; j < 4; j++) for (let i = -9; i < 9; i++) if ((i + j) % 2 === 0) { const y0 = 150 + 50 * Math.pow(j / 4, 1.5), y1 = 150 + 50 * Math.pow((j + 1) / 4, 1.5), k0 = 24 + (y0 - 150) * 0.5, k1 = 24 + (y1 - 150) * 0.5; s += poly([[150 + i * k0, y0], [150 + (i + 1) * k0, y0], [150 + (i + 1) * k1, y1], [150 + i * k1, y1]], "#2a2824"); }
    s += rect(0, 146, W, 5, "#8a8470");
    // Ventana emplomada en escorzo y luz lateral
    s += poly([[14, 8], [68, 24], [68, 118], [14, 130]], "#5a4a34") + poly([[19, 15], [64, 28], [64, 113], [19, 123]], "#eef4ea");
    for (let i = 1; i < 4; i++) s += st(`M${19 + i * 11.2},${15 + i * 3.2} V${123 - i * 2.5}`, "#6a6a5c", 0.9) + st(`M19,${15 + i * 27} L64,${28 + i * 21}`, "#6a6a5c", 0.9);
    s += st("M41,21 V118", "#5a4a34", 2.4) + `<g filter="url(#${u}c)">${poly([[64, 30], [240, 90], [230, 150], [64, 112]], "#fff6d8", `opacity=".4"`)}</g>`;
    // Mapa en la pared
    s += rect(196, 18, 78, 58, "#cdb98a", `stroke="#4a3a24" stroke-width="2"`) + path("M204,32 C216,24 226,34 238,28 C250,26 256,36 264,32 V48 C250,58 240,48 228,58 C216,64 208,54 204,48Z", "#a89a66") + st("M210,40 C222,46 236,38 260,42 M226,30 C228,42 222,50 226,58", "#6a5a34", 0.8) + st("M194,16 H276 M194,78 H276", "#2a2014", 3.4);
    // Mujer que lee una carta junto a la ventana
    const lady = s;
    s = path("M136,118 C124,142 120,162 118,184 H206 C204,158 196,136 186,118Z", `url(#${u}b)`) + st("M140,130 C134,150 132,168 132,184 M154,130 C152,150 150,168 152,184 M170,130 C174,150 178,168 180,184", "#0f1f42", 1.8, `opacity=".6"`);
    s += path("M142,74 C132,80 130,98 132,112 C128,120 126,126 126,132 C146,138 178,138 196,130 C194,120 190,112 188,104 C188,88 182,78 172,74Z", `url(#${u}y)`) + st("M134,128 C150,133 178,133 192,127", "#fffaf0", 4) + st("M146,84 C142,98 142,112 140,124 M172,86 C178,100 180,112 184,124", "#8a6414", 1.4, `opacity=".7"`);
    s += st("M174,82 C184,100 166,112 138,106", "#c9962a", 12) + st("M146,82 C134,94 128,102 124,106", yel, 10) + hand(126, 106, 0.72, 176, "#f2d0ac", "#9a6644") + hand(142, 106, 0.72, 180, "#e8be96", "#9a6644") + poly([[98, 90], [118, 94], [116, 114], [97, 110]], "#fffaf0") + st("M101,95 L114,98 M101,99 L114,102 M100,103 L113,106", "#8a8070", 0.8);
    s = lady + G("translate(156,0) scale(.8,1) translate(-156,0)", s);
    // Cabeza de perfil hacia la luz, con cofia
    s += path("M148,80 L151,62 H165 L168,80Z", "#d9a880") + path("M146,34 C140,38 139,44 140,48 L134.6,55 C135,57 138,57.4 138.6,58 L138,61 L139.4,63 L138.8,66 C141,70 148,69 153,67 C164,64 168,50 164,38Z", "#f4d6b2") + path("M156,40 C166,44 166,60 154,67 C160,58 158,48 156,40Z", "#c4906a", `opacity=".6"`) + st("M141,48.6 C143.4,47.4 146,47.8 147.6,49.4 M141,45 C144,43 147,43.6 149,45", "#5a3a24", 1) + st("M139,62.6 L143,62.4", "#a8483c", 1.4);
    s += path("M144,40 C142,24 166,18 176,32 C184,46 178,62 170,68 C166,60 162,50 156,42 C152,38 148,38 144,40Z", "#fbf8ee") + path("M170,26 C184,36 182,58 170,68 C172,54 176,40 170,26Z", "#b9b29c") + circ(157, 58, 1.7, "#fffdf6");
    // Mesa con tapete, jarra, pan y naranjas
    s += path("M208,132 H300 V190 H214 C210,170 208,150 208,132Z", "#8c2f26") + rect(204, 128, 96, 7, "#a8433a");
    for (let i = 0; i < 6; i++) s += poly([[218 + i * 14, 146], [225 + i * 14, 156], [218 + i * 14, 166], [211 + i * 14, 156]], i % 2 ? "#d9a640" : "#2f4a6a");
    s += path("M232,100 C224,108 224,122 230,128 H250 C256,122 256,108 248,100 L250,92 H230Z", "#f6f2e6") + path("M244,93 C254,106 254,120 246,128 H250 C256,122 256,108 248,100 L250,92Z", "#b0a992") + st("M250,98 C260,98 260,114 252,116", "#d9d2be", 2.6) + st("M228,112 C236,116 244,116 252,112 M232,107 l4,4 l4,-4 l4,4", "#3a62b0", 1.3) + el(276, 123, 15, 7.6, "#c4853a") + st("M266,120 l5,4 M273,118 l5,5 M281,118 l5,4", "#f0c884", 1.4) + circ(216, 122, 6, "#e8923a") + circ(214, 120, 1.8, "#fbd9a0");
    return s + grain(u, 0.13);
  },
  bodegon(r, u) {
    let s = bg("#7a705f") + `<defs>${lin(u + "n", ["#0a0806", "#030202"])}${rad(u + "q", ["#fbe48a", "#dfae34", "#7a5210"], 0.36, 0.32, 0.72)}${rad(u + "k", ["#dbe8a4", "#8fae58", "#33501f"], 0.34, 0.3, 0.8)}${shade(u + "m", ["#f0a85a", "#e27f34"], 0, 1)}${rad(u + "p", ["#b4c465", "#6f8836", "#2f4216"], 0.35, 0.25, 0.8)}</defs>`;
    s += poly([[26, 14], [274, 14], [274, 160], [26, 160]], `url(#${u}n)`) + poly([[0, 0], [26, 14], [26, 160], [0, 178]], "#93876f") + poly([[300, 0], [274, 14], [274, 160], [300, 178]], "#4a4234") + poly([[0, 178], [26, 160], [274, 160], [300, 178], [300, 200], [0, 200]], "#a89b80") + rect(0, 184, W, 16, "#7a6e58") + st("M0,183 H300", "#cfc3a6", 1);
    // Membrillo colgado
    s += st("M84,0 V52", "#d9cfb4", 1) + st("M84,52 C90,50 94,46 100,46", "#5a4320", 1.8) + path("M86,50 C94,38 106,40 110,46 C102,52 94,54 86,50Z", "#5f7a34") + path("M84,54 C94,48 106,56 106,72 C107,86 98,96 86,96 C74,97 64,88 65,74 C64,60 74,49 84,54Z", `url(#${u}q)`) + st("M84,55 C83,60 83,64 84,67 M74,60 C70,66 69,74 71,82", "#8a6414", 1, `opacity=".6"`) + st("M83,95 l-2,3 M86,96 l0,3 M89,95 l2,3", "#4a3414", 1.2);
    // Col colgada
    s += st("M150,0 V74", "#d9cfb4", 1) + path("M150,72 C168,66 186,80 186,100 C188,120 172,134 152,133 C130,135 114,120 116,100 C114,82 132,66 150,72Z", `url(#${u}k)`);
    s += path("M150,74 C132,74 118,88 121,108 C108,100 108,82 122,74 C132,66 144,68 150,74Z M150,74 C168,72 182,88 179,108 C194,100 194,82 180,73 C168,66 156,68 150,74Z", "#6f9144") + path("M122,112 C126,126 138,134 152,133 C140,140 120,134 116,118Z", "#4f7030");
    s += st("M150,76 C150,94 152,112 151,130 M150,88 C142,92 134,100 130,112 M151,88 C160,92 168,100 171,112 M150,104 C144,110 140,118 138,126 M151,104 C158,110 162,118 163,126 M124,78 C116,84 112,92 115,102 M176,78 C184,84 188,92 185,102", "#eef4c4", 1.2, `opacity=".75"`);
    // Melón abierto, tajada y pepino que asoman del alféizar
    s += el(212, 172, 44, 5, "#2a2014", `opacity=".5"`) + path("M176,148 C176,124 226,122 232,146 C234,162 218,171 204,170 C186,171 175,162 176,148Z", `url(#${u}p)`) + el(192, 148, 17, 20, "#ddd38a", `transform="rotate(-10 192 148)"`) + el(192, 148, 14.6, 17.4, `url(#${u}m)`, `transform="rotate(-10 192 148)"`) + el(192, 148, 6, 9.6, "#a8501c", `transform="rotate(-10 192 148)"`);
    for (let i = 0; i < 13; i++) s += el(192 + R(r, -4, 4), 148 + R(r, -8, 8), 1.6, 0.9, "#f8e4b4", `transform="rotate(${f(R(r, 0, 180))} 192 148)"`);
    s += st("M206,130 C216,136 220,148 216,164 M216,129 C228,138 230,150 224,162", "#3f5a1e", 1.2, `opacity=".6"`);
    s += path("M112,170 C122,182 150,184 164,170 C156,160 124,158 112,170Z", "#6f8836") + path("M115,167 C126,176 150,177 161,167 C150,159 126,158 115,167Z", `url(#${u}m)`) + st("M124,166 C134,170 144,170 153,166", "#f8d49a", 1.3);
    s += G("rotate(-9 250 176)", path("M222,176 C224,168 268,166 284,172 C288,176 286,182 280,184 C262,188 226,188 222,176Z", `url(#${u}p)`) + st("M228,174 C244,170 264,170 280,175", "#d2de8c", 1.3, `opacity=".7"`)) + el(56, 174, 16, 3.6, "#2a2014", `opacity=".5"`) + path("M42,166 C40,154 50,150 58,152 C70,152 74,162 70,170 C62,176 46,176 42,166Z", "#efe6d2") + st("M56,152 C50,158 49,166 51,173 M57,152 C63,158 64,166 62,173 M56,152 L58,144", "#a89878", 1.1);
    return s + grain(u, 0.18);
  },
  rococo(r, u) {
    let s = `<defs>${lin(u + "s", ["#a9d2dc", "#e4ecd0", "#cfe0b0"])}${blur(u + "b", 6)}${blur(u + "c", 1.4)}${shade(u + "p", ["#ffe2e4", "#f59eb2", "#c8587c"], 0.8, 1)}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    // Jardín vaporoso
    s += `<g filter="url(#${u}b)">` + el(150, 70, 80, 60, "#fdf6dc", `opacity=".8"`);
    for (let i = 0; i < 26; i++) { const side = i % 2; s += el(side ? R(r, 206, 310) : R(r, -10, 88), R(r, 0, 190), R(r, 14, 34), R(r, 12, 26), P(r, ["#5f9488", "#7fae94", "#3f746c", "#9cc4a0"]), `opacity=".75"`); }
    s += "</g>" + `<g filter="url(#${u}c)">`;
    for (let i = 0; i < 190; i++) { const side = i % 2, x = side ? 300 - Math.pow(r(), 1.5) * 100 : Math.pow(r(), 1.5) * 100; s += el(x, R(r, 0, 200), R(r, 2.4, 6), R(r, 1.6, 3.4), P(r, ["#8fc0a0", "#c4dcae", "#4f8878", "#e4ecc4", "#2f645c"]), `transform="rotate(${f(R(r, 0, 180))} ${f(x)} 100)" opacity=".8"`); }
    s += "</g>" + st("M250,200 C240,150 262,110 244,66 C236,44 214,30 186,18 M244,70 C258,48 272,36 292,30 M246,96 C262,88 274,84 290,86", "#5a5444", 7) + st("M186,18 C160,8 130,8 106,16", "#5a5444", 4.4);
    // Columpio: cuerdas, asiento y vestido
    s += st("M134,12 C140,44 146,74 150,98 M176,14 C174,46 172,74 172,100", "#a8783a", 1.6) + rect(142, 104, 38, 5, "#c4364a", `rx="2" transform="rotate(6 160 106)"`);
    s += path("M152,80 C132,84 108,100 92,124 C106,132 112,126 122,134 C130,142 142,134 152,138 C166,140 176,132 186,126 C194,116 186,94 174,82Z", `url(#${u}p)`) + path("M92,124 C106,132 112,126 122,134 C130,142 142,134 152,138 C166,140 176,132 186,126 L188,131 C176,140 166,146 152,144 C140,142 130,148 120,140 C110,134 104,138 90,129Z", "#fffaf2");
    s += st("M150,90 C134,102 120,114 110,128 M156,92 C146,108 138,122 134,138 M164,92 C162,110 160,124 160,138 M170,92 C176,106 180,116 180,128", "#c8587c", 1.4, `opacity=".65"`) + st("M144,90 C128,100 112,112 102,124 M160,94 C154,110 150,124 148,136", "#fff4f4", 1.6, `opacity=".85"`);
    s += st("M112,130 C102,136 96,136 88,132 M124,138 C118,148 110,150 102,150", "#fdf0e0", 4.4) + path("M88,136 L79,130 L77,125 L90,129Z", "#e0587a") + G("translate(58,98) rotate(-34)", path("M-7,2 C-2,-3 3,-4 6,-6 L8,0 L4,0 L3,4 L1,1 C-2,3 -5,4 -7,2Z", "#e0587a"));
    s += path("M152,62 C148,70 149,78 151,84 H174 C176,76 176,68 172,62Z", "#f8b0c0") + path("M154,60 C158,68 166,68 170,60 L166,52 H158Z", "#fbe0c8") + st("M153,62 C158,70 166,70 171,62", "#fffaf2", 2.4) + st("M154,64 C144,66 142,58 145,50", "#fbdcc4", 4.4) + st("M171,64 C180,64 180,56 175,48", "#f4ccb0", 4.4) + circ(145, 49, 2.8, "#fbdcc4") + circ(174.6, 47, 2.8, "#f4ccb0");
    s += face(u + "f", { x: 161, y: 41, s: 0.44, rot: -10, skin: ["#fff0dd", "#f8ccb4", "#c4866c"], lip: "#e0485e" }) + path("M150,40 C148,24 160,18 168,24 C176,28 174,40 171,46 C170,38 166,32 160,32 C155,32 152,36 150,40Z", "#e8d0a0") + el(163, 24, 13, 4.4, "#f4b6c4", `transform="rotate(-14 163 24)"`) + circ(168, 21, 2.6, "#fff") + st("M154,20 C146,18 142,24 138,20", "#8fc4d8", 1.8);
    // Rocalla dorada en las esquinas
    const shell = (t) => G(t, st("M2,54 C2,22 22,2 58,2 M8,40 C22,40 26,26 16,22 C10,20 8,28 13,30 M34,8 C36,22 24,26 22,16 M58,2 C66,4 64,14 57,12", "#d2a744", 3) + st("M3,52 C4,24 24,4 56,3", "#fff0b8", 1) + [0, 1, 2, 3, 4].map((i) => st(`M4,4 L${f(4 + Math.cos(0.2 + i * 0.3) * 17)},${f(4 + Math.sin(0.2 + i * 0.3) * 17)}`, "#d2a744", 2.4)).join(""));
    s += shell("translate(6,6)") + shell("translate(294,6) scale(-1,1)") + shell("translate(6,194) scale(1,-1)") + shell("translate(294,194) scale(-1,-1)");
    for (let i = 0; i < 16; i++) { const x = R(r, 70, 236), y = R(r, 166, 190); s += circ(x, y, 3, P(r, ["#f59eb2", "#fff4f0", "#f8c8a8"])) + circ(x, y, 1.1, "#e0587a"); }
    return s;
  },
  // ───────── Siglo XIX ─────────
  romantic(r, u) {
    let s = `<defs>${lin(u + "s", ["#3d5068", "#8a94a0", "#e8b98a", "#f6dcb0"])}${blur(u + "b", 7)}${blur(u + "c", 2.6)}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    s += `<g filter="url(#${u}b)">`;
    for (const [x, y, a, b, c] of [[60, 24, 90, 13, "#26344a"], [210, 14, 100, 11, "#33425a"], [120, 48, 80, 9, "#c4a894"], [256, 52, 70, 9, "#f6d4a4"], [30, 64, 60, 8, "#d8b8a0"], [184, 72, 40, 8, "#fff2cc"]]) s += el(x, y, a, b, c, `opacity=".8"`);
    s += circ(214, 84, 20, "#fff6d8") + "</g>";
    // Cordilleras que emergen de la niebla
    s += path("M0,112 L30,92 L52,102 L84,74 L104,92 L128,86 L160,112Z", "#8d9cae") + path("M180,114 L212,96 L234,104 L262,78 L282,94 L300,88 V120 H180Z", "#94a1b0");
    const fog = (y, o, n) => { let g = `<g filter="url(#${u}c)" opacity="${o}">`; for (let i = 0; i < n; i++) g += el(R(r, -10, 310), y + R(r, -5, 5), R(r, 30, 62), R(r, 4, 8), P(r, ["#f4ead8", "#dfe2e4", "#f8dcb8"])); return g + "</g>"; };
    s += fog(114, 0.85, 14) + path("M-10,146 L26,116 L40,126 L56,112 L84,146Z", "#5d6d80") + path("M206,148 L232,120 L246,128 L262,114 L304,150Z", "#56667a") + fog(140, 0.9, 16) + path("M20,172 L44,146 L56,154 L70,142 L98,174Z", "#3c4a5c") + path("M222,174 L246,148 L258,156 L276,142 L306,176Z", "#36445a") + fog(166, 0.92, 16);
    // Peñasco y viajero de espaldas
    s += path("M78,200 L92,182 L108,178 L118,164 L134,160 L144,150 L160,149 L172,158 L186,162 L196,176 L214,184 L228,200Z", "#1b1714") + path("M92,182 L108,178 L118,164 L134,160 L144,150 L150,150 L138,170 L122,184 L104,200 H84Z", "#4a3e34") + st("M160,152 L168,170 L162,184 M176,164 L184,182 M136,164 L130,182", "#070505", 1.6);
    s += st("M149,150 L148,132 M159,151 L156,132", "#1a1c26", 5) + path("M145,96 C140,108 140,122 141,136 L152,138 L164,136 C165,120 164,106 160,96 C156,91 149,91 145,96Z", "#1f3a34") + path("M152,92 C158,92 163,100 164,112 L164,136 L153,138Z", "#0f211e") + st("M152,112 V137", "#0a1513", 1) + st("M146,98 C139,106 138,114 142,120", "#1f3a34", 5) + st("M160,98 C167,106 168,114 171,120", "#152a26", 5) + circ(171.6, 121, 2.2, "#c4936a") + st("M171,118 L177,152", "#3a2616", 1.7) + rect(149.6, 86, 6, 7, "#b98a64");
    s += path("M145,82 C142,80 143,77 144,76 C142,73 146,71 147,72 C148,69 152,70 153,71 C156,69 159,71 159,73 C162,74 162,77 161,79 C163,82 161,85 159,86 C158,90 155,91 152.6,91 C149,91 147,89 146.6,86 C144.6,85 144.4,83.4 145,82Z", "#8a5224") + st("M147,77 C149,75 151,75 152,77 M154,74 C156,74 158,76 158,78 M149,82 C151,81 153,82 154,84", "#c48a4a", 1.2) + rect(147, 91, 11, 5, "#16241f", `rx="2"`);
    return s + grain(u, 0.14);
  },
  ophelia(r, u) {
    let s = bg("#16301a") + `<defs>${lin(u + "w", ["#1f3a30", "#0e1c1a"])}${shade(u + "d", ["#f6efdc", "#b9b69c", "#5f7264"], 0.3, 1)}${blur(u + "b", 3)}</defs>`;
    // Orilla: tronco, hojas y flores, una a una
    for (let i = 0; i < 300; i++) { const x = R(r, 0, W), y = R(r, 0, 104); s += el(x, y, R(r, 2.4, 6.4), R(r, 1, 2.4), P(r, ["#2f5a2a", "#4a7a32", "#6a9a3a", "#1a3a1e", "#8ab04a", "#3a6a4a"]), `transform="rotate(${f(R(r, -70, 70))} ${f(x)} ${f(y)})"`); }
    s += st("M-6,30 C40,24 70,54 120,50 C150,48 170,62 196,56", "#4a3a26", 9) + st("M-4,27 C40,21 70,51 118,47", "#8a7450", 1.8, `opacity=".7"`) + st("M96,50 C104,38 120,34 130,20 M60,42 C64,30 60,20 66,8", "#4a3a26", 3.4);
    for (let i = 0; i < 34; i++) { const x = R(r, 0, W), y = R(r, 58, 100); s += [0, 72, 144, 216, 288].map((a) => el(x, y - 2.2, 1.2, 2.2, i % 3 ? "#f8f4ea" : "#e8a4b8", `transform="rotate(${a} ${f(x)} ${f(y)})"`)).join("") + circ(x, y, 1, "#e8c43a"); }
    s += path("M0,100 C50,92 90,106 150,98 C210,92 250,104 300,96 V200 H0Z", `url(#${u}w)`);
    for (let i = 0; i < 46; i++) s += st(`M${f(R(r, 0, 290))},${f(R(r, 106, 198))} h${f(R(r, 8, 28))}`, P(r, ["#5f8272", "#33544a", "#8aa68e"]), 0.9, `opacity=".5"`);
    s += `<g filter="url(#${u}b)">${el(158, 156, 104, 20, "#081210", `opacity=".7"`)}</g>`;
    // Cabello suelto sobre el agua, vestido que se hincha y se hunde
    for (let i = 0; i < 24; i++) { const t = i / 23, y = 124 + t * 40, e = 108 + t * 74 + R(r, -3, 3); s += st(`M${f(70 + Math.abs(t - 0.5) * 16)},${f(130 + t * 28)} C${f(54)},${f(y - 4)} ${f(46)},${f(y + 8)} ${f(34)},${f((y + e) / 2)} S${f(18)},${f(e - 5)} ${f(R(r, 4, 14))},${f(e)}`, P(r, ["#a8522a", "#7a3418", "#c8743c", "#8a4020"]), 2.6, `opacity=".9"`); }
    s += path("M100,136 C120,126 146,130 164,128 C196,122 222,112 250,120 C278,130 276,146 268,152 C280,162 270,180 244,180 C212,182 176,174 146,168 C126,166 106,160 98,152Z", `url(#${u}d)`) + st("M114,136 C134,146 160,140 186,150 C214,158 242,154 268,152 M122,132 C146,136 170,132 196,134 C220,134 240,128 258,130 M118,150 C140,158 170,156 200,164 C222,170 240,172 256,170", "#6a7a66", 1.3, `opacity=".7"`) + st("M150,131 C176,130 210,136 238,146 M130,142 C156,148 180,146 204,154", "#fffdf2", 1.5, `opacity=".8"`);
    for (let i = 0; i < 20; i++) s += circ(R(r, 126, 246), R(r, 134, 164), 1, "#c4a85a");
    // Manos abiertas a flor de agua
    s += st("M112,134 C124,122 134,120 142,120", "#e8e0c8", 6) + hand(141, 120, 0.72, -10, "#f8e2cc", "#a0745a") + st("M112,154 C126,168 138,172 148,172", "#c9c6ac", 6) + hand(147, 172, 0.72, 6, "#f0d4ba", "#a0745a");
    // Rostro, mirando al cielo
    s += path("M88,134 C96,134 102,138 104,146 C102,152 96,156 88,154Z", "#eccdb0") + face(u + "f", { x: 80, y: 144, s: 0.6, rot: -78, skin: ["#fbe8d2", "#eec8aa", "#a87a5c"], lip: "#c8606a", brow: "#a0643c", iris: "#3a5a6a" }) + path("M64,132 C58,140 58,150 64,158 C62,148 64,142 72,130Z", "#8a3e1e");
    for (const [x, y] of [[62, 134], [59, 142], [60, 151], [106, 144], [112, 150], [126, 144], [150, 150], [172, 144], [140, 158], [190, 158], [214, 150], [160, 162], [120, 176], [228, 172], [250, 176], [92, 172]]) { const c = P(r, ["#d02a3a", "#f8f0f4", "#e8c43a", "#7a5ac8", "#f0a0b8"]); s += [0, 72, 144, 216, 288].map((a) => el(x, y - 2.4, 1.6, 2.5, c, `transform="rotate(${a} ${x} ${y})"`)).join("") + circ(x, y, 1.2, "#4a3a1a"); }
    // Juncos en primer plano
    for (let i = 0; i < 11; i++) { const x = 256 + i * 4.4; s += path(`M${x},200 C${f(x - 2)},${f(170 - i)} ${f(x - R(r, 2, 16))},${f(150 - R(r, 0, 26))} ${f(x - R(r, 6, 20))},${f(R(r, 104, 130))} C${f(x + 1)},150 ${f(x + 3)},180 ${x + 3},200Z`, P(r, ["#4a7a3a", "#6a9a4a", "#2f5a2e"])); }
    return s;
  },
  realism(r, u) {
    let s = `<defs>${lin(u + "s", ["#b9b9a8", "#e6d8b2", "#f3dfae"])}${lin(u + "g", ["#d2b56c", "#a58244", "#73562c"])}</defs>${rect(0, 0, W, 86, `url(#${u}s)`)}${rect(0, 84, W, 116, `url(#${u}g)`)}`;
    // Horizonte: almiares, carro y aldea
    s += path("M0,86 C60,80 120,84 180,82 C230,80 270,84 300,82 V88 H0Z", "#8a8a66");
    for (const [x, k] of [[40, 1.1], [70, 0.9], [120, 0.7], [142, 0.6]]) s += path(`M${x - 16 * k},88 C${x - 15 * k},${88 - 14 * k} ${x - 6 * k},${88 - 26 * k} ${x},${88 - 27 * k} C${x + 6 * k},${88 - 26 * k} ${x + 15 * k},${88 - 14 * k} ${x + 16 * k},88Z`, "#c69c4c") + path(`M${x},${88 - 27 * k} C${x + 6 * k},${88 - 26 * k} ${x + 15 * k},${88 - 14 * k} ${x + 16 * k},88 H${x + 3 * k}Z`, "#8f6a30");
    s += rect(216, 76, 16, 9, "#9a8a70") + poly([[213, 76], [224, 69], [235, 76]], "#6a5a48") + rect(238, 74, 11, 11, "#8a7a64") + poly([[236, 74], [243.5, 67], [251, 74]], "#5a4a3c") + path("M176,86 V79 H194 V86Z", "#a8803c") + circ(180, 87, 2.6, "#4a3a24") + circ(191, 87, 2.6, "#4a3a24") + st("M198,86 v-6 M202,86 v-5 M206,86 v-6 M160,87 v-5", "#4a4034", 1.8);
    for (let i = 0; i < 190; i++) { const t = Math.pow(r(), 0.8), y = 92 + t * 106; const x = R(r, 0, W); s += st(`M${f(x)},${f(y)} l${f(R(r, -2, 2) * (1 + t))},${f(-2 - t * 4)}`, P(r, ["#e6c87c", "#6a4e26", "#c4a256", "#8a6a34"]), 0.6 + t * 0.7, `opacity=".75"`); }
    // Tres espigadoras; dos dobladas y una a medio levantarse
    const bent = (x, y, k, skirt, top, scarf, dk) => el(x + 6 * k, y + 1, 36 * k, 4 * k, "#4a3418", `opacity=".5"`) + G(`translate(${x},${y}) scale(${k})`,
      st("M-12,-6 V0 h6 M0,-6 V0 h6", "#3a2a1c", 4.4) + path("M-18,-4 C-22,-22 -18,-42 -8,-48 C0,-50 8,-44 8,-36 C8,-24 8,-14 10,-4 C0,-1 -10,-1 -18,-4Z", skirt) + path("M-2,-49 C8,-45 9,-30 10,-4 L-1,-2 C3,-20 3,-36 -2,-49Z", dk, `opacity=".55"`) + st("M-12,-40 C-15,-28 -15,-16 -13,-5 M-5,-42 C-7,-28 -6,-14 -5,-4", dk, 1.3, `opacity=".6"`) +
      path("M-9,-46 C-2,-56 16,-54 28,-42 C32,-36 28,-30 22,-31 C14,-32 6,-34 2,-34Z", top) + st("M-4,-49 C6,-53 16,-50 25,-42", "#fff", 1.2, `opacity=".25"`) + st("M22,-37 C28,-26 32,-16 35,-7", top, 5) + st("M33,-12 L36,-4", "#b07a50", 4) + circ(36.6, -3, 2.6, "#b07a50") + st("M37,-3 l6,-4 M37,-3 l7,-1", "#e6c87c", 1.2) + st("M16,-34 C16,-28 8,-26 4,-30", top, 4.4) +
      path("M26,-45 C32,-50 41,-46 41,-39 C41,-33 36,-29 31,-31 C26,-33 23,-40 26,-45Z", scarf) + path("M37,-42 C42,-39 41,-33 37,-31 C34,-34 35,-39 37,-42Z", "#a86f48") + st("M27,-44 C22,-42 21,-37 23,-34", scarf, 3));
    s += bent(88, 172, 1.18, "#3f5478", "#5a7396", "#2f4a80", "#1d2a44") + bent(150, 178, 1.24, "#7a5238", "#c4b494", "#b03a2a", "#3f2818");
    s += el(234, 182, 34, 4, "#4a3418", `opacity=".5"`) + G("translate(232,182) scale(1.24)", st("M-8,-6 V0 h-6 M6,-6 V0 h-6", "#3a2a1c", 4.4) + path("M-14,-4 C-14,-24 -12,-38 -4,-46 L10,-46 C16,-36 16,-20 16,-4 C6,-1 -6,-1 -14,-4Z", "#6f6a52") + path("M4,-46 H10 C16,-36 16,-20 16,-4 L6,-2 C8,-20 8,-34 4,-46Z", "#33301f", `opacity=".55"`) + path("M-6,-44 C-14,-54 -18,-62 -14,-68 C-6,-72 6,-64 11,-46Z", "#a89878") + path("M-12,-22 C-12,-34 -4,-40 4,-38 L4,-18 C-2,-14 -8,-16 -12,-22Z", "#d6c9a8") + st("M-10,-62 C-18,-52 -18,-42 -14,-34 M2,-58 C4,-48 0,-40 -6,-34", "#a89878", 4.6) + circ(-13.4, -33, 2.4, "#b07a50") + st("M-14,-33 l-8,-5 M-14,-33 l-9,-1 M-14,-33 l-8,3", "#e6c87c", 1.3) + path("M-22,-70 C-24,-80 -12,-84 -7,-77 C-3,-70 -8,-64 -14,-64 C-19,-64 -21,-66 -22,-70Z", "#d9a640") + path("M-22,-74 C-26,-71 -23,-65 -18,-65 C-17,-69 -19,-73 -22,-74Z", "#a86f48"));
    return s + grain(u, 0.16);
  },
  landscape(r, u) {
    let s = `<defs>${lin(u + "s", ["#8fa6b0", "#c9cfc0", "#f0dcae"])}${blur(u + "b", 5)}${blur(u + "c", 0.7)}${lin(u + "w", ["#d9d4b4", "#7f95a0", "#46585a"])}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    s += `<g filter="url(#${u}b)">` + el(210, 30, 70, 14, "#f4eeda", `opacity=".9"`) + el(256, 50, 60, 9, "#e6cfa4") + el(160, 58, 60, 8, "#fbeed0") + el(230, 22, 40, 7, "#a4b2b6") + path("M120,116 C160,100 230,104 300,98 V130 H120Z", "#8a9a84") + "</g>";
    s += path("M0,122 C80,114 180,124 300,114 V200 H0Z", "#7d7f48") + path("M0,136 C60,130 130,142 190,136 L150,200 H0Z", "#5a5e30");
    // Charca con reflejo
    s += path("M132,160 C160,144 236,142 300,148 V188 C250,194 170,190 132,160Z", `url(#${u}w)`) + `<g filter="url(#${u}b)">${el(168, 164, 28, 12, "#33402a", `opacity=".7"`)}</g>`;
    for (let i = 0; i < 22; i++) { const y = R(r, 152, 186); s += st(`M${f(R(r, 160, 280))},${f(y)} h${f(R(r, 6, 22))}`, P(r, ["#f0e6c4", "#5a6e70"]), 0.9, `opacity=".55"`); }
    // Robles: troncos, ramas y copa a toques
    s += st("M66,166 C70,140 60,118 66,92 M66,112 C54,96 42,90 30,78 M66,104 C80,90 92,84 104,70 M67,92 C66,76 70,62 74,46", "#33261a", 8) + st("M112,158 C114,138 110,122 116,100 M114,122 C122,110 130,104 138,96", "#33261a", 5) + path("M54,170 C62,160 62,150 64,140 H72 C72,152 74,160 84,170Z", "#33261a") + st("M69,162 C72,140 65,120 69,98", "#8a6a44", 1.6, `opacity=".7"`);
    const crown = (cx, cy, rx, ry, n) => { let o = `<g filter="url(#${u}c)">`; for (let i = 0; i < n; i++) { const a = r() * 6.28, q = Math.sqrt(r()), x = cx + Math.cos(a) * rx * q, y = cy + Math.sin(a) * ry * q, lit = (x - cx) / rx - (y - cy) / ry + R(r, -0.5, 0.5), k = i / n; o += el(x, y, R(r, 4, 9) * (1.3 - k * 0.7), R(r, 3, 6) * (1.3 - k * 0.7), lit > 0.7 ? P(r, ["#b4ac52", "#c9bb62", "#8f9a44"]) : lit > -0.2 ? P(r, ["#5f7238", "#73853f", "#4f6231"]) : P(r, ["#2a3a20", "#34472a", "#1f2c1a"]), `transform="rotate(${f(R(r, -40, 40))} ${f(x)} ${f(y)})"`); } return o + "</g>"; };
    s += crown(66, 64, 70, 48, 330) + crown(124, 88, 34, 26, 120);
    // Vacas que beben y pastora
    const cow = (x, y, k, c) => G(`translate(${x},${y}) scale(${k})`, st("M-12,2 V13 M-7,3 V13 M8,3 V13 M12,2 V13", c, 3) + path("M-17,-7 C-10,-11 8,-11 15,-8 L23,-3 L27,3 L23,6 L16,2 C12,6 -10,6 -16,3Z", c) + st("M19,-5 l1,-5 M22,-4 l4,-3 M-17,-6 C-21,-2 -19,4 -20,8", c, 1.4) + el(-3, -3, 5, 3, "#f0e6d0", `opacity=".85"`));
    s += cow(198, 142, 1, "#7a4428") + cow(236, 138, 0.8, "#3a2a20") + cow(262, 140, 0.7, "#a86a3c") + G("translate(176,146)", path("M-5,0 L-3,-14 H4 L6,0Z", "#3f5478") + circ(0, -17, 3.4, "#c24632") + st("M5,-12 L10,2", "#4a3420", 1.3));
    for (let i = 0; i < 90; i++) { const x = Math.pow(r(), 1.3) * 200, y = R(r, 166, 200); s += st(`M${f(x)},${f(y)} l${f(R(r, -3, 3))},${f(-R(r, 4, 9))}`, P(r, ["#8f9a44", "#3a4522", "#b4ac52"]), 1, `opacity=".8"`); }
    return s + grain(u, 0.14);
  },
  murals(r, u) {
    const ink = "#24110a", ln = (w = 2.4) => `stroke="${ink}" stroke-width="${w}" stroke-linejoin="round"`;
    let s = bg("#d98a3a");
    for (let i = 0; i < 18; i++) { const a = Math.PI * (1 + i / 18), b = a + Math.PI / 36; s += poly([[150, 92], [150 + Math.cos(a) * 260, 92 + Math.sin(a) * 260], [150 + Math.cos(b) * 260, 92 + Math.sin(b) * 260]], "#f0b456"); }
    s += circ(150, 74, 42, "#c8361f", ln()) + circ(150, 74, 33, "#e2602a");
    // Volcanes, fábrica y maíz
    s += path("M-6,132 L40,62 L56,62 L104,132Z", "#3f5a78", ln()) + path("M34,71 L40,62 H56 L63,72 L54,80 L48,72 L42,80Z", "#f6ecd8", ln(1.4)) + path("M196,132 V82 H214 V96 L230,84 V96 L246,84 V96 L262,84 V132Z", "#7a4a38", ln()) + rect(270, 52, 11, 80, "#8c3a28", ln()) + rect(286, 64, 10, 68, "#8c3a28", ln()) + path("M275,50 C264,38 282,32 272,18 C290,22 296,38 282,50Z", "#e6d2b0", ln(1.6));
    const corn = (x, y, k) => G(`translate(${x},${y}) scale(${k},1)`, st("M0,60 C-2,30 2,10 0,-14", "#2f5d2a", 4) + path("M0,34 C-18,26 -24,8 -28,-2 C-12,0 -2,14 0,34Z M0,18 C16,10 20,-6 26,-14 C10,-14 0,0 0,18Z", "#4f8a3a", ln(1.6)) + path("M-6,8 C-9,-10 -4,-22 0,-26 C5,-22 9,-10 6,8Z", "#f0c23c", ln(1.6)) + st("M-3,-14 V6 M0,-20 V7 M3,-14 V6 M-6,-6 H6 M-6,0 H6", "#a8741c", 0.8));
    s += corn(20, 128, 1) + corn(280, 132, -1);
    // Tres figuras monumentales
    const man = (x, y, k, skin, dk, shirt, hat) => G(`translate(${x},${y}) scale(${k})`, path("M-42,96 C-44,52 -34,30 -14,24 H14 C34,30 44,52 42,96Z", shirt, ln()) + st("M-24,44 C-26,62 -26,78 -26,96 M24,44 C26,62 26,78 26,96 M-8,34 C-6,52 -8,76 -8,96 M8,34 C6,52 8,76 8,96", ink, 1.3, `opacity=".45"`) + path("M-9,10 H9 V26 C4,33 -4,33 -9,26Z", dk, ln(1.6)) +
      path("M-17,-10 C-18,-32 18,-32 17,-10 C18,6 10,18 0,20 C-10,18 -18,6 -17,-10Z", skin, ln()) + path("M4,-26 C18,-24 18,-10 17,-6 C16,8 10,17 0,20 C8,6 8,-12 4,-26Z", dk, `opacity=".6"`) + st("M-12,-9 C-10,-12 -5,-12 -3,-9 M3,-9 C5,-12 10,-12 12,-9", ink, 2.2) + el(-7.4, -4.6, 3.6, 2.2, "#fff6e4", ln(1)) + el(7.4, -4.6, 3.6, 2.2, "#fff6e4", ln(1)) + circ(-7, -4.6, 1.6, ink) + circ(7.8, -4.6, 1.6, ink) + st("M-1,-6 C-3,0 -5,3 -4,5 C-1,7 2,7 5,5", ink, 1.6) + path("M-7,11 C-3,8.6 3,8.6 7,11 C3,14 -3,14 -7,11Z", "#8c2f20", ln(1)) +
      (hat ? path("M-32,-17 C-20,-28 20,-28 32,-17 C20,-13 -20,-13 -32,-17Z", "#f0d898", ln()) + path("M-14,-21 C-12,-42 12,-42 14,-21Z", "#f0d898", ln()) + st("M-14,-23 C-6,-20 6,-20 14,-23", "#c8361f", 3) : path("M-19,6 C-24,-32 -10,-38 0,-37 C10,-38 24,-32 19,6 C17,-6 15,-18 0,-24 C-15,-18 -17,-6 -19,6Z", "#1a0f0c", ln(1.4)) + st("M-19,2 C-24,14 -22,26 -18,38 M19,2 C24,14 22,26 18,38", "#1a0f0c", 6) + circ(-18, 38, 3, "#c8361f") + circ(18, 38, 3, "#c8361f")));
    s += man(62, 124, 1, "#b06a3c", "#74381c", "#f2e8d4", true) + man(238, 124, 1, "#a05a30", "#66301a", "#2f5a86", true) + man(150, 112, 1.18, "#c07a48", "#84431f", "#b03224", false);
    // Brazos en alto: herramienta y mazorca
    s += path("M98,166 C88,140 96,112 104,92 L118,96 C112,116 114,140 122,160Z", "#c07a48", ln()) + path("M101,94 C97,82 104,76 112,78 C122,78 124,88 119,98Z", "#c07a48", ln()) + st("M107,80 V90 M113,80 V91", ink, 1.3) + G("translate(111,72) rotate(14)", rect(-3, -42, 6, 60, "#8a5a30", ln(1.8)) + rect(-17, -52, 34, 14, "#7f8a92", ln(1.8)));
    s += path("M202,166 C212,140 204,112 196,92 L182,96 C188,116 186,140 178,160Z", "#a86236", ln()) + G("translate(190,66)", path("M-10,14 C-22,4 -20,-10 -16,-16 C-8,-8 -4,4 0,16Z M8,14 C22,4 20,-10 16,-16 C8,-8 4,4 0,16Z", "#4f8a3a", ln(1.6)) + path("M-8,12 C-12,-10 -6,-26 0,-30 C6,-26 12,-10 8,12Z", "#f0c23c", ln(1.8)) + st("M-4,-16 V10 M0,-24 V11 M4,-16 V10 M-9,-8 H9 M-9,0 H9", "#a8741c", 0.9)) + path("M199,94 C203,82 196,76 188,78 C178,78 176,88 181,98Z", "#a86236", ln()) + st("M193,80 V90 M187,80 V91", ink, 1.3);
    return s + grain(u, 0.16);
  },
  pointillism(r, u) {
    let s = bg("#f1ecd8");
    // Cada punto toma el color de la zona en la que cae
    const inEl = (x, y, cx, cy, a, b) => ((x - cx) / a) ** 2 + ((y - cy) / b) ** 2 < 1;
    const sail = (x, y, cx, h, w) => y < 92 && y > 92 - h && x > cx - ((y - 92 + h) / h) * w * 0.2 && x < cx + ((y - 92 + h) / h) * w;
    const lady = (x, y) => { // de perfil, con polisón, mirando al río
      if (inEl(x, y, 206, 70, 13, 6)) return "hat";
      if (inEl(x, y, 203, 82, 8.6, 10) || (y > 88 && y < 97 && Math.abs(x - 205) < 4.4)) return x > 206 && y < 86 ? "hat" : "skin";
      if (Math.abs(y - (104 + (206 - x) * 0.1)) < 4 && x > 180 && x < 200) return "bodice"; // brazo hacia el mango
      if (inEl(x, y, 179, 107, 4.4, 4.4)) return "skin";
      if (y > 94 && y < 128 && Math.abs(x - 205) < 13 - (y - 94) * 0.12) return "bodice";
      if (y >= 124 && y < 190) { const t = (y - 124) / 66; if (x > 196 - t * 16 && x < 216 + Math.sin(Math.min(1, t * 1.7) * Math.PI) * 16 + t * 20) return "skirt"; }
      return null;
    };
    const zone = (x, y) => {
      const l = lady(x, y);
      if (l) return l;
      if (y < 58 && y > 24 + ((x - 186) / 44) ** 2 * 30 && Math.abs(x - 186) < 44) return "parasol";
      if (inEl(x, y, 72, 118, 13, 4) || inEl(x, y, 72, 113, 7, 6)) return "straw";
      if (inEl(x, y, 72, 125, 7, 7.4)) return "skin";
      if (inEl(x, y, 73, 146, 13, 16)) return "man";
      if (inEl(x, y, 100, 158, 30, 7)) return "trousers";
      if ((x > 276 && x < 288 && y > 30 && y < 150) || (x > 18 && x < 25 && y > 30 && y < 122)) return "trunk";
      if (inEl(x, y, 282, 18, 48, 34) || inEl(x, y, 18, 16, 46, 30)) return "leaf";
      if (sail(x, y, 100, 50, 30) || sail(x, y, 146, 32, 18)) return "sail";
      if (y < 78) return "sky";
      if (y < 86) return "shore";
      if (y < 112 - (x - 40) * 0.03) return "water";
      if (y > 164 + Math.sin(x / 26) * 5 || (y > 142 && x > 170 && x < 262 && y < 200 && y > 178)) return "shade";
      return "grass";
    };
    const C = {
      sky: ["#a9cdea", "#d6e8f2", "#f8f0cc", "#f6dcc4", "#c0d8ec"], shore: ["#6f9a7a", "#8ab08a", "#a89ac0"], water: ["#5f92c8", "#8ab8e0", "#dce8f0", "#4a78b0", "#f4e2b0"], grass: ["#8ab84a", "#a8cc5a", "#e6d25a", "#6f9e3e", "#f0e08a"], shade: ["#2f6a44", "#3f7f3e", "#2f4f8a", "#5a8a3a", "#4a3f7a"],
      leaf: ["#3f7a3a", "#5f9a3f", "#2f5a6a", "#8fb84a", "#d8a83a"], trunk: ["#6a4a5a", "#8a5a3a", "#4a3a6a"], sail: ["#ffffff", "#fbf4e0", "#f0dcd0"], skin: ["#f4c8a4", "#eab08a", "#f8dcc0"], hat: ["#3a2a5a", "#7a2f4a", "#c8503c"], bodice: ["#7a2f5a", "#a8406a", "#4a2a6a", "#c85a6a"], skirt: ["#3f2f7a", "#5a3f8a", "#2a2a5a", "#8a4a8a", "#3f5aa0"], parasol: ["#e8603c", "#f08a4a", "#c8402f", "#f6c07a"], trousers: ["#2a2a5a", "#3f4a8a", "#4a3f7a", "#2f5a8a"], man: ["#c83c30", "#e06a44", "#8a2a3a"], straw: ["#f6d87a", "#e8b84a"],
    };
    const by = {}; // un solo trazo de puntos por color: mucho más ligero que un círculo por punto
    for (let y = 1; y < H; y += 3.3) for (let x = 1; x < W; x += 3.3) { const px = x + R(r, -0.6, 0.6), py = y + R(r, -0.6, 0.6); (by[P(r, C[zone(px, py)])] ??= []).push(`M${f(px)},${f(py)}h0`); }
    for (const c in by) s += st(by[c].join(""), c, 3.1);
    s += st("M186,58 L178,116", "#4a2a3a", 1.8) + st("M186,24 v-5", "#4a2a3a", 1.8) + st("M99,92 V40 M145,92 V58 M88,93 H132 M138,93 H166", "#6a4a5a", 1.3);
    return s;
  },
  postimp(r, u) {
    let s = `<defs>${lin(u + "s", ["#10245e", "#24509e", "#4f8ab8"])}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    // Las pinceladas siguen un campo de remolinos en torno a los astros
    const eyes = [[196, 58, 34, 1], [138, 78, 22, -1]], stars = [[252, 34, 13], [92, 28, 8], [40, 58, 6.4], [116, 46, 5], [280, 78, 6], [226, 96, 5]];
    const flow = (x, y) => { let vx = 1, vy = Math.sin(x / 34) * 0.35; for (const [cx, cy, q, k] of eyes) { const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) + 0.1, w = 6 * Math.exp(-((d / q) ** 2) * 0.55); vx += (-dy / d) * w * k; vy += (dx / d) * w * k; } for (const [cx, cy, q] of stars) { const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) + 0.1, w = 5 * Math.exp(-((d / (q * 2)) ** 2)); vx += (-dy / d) * w; vy += (dx / d) * w; } const n = Math.hypot(vx, vy); return [vx / n, vy / n]; };
    for (let i = 0; i < 620; i++) {
      let x = R(r, -8, W), y = R(r, -4, 146), d = `M${f(x)},${f(y)}`;
      const nearS = Math.min(...stars.map(([a, b, q]) => Math.hypot(x - a, y - b) / (q * 2.1))), nearE = Math.min(...eyes.map(([a, b, q]) => Math.hypot(x - a, y - b) / q));
      for (let k = 0; k < 4; k++) { const [vx, vy] = flow(x, y); x += vx * 4; y += vy * 4; d += ` L${f(x)},${f(y)}`; }
      const c = nearS < 0.55 ? ["#fbe27a", "#f6c83c", "#fff4c4"] : nearS < 1 ? ["#f3e08a", "#b9d2a8", "#8fbcd8"] : nearE < 0.35 ? ["#e6ecd8", "#f6e8a4"] : nearE < 1.1 ? ["#dfeaf0", "#8fbce0", "#5f94d0", "#b9d8ec"] : ["#2f5cb0", "#1c3f8c", "#4a80c8", "#7fb0dc", "#152c6e"];
      s += st(d, P(r, c), R(r, 1.8, 3));
    }
    for (const [x, y, q] of stars) s += circ(x, y, q * 0.62, "#fbd44a") + circ(x, y, q * 0.3, "#fffbe0");
    // Colinas, aldea dormida y ciprés
    s += path("M0,134 C40,116 70,132 110,122 C160,108 200,126 240,114 C268,106 286,112 300,108 V200 H0Z", "#23457a");
    for (let i = 0; i < 90; i++) { const x = R(r, 0, 290), y = R(r, 126, 150); s += st(`M${f(x)},${f(y)} q6,-4 13,-1`, P(r, ["#3f6fae", "#16305e", "#6a9ac0"]), 2); }
    s += path("M0,158 C60,144 160,150 300,144 V200 H0Z", "#16263e");
    for (const [x, y, w, h, c] of [[104, 156, 18, 12, "#4a6a8a"], [126, 160, 22, 13, "#5f7a8a"], [152, 154, 16, 12, "#3f5a7a"], [190, 158, 22, 14, "#56728a"], [216, 154, 16, 12, "#46627e"], [238, 160, 24, 13, "#5f7a8a"], [268, 156, 18, 12, "#4a6a8a"], [142, 172, 22, 13, "#4a647e"], [204, 174, 24, 13, "#3f5a74"]]) s += rect(x, y, w, h, c, `stroke="#0c1628" stroke-width="1.2"`) + poly([[x - 2, y], [x + w / 2, y - 8], [x + w + 2, y]], "#8a4a34", `stroke="#0c1628" stroke-width="1.2"`) + rect(x + w * 0.3, y + 4, 4, 4.4, "#f8d24a");
    s += rect(172, 146, 10, 22, "#5f7a8a", `stroke="#0c1628" stroke-width="1.2"`) + poly([[171, 146], [177, 112], [183, 146]], "#33507a", `stroke="#0c1628" stroke-width="1.2"`);
    s += path("M28,206 C24,176 32,160 30,140 C36,126 36,104 44,88 C46,66 50,44 58,18 C60,44 68,62 68,86 C76,104 74,126 82,142 C80,164 90,180 86,206Z", "#0d1f18");
    for (let i = 0; i < 60; i++) { const t = r(), y = 200 - t * 168, w = 26 * (1 - t) + 2, x = 57 + R(r, -w, w); s += st(`M${f(x)},${f(y)} c${f(R(r, -4, 2))},-6 ${f(R(r, 0, 6))},-10 ${f(R(r, -2, 4))},-17`, P(r, ["#1f4a34", "#3f6a3a", "#0a1712", "#6a6a34"]), 2.2); }
    return s;
  },
  symbolism(r, u) {
    let s = `<defs>${rad(u + "a", ["#4a3a78", "#22184a", "#0e0a20"], 0.5, 0.4, 0.8)}${rad(u + "g", ["#fff0a8", "#e0b43e", "#94661a"], 0.5, 0.5, 0.55)}</defs>${rect(0, 0, W, H, `url(#${u}a)`)}`;
    for (let i = 0; i < 120; i++) s += circ(R(r, 0, W), R(r, 0, H), R(r, 0.5, 1.5), P(r, ["#e0b43e", "#8a7ac0", "#f6e6b0"]), `opacity="${f(R(r, 0.3, 0.9))}"`);
    // Nimbo de oro labrado
    s += circ(150, 78, 66, `url(#${u}g)`);
    for (let q = 0; q < 4; q++) { const n = 16 + q * 7, rr = 32 + q * 9.6; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + q * 0.2, x = 150 + Math.cos(a) * rr, y = 78 + Math.sin(a) * rr; s += q % 2 ? circ(x, y, 3, "none", `stroke="#7a4a14" stroke-width="1.1"`) + circ(x, y, 1.1, i % 2 ? "#2f8a7a" : "#b0342c") : rect(x - 2.4, y - 2.4, 4.8, 4.8, i % 2 ? "#7a4a14" : "#fff4c0", `transform="rotate(${f((a * 180) / Math.PI)} ${f(x)} ${f(y)})"`); } }
    // Manto de mosaico: triángulos, ojos y espirales
    s += `<clipPath id="${u}m"><path d="M66,200 C74,150 106,130 132,124 H168 C194,130 226,150 234,200Z"/></clipPath><g clip-path="url(#${u}m)">` + rect(60, 118, 180, 90, "#c4922c");
    for (let y = 0; y < 8; y++) for (let x = 0; x < 16; x++) { const px = 62 + x * 11.4, py = 122 + y * 10.6, k = Math.floor(r() * 5), c = P(r, ["#1c1440", "#2f8a7a", "#f6e6b0", "#7a2f7a", "#b0342c", "#e6be4a"]); s += rect(px, py, 10.4, 9.6, P(r, ["#d9a93a", "#b8842a", "#e6be4a"])) + (k === 0 ? poly([[px + 1, py + 9], [px + 5.2, py + 1], [px + 9.4, py + 9]], c) : k === 1 ? el(px + 5.2, py + 4.8, 4.4, 2.6, "#fff4d0") + circ(px + 5.2, py + 4.8, 1.7, "#1c1440") : k === 2 ? rect(px + 1.6, py + 1.4, 3, 6.8, c) + rect(px + 5.8, py + 1.4, 3, 6.8, "#1c1440") : k === 3 ? st(`M${f(px + 5.2)},${f(py + 4.8)} c2,-2 3.4,1.4 0,2.4 c-4,.6 -5,-5 0,-5.6`, "#1c1440", 1.1) : circ(px + 5.2, py + 4.8, 3, c)); }
    s += "</g>" + st("M66,200 C74,150 106,130 132,124 M168,124 C194,130 226,150 234,200", "#fff0b0", 1.6);
    // Cabellera, cuello y rostro dormido
    s += path("M116,86 C104,36 134,28 150,30 C166,28 196,36 184,86 C190,104 182,122 170,128 H130 C118,122 110,104 116,86Z", "#3a1a14");
    for (let i = 0; i < 12; i++) s += st(`M${120 + i * 1.6},${60 + i * 2} C${112 + i},${84} ${116 + i},${106} ${126 + i * 0.6},126 M${180 - i * 1.6},${60 + i * 2} C${188 - i},84 ${184 - i},106 ${174 - i * 0.6},126`, i % 2 ? "#8a3f24" : "#5a2718", 0.9, `opacity=".8"`);
    s += path("M139,100 H161 V122 C160,132 140,132 139,122Z", "#dcc0b4") + rect(136, 114, 28, 9, "#e0b43e") + [0, 1, 2, 3, 4].map((i) => circ(140 + i * 5, 118.5, 1.8, i % 2 ? "#2f8a7a" : "#b0342c")).join("");
    s += face(u + "f", { x: 150, y: 80, s: 0.98, rot: 7, skin: ["#fbeadc", "#e6c4b8", "#8a6a86"], lip: "#b8324a", brow: "#5a2a20", down: true }) + path("M129,72 C130,48 146,44 152,48 C164,46 172,56 173,76 C166,62 160,56 152,55 C144,56 136,60 129,72Z", "#4a2016");
    s += circ(153, 45, 3.6, "#2f8a7a", `stroke="#fff0b0" stroke-width="1.4"`) + st("M131,60 C138,48 166,46 173,62", "#e0b43e", 2);
    return s + grain(u, 0.12);
  },
  nouveau(r, u) {
    const ink = "#3f2a1a", ol = (w = 1.6) => `stroke="${ink}" stroke-width="${w}" stroke-linejoin="round"`;
    let s = bg("#efe2c2") + rect(6, 6, 288, 188, "none", `stroke="#a8823a" stroke-width="2"`) + rect(11, 11, 278, 178, "#dfe2bc", `stroke="${ink}" stroke-width="1"`);
    // Aro floral
    s += circ(150, 94, 78, "#c9a24a", ol()) + circ(150, 94, 66, "#f3d9b0", ol()) + circ(150, 94, 60, "none", `stroke="#b8863a" stroke-width="1"`);
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; s += G(`translate(${f(150 + Math.cos(a) * 72)},${f(94 + Math.sin(a) * 72)}) rotate(${f((a * 180) / Math.PI)})`, [0, 60, 120, 180, 240, 300].map((q) => el(0, -3, 1.7, 3.1, i % 2 ? "#f6efe0" : "#d9694a", `transform="rotate(${q})"`)).join("") + circ(0, 0, 1.6, "#6a8a3a")); }
    // Hombros y vestido
    s += path("M92,200 C94,166 118,150 138,144 L160,142 C184,148 206,168 208,200Z", "#7a9a86", ol()) + st("M116,162 C112,176 112,188 112,200 M134,150 C130,168 132,186 134,200 M172,152 C178,168 180,186 180,200 M190,166 C196,178 196,190 196,200", ink, 1, `opacity=".7"`) + path("M124,150 C134,166 160,166 172,148 L160,142 L138,144Z", "#f6dcc0", ol(1.2));
    s += path("M136,146 C140,134 138,124 136,114 L160,112 C158,124 158,134 164,144 C156,154 144,154 136,146Z", "#f6dcc0", ol(1.4));
    // Cabello en látigo
    const lock = (d, c) => path(d, c, ol(1.5));
    s += lock("M134,52 C106,44 88,66 94,92 C98,112 82,120 64,114 C74,132 100,132 110,114 C114,130 104,148 84,152 C108,162 130,146 128,120 C134,100 124,80 134,52Z", "#c4602c") + lock("M150,46 C184,34 212,56 208,88 C206,108 222,118 242,108 C234,130 208,134 194,116 C194,134 208,150 230,150 C206,166 178,150 178,122 C176,100 172,72 150,46Z", "#b04e22");
    s += path("M128,78 C122,46 152,32 172,50 C186,64 182,96 170,112 C156,96 150,72 128,78Z", "#c4602c", ol(1.5)) + st("M126,60 C104,62 100,84 104,100 C104,112 96,118 86,120 M124,70 C112,80 114,100 118,114 C120,130 112,144 100,150 M176,60 C196,68 198,90 198,102 C202,114 214,120 224,118 M174,74 C186,90 184,112 188,128 C194,142 204,150 214,152 M140,54 C152,46 168,54 172,72 M136,62 C150,54 164,66 168,88", "#7a2f14", 1.1);
    // Perfil sereno
    s += path("M132,72 C126,78 125,84 126,90 C124,95 120,99 119,102 C120,105 124,104 125,106 L123.6,110 L126,112 L125,116 C127,124 138,123 146,120 C158,114 164,100 160,84 C152,72 142,70 132,72Z", "#f8e2c8", ol(1.4)) + st("M127,91 C130,89 134,90 137,92.6 M127,86 C131,83 136,84 139,86.6", ink, 1.2) + st("M128,92.6 C131,94 134,94 136.4,93", ink, 1.6) + st("M124.4,111 C127,111.6 129,111.4 131,110.6", "#c2453a", 2) + el(139, 105, 5, 3.4, "#e88a6a", `opacity=".35"`);
    s += path("M130,76 C134,62 152,60 164,76 C166,88 164,98 160,106 C158,92 150,78 130,76Z", "#c4602c", ol(1.2));
    for (const [x, y, c] of [[136, 62, "#f6efe0"], [150, 54, "#d9694a"], [165, 60, "#f6efe0"], [174, 74, "#d9694a"]]) s += [0, 72, 144, 216, 288].map((q) => el(x, y - 5, 3.6, 5.2, c, `transform="rotate(${q} ${x} ${y})" stroke="${ink}" stroke-width=".9"`)).join("") + circ(x, y, 2.4, "#e6b83a", ol(0.8));
    // Tallos en las esquinas y línea en látigo
    for (const k of [1, -1]) s += G(k > 0 ? "" : "translate(300,0) scale(-1,1)", st("M18,188 C20,140 54,140 44,104 C38,80 18,76 22,50 C24,32 44,28 48,40 C50,50 38,52 38,44", "#4f6b3a", 3) + st("M30,150 C44,146 56,156 66,172 M40,92 C52,86 58,72 54,60", "#4f6b3a", 2) + path("M66,172 C62,162 68,156 76,160 C82,168 76,176 66,172Z M54,60 C46,52 50,44 58,46 C64,52 62,60 54,60Z", "#7a9a4a", ol(1)) + path("M22,50 C12,44 16,32 24,30 C32,32 32,44 22,50Z", "#d9694a", ol(1)));
    s += st("M14,178 C70,150 96,196 150,174 S240,150 286,180", "#4f6b3a", 4) + st("M14,186 C70,162 100,204 156,182 S246,164 286,187", "#c9a24a", 2.6);
    return s + grain(u, 0.08);
  },
  nabis(r, u) {
    const ink = "#33202a";
    let s = bg("#c9883e") + `<defs>` +
      `<pattern id="${u}w" width="18" height="18" patternUnits="userSpaceOnUse">${circ(5, 5, 2.4, "#e8c878")}${circ(14, 14, 2.4, "#a8582c")}${st("M5,8 q2,4 0,8 M14,1 q-2,4 0,9", "#6f7a3a", 1)}</pattern>` +
      `<pattern id="${u}d" width="8" height="8" patternUnits="userSpaceOnUse">${circ(2, 2, 1.5, "#f0dcb8")}${circ(6, 6, 1.1, "#c8604a")}</pattern>` +
      `<pattern id="${u}c" width="12" height="12" patternUnits="userSpaceOnUse">${rect(0, 0, 6, 12, "#8c2f3a", `opacity=".6"`)}${rect(0, 0, 12, 6, "#8c2f3a", `opacity=".5"`)}</pattern>` +
      `<pattern id="${u}t" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">${rect(0, 0, 3, 7, "#5a7a6a")}</pattern></defs>`;
    s += rect(0, 0, W, 134, `url(#${u}w)`);
    // Puerta abierta al jardín y cuadro en la pared
    s += rect(212, 14, 62, 122, "#e4d0a8", `stroke="${ink}" stroke-width="2"`) + rect(218, 20, 50, 116, "#a9c47a");
    for (let i = 0; i < 90; i++) s += el(R(r, 220, 266), R(r, 22, 126), R(r, 2, 4), R(r, 1.6, 3), P(r, ["#6f9a4a", "#d8dc8a", "#4f7a4a", "#f0c8a0", "#e8a0a8"]));
    s += st("M243,20 V136 M218,76 H268", "#e4d0a8", 3) + rect(24, 22, 48, 36, "#6a3f4a", `stroke="#e6be6a" stroke-width="3"`) + path("M27,48 C36,38 48,48 69,36 V55 H27Z", "#7a9a6a") + circ(56, 33, 4, "#f0c87a");
    s += path("M0,134 H300 V200 H0Z", "#b8504a") + path("M0,134 H300 V200 H0Z", `url(#${u}d)`, `opacity=".55"`);
    // Mujer que cose, vestida del mismo estampado que el cuarto
    s += path("M96,134 C90,104 96,84 112,80 H178 C194,86 196,110 192,134 V196 H100Z", "#5a7a6a", `stroke="${ink}" stroke-width="1.6"`) + path("M96,134 C90,104 96,84 112,80 H178 C194,86 196,110 192,134 V196 H100Z", `url(#${u}t)`, `opacity=".7"`);
    s += path("M118,104 C124,90 134,84 146,84 C160,84 170,92 174,106 C182,132 192,160 196,200 H92 C96,168 106,132 118,104Z", "#40304f", `stroke="${ink}" stroke-width="1.6"`) + path("M118,104 C124,90 134,84 146,84 C160,84 170,92 174,106 C182,132 192,160 196,200 H92 C96,168 106,132 118,104Z", `url(#${u}d)`, `opacity=".9"`);
    s += path("M96,158 C116,146 150,148 172,158 C186,168 190,186 188,200 H86 C86,184 88,168 96,158Z", "#f0e2c4", `stroke="${ink}" stroke-width="1.4"`) + st("M110,162 C104,176 102,188 102,200 M136,156 C134,172 134,186 136,200 M160,160 C166,174 168,188 168,200", "#b89a74", 1.3) + st("M120,108 C108,126 112,142 128,148 M172,108 C182,128 174,144 156,148", ink, 13) + st("M120,108 C108,126 112,142 128,148 M172,108 C182,128 174,144 156,148", "#5a4468", 10) + hand(128, 148, 0.7, 12, "#eec4a0", ink) + hand(157, 148, 0.7, 170, "#e4b48e", ink) + st("M150,146 L160,132", "#f6efe0", 1);
    s += path("M137,72 H153 V86 C148,92 142,92 137,86Z", "#dca884") + path("M130,54 C130,36 158,36 159,54 C160,68 152,78 144,79 C136,77 130,66 130,54Z", "#f0c8a4", `stroke="${ink}" stroke-width="1.4"`) + st("M133,57 C135,59 139,59 141,57 M147,57 C149,59 153,59 155,57 M144,58 L142.6,65 h3 M140.6,70 C143,71.4 146,71.4 148,70", "#7a4434", 1.1) + path("M128,56 C124,32 146,24 158,34 C168,42 164,58 160,62 C160,50 154,44 144,45 C136,46 130,50 128,56Z", "#8a3f22", `stroke="${ink}" stroke-width="1.4"`) + circ(152, 29, 7.4, "#8a3f22", `stroke="${ink}" stroke-width="1.4"`);
    // Mesa con mantel de cuadros y lámpara
    s += path("M0,150 H74 L84,200 H0Z", "#f2e4c8", `stroke="${ink}" stroke-width="1.4"`) + path("M0,150 H74 L84,200 H0Z", `url(#${u}c)`) + rect(33, 118, 7, 34, "#a8742c", `stroke="${ink}" stroke-width="1.2"`) + el(36.5, 151, 13, 3.6, "#a8742c", `stroke="${ink}" stroke-width="1.2"`) + path("M12,120 L24,92 H50 L62,120Z", "#f6d060", `stroke="${ink}" stroke-width="1.6"`) + st("M22,120 L30,92 M37,120 V92 M52,120 L44,92", "#d9902e", 1.3) + circ(64, 146, 5, "#d8482f") + circ(56, 148, 5, "#e88a34");
    return s + grain(u, 0.12);
  },
  // ───────── Vanguardias ─────────
  fauve(r, u) {
    const dab = (n, x0, x1, y0, y1, cols, w, h, rot) => { let o = ""; for (let i = 0; i < n; i++) { const x = R(r, x0, x1), y = R(r, y0, y1); o += rect(x, y, R(r, w * 0.7, w * 1.3), h, P(r, cols), `rx="1.6" transform="rotate(${f(rot + R(r, -14, 14))} ${f(x)} ${f(y)})"`); } return o; };
    let s = bg("#f7c948") + dab(120, -8, 300, -4, 64, ["#f7c948", "#f59a3c", "#f8e08a", "#f284a0", "#fbf0c8"], 18, 6, -6);
    // Montes, mar y velas
    s += path("M0,70 C30,40 60,44 84,64 C110,38 150,34 178,64 C210,46 250,44 300,62 V92 H0Z", "#3f58c8") + path("M84,64 C110,38 150,34 178,64 C160,72 120,76 84,64Z", "#8a3fb0") + path("M178,64 C210,46 250,44 300,62 V78 H190Z", "#e0508a") + st("M0,70 C30,40 60,44 84,64 C110,38 150,34 178,64 C210,46 250,44 300,62", "#1a2468", 2.6);
    s += rect(0, 82, W, 44, "#1f9ac0") + dab(110, -6, 300, 82, 122, ["#1f7ad0", "#2fc4b8", "#f4f0d8", "#0f58a8", "#f59a3c"], 14, 4.4, 0);
    for (const [x, y, k, c] of [[110, 108, 1, "#e8382c"], [156, 100, 0.76, "#f8f4e4"], [206, 110, 1.05, "#f7a02c"]]) s += path(`M${x},${y - 34 * k} L${x + 17 * k},${y - 3} H${x}Z`, c, `stroke="#1a2468" stroke-width="1.8"`) + path(`M${x - 2},${y - 28 * k} L${x - 12 * k},${y - 3} H${x - 2}Z`, "#2fae5c", `stroke="#1a2468" stroke-width="1.8"`) + path(`M${x - 16 * k},${y} H${x + 20 * k} L${x + 14 * k},${y + 7 * k} H${x - 10 * k}Z`, "#7a1f7a", `stroke="#1a2468" stroke-width="1.8"`);
    // Orilla rosa y camino naranja
    s += path("M0,132 C50,112 110,128 160,124 C210,120 260,132 300,118 V200 H0Z", "#ee5a8a") + path("M120,200 C140,170 176,160 168,126 L196,124 C214,158 200,176 214,200Z", "#f58a2c") + dab(36, 126, 200, 134, 196, ["#f8c048", "#e8482c", "#fbe0a0"], 14, 5, -16) + dab(50, 0, 116, 134, 196, ["#2fae5c", "#e83c6a", "#8a3fb0", "#f7c948"], 15, 5.4, -10) + dab(46, 214, 300, 132, 196, ["#2fae5c", "#1f7ad0", "#e83c6a", "#8ad04a"], 15, 5.4, 12);
    // Árboles de troncos rojos y azules
    const tree = (d, c, w) => st(d, "#1a2468", w + 3) + st(d, c, w);
    s += tree("M44,200 C40,160 56,130 44,92 C40,70 52,50 46,30 M46,100 C62,84 70,70 84,60 M45,84 C32,72 26,60 14,54", "#e8382c", 9) + tree("M260,200 C266,160 248,130 260,96 C266,72 254,50 262,26 M258,104 C244,88 238,76 226,68 M260,86 C272,74 280,64 292,58", "#2f6ae0", 8);
    s += dab(74, -10, 98, -6, 58, ["#1f9e5a", "#8ad04a", "#0f7a6a", "#f7c948", "#2f58c8"], 17, 7, 30) + dab(70, 206, 300, -6, 56, ["#1f9e5a", "#e8382c", "#f58a2c", "#0f7a6a", "#8a3fb0"], 17, 7, -30);
    // Caminante hecha con cuatro manchas
    s += path("M178,176 L184,150 H194 L202,176Z", "#1f7a5a", `stroke="#1a2468" stroke-width="1.8"`) + circ(189, 144, 5, "#f8b48a", `stroke="#1a2468" stroke-width="1.6"`) + path("M180,142 C184,134 195,134 199,142Z", "#7a1f7a", `stroke="#1a2468" stroke-width="1.6"`);
    return s;
  },
  expression(r, u) {
    const k = "#140c10";
    let s = bg("#c8381c");
    // Cielo que ondula
    const cols = ["#e8501c", "#f8a02c", "#c42a1c", "#fbc83c", "#8a1c24", "#f07024", "#e03c1c", "#f8b43c"];
    for (let i = 0; i < 15; i++) { const y = -6 + i * 7.6, a = R(r, 7, 13); s += st(`M-10,${f(y)} C40,${f(y - a)} 80,${f(y + a)} 140,${f(y)} S230,${f(y - a)} 310,${f(y + R(r, -3, 4))}`, cols[i % 8], 9); }
    // Fiordo y orilla
    s += path("M-6,104 C60,88 110,112 170,98 C220,88 260,98 306,84 V206 H-6Z", "#1c2f5a");
    for (let i = 0; i < 9; i++) s += st(`M-8,${112 + i * 9} C50,${100 + i * 9} 110,${124 + i * 8} 180,${106 + i * 9} S270,${96 + i * 11} 310,${100 + i * 11}`, ["#2f5a9a", "#122044", "#3f8a8a", "#1c3f7a"][i % 4], 5.4);
    s += path("M196,206 C204,160 222,130 306,112 V206Z", "#1f4a34") + st("M206,204 C216,166 236,142 304,124 M228,204 C238,176 260,158 304,144 M256,204 C266,186 284,176 304,168", "#6a9a3a", 4) + st("M196,206 C204,160 222,130 306,112", k, 4);
    // Puente en diagonal, contorno duro
    s += path("M-6,128 L112,206 H-6Z", "#8a3a1c", `stroke="${k}" stroke-width="3"`) + st("M-4,150 L78,204 M-4,172 L44,204", "#e0803c", 3) + st("M-6,96 L190,206 M-6,112 L160,206", k, 5) + st("M-6,94 L190,204", "#c8642c", 2);
    for (const x of [18, 60, 104]) s += st(`M${x},${f(108 + x * 0.55)} V${f(140 + x * 0.6)}`, k, 4.4);
    // Dos paseantes, ajenos
    for (const [x, h] of [[34, 40], [50, 36]]) s += path(`M${x - 6},124 L${x - 4},${124 - h * 0.7} H${x + 4} L${x + 6},${132}Z`, k) + circ(x, 125 - h * 0.8, 4.2, k) + rect(x - 5.6, 118.6 - h * 0.8, 10.8, 3, k);
    // Figura angustiada: cuerpo sinuoso, manos a las sienes
    s += path("M114,206 C122,172 108,160 122,134 C128,120 138,116 150,117 C164,116 174,122 179,136 C190,160 178,176 192,206Z", "#1a1c38", `stroke="${k}" stroke-width="3.4"`) + st("M130,140 C124,164 136,178 128,204 M150,126 C146,152 160,172 150,204 M170,138 C172,162 166,180 176,204", "#4a64b0", 2.8) + st("M140,132 C136,156 148,176 140,204 M161,132 C160,158 172,178 164,204", "#c8482c", 2);
    s += path("M138,108 H161 L164,122 C156,130 142,130 135,122Z", "#a8903c", `stroke="${k}" stroke-width="2.4"`);
    s += path("M126,72 C123,44 138,34 151,34 C166,34 178,46 175,72 C174,86 168,92 166,102 C163,114 157,119 150,119 C143,119 138,113 135,102 C133,92 127,86 126,72Z", "#f0dc7a", `stroke="${k}" stroke-width="3.4"`) + path("M151,36 C164,36 175,48 173,72 C172,86 166,92 164,102 C161,112 156,117 151,117 C160,96 164,62 151,36Z", "#7aa04a");
    s += el(139, 70, 8, 9.4, "#fbf4dc", `stroke="${k}" stroke-width="2.6"`) + el(162, 70, 7.6, 9.8, "#fbf4dc", `stroke="${k}" stroke-width="2.6"`) + circ(140, 71, 3, k) + circ(161, 71, 3, k) + st("M128,56 C133,50 140,50 146,56 M155,56 C161,49 168,50 173,56", k, 3.2) + st("M151,76 L147,87 L153,88", k, 2.6) + st("M130,84 C132,92 136,96 138,102 M170,84 C169,92 165,96 163,102", "#c8482c", 2.4) + el(150, 102, 6.6, 10.4, k) + el(150, 107, 4, 4, "#b02a1c");
    for (const q of [-1, 1]) s += G(`translate(150,0) scale(${q},1)`, st("M31,146 C50,136 46,112 33,98", k, 14) + st("M31,146 C50,136 46,112 33,98", "#1a1c38", 9) + path("M38,106 C34,110 26,106 25,98 L20,72 C20,68 24,67 25,71 L29,86 L27,64 C27,60 31,60 32,64 L34,84 L35,68 C36,64 39,65 39,69 L40,92 C42,98 42,103 38,106Z", "#e6c860", `stroke="${k}" stroke-width="2.2"`));
    return s;
  },
  blaue(r, u) {
    const k = "#141a3a";
    let s = bg("#f0b42c");
    // Colinas planas en curva y sol
    s += circ(236, 40, 25, "#f6e27a", `stroke="${k}" stroke-width="2.4"`) + circ(236, 40, 15, "#e8502c") + path("M-6,96 C30,40 74,30 112,84 C146,40 200,34 230,88 C256,62 284,60 306,76 V206 H-6Z", "#d8402c", `stroke="${k}" stroke-width="2.6"`) + path("M112,84 C146,40 200,34 230,88 C200,110 140,112 112,84Z", "#7a2f8a", `stroke="${k}" stroke-width="2.2"`) + path("M-6,120 C40,92 96,96 150,122 C200,142 260,118 306,96 V206 H-6Z", "#2f9a5a", `stroke="${k}" stroke-width="2.6"`) + path("M-6,158 C60,132 130,150 190,166 C236,176 280,160 306,146 V206 H-6Z", "#f6d23c", `stroke="${k}" stroke-width="2.6"`) + path("M-6,184 C60,166 150,184 306,178 V206 H-6Z", "#e8642c", `stroke="${k}" stroke-width="2.2"`);
    for (const [x, y, c] of [[18, 110, "#1f5fa8"], [280, 106, "#7a2f8a"], [258, 116, "#1f7a5a"]]) s += path(`M${x},${y + 40} C${x - 18},${y + 14} ${x - 10},${y - 22} ${x},${y - 38} C${x + 10},${y - 22} ${x + 18},${y + 14} ${x},${y + 40}Z`, c, `stroke="${k}" stroke-width="2.2"`) + st(`M${x},${y + 40} V${y - 16}`, "#f6e27a", 1.6);
    // Caballo azul, construido con curvas
    s += st("M224,104 C246,106 246,132 238,154", k, 13) + st("M224,104 C246,106 246,132 238,154", "#1c3aa0", 9);
    s += path("M196,128 C204,144 202,158 210,184 H196 C192,168 186,160 182,146Z M128,138 C132,152 126,164 128,184 H115 C114,164 116,152 112,136Z", "#17348a", `stroke="${k}" stroke-width="2.4"`);
    s += path("M66,82 C62,74 72,62 82,50 C84,42 88,34 92,30 L96,40 L104,34 L105,46 C124,54 134,72 150,80 C172,88 196,78 216,92 C234,104 232,126 224,140 C222,156 226,168 230,186 H215 C210,170 208,156 200,144 C180,152 158,152 144,146 C146,160 142,172 146,186 H131 C126,170 126,156 120,140 C108,128 106,112 104,98 C98,98 94,94 90,92 C84,96 78,100 72,98 C64,96 64,88 66,82Z", "#2f62d8", `stroke="${k}" stroke-width="3"`);
    s += path("M150,82 C172,90 196,80 214,93 C228,106 228,122 222,134 C206,112 176,108 150,82Z", "#6aa0f4") + path("M120,132 C136,118 132,96 116,84 C108,92 106,112 120,132Z", "#1c44b0") + path("M150,144 C166,130 190,132 200,143 C180,151 160,150 150,144Z", "#1c3aa0") + path("M74,74 C80,66 88,64 92,72 C88,82 80,88 72,86Z", "#6aa0f4");
    s += path("M96,38 C118,38 138,58 148,82 C138,82 132,76 128,78 C126,70 120,66 114,68 C112,58 106,54 100,56Z", "#121f5a", `stroke="${k}" stroke-width="1.8"`) + path("M80,62 C84,59 88,60 89,63 C86,66 82,66 80,62Z", "#f6e27a", `stroke="${k}" stroke-width="1.6"`) + circ(85, 62.8, 1.5, k) + circ(71, 87, 1.8, k) + st("M70,94 C74,94 77,92 79,90", k, 1.8);
    for (const x of [215, 131, 115, 196]) s += rect(x, 181, 15, 6, k);
    return s + grain(u, 0.1);
  },
  objectivity(r, u) {
    const ink = "#16181a";
    let s = `<defs>${lin(u + "w", ["#8d9a8c", "#5f6b62"], 1, 0.4)}${shade(u + "j", ["#3f4a4a", "#20282a", "#0c1012"], 1, 0.2)}</defs>${rect(0, 0, W, H, `url(#${u}w)`)}`;
    // Ventana con fábricas
    s += rect(206, 18, 78, 96, "#2c2620") + rect(211, 23, 68, 86, "#c9bf9c") + rect(211, 74, 68, 35, "#6a625a");
    for (const [x, h] of [[218, 40], [230, 48], [262, 36]]) s += rect(x, 78 - h + 12, 5, h, "#7a3a2c") + rect(x, 78 - h + 16, 5, 3, "#e8dcc0") + path(`M${x + 2},${88 - h} C${x - 6},${78 - h} ${x + 12},${74 - h} ${x + 4},${64 - h} C${x + 18},${68 - h} ${x + 14},${82 - h} ${x + 5},${88 - h}Z`, "#4a4844", `opacity=".8"`);
    for (let i = 0; i < 3; i++) s += path(`M${212 + i * 22},92 V80 L${234 + i * 22},70 V92Z`, "#4a4a4c");
    for (let i = 0; i < 9; i++) s += rect(214 + i * 7, 96, 4, 5, i % 3 ? "#e6b84a" : "#2a2a2c");
    s += rect(243, 23, 3.4, 86, "#2c2620") + rect(0, 158, W, 42, "#5a4438") + rect(0, 158, W, 3, "#2c2018");
    // Traje, camisa y corbata: aristas limpias
    s += path("M64,200 C66,160 92,140 122,130 L178,130 C208,140 234,160 236,200Z", `url(#${u}j)`, `stroke="${ink}" stroke-width="1.6"`) + poly([[130, 128], [170, 128], [160, 170], [150, 186], [140, 170]], "#ece8da") + poly([[128, 124], [150, 142], [138, 154], [124, 132]], "#fbf8ee", `stroke="${ink}" stroke-width="1"`) + poly([[172, 124], [150, 142], [162, 154], [176, 132]], "#d2cdbc", `stroke="${ink}" stroke-width="1"`) + poly([[146, 142], [154, 142], [157, 150], [153, 186], [150, 192], [146, 186], [143, 150]], "#8c2620", `stroke="${ink}" stroke-width="1"`);
    s += poly([[124, 130], [112, 142], [120, 152], [110, 158], [146, 200], [140, 170]], "#2f3a3c", `stroke="${ink}" stroke-width="1.2"`) + poly([[176, 130], [188, 142], [180, 152], [190, 158], [154, 200], [160, 170]], "#161c1e", `stroke="${ink}" stroke-width="1.2"`) + poly([[194, 166], [208, 162], [210, 170], [196, 174]], "#ece8da");
    // Cabeza dura, entradas, gafas redondas
    s += path("M134,110 H166 V130 C160,140 140,140 134,130Z", "#b98c6c") + el(119, 86, 5, 10, "#d9a684", `stroke="${ink}" stroke-width="1.2"`) + el(181, 86, 5, 10, "#a87656", `stroke="${ink}" stroke-width="1.2"`);
    s += path("M121,74 C120,40 180,40 179,74 C181,92 176,108 166,118 C158,125 142,125 134,118 C124,108 119,92 121,74Z", "#e6b998", `stroke="${ink}" stroke-width="1.6"`) + path("M160,46 C180,50 180,68 179,76 C181,92 176,108 166,118 C162,121 156,123 152,123 C168,106 172,72 160,46Z", "#b0785a", `opacity=".7"`);
    s += path("M121,72 C116,44 134,34 150,35 C168,34 184,44 179,72 C176,60 172,54 166,50 C156,54 142,52 136,48 C128,54 124,62 121,72Z", ink) + st("M138,46 C148,38 162,38 172,46", "#6a7476", 1.2);
    s += st("M128,68 C133,64 140,65 144,68 M172,68 C167,64 160,65 156,68", ink, 2.4) + path("M129,80 C133,75.4 139,75.4 143,80 C139,83.4 133,83.4 129,80Z M157,80 C161,75.4 167,75.4 171,80 C167,83.4 161,83.4 157,80Z", "#f6f0e2", `stroke="${ink}" stroke-width="1"`) + circ(137, 79.4, 2.7, "#4a6a72") + circ(165, 79.4, 2.7, "#4a6a72") + circ(137, 79.4, 1.2, ink) + circ(165, 79.4, 1.2, ink);
    s += circ(136, 80, 12, "#dfe9e4", `fill-opacity=".2" stroke="${ink}" stroke-width="2"`) + circ(164, 80, 12, "#dfe9e4", `fill-opacity=".2" stroke="${ink}" stroke-width="2"`) + st("M148,78 C149,76 151,76 152,78 M124,78 L119,76 M176,78 L181,76", ink, 1.8) + st("M129,73 L134,70 M157,73 L162,70", "#ffffff", 1.4, `opacity=".8"`);
    s += st("M152,82 C154,90 157,95 155,98 C152,101 147,101 145,98", "#7a4a34", 1.5) + st("M140,99 C136,103 135,107 136,111 M160,99 C164,103 165,107 164,111 M132,90 C130,94 130,97 131,100", "#8a5a42", 1.1) + st("M140,109 C146,107 154,107 161,109.6", "#7a2a22", 2.4) + st("M146,114 C149,115 152,115 155,114", "#8a5a42", 1.1);
    // Mano con cigarrillo
    s += path("M66,200 C62,184 68,172 80,170 L88,160 C92,156 96,160 93,164 L88,172 L104,158 C108,155 112,160 108,163 L96,174 L110,166 C114,164 117,169 113,172 L98,182 C100,190 96,198 92,200Z", "#e0b08c", `stroke="${ink}" stroke-width="1.4"`) + G("rotate(-46 100 158)", rect(98, 154, 26, 4, "#fbf8ee", `stroke="${ink}" stroke-width=".8"`) + rect(121, 154, 4, 4, "#e0582c")) + st("M120,138 C114,126 126,118 118,106 C112,96 120,88 114,78", "#e6e6dc", 1.6, `opacity=".6"`);
    return s + grain(u, 0.1);
  },
  surreal(r, u) {
    let s = `<defs>${lin(u + "s", ["#1f4a7a", "#6fa4c4", "#f4d8a0"])}${lin(u + "g", ["#e0a860", "#9a5c2c", "#5a3018"])}${lin(u + "n", ["#0c1034", "#3a2f74"])}${rad(u + "e", ["#ffffff", "#ece4d2", "#8a7a68"], 0.34, 0.3, 0.75)}${shade(u + "m", ["#fbf0c4", "#e0b85a", "#8a5a20"], 0.4, 1)}${blur(u + "b", 2)}</defs>${rect(0, 0, W, 126, `url(#${u}s)`)}`;
    s += `<g filter="url(#${u}b)">` + el(60, 34, 34, 5, "#f8f0e0", `opacity=".7"`) + el(226, 22, 44, 5, "#f8f0e0", `opacity=".6"`) + el(256, 66, 30, 4, "#fbe6c0", `opacity=".7"`) + "</g>";
    s += path("M186,124 L206,108 L220,114 L240,98 L262,112 L300,104 V126 H186Z", "#a87a5c") + path("M240,98 L262,112 L250,124 L236,112Z", "#d9a878") + rect(0, 124, W, 76, `url(#${u}g)`) + rect(0, 123, W, 2, "#f8e0b0");
    // Puerta suelta en el desierto, abierta a la noche
    s += poly([[64, 170], [112, 170], [236, 198], [150, 200]], "#2a140a", `opacity=".5"`) + rect(60, 46, 56, 126, "#e8dcc4") + rect(66, 52, 44, 118, `url(#${u}n)`);
    for (let i = 0; i < 30; i++) s += circ(R(r, 68, 108), R(r, 54, 146), R(r, 0.5, 1.3), "#fff6d8");
    s += path("M96,64 A9,9 0 1 0 104,78 A7.4,7.4 0 1 1 96,64Z", "#fbeeb8") + path("M66,152 C78,144 88,154 110,146 V170 H66Z", "#141a4a") + st("M70,158 h12 M88,156 h16 M76,164 h20", "#8a9ae0", 1);
    s += poly([[60, 46], [34, 56], [34, 184], [60, 172]], "#a8483a", `stroke="#4a1a14" stroke-width="1.2"`) + poly([[55, 60], [39, 66], [39, 108], [55, 105]], "none", `stroke="#d98a74" stroke-width="1.6"`) + poly([[55, 116], [39, 119], [39, 170], [55, 162]], "none", `stroke="#d98a74" stroke-width="1.6"`) + circ(38, 114, 2.2, "#f0c85a");
    // Luna blanda que se derrite sobre un pedestal
    s += poly([[182, 172], [246, 172], [300, 188], [236, 190]], "#2a140a", `opacity=".45"`) + poly([[180, 128], [236, 128], [248, 120], [194, 120]], "#d9cbb0") + rect(180, 128, 56, 46, "#b9a88a") + poly([[236, 128], [248, 120], [248, 164], [236, 174]], "#6f5c44");
    s += path("M186,122 C184,102 206,94 224,100 C240,104 246,114 243,122 C240,128 238,134 239,146 C240,160 232,160 231,148 C230,140 226,134 220,134 C214,134 214,142 214,152 C214,166 205,166 205,152 C205,142 202,134 196,132 C190,130 186,128 186,122Z", `url(#${u}m)`, `stroke="#6a4418" stroke-width="1.2"`) + st("M196,112 C204,104 218,104 228,110", "#fffbe6", 2, `opacity=".8"`) + st("M202,116 C205,119 209,119 212,116 M220,117 C223,120 227,120 230,117 M210,126 C214,129 219,129 222,126", "#6a4418", 1.4) + el(209.6, 176, 5, 1.8, "#e0b85a");
    // Huevo que flota, su sombra y una escalera a ninguna parte
    s += el(150, 178, 13, 3, "#2a140a", `opacity=".5"`) + path("M150,76 C162,76 169,94 169,106 C169,118 161,126 150,126 C139,126 131,118 131,106 C131,94 138,76 150,76Z", `url(#${u}e)`) + st("M150,88 L145,96 L152,101 L147,109", "#6a5a48", 1.1);
    s += st("M272,174 L280,18 M288,176 L290,18", "#5a3a20", 2.2);
    for (let i = 0; i < 11; i++) s += st(`M${f(272.6 + i * 0.68)},${166 - i * 14} L${f(288.2 + i * 0.15)},${167 - i * 14}`, "#5a3a20", 1.8);
    s += st("M286,176 L300,184 M272,174 L300,190", "#2a140a", 1.6, `opacity=".5"`);
    // Figura diminuta y pájaros
    s += st("M130,134 V126 M131,134 L140,138", "#2a140a", 1.4) + circ(130, 124.6, 1.4, "#2a140a") + st("M176,44 q4,-4 7,0 q4,-4 7,0 M196,56 q3,-3 5,0 q3,-3 5,0 M162,60 q3,-3 5,0 q3,-3 5,0", "#16283c", 1.3);
    return s + grain(u, 0.1);
  },
  // ───────── Contemporáneo ─────────
  street(r, u) {
    let s = bg("#7a3f30");
    for (let y = 0; y < 20; y++) for (let x = -1; x < 13; x++) s += rect(x * 25 + (y % 2) * 12.5 + 0.8, y * 10 + 0.8, 23.4, 8.4, P(r, ["#9a5240", "#8a4636", "#a85c48", "#94503c"]));
    s += `<defs>${blur(u + "b", 6)}${lin(u + "f", ["#ffe14a", "#ff8a2c", "#ff3f7a"])}</defs><g filter="url(#${u}b)">${el(70, 86, 60, 40, "#2fd0d8", `opacity=".6"`)}${el(230, 96, 64, 44, "#8a4af0", `opacity=".6"`)}${el(150, 60, 70, 24, "#ff5aa0", `opacity=".5"`)}</g>`;
    // Letras gordas "ARTE", con volumen, contorno y brillo
    const L = [
      "M22,146 C30,112 38,82 48,62 C52,54 68,54 73,62 C82,84 90,112 96,142 C96,152 80,153 77,145 L74,132 H48 L44,146 C41,154 23,154 22,146Z M53,112 C58,115 65,115 69,112 L62,86Z",
      "M96,64 C96,56 102,54 112,54 C140,52 156,62 154,82 C153,94 146,100 140,104 L158,136 C160,146 144,152 138,144 L118,112 V142 C117,152 98,152 98,142Z M118,72 V92 C130,93 136,89 135,81 C134,74 128,71 118,72Z",
      "M154,60 C156,54 162,54 168,54 L216,52 C226,52 226,70 216,71 L198,72 L200,140 C199,150 181,151 180,141 L177,73 L163,74 C153,74 151,66 154,60Z",
      "M224,60 C224,54 230,53 236,53 L272,52 C282,53 282,69 273,70 L245,71 V88 L268,87 C276,88 276,103 268,104 L246,105 V125 L276,123 C286,124 286,141 276,142 L236,145 C228,145 225,142 225,134Z",
    ];
    const all = (dx, dy, fill, extra) => G(`translate(${dx},${dy})`, L.map((d) => path(d, fill, `fill-rule="evenodd" ${extra}`)).join(""));
    s += all(0, 0, "#ffffff", `stroke="#ffffff" stroke-width="17" stroke-linejoin="round"`);
    for (let i = 7; i > 0; i--) s += all(i, i, "#1b1440", `stroke="#1b1440" stroke-width="6" stroke-linejoin="round"`);
    s += all(0, 0, `url(#${u}f)`, `stroke="#1b1440" stroke-width="5" stroke-linejoin="round" paint-order="stroke"`);
    s += st("M36,118 C42,94 48,76 54,66 M104,66 C104,62 110,61 116,61 M162,61 L204,59 M232,64 C232,60 238,60 244,60 M104,120 V138", "#ffffff", 3.4, `opacity=".9"`);
    for (const [x, y, h, c] of [[34, 150, 30, "#ff3f7a"], [88, 146, 20, "#ff3f7a"], [108, 148, 36, "#ff3f7a"], [150, 146, 16, "#ff8a2c"], [190, 148, 40, "#ff3f7a"], [236, 146, 24, "#ff3f7a"], [270, 144, 34, "#ff8a2c"], [62, 134, 34, "#1b1440"]]) s += st(`M${x},${y} v${h}`, c, 2.6) + circ(x, y + h, 2.2, c);
    // Corona, flechas, firma y niebla de aerosol
    s += st("M126,38 L122,16 L136,28 L148,10 L160,28 L174,16 L170,38Z", "#ffe14a", 4.4) + st("M12,40 C20,18 40,14 58,22 M50,14 L60,22 L50,30", "#2fd0d8", 5) + st("M288,176 C270,190 246,190 230,180 M240,174 L229,180 L238,189", "#2fd0d8", 5) + st("M18,184 c6,-12 10,-10 9,0 c6,-12 12,-10 10,0 c4,-12 12,-8 8,0 M52,176 v10 M60,186 c0,-14 10,-14 10,-4 c0,8 -8,6 -8,2 M76,188 l14,-14 M250,36 c6,-14 14,-8 6,0 c10,-4 12,4 2,8 M272,24 v20 M266,34 h14", "#ffffff", 2.6);
    for (let i = 0; i < 90; i++) s += circ(R(r, 0, W), R(r, 0, H), R(r, 0.4, 1.3), P(r, ["#ff5aa0", "#2fd0d8", "#ffe14a", "#ffffff"]), `opacity=".7"`);
    return s;
  },
};
