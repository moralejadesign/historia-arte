import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#000" }}>
        <svg width="180" height="180" viewBox="0 0 32 32">
          <path d="M16 16 25 7V25ZM16 16 7 7V25Z" fill="#f2f2ef" transform="rotate(45 16 16)" />
        </svg>
      </div>
    ),
    size,
  );
}
