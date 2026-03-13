import { Star, StarHalf } from "lucide-react";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";

function StarRating({ rating, size = "lg" }) {
  const sizeClass = size === "lg" ? "w-5 h-5" : "w-3.5 h-3.5";
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="stars flex gap-0.5">
      {Array.from({ length: full }).map((_, i) => (
        <Star key={i} className={`${sizeClass} fill-current`} />
      ))}
      {half && <StarHalf className={`${sizeClass} fill-current`} />}
    </div>
  );
}

export default function ProductDetails({ selectedColor, onColorChange }) {
  return (
    <div className="flex flex-col gap-5">
      {/* Brand + Title */}
      <div>
        <p className="text-brand-600 text-sm font-semibold uppercase tracking-wider mb-1">Titan Audio</p>
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">Pro Gaming RGB Headset</h1>
      </div>

      {/* Price */}
      <div className="flex items-center gap-3">
        <span className="text-4xl font-extrabold text-gray-900">
          $129<span className="text-2xl">.00</span>
        </span>
        <span className="text-base text-gray-400 line-through">$179.00</span>
        <Badge variant="success" className="font-bold">28% OFF</Badge>
      </div>

      {/* Stars */}
      <div className="flex items-center gap-2">
        <StarRating rating={4.5} />
        <span className="font-bold text-gray-900">4.9</span>
        <a href="#reviews" className="text-sm text-brand-500 hover:underline">(142 reviews)</a>
      </div>

      <Separator />

      {/* Color */}
      <div>
        <p className="text-sm font-semibold text-gray-700 mb-2">
          Color: <span className="font-normal text-gray-500">{selectedColor}</span>
        </p>
        <div className="flex gap-3">
          {[
            { name: "Midnight Black", hex: "#1e293b" },
            { name: "Arctic White",   hex: "#e5e7eb" },
            { name: "Cobalt Blue",    hex: "#2563eb" },
          ].map((c) => (
            <button
              key={c.name}
              title={c.name}
              onClick={() => onColorChange(c.name)}
              className={`w-8 h-8 rounded-full border-2 border-white shadow cursor-pointer transition-all duration-150 ${selectedColor === c.name ? "outline outline-2 outline-brand-500 outline-offset-2" : ""}`}
              style={{ background: c.hex }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
