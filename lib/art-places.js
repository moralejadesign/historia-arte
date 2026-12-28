// Monumentos, ornamento y luz: de las manos en negativo al puerto impresionista. Lienzo de 300×200.
// Las posiciones principales son fijas porque las anotaciones de annotations.ts apuntan a ellas.
import { G, H, P, R, W, bg, blur, circ, el, f, grain, lin, path, poly, rad, rect, shade, st } from "./art-kit.js";

export const PLACES = {
  handprints(r, u) {
    const rock = "#c39a6c";
    let s = `<defs>${rad(u + "a", ["#d2ab7c", "#a87d54", "#5c4029"], 0.45, 0.42, 0.85)}${blur(u + "b", 6)}</defs>${rect(0, 0, W, H, `url(#${u}a)`)}<g filter="url(#${u}b)">`;
    for (let i = 0; i < 22; i++) s += el(R(r, 0, W), R(r, 0, H), R(r, 10, 40), R(r, 5, 18), P(r, ["#5a3e28", "#e2c190", "#7a5636"]), `opacity="${f(R(r, 0.12, 0.3))}"`);
    s += "</g>";
    // Pigmento soplado alrededor de la mano: halo, motas y la roca intacta en el hueco
    const print = (x, y, k, rot, ink, i, flip = 1) => {
      let o = `<radialGradient id="${u}h${i}"><stop offset="0" stop-color="${ink}"/><stop offset=".62" stop-color="${ink}" stop-opacity=".85"/><stop offset="1" stop-color="${ink}" stop-opacity="0"/></radialGradient>` + el(x, y - 4 * k, 40 * k, 44 * k, `url(#${u}h${i})`);
      for (let n = 0; n < 34; n++) { const a = r() * 6.28, q = R(r, 26, 52) * k; o += circ(x + Math.cos(a) * q, y - 4 * k + Math.sin(a) * q * 1.08, R(r, 0.5, 1.6), ink, `opacity="${f(R(r, 0.4, 0.9))}"`); }
      const finger = (d, w) => st(d, rock, w);
      return o + G(`translate(${x},${y}) rotate(${rot}) scale(${k * flip},${k})`, path("M-13,-6 C-14,6 -13,16 -8,22 L-9,34 H9 L8,22 C13,16 15,6 13,-6 C6,-10 -6,-10 -13,-6Z", rock) + finger("M-10,-3 L-16,-25", 6) + finger("M-3.6,-5 L-6,-33", 6.6) + finger("M3.6,-5 L4,-34", 6.6) + finger("M10,-3 L14,-27", 6.2) + finger("M9,13 C16,8 21,3 25,-6", 6.6));
    };
    const red = "#96301a", ochre = "#c8791f", black = "#2b1c15", white = "#efe2c8";
    [[262, 38, 0.72, 16, ochre, 1], [204, 40, 0.8, -8, black, -1], [22, 104, 0.74, -18, white, 1], [274, 112, 0.84, 10, red, -1], [100, 36, 0.76, 6, red, -1], [150, 152, 0.86, -6, white, 1], [222, 158, 0.92, 14, ochre, 1], [84, 164, 0.8, -14, black, -1], [46, 52, 0.95, -10, ochre, 1], [196, 100, 1.05, 4, red, 1], [112, 100, 1.02, -4, black, -1], [282, 176, 0.66, 20, black, 1], [24, 176, 0.76, 8, red, 1]].forEach(([x, y, k, rot, ink, fl], i) => { s += print(x, y, k, rot, ink, i, fl); });
    s += st("M140,14 l8,8 l8,-8 l8,8 l8,-8", red, 2.4, `opacity=".85"`);
    for (let i = 0; i < 7; i++) s += circ(130 + i * 8, 196 - (i % 2) * 5, 2, red, `opacity=".85"`);
    return s + grain(u, 0.26);
  },
  megalith(r, u) {
    let s = `<defs>${lin(u + "s", ["#3f4a78", "#b0708a", "#f09a5a", "#ffd88a"])}${rad(u + "g", ["#fffbe6", "#ffe39a", "#ffb35a00"], 0.5, 0.5, 0.5)}${shade(u + "m", ["#4c4a5c", "#2e2c3a", "#1a1822"], 1, 0.2)}${shade(u + "n", ["#6d5a68", "#4a3f50"], 0, 1)}${lin(u + "f", ["#7a6a44", "#3a3a2c", "#1e1f1c"])}${blur(u + "b", 4)}</defs>${rect(0, 0, W, 152, `url(#${u}s)`)}<g filter="url(#${u}b)">`;
    for (const [x, y, a, c] of [[60, 26, 70, "#6a5a84"], [220, 18, 80, "#5a5480"], [250, 60, 60, "#ffc08a"], [40, 76, 60, "#ffcf9a"], [160, 48, 70, "#d98a8a"]]) s += el(x, y, a, 5, c, `opacity=".75"`);
    s += "</g>" + circ(150, 120, 62, `url(#${u}g)`) + circ(150, 120, 17, "#fffbe0") + path("M0,140 C60,130 120,142 180,136 S270,132 300,138 V160 H0Z", "#6a5668") + rect(0, 148, W, 52, `url(#${u}f)`);
    const stone = (x, y, w, h, fill, lit) => path(`M${x},${y} L${x + w * 0.08},${y - h * 0.5} L${x + w * 0.04},${y - h + 3} Q${x + w * 0.5},${y - h - 3} ${x + w * 0.95},${y - h + 2} L${x + w},${y - h * 0.4} L${x + w * 1.04},${y}Z`, fill) + st(lit > 0 ? `M${x + w * 0.96},${y - h + 5} L${x + w * 0.99},${y - h * 0.4} L${x + w * 1.01},${y - 4}` : `M${x + w * 0.06},${y - h + 6} L${x + w * 0.1},${y - h * 0.5} L${x + 1},${y - 4}`, "#f8b070", 2);
    // Círculo lejano, con sus dinteles
    for (const [x, h] of [[96, 26], [112, 28], [180, 28], [197, 26]]) s += stone(x, 151, 8, h, `url(#${u}n)`, x < 150 ? 1 : -1);
    s += path("M93,125 L122,121 L123,127 L93,130Z M177,121 L207,124 L208,130 L177,127Z", "#5a4a5a");
    // Sombras largas hacia quien mira
    for (const [a, b, c, d] of [[28, 46, -34, 2], [66, 84, 22, 58], [220, 238, 250, 286], [258, 274, 312, 340]]) s += poly([[a, 164], [b, 164], [d, 200], [c, 200]], "#0e0f12", `opacity=".5"`);
    // Trilitos en primer plano
    s += stone(28, 166, 19, 84, `url(#${u}m)`, 1) + stone(65, 168, 20, 85, `url(#${u}m)`, 1) + path("M20,84 L22,66 Q56,60 92,66 L94,83 Q56,87 20,84Z", `url(#${u}m)`) + st("M23,67 Q56,61 91,67", "#d98a5c", 2);
    s += stone(218, 168, 20, 88, `url(#${u}m)`, -1) + stone(257, 166, 19, 86, `url(#${u}m)`, -1) + path("M208,83 L210,62 Q246,58 284,64 L285,81 Q246,86 208,83Z", `url(#${u}m)`) + st("M211,63 Q246,59 283,65", "#d98a5c", 2);
    s += path("M116,176 C118,166 134,163 146,168 C156,170 160,176 158,180 H116Z", `url(#${u}m)`) + st("M119,170 C126,164 138,165 148,169", "#f8b070", 1.8);
    for (let i = 0; i < 80; i++) { const x = R(r, 0, W), y = R(r, 158, 198); s += st(`M${f(x)},${f(y)} l${f(R(r, -2, 2))},${f(-R(r, 3, 7))}`, P(r, ["#a88a4c", "#4a4a30", "#d8a860"]), 1, `opacity=".7"`); }
    return s + st("M118,40 q4,-4 7,0 q4,-4 7,0 M136,52 q3,-3 5,0 q3,-3 5,0 M170,34 q3,-3 5,0 q3,-3 5,0", "#2a2438", 1.4) + grain(u, 0.18);
  },
  ziggurat(r, u) {
    let s = `<defs>${lin(u + "s", ["#6fa8c0", "#d6dcc0", "#f6dca4"])}${shade(u + "b", ["#e0a868", "#c4824a"], 0, 1)}</defs>${rect(0, 0, W, 150, `url(#${u}s)`)}` + circ(246, 34, 13, "#fff3c4") + path("M0,132 C50,124 100,134 150,130 S260,124 300,132 V160 H0Z", "#d9b878");
    // Tres cuerpos de adobe en talud, con contrafuertes, y templo azul arriba
    const tier = (y, h, w, w2) => { let o = poly([[150 - w / 2, y], [150 - w2 / 2, y - h], [150 + w2 / 2, y - h], [150 + w / 2, y]], `url(#${u}b)`); const n = Math.round(w / 13); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n - 0.5; o += poly([[150 + t * w - 2.4, y], [150 + t * w2 - 2.2, y - h + 3], [150 + t * w2 + 2.2, y - h + 3], [150 + t * w + 2.4, y]], "#a4602f", `opacity=".6"`); } return o + poly([[150 + w * 0.32, y], [150 + w2 * 0.32, y - h], [150 + w2 / 2, y - h], [150 + w / 2, y]], "#6a3818", `opacity=".35"`) + rect(150 - w2 / 2 - 1, y - h - 2, w2 + 2, 4, "#f2c98a"); };
    s += tier(156, 38, 236, 216) + tier(118, 30, 166, 150) + tier(88, 24, 106, 94);
    s += rect(126, 42, 48, 22, "#2456a0") + rect(126, 42, 48, 3, "#e8b84a") + rect(160, 45, 14, 19, "#143a74") + path("M144,64 V54 A6,6 0 0 1 156,54 V64Z", "#0e1f40");
    for (let i = 0; i < 6; i++) s += rect(126 + i * 8.6, 37, 5, 6, "#2456a0");
    // Escalinata central y dos rampas laterales
    s += poly([[136, 156], [143, 64], [157, 64], [164, 156]], "#f0cd94") + poly([[52, 156], [128, 116], [138, 116], [70, 156]], "#ecc588") + poly([[248, 156], [172, 116], [162, 116], [230, 156]], "#b57f4a");
    for (let i = 0; i < 24; i++) { const y = 154 - i * 3.8, w = 13.4 - i * 0.29; s += st(`M${f(150 - w)},${f(y)} H${f(150 + w)}`, "#9a6434", 1); }
    for (let i = 0; i < 9; i++) { const t = i / 9; s += st(`M${f(56 + t * 74)},${f(154 - t * 38)} h${f(14 - t * 6)} M${f(244 - t * 74)},${f(154 - t * 38)} h${f(-14 + t * 6)}`, "#8a5428", 0.9); }
    const palm = (x, y, k) => G(`translate(${x},${y}) scale(${k})`, st("M0,0 C-2,-14 1,-26 0,-38", "#6a4524", 3.4) + [-160, -130, -95, -60, -25, 10, 190].map((a) => { const q = (a * Math.PI) / 180, X = Math.cos(q) * 19, Y = Math.sin(q) * 13; return st(`M0,-38 Q${f(X * 0.6)},${f(-42 + Y)} ${f(X)},${f(-34 + Y * 0.7)}`, "#3f7038", 3.6); }).join("") + circ(-2, -35, 1.8, "#c4602c") + circ(2, -34, 1.8, "#c4602c"));
    s += palm(20, 160, 1.05) + palm(40, 160, 0.75) + palm(282, 160, 1.1) + palm(262, 160, 0.72);
    // Friso de ladrillo vidriado: rosetas y leones que avanzan
    s += rect(0, 158, W, 42, "#1c4a94");
    for (let y = 0; y < 5; y++) for (let x = 0; x < 20; x++) s += rect(x * 16 - (y % 2) * 8, 162 + y * 7, 15, 6, P(r, ["#2258a8", "#1b4688", "#2a66b4"]));
    s += rect(0, 158, W, 3, "#e8b84a") + rect(0, 196, W, 4, "#e8b84a");
    const lion = (x, k) => G(`translate(${x},181) scale(${k},1)`, path("M-22,-6 C-14,-11 2,-10 9,-9 C12,-14 20,-15 24,-11 L31,-8 L30,-4 L24,-2 C22,2 18,3 15,3 L18,12 H13 L9,3 C2,4 -6,4 -12,3 L-10,12 H-15 L-18,4 L-22,12 H-26 L-23,2 C-25,-1 -24,-4 -22,-6Z", "#f0dca8") + path("M8,-10 C12,-16 21,-15 23,-10 C22,-3 18,3 13,3 C8,0 6,-5 8,-10Z", "#d9902e") + st("M-22,-5 C-30,-5 -31,4 -28,7", "#f0dca8", 2.4) + circ(26, -8.4, 1, "#1c2f5a"));
    s += lion(62, 1) + lion(238, -1);
    for (const x of [14, 110, 150, 190, 286]) s += [0, 45, 90, 135, 180, 225, 270, 315].map((a) => el(x, 172, 2.4, 4.4, "#fbf3dc", `transform="rotate(${a} ${x} 179)"`)).join("") + circ(x, 179, 3.2, "#e8b84a");
    return s + grain(u, 0.14);
  },
  meander(r, u) {
    const k = "#2a1810", c = "#dcae78";
    let s = `<defs>${shade(u + "v", ["#5a341a88", "#ffe6bc33", "#ffe6bc22", "#4a281499"], 1, 0)}</defs>` + bg(c);
    const line = (...ys) => ys.map((y) => rect(0, y, W, 1.8, k)).join("");
    // Meandro doble, continuo
    s += line(3, 7, 40, 44);
    let d = "M-6,35"; for (let x = -6; x < 300; x += 26) d += ` H${x + 2} V13 H${x + 22} V29 H${x + 11} V21 H${x + 16} M${x + 22},29 V35 H${x + 28}`;
    s += path(d.replace(/ M(\d+),29 V35/g, " M$1,29 V35"), "none", `stroke="${k}" stroke-width="3.4" stroke-linejoin="miter"`);
    // Zigzag y rombos
    d = "M-6,60"; for (let i = 0; i < 27; i++) d += ` L${i * 12},${i % 2 ? 60 : 49}`;
    s += path(d, "none", `stroke="${k}" stroke-width="2.6"`) + line(63, 67);
    // Franja central: cortejo de caballos y figuras de torso triangular
    const horse = (x) => G(`translate(${x},104)`, path("M-18,-10 C-8,-5 4,-6 10,-11 L14,-26 L22,-30 L29,-22 L26,-20 L20,-22 L18,-6 L16,20 H13 L11,0 C4,-2 -6,-2 -13,0 L-14,20 H-17 L-19,2 L-23,20 H-26 L-22,-6Z M10,0 L7,20 H4 L6,-2Z", k) + st("M-19,-9 C-27,-8 -28,4 -27,14", k, 2) + st("M14,-26 l-3,2 M13.4,-22 l-3,2 M12.4,-18 l-3,2", k, 1.6) + circ(22, -25.6, 1, c));
    const man = (x) => G(`translate(${x},104)`, poly([[-9, -18], [9, -18], [0, -1]], k) + st("M-9,-18 L-13,-28 L-3,-31 M9,-18 L13,-28 L3,-31", k, 2) + circ(0, -24, 3.6, k) + path("M-1,-3 C-7,4 -4,10 -5,20 H-1 L0,6 L3,20 H7 C5,10 6,4 2,-3Z", k));
    for (let i = 0; i < 4; i++) s += horse(34 + i * 78) + man(74 + i * 78);
    for (let i = 0; i < 12; i++) s += st(`M${8 + i * 26},76 l3,4 l3,-4 l3,4`, k, 1.4);
    s += line(128, 132);
    // Círculos concéntricos con cruz, unidos por tangentes
    for (let i = 0; i < 9; i++) { const x = 6 + i * 36; s += circ(x, 150, 13, "none", `stroke="${k}" stroke-width="2"`) + circ(x, 150, 8.6, "none", `stroke="${k}" stroke-width="1.8"`) + circ(x, 150, 4, k) + st(`M${x + 7},${161} L${x + 29},${139}`, k, 1.8); }
    s += line(168, 172);
    for (let i = 0; i < 26; i++) s += poly([[i * 12 - 4, 194], [i * 12 + 2, 176], [i * 12 + 8, 194]], k);
    return s + rect(0, 195, W, 5, k) + rect(0, 0, W, H, `url(#${u}v)`) + grain(u, 0.2);
  },
  frieze(r, u) {
    let s = `<defs>${shade(u + "b", ["#c9bfa8", "#a99c82"], 0, 1)}${shade(u + "h", ["#fffaf0", "#e6dcc6", "#b5a78c"], 0.3, 1)}${shade(u + "g", ["#d9cfb8", "#a89a7e"], 0.3, 1)}${blur(u + "b2", 1.6)}</defs>` + rect(0, 0, W, H, "#cfc4ac") + rect(0, 26, W, 148, `url(#${u}b)`);
    // Molduras con restos de policromía
    s += rect(0, 0, W, 20, "#3f6f9a") + rect(0, 20, W, 5, "#f0e8d4") + rect(0, 25, W, 2, "#8a7c60") + rect(0, 174, W, 5, "#f6efdc") + rect(0, 179, W, 21, "#a8482f");
    for (let i = 0; i < 16; i++) { const x = 4 + i * 20; s += path(`M${x},18 C${x - 8},14 ${x - 7},4 ${x},2 C${x + 7},4 ${x + 8},14 ${x},18Z`, i % 2 ? "#e2b04a" : "#f0e8d4") + st(`M${x},16 V6`, "#a8482f", 1.4); }
    let d = "M-4,194"; for (let x = -4; x < 300; x += 18) d += ` V184 H${x + 13} V191 H${x + 6} V188 M${x + 13},194 H${x} M${x + 18},194`;
    s += path(d, "none", `stroke="#e8c884" stroke-width="1.8"`);
    const horse = (fill) => path("M-40,2 C-38,-10 -28,-15 -16,-13 C-2,-11 8,-14 14,-20 C16,-32 24,-44 34,-48 L36,-54 L40,-48 C48,-44 54,-34 58,-28 C58,-23 53,-21 49,-23 L42,-28 C38,-26 36,-20 36,-12 C36,-4 32,4 28,8 L42,16 L38,34 L44,37 L36,38 L33,20 L20,12 C6,16 -8,14 -16,10 L-20,24 L-12,42 L-6,46 L-15,46 L-27,26 L-28,14 L-38,26 L-46,42 L-41,47 L-51,46 L-48,38 L-42,20 C-42,12 -42,8 -40,2Z M18,10 L10,26 L16,42 L22,46 L13,46 L3,26 L6,10Z", fill);
    const rider = (fill, dk) => path("M-10,-14 C-9,-26 -8,-36 -4,-42 L8,-41 C11,-32 9,-22 8,-14Z", fill) + path("M-6,-15 C4,-20 14,-14 18,-4 L20,14 L27,19 L16,19 L11,0 C4,-4 -4,-4 -8,-8Z", fill) + path("M-4,-41 C-14,-34 -22,-22 -36,-20 C-26,-14 -14,-14 -7,-20Z", dk) + st("M6,-38 C14,-30 18,-28 27,-32", fill, 5) + rect(-1, -48, 6, 8, fill) + path("M-5,-53 C-5,-61 7,-62 9,-55 L11,-51 L8,-50 L8,-46 C4,-43 -2,-45 -4,-48Z", fill);
    // Cada jinete: sombra proyectada, bulto y líneas de talla
    for (const [x, y, k] of [[36, 118, 0.94], [124, 116, 1], [216, 118, 0.96], [302, 116, 0.98]]) {
      s += `<g filter="url(#${u}b2)" opacity=".6">${G(`translate(${x + 4},${y + 5}) scale(${k})`, horse("#5f5239") + rider("#5f5239", "#5f5239"))}</g>`;
      s += G(`translate(${x},${y}) scale(${k})`, horse(`url(#${u}h)`) + st("M34,-46 C26,-40 20,-30 17,-20 M30,-46 l-4,2 M26,-41 l-4,2 M22,-35 l-4,2 M19,-29 l-4,2", "#9c8d70", 1.7) + st("M20,-14 C28,-10 30,0 26,8 M-34,-4 C-26,-8 -20,0 -20,10 M-6,12 C0,10 8,10 14,8", "#9c8d70", 1.5) + circ(43, -40, 1.6, "#7a6c50") + st("M54,-27 L49,-28 M46,-32 C38,-34 32,-34 28,-32", "#7a6c50", 1.3) + st("M-40,0 C-52,2 -54,14 -50,24", `url(#${u}h)`, 5) + rider(`url(#${u}h)`, `url(#${u}g)`) + st("M-3,-38 C-6,-30 -6,-22 -7,-16 M2,-38 C1,-30 2,-22 1,-17 M-8,-32 C-14,-26 -22,-20 -30,-19 M-1,-12 C6,-14 12,-8 14,2", "#9c8d70", 1.4) + st("M-4,-54 C0,-58 6,-57 8,-54", "#9c8d70", 1.4) + circ(6.6, -53, 0.9, "#7a6c50"));
    }
    return s + rect(0, 164, W, 10, "#ddd2ba") + rect(0, 164, W, 1.6, "#fffaf0") + grain(u, 0.2);
  },
  catacomb(r, u) {
    const red = "#a83a22", gr = "#5f7a4a";
    let s = `<defs>${rad(u + "a", ["#4a3a2c", "#2a1f18", "#120c08"], 0.5, 0.5, 0.75)}${rad(u + "p", ["#f6e9cc", "#e4d0a6", "#b8986a"], 0.5, 0.45, 0.7)}${rad(u + "l", ["#ffe09a", "#ffb04a88", "#ffb04a00"], 0.5, 0.5, 0.5)}${blur(u + "b", 5)}</defs>${rect(0, 0, W, H, `url(#${u}a)`)}`;
    for (let i = 0; i < 60; i++) { const x = r() < 0.5 ? R(r, -10, 62) : R(r, 238, 310); s += poly([[x, 0], [x + 14, 3], [x + 11, 13], [x - 3, 10]].map(([a, b]) => [a, b + i * 3.4 - 6]), P(r, ["#3f3024", "#5a4634", "#2f241c"]), `opacity=".7"`); }
    // Luneto enlucido con doble filete rojo
    s += path("M62,206 V100 C62,-24 238,-24 238,100 V206Z", `url(#${u}p)`, `stroke="#6a4a30" stroke-width="5"`) + path("M71,206 V101 C71,-10 229,-10 229,101 V206", "none", `stroke="${red}" stroke-width="3"`) + path("M78,206 V102 C78,2 222,2 222,102 V206", "none", `stroke="${gr}" stroke-width="1.4"`);
    // Vid con racimos
    for (const k of [1, -1]) s += G(k > 0 ? "" : "translate(300,0) scale(-1,1)", st("M86,190 C78,160 98,146 88,122 C80,100 98,86 104,66 C110,50 124,42 140,36", gr, 2) + [[84, 166], [94, 142], [84, 116], [94, 90], [108, 60], [126, 42]].map(([x, y], i) => path(`M${x},${y} c-7,-2 -9,-8 -6,-12 c4,1 5,2 6,4 c2,-3 5,-4 8,-3 c1,6 -2,10 -8,11Z`, i % 2 ? "#7f9a5c" : gr)).join("") + [[100, 160], [100, 108], [120, 56]].map(([x, y]) => [[0, 0], [4, 0], [2, 3.6], [-2, 3.6], [6, 3.6], [0, 7], [4, 7], [2, 10.4]].map(([a, b]) => circ(x + a - 2, y + b, 2.3, "#6a2f52")).join("")).join(""));
    // Crismón en corona, con alfa y omega
    s += circ(150, 88, 35, "#f8edd2", `stroke="${gr}" stroke-width="5"`);
    for (let i = 0; i < 26; i++) { const a = (i / 26) * 6.283; s += el(150 + Math.cos(a) * 35, 88 + Math.sin(a) * 35, 5, 2.3, i % 2 ? "#7f9a5c" : "#4a6438", `transform="rotate(${f((a * 180) / Math.PI + 60)} ${f(150 + Math.cos(a) * 35)} ${f(88 + Math.sin(a) * 35)})"`); }
    s += st("M150,62 V115 M150,64 C168,60 170,84 150,84 M134,76 L166,108 M166,76 L134,108", red, 5) + st("M124,96 L128.6,84 L133,96 M126,92 h5.4", red, 1.8) + st("M168,96 h3.4 C165,90 168,84 172,84 C176,84 179,90 173.6,96 h3.4", red, 1.8);
    // Pez, dos panes y paloma con rama de olivo
    s += path("M92,160 C100,149 120,148 132,158 L143,150 C141,157 141,163 143,170 L132,162 C120,172 100,171 92,160Z", "#4a7a86", `stroke="#24434c" stroke-width="1.6"`) + circ(100, 158, 1.8, "#24434c") + st("M106,152 C109,157 109,163 106,168 M113,154 q3,3 0,6 M119,153 q3,3 0,6 M113,161 q3,3 0,5 M125,156 q3,3 0,5 M110,150 C114,146 120,147 122,151", "#24434c", 1.3);
    s += el(116, 186, 9, 5, "#c98a48", `stroke="#7a4a24" stroke-width="1.2"`) + st("M111,185 h10 M116,182 v8", "#7a4a24", 1.1) + el(138, 187, 9, 5, "#c98a48", `stroke="#7a4a24" stroke-width="1.2"`) + st("M133,186 h10 M138,183 v8", "#7a4a24", 1.1);
    s += path("M180,146 C182,138 192,137 195,144 C202,148 212,147 220,154 L232,152 L222,161 C214,170 196,170 190,158 C188,153 185,150 183,149 L176,149Z", "#fffaf0", `stroke="#6a5a48" stroke-width="1.5"`) + path("M198,152 C202,140 212,132 222,132 C222,142 216,154 206,160 C201,160 198,157 198,152Z", "#e4dccb", `stroke="#6a5a48" stroke-width="1.4"`) + st("M204,155 L216,138 M208,157 L219,142", "#6a5a48", 1) + circ(187, 144, 1.3, "#2a1f18") + st("M200,168 v6 M206,168 v6", red, 1.4) + st("M177,149 C172,152 168,158 169,164", gr, 1.6) + [[173, 153], [169, 157], [172, 160], [167, 163]].map(([x, y]) => el(x, y, 3, 1.4, gr, `transform="rotate(-40 ${x} ${y})"`)).join("");
    // Lucernas
    for (const x of [30, 270]) s += circ(x, 128, 34, `url(#${u}l)`) + path(`M${x - 11},138 C${x - 9},147 ${x + 9},147 ${x + 11},138Z`, "#a8582c") + path(`M${x},138 C${x - 5},132 ${x - 1},128 ${x},121 C${x + 3},128 ${x + 5},132 ${x},138Z`, "#fff0b0") + rect(x - 16, 146, 32, 5, "#5a4634");
    return s + grain(u, 0.24);
  },
  islamic(r, u) {
    const wh = "#f6efdc", gold = "#d9a441", navy = "#123a70", teal = "#1f8a86", sky = "#3f86b8";
    let s = bg(navy);
    const pt = (x, y, q, a) => [x + Math.cos(a) * q, y + Math.sin(a) * q], P8 = Math.PI / 8;
    const star = (x, y, q, fill, extra = "", rot = 0, n = 0.7654) => poly(Array.from({ length: 16 }, (_, i) => pt(x, y, i % 2 ? q * n : q, i * P8 + rot)), fill, extra);
    // Cruces entre estrellas: lóbulos de color y flor central
    for (let j = -1; j < 5; j++) for (let i = -1; i < 7; i++) {
      const x = i * 50 + 25, y = j * 50 + 25, c = (i + j) % 2 ? teal : sky;
      s += star(x, y, 15, c, `stroke="${wh}" stroke-width="1.2"`, P8 * 2, 0.55) + star(x, y, 8, wh, "", 0, 0.5) + circ(x, y, 2.2, gold);
      for (let k = 0; k < 4; k++) { const [a, b] = pt(x, y, 18.5, k * Math.PI / 2 + Math.PI / 4); s += circ(a, b, 1.7, gold); }
    }
    for (let j = -1; j < 6; j++) for (let i = -1; i < 8; i++) {
      const x = i * 50, y = j * 50, odd = (i + j) % 2;
      s += star(x, y, 25, gold) + star(x, y, 23, wh) + star(x, y, 18.6, odd ? teal : navy);
      // Lazo de dos cuadrados entrecruzados
      for (const a of [0, Math.PI / 4]) s += poly([0, 1, 2, 3].map((k) => pt(x, y, 15.6, a + (k * Math.PI) / 2)), "none", `stroke="${gold}" stroke-width="1.7"`);
      for (let k = 0; k < 8; k++) { const [a, b] = pt(x, y, 7.4, k * 2 * P8 + P8); s += el(a, b, 3.6, 1.7, wh, `transform="rotate(${k * 45 + 22.5} ${f(a)} ${f(b)})"`); }
      s += circ(x, y, 3, odd ? "#c8452e" : gold);
    }
    return s;
  },
  gothic(r, u) {
    const lead = "#0c0c16", glass = ["#c21f38", "#1f49b8", "#e8a824", "#1f8a5c", "#6a2f9a", "#2f8ad0"], stone = "#3f4058", hi = "#6a6a86";
    let s = `<defs>${lin(u + "w", ["#1b1c2e", "#2c2c42", "#14141f"])}${blur(u + "b", 7)}${rad(u + "h", ["#ffffff66", "#ffffff00"], 0.5, 0.5, 0.5)}</defs>${rect(0, 0, W, H, `url(#${u}w)`)}`;
    for (let y = 0; y < 14; y++) for (let x = -1; x < 13; x++) s += rect(x * 26 + (y % 2) * 13, y * 15, 25, 14, P(r, ["#26273a", "#2c2d42", "#222334"]));
    // Haces fasciculados que suben a la bóveda
    for (const x of [64, 236]) s += [-6, -2, 2, 6].map((q, i) => st(`M${x + q},200 V46 C${x + q},20 ${x + q + (x < 150 ? 30 : -30)},4 ${x + q + (x < 150 ? 66 : -66)},-8`, i % 2 ? hi : stone, 3.6)).join("") + rect(x - 10, 60, 20, 5, hi);
    // Rosetón: pétalos, anillo de rosas menores y tracería
    const cx = 150, cy = 90, at = (q, a) => [cx + Math.cos(a) * q, cy + Math.sin(a) * q];
    s += circ(cx, cy, 63, stone) + circ(cx, cy, 63, "none", `stroke="${hi}" stroke-width="3"`) + circ(cx, cy, 57, lead);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2, d = (a * 180) / Math.PI;
      s += G(`translate(${cx},${cy}) rotate(${f(d)})`, path("M15,0 C22,-10 34,-10 37,0 C34,10 22,10 15,0Z", glass[i % 5]) + path("M20,0 C24,-5 30,-5 33,0 C30,5 24,5 20,0Z", glass[(i + 2) % 6]) + circ(26.5, 0, 1.7, "#fff4c4"));
      const [x, y] = at(46, a + Math.PI / 12); s += circ(x, y, 9.4, glass[(i + 1) % 6]);
      for (let k = 0; k < 4; k++) s += circ(x + Math.cos(a + k * 1.57) * 4, y + Math.sin(a + k * 1.57) * 4, 2.7, glass[(i + 3 + (k % 2)) % 6]);
      s += circ(x, y, 1.6, "#fff4c4") + circ(x, y, 9.4, "none", `stroke="${hi}" stroke-width="1.7"`);
      const [p, q] = at(51.6, a); s += circ(p, q, 3.6, glass[(i + 4) % 6]);
    }
    s += circ(cx, cy, 37.6, "none", `stroke="${hi}" stroke-width="1.8"`) + circ(cx, cy, 14, "#e8a824", `stroke="${hi}" stroke-width="2"`) + [0, 1, 2, 3, 4, 5].map((k) => { const [x, y] = at(7.4, k * 1.047); return circ(x, y, 3.6, k % 2 ? "#c21f38" : "#1f49b8"); }).join("") + circ(cx, cy, 3.4, "#fff4c4") + circ(cx, cy, 60, `url(#${u}h)`);
    // Lancetas con medallones
    for (const x0 of [12, 38, 246, 272]) {
      const o = `M${x0 - 2},182 V58 C${x0 - 2},44 ${x0 + 4},34 ${x0 + 8},26 C${x0 + 12},34 ${x0 + 18},44 ${x0 + 18},58 V182Z`;
      s += path(o, lead, `stroke="${hi}" stroke-width="3"`) + `<clipPath id="${u}l${x0}"><path d="${o}"/></clipPath><g clip-path="url(#${u}l${x0})">`;
      for (let j = 0; j < 27; j++) for (let i = 0; i < 3; i++) s += rect(x0 - 1 + i * 6.2, 26 + j * 6, 5.4, 5.2, P(r, i === 1 ? ["#1f49b8", "#2f8ad0", "#16358a"] : ["#c21f38", "#1f49b8", "#6a2f9a", "#1f8a5c"]));
      for (let j = 0; j < 4; j++) { const y = 66 + j * 30; s += poly([[x0 + 8, y - 12], [x0 + 17, y], [x0 + 8, y + 12], [x0 - 1, y]], "#e8a824", `stroke="${lead}" stroke-width="1.4"`) + circ(x0 + 8, y - 3.4, 2.4, "#f6d6b0") + path(`M${x0 + 4},${y + 7} C${x0 + 4},${y - 2} ${x0 + 12},${y - 2} ${x0 + 12},${y + 7}Z`, glass[j % 2 ? 0 : 3]); }
      s += "</g>";
    }
    // La luz teñida cae sobre el suelo
    s += rect(0, 184, W, 16, "#1a1a28") + `<g filter="url(#${u}b)" opacity=".75">` + [[110, "#c21f38"], [138, "#e8a824"], [164, "#2f6ad8"], [190, "#1f8a5c"], [24, "#6a2f9a"], [270, "#c21f38"]].map(([x, c]) => el(x, 190, 19, 7, c)).join("") + poly([[112, 130], [188, 130], [214, 200], [86, 200]], "#8a8ad0", `opacity=".22"`) + "</g>";
    return s;
  },
  perspective(r, u) {
    // Todo se proyecta desde un único punto de fuga: p(x, y, z) → [150 + x/z, 92 + y/z]
    const p = (x, y, z) => [150 + x / z, 92 + y / z];
    let s = `<defs>${lin(u + "s", ["#4f8ab4", "#a9cbd2", "#f4e6c4"])}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}` + el(120, 30, 34, 4, "#fbf6e6", `opacity=".8"`) + el(186, 44, 28, 3, "#fbf6e6", `opacity=".8"`) + path("M60,92 L104,80 L130,86 L160,78 L196,84 L240,92Z", "#7f9a8a");
    const zs = [0.9, 1.15, 1.5, 2, 2.7, 3.7, 5.2, 7.4];
    for (let j = 0; j < zs.length - 1; j++) for (let i = -5; i < 5; i++) s += poly([p(i * 27, 108, zs[j]), p(i * 27 + 27, 108, zs[j]), p(i * 27 + 27, 108, zs[j + 1]), p(i * 27, 108, zs[j + 1])], (i + j) % 2 ? "#e8d2a8" : "#b5623c");
    s += poly([[132, 106.6], [168, 106.6], [170, 98], [130, 98]], "#d9c39a");
    // Pórticos a ambos lados: el derecho, en sombra
    const side = (k, wall, dark, trim) => {
      const X = 135 * k, zz = [0.8, 1.15, 1.6, 2.2, 3, 4.1, 5.6];
      let o = poly([p(X, -118, 0.8), p(X, -118, 5.6), p(X, 108, 5.6), p(X, 108, 0.8)], wall);
      for (let i = 0; i < zz.length - 1; i++) {
        const a = zz[i] + (zz[i + 1] - zz[i]) * 0.12, b = zz[i + 1] - (zz[i + 1] - zz[i]) * 0.06, pts = [p(X, 108, a)];
        for (let t = 0; t <= 12; t++) { const q = Math.PI * (t / 12); pts.push(p(X, 20 - Math.sin(q) * 44, (a + b) / 2 - (Math.cos(q) * (b - a)) / 2)); }
        pts.push(p(X, 108, b));
        o += poly(pts, dark) + poly([p(X, -58, a + (b - a) * 0.3), p(X, -58, b - (b - a) * 0.3), p(X, -92, b - (b - a) * 0.3), p(X, -92, a + (b - a) * 0.3)], dark);
      }
      for (const [y0, y1] of [[-34, -42], [-108, -124]]) o += poly([p(X, y0, 0.8), p(X, y0, 5.6), p(X, y1, 5.6), p(X, y1, 0.8)], trim);
      return o;
    };
    s += side(-1, "#ecd9b4", "#6a4f44", "#fbf0d8") + side(1, "#b99a78", "#4a3634", "#d9c09a");
    // Templete circular en el eje
    s += el(150, 105, 21, 3, "#c4a878") + rect(131, 101, 38, 4, "#e8d4aa") + rect(134, 78, 32, 23, "#d2b98c") + rect(152, 78, 14, 23, "#a88a62");
    for (let i = 0; i < 6; i++) s += rect(132.6 + i * 6.5, 77, 2.6, 24, "#fbf2dc");
    s += path("M147,101 V90 A3,3 0 0 1 153,90 V101Z", "#4a3634") + rect(130, 74, 40, 4, "#fbf2dc") + path("M135,74 C135,56 165,56 165,74Z", "#5a86a0") + path("M151,60 C162,61 165,68 165,74 H153Z", "#3a5f7a") + rect(148, 54, 4, 6, "#fbf2dc") + circ(150, 52.6, 1.7, "#e0b040");
    // Paseantes, menguando con la distancia
    const who = (x, z, c, d) => { const [a, b] = p(x, 108, z), k = 1.15 / z; return G(`translate(${f(a)},${f(b)}) scale(${f(k)})`, el(7, 0, 12, 2.4, "#4a2a1a", `opacity=".4"`) + path("M-7,0 L-5,-28 C-4,-33 5,-33 6,-28 L8,0Z", c) + path("M1,-32 C5,-32 6,-30 6,-28 L8,0 H2Z", d) + circ(0.4, -37, 4.4, "#e8bf94") + path("M-5,-38 C-5,-45 6,-45 6,-38Z", d)); };
    s += who(26, 3.4, "#3f6a9a", "#22406a") + who(-38, 2.5, "#e0a83a", "#8a5a1a") + who(-60, 1.55, "#a8342a", "#6a1a18") + who(-38, 1.5, "#f0e4cc", "#3f5a3a") + who(76, 1.35, "#3f7a5a", "#1f4434");
    return s + grain(u, 0.1);
  },
  neoclassic(r, u) {
    let s = `<defs>${lin(u + "s", ["#3a4a62", "#8a93a0", "#e6cfa8"])}${shade(u + "c", ["#fffaf0", "#eadfca", "#a89a84"], 1, 0)}${shade(u + "i", ["#6a5a4c", "#2f2824"], 0, 1)}${blur(u + "b", 6)}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}<g filter="url(#${u}b)">${el(50, 40, 60, 12, "#5a6880")}${el(256, 30, 56, 11, "#4a5a72")}${el(40, 84, 50, 9, "#f0d8b0")}${el(270, 90, 50, 9, "#f6e0b8")}</g>`;
    s += path("M0,146 C30,128 60,136 90,132 V170 H0Z M300,140 C270,126 240,136 210,132 V170 H300Z", "#5f6a56");
    for (const [x, y, k] of [[20, 156, 1.1], [34, 158, 0.8], [282, 156, 1.1], [268, 158, 0.8]]) s += path(`M${x},${y} C${x - 8 * k},${y - 14 * k} ${x - 4 * k},${y - 42 * k} ${x},${y - 54 * k} C${x + 4 * k},${y - 42 * k} ${x + 8 * k},${y - 14 * k} ${x},${y}Z`, "#2f4434");
    // Frontón con relieve
    s += poly([[42, 56], [150, 14], [258, 56]], "#f6eedd") + poly([[62, 52], [150, 19], [238, 52]], "#c9bba2") + st("M42,56 L150,14 L258,56", "#fffaf0", 3) + st("M150,14 L258,56", "#a89a84", 1.4);
    const fig = (x, y, h, lean) => path(`M${x - 4},${y} C${x - 5},${y - h * 0.5} ${x - 3 + lean},${y - h * 0.75} ${x + lean},${y - h * 0.78} C${x + 4 + lean},${y - h * 0.75} ${x + 5},${y - h * 0.5} ${x + 5},${y}Z`, "#fbf4e4") + circ(x + lean, y - h * 0.9, h * 0.13, "#fbf4e4");
    s += fig(150, 52, 28, 0) + fig(134, 52, 22, 2) + fig(166, 52, 22, -2) + fig(119, 52, 17, 3) + fig(181, 52, 17, -3) + path("M90,52 C94,45 102,43 110,47 L112,52Z M210,52 C206,45 198,43 190,47 L188,52Z", "#fbf4e4") + st("M150,30 L158,26 M144,38 L138,36", "#fbf4e4", 2.4);
    // Entablamento: triglifos y dentículos
    s += rect(46, 56, 208, 5, "#fffaf0") + rect(50, 61, 200, 10, "#e2d6be") + rect(50, 71, 200, 4, "#f6eedd");
    for (let i = 0; i < 19; i++) s += rect(54 + i * 10.6, 62, 4.4, 8, "#a3957c") + rect(55.8 + i * 10.6, 62, 0.9, 8, "#efe5d0");
    s += rect(56, 75, 188, 76, `url(#${u}i)`) + rect(136, 92, 28, 59, "#1a1614") + rect(134, 90, 32, 3, "#a3957c");
    // Columnas acanaladas
    for (let i = 0; i < 6; i++) { const x = 56 + i * 34.4; s += path(`M${x + 1},151 L${x + 2.4},82 H${x + 13.6} L${x + 15},151Z`, `url(#${u}c)`) + [4.6, 7.6, 10.6].map((q) => st(`M${x + q},84 V150`, "#a3957c", 0.9)).join("") + rect(x - 1, 75, 18, 3.4, "#fffaf0") + path(`M${x},78.4 H${x + 16} L${x + 13.6},83 H${x + 2.4}Z`, "#ddd0b8"); }
    s += rect(48, 151, 204, 5, "#fffaf0") + rect(42, 156, 216, 5, "#e2d6be") + rect(36, 161, 228, 5, "#c9bba2") + rect(0, 166, W, 34, "#a08a6c");
    for (let i = -8; i <= 8; i++) s += st(`M${150 + i * 18},166 L${150 + i * 34},200`, "#7a664c", 0.9);
    s += st("M0,176 H300 M0,188 H300", "#7a664c", 0.9);
    // Tres hombres juran, brazo en alto; otra persona ofrece las espadas
    const oath = (x, c, d) => G(`translate(${x},194)`, el(3, 0, 13, 2.2, "#3f3020", `opacity=".5"`) + st("M-3,-12 L-9,-1 M3,-12 L9,-1", "#c98f64", 3.4) + path("M-6,-30 H6 L8,-11 H-7Z", c) + path("M-6,-30 C-12,-20 -13,-10 -11,-3 L-4,-10 L-2,-28Z", d) + st("M4,-28 L20,-36", "#d9a478", 3.2) + circ(1, -35, 4, "#d9a478") + path("M-4,-35 C-4,-42 6,-42 6,-36 L2,-37Z", "#c89a3a") + st("M-1,-41 C-6,-42 -7,-36 -8,-33", "#a8302a", 2.6));
    s += oath(84, "#a8302a", "#6a1a1a") + oath(100, "#f0e6d0", "#b5a68a") + oath(116, "#33507a", "#1c3050");
    s += G("translate(158,194)", el(0, 0, 13, 2.2, "#3f3020", `opacity=".5"`) + path("M-7,0 L-6,-30 H6 L9,0Z", "#b03228") + path("M0,-30 H6 L9,0 H3Z", "#701a1a") + st("M-4,-27 L-14,-33", "#d9a478", 3.2) + st("M-14,-33 L-12,-46 M-14,-33 L-17,-46 M-14,-33 L-22,-44", "#dfe4e8", 1.5) + circ(0, -35, 4, "#d9a478") + st("M-3,-32 C-2,-29 2,-29 3,-32 M-4,-37 C-2,-40 3,-40 4,-36", "#ece4d6", 2));
    s += G("translate(214,194)", el(0, 0, 18, 2.4, "#3f3020", `opacity=".5"`) + path("M-12,0 C-12,-14 -6,-22 0,-22 C8,-22 12,-10 15,0Z", "#d9c39a") + path("M2,-21 C9,-19 12,-9 15,0 H5Z", "#8a7048") + circ(-5, -23, 3.8, "#e6b890") + path("M-9,-23 C-8,-29 0,-29 0,-23 L-3,-25Z", "#5a3a22") + st("M-1,-16 C-8,-14 -9,-18 -7,-21", "#e6b890", 2.6));
    return s + grain(u, 0.1);
  },
  impressionism(r, u) {
    let s = `<defs>${lin(u + "s", ["#6f8fb0", "#a9a6bc", "#eab49a", "#d8a8a4"])}${blur(u + "b", 3)}</defs>${rect(0, 0, W, H, `url(#${u}s)`)}`;
    const dab = (x, y, w, h, c, a) => st(`M${f(x - w / 2)},${f(y)} q${f(w / 2)},${f(a)} ${f(w)},0`, c, h);
    for (let i = 0; i < 230; i++) { const x = R(r, -8, 306), y = Math.pow(r(), 0.9) * 106, near = Math.hypot(x - 200, y - 92) / 70; s += dab(x, y, R(r, 12, 30), R(r, 2.6, 4.8), near < 0.75 ? P(r, ["#f8b078", "#fbd0a0", "#f49a68"]) : y < 44 ? P(r, ["#6a8cb4", "#8aa4c0", "#a9b4cc", "#e8c0b0"]) : P(r, ["#c8b0bc", "#e8bca8", "#a4acc4", "#f6d4b4"]), R(r, -3, 2)); }
    // Puerto en la bruma: mástiles, grúas y humo
    s += `<g opacity=".62">` + path("M-4,112 V98 H22 V90 H34 V98 H58 V104 H96 V110Z M226,112 V102 H252 V94 H268 V102 H304 V112Z", "#54708e") + st("M14,98 V56 M14,64 L28,76 M40,98 V48 M34,58 H48 M40,50 L56,66 M66,104 V62 M60,72 H74 M84,106 V72 M240,102 V60 M233,70 H248 M262,94 V54 M262,58 L284,72 M282,102 V66", "#46628a", 2.2) + "</g>" + `<g filter="url(#${u}b)">${el(100, 60, 26, 5, "#8a9ab4", `opacity=".7"`)}${el(280, 44, 26, 6, "#8a9ab4", `opacity=".7"`)}${el(150, 108, 170, 4, "#c8b4c0", `opacity=".8"`)}</g>`;
    // Agua a comas de color
    s += rect(0, 110, W, 90, "#6f8cb0");
    for (let i = 0; i < 360; i++) { const t = Math.pow(r(), 0.8), y = 111 + t * 90, x = R(r, -8, 306), g = Math.abs(x - 200) < 16 + t * 16; s += dab(x, y, R(r, 7, 14) * (0.8 + t * 1.3), 1.8 + t * 3, g && r() < 0.55 ? P(r, ["#f8b888", "#f6d0a4", "#e8a084"]) : P(r, ["#4f74a4", "#7f9cc0", "#a4b6cc", "#3f6090", "#8fb0b8", "#c8b8c4"]), R(r, -2, 3)); }
    s += circ(200, 92, 12, "#f4602a") + circ(198, 90, 7, "#fb8a44");
    for (let i = 0; i < 22; i++) { const t = i / 21; s += dab(200 + R(r, -4, 4) * (1 + t * 1.6), 113 + t * 84, R(r, 8, 15) * (1 + t * 0.9), 2.6 + t * 2, P(r, ["#f4602a", "#fb8a44", "#e84c20"]), R(r, -2, 2)); }
    // Barcas a contraluz
    const boat = (x, y, k, c) => G(`translate(${x},${y}) scale(${k})`, path("M-28,-2 C-14,3 14,3 28,-4 C22,8 -18,9 -28,-2Z", c) + st("M-6,0 C-7,-8 -5,-14 -2,-16 M10,0 C9,-6 10,-9 12,-10", c, 5.4) + circ(-1, -20, 3.4, c) + circ(13, -13, 3.2, c) + st("M-4,-11 L-26,10", c, 1.7) + dab(-4, 10, 40, 3, c, 2) + dab(4, 15, 24, 2.4, c, 2));
    return s + `<g opacity=".7">${boat(142, 124, 0.55, "#4a6488")}</g>` + boat(88, 150, 1, "#1c3352");
  },
};
