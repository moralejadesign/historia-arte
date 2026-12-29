import type { Extra } from "@/lib/extras";

export type SpotProps = { ann: Extra["ann"]; spot: number | null; setSpot: (i: number | null) => void };

/** Puntos numerados sobre la imagen, enlazados con la lista "Qué mirar". */
export function Hotspots({ ann, spot, setSpot }: SpotProps) {
  return (
    <div className="hotspots">
      {ann.map((a, i) => (
        <button
          key={i}
          className={"hs" + (spot === i ? " on" : "")}
          style={{ left: `${a.x}%`, top: `${a.y}%`, animationDelay: `${500 + i * 120}ms` }}
          onPointerEnter={() => setSpot(i)}
          onPointerLeave={() => setSpot(null)}
          onFocus={() => setSpot(i)}
          onBlur={() => setSpot(null)}
          aria-label={`${i + 1}. ${a.title}`}
        >
          {i + 1}
          <span className="hs-tip" data-side={a.x > 50 ? "l" : "r"}>{a.title}</span>
        </button>
      ))}
    </div>
  );
}
