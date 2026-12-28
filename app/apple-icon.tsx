import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// El mismo retrato enmarcado de icon.svg; el marco llega hasta el borde porque iOS recorta las esquinas.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#d9a441" }}>
        <svg width="180" height="180" viewBox="0 0 32 32">
          <path d="M6 4h20v24H6z" fill="#5f8f86" />
          <path d="M6 15q5-3 10 0t10-1v14H6z" fill="#3d5f49" />
          <path d="M16 5.500c-5 0-6.500 4-6.500 8.500 0 4-.5 6-1.500 8h16c-1-2-1.500-4-1.500-8 0-4.500-1.500-8.500-6.500-8.500z" fill="#24150f" />
          <path d="M6 28c0-6 4-8 10-8s10 2 10 8z" fill="#3a2118" />
          <path d="M13.500 16h5v4.500q-2.500 3-5 0z" fill="#e0b27c" />
          <ellipse cx="16" cy="13" rx="3.900" ry="5.200" fill="#f3cf9b" />
        </svg>
      </div>
    ),
    size,
  );
}
