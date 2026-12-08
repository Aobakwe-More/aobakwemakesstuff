import { useEffect, useRef, useState } from "react";

interface SectionBarProps {
  sections: { label: string; id: string }[];
  theme?: "dark" | "light";
}

// Sticky row of section buttons under the main menu. Highlights the section in view.
export function SectionBar({ sections, theme = "dark" }: SectionBarProps) {
  const [active, setActive] = useState(sections[0].id);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      let current = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) current = s.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);

  // Keep the active pill visible on narrow screens.
  useEffect(() => {
    const btn = barRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    btn?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  const dark = theme === "dark";

  return (
    <div className={`sticky top-20 z-40 backdrop-blur-md border-b ${dark ? "bg-[#1a1a1a]/90 border-white/5" : "bg-white/90 border-black/5"}`}>
      <div ref={barRef} className="max-w-7xl mx-auto px-6 py-3 flex gap-2 overflow-x-auto no-scrollbar md:justify-center">
        {sections.map((s) => (
          <button
            key={s.id}
            data-id={s.id}
            onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" })}
            className={`shrink-0 px-5 py-2 rounded-full border text-[10px] tracking-widest uppercase font-medium transition-all duration-300 ${
              active === s.id
                ? "bg-[#4db300] border-[#4db300] text-black"
                : dark
                  ? "border-white/15 text-white/70 hover:border-white/50 hover:text-white"
                  : "border-black/15 text-black/70 hover:border-black/50 hover:text-black"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
