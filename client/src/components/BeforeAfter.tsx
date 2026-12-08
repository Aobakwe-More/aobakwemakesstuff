import { useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

interface BeforeAfterProps {
  before: string;
  after: string;
  label: string;
}

// Drag (or tap and slide) to compare the logo the client sent with the redraw.
export function BeforeAfter({ before, after, label }: BeforeAfterProps) {
  const [pos, setPos] = useState(50);

  return (
    <figure className="space-y-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-white select-none">
        <img src={after} alt={`${label}, redrawn`} loading="lazy" className="absolute inset-0 w-full h-full object-contain" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src={before} alt={`${label}, as the client sent it`} loading="lazy" className="absolute inset-0 w-full h-full object-contain" />
        </div>

        <div className="absolute inset-y-0 w-0.5 bg-[#4db300] pointer-events-none" style={{ left: `${pos}%` }}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#4db300] text-black flex items-center justify-center shadow-lg">
            <ChevronsLeftRight className="w-5 h-5" />
          </div>
        </div>

        <span className="absolute top-3 left-3 px-2 py-1 rounded bg-black/70 text-white text-[10px] tracking-widest uppercase pointer-events-none">Before</span>
        <span className="absolute top-3 right-3 px-2 py-1 rounded bg-[#4db300] text-black text-[10px] tracking-widest uppercase pointer-events-none">After</span>

        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Compare the original and redrawn ${label}`}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
      <figcaption className="text-sm text-white/50">{label}</figcaption>
    </figure>
  );
}
