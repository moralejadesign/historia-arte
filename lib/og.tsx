import { ImageResponse } from "next/og";
import { artSVG } from "./art";
import { LAYOUT, fmtRange, type Node } from "./timeline";

export const OG_SIZE = { width: 1200, height: 630 };
const svgSrc = (m: Node, v: string) => `data:image/svg+xml;base64,${Buffer.from(artSVG(m, v)).toString("base64")}`;

/** Imagen para redes: composición de la corriente sobre fondo negro, con título y fechas. */
export function movementOG(m: Node, parentName?: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#000", color: "#f2f2ef", padding: 56, gap: 56 }}>
        <div style={{ display: "flex", padding: 14, background: m.parent ? "#161615" : "#f1efe9", alignSelf: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={svgSrc(m, "o")} width={600} height={400} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, paddingTop: 8, paddingBottom: 8 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 20, color: "#2456ff", letterSpacing: 2, textTransform: "uppercase" }}>
              {m.parent ? `↳ ${parentName}` : `Principal ${m.n}`}
            </div>
            <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1, letterSpacing: -2, marginTop: 20 }}>{m.name}</div>
            <div style={{ fontSize: 26, marginTop: 20 }}>{fmtRange(m)}</div>
            <div style={{ fontSize: 22, color: "#8a8a86", marginTop: 6 }}>{m.place}</div>
          </div>
          <div style={{ fontSize: 20, color: "#8a8a86", letterSpacing: 2, textTransform: "uppercase" }}>Historia del Arte</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}

/** Imagen para la portada: título y mosaico de corrientes principales. */
export function homeOG(sample: Node[]) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#000", color: "#f2f2ef", padding: 56 }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 470 }}>
          <div style={{ fontSize: 20, color: "#2456ff", letterSpacing: 2, textTransform: "uppercase" }}>{`40.000 años · ${LAYOUT.nodes.length} corrientes`}</div>
          <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 0.95, letterSpacing: -4, marginTop: 20 }}>Historia del arte</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, flex: 1, alignContent: "center" }}>
          {sample.map((m) => (
            <div key={m.id} style={{ display: "flex", padding: 6, background: "#f1efe9" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={svgSrc(m, "h")} width={180} height={120} alt="" />
            </div>
          ))}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
