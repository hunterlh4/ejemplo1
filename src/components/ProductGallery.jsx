import { useState, useCallback } from "react";
import { ZoomIn } from "lucide-react";
import { Badge } from "./ui/badge";
import { cn } from "../lib/utils";

const thumbnails = [
  { src: "/images/headset.png", alt: "Headset view 1", filter: "" },
  { src: "/images/headset.png", alt: "Headset view 2", filter: "hue-rotate(60deg) brightness(0.85)" },
  { src: "/images/headset.png", alt: "Headset view 3", filter: "hue-rotate(120deg) brightness(0.8)" },
  { src: "/images/headset.png", alt: "Headset view 4", filter: "hue-rotate(200deg) brightness(0.75)" },
];

export default function ProductGallery() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [fading, setFading] = useState(false);

  const switchImage = useCallback((idx) => {
    if (idx === activeIdx) return;
    setFading(true);
    setTimeout(() => {
      setActiveIdx(idx);
      setFading(false);
    }, 200);
  }, [activeIdx]);

  return (
    <div className="flex gap-4">
      {/* Thumbnails */}
      <div className="flex flex-col gap-3">
        {thumbnails.map((thumb, i) => (
          <button
            key={i}
            onClick={() => switchImage(i)}
            className={cn(
              "w-16 h-16 rounded-xl overflow-hidden border-2 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center transition-all",
              activeIdx === i ? "border-brand-500" : "border-transparent"
            )}
          >
            <img
              src={thumb.src}
              alt={thumb.alt}
              className="w-full h-full object-cover"
              style={{ filter: thumb.filter }}
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="flex-1 relative bg-gradient-to-br from-slate-800 via-slate-900 to-black rounded-2xl overflow-hidden shadow-2xl min-h-[420px] flex items-center justify-center group">
        <img
          src={thumbnails[activeIdx].src}
          alt="Pro Gaming RGB Headset"
          style={{ filter: thumbnails[activeIdx].filter }}
          className={cn(
            "object-contain max-h-[420px] w-full p-6 drop-shadow-2xl transition-opacity duration-200",
            fading ? "opacity-0" : "opacity-100 gallery-fade"
          )}
        />

        {/* Zoom hint */}
        <div className="absolute bottom-3 right-3 bg-black/40 text-white text-xs px-2.5 py-1 rounded-full opacity-0 group-hover:opacity-100 transition backdrop-blur-sm flex items-center gap-1">
          <ZoomIn className="w-3 h-3" />
          Hover to zoom
        </div>

        {/* NEW Badge */}
        <Badge className="absolute top-4 left-4 shadow">NEW</Badge>
      </div>
    </div>
  );
}
