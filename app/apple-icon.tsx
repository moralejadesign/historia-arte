import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// El mismo retrato de icon.svg, a 11 px por píxel; el oro del marco llega hasta el borde porque iOS recorta las esquinas.
export default async function AppleIcon() {
  const svg = await readFile(join(process.cwd(), "app/icon.svg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#d9a441" }}>
        <img src={`data:image/svg+xml;base64,${svg}`} width={176} height={176} alt="" />
      </div>
    ),
    size,
  );
}
