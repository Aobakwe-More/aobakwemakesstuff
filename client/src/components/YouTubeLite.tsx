import { useState } from "react";
import { Play } from "lucide-react";

interface YouTubeLiteProps {
  id: string;
  title: string;
  channel?: string;
  size?: "large" | "small";
}

// Shows the thumbnail first and only loads YouTube's player when clicked,
// so the page doesn't pull in several heavy players on load.
export function YouTubeLite({ id, title, channel, size = "small" }: YouTubeLiteProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="space-y-3">
      <div className="relative aspect-video rounded-xl overflow-hidden shadow-xl bg-black">
        {playing ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button onClick={() => setPlaying(true)} className="group absolute inset-0 w-full h-full" aria-label={`Play ${title}`}>
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            <span className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4db300] text-black flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 ${size === "large" ? "w-16 h-16" : "w-12 h-12"}`}>
              <Play className={`${size === "large" ? "w-7 h-7" : "w-5 h-5"} fill-current ml-0.5`} />
            </span>
          </button>
        )}
      </div>
      <figcaption>
        <p className={`font-medium leading-snug ${size === "large" ? "text-lg md:text-xl" : "text-sm md:text-base"}`}>{title}</p>
        <p className="text-xs text-black/50 mt-1">{channel ? `${channel} on YouTube` : "On YouTube"}</p>
      </figcaption>
    </figure>
  );
}
