import { Truck, RotateCcw, ShieldCheck, Heart, ShoppingBag } from "lucide-react";
import { Button } from "./ui/button";
import { PillSelector } from "./VariantSelector";
import { cn } from "../lib/utils";

const CONNECTIVITY_OPTIONS = [
  { value: "Wireless", label: "Wireless", icon: "fa-solid fa-wifi" },
  { value: "Wired",    label: "Wired",    icon: "fa-solid fa-plug" },
];

const EDITION_OPTIONS = [
  { value: "Standard", label: "Standard" },
  { value: "Pro RGB",  label: "Pro RGB"  },
  { value: "Limited",  label: "Limited"  },
];

export default function AddToCartSection({
  connectivity, onConnectivityChange,
  edition, onEditionChange,
  qty, onQtyChange,
  onAddToCart,
  wishlisted, onToggleWishlist,
}) {
  return (
    <div className="flex flex-col gap-5">

      {/* Connectivity */}
      <PillSelector
        label="Connectivity"
        options={CONNECTIVITY_OPTIONS}
        selected={connectivity}
        onChange={onConnectivityChange}
      />

      {/* Edition */}
      <PillSelector
        label="Edition"
        options={EDITION_OPTIONS}
        selected={edition}
        onChange={onEditionChange}
      />

      {/* Quantity */}
      <div>
        <p className="text-sm font-semibold text-gray-700 mb-2">Quantity</p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => onQtyChange(Math.max(1, qty - 1))}
            className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 text-lg font-bold transition"
          >
            −
          </button>
          <span className="w-8 text-center font-semibold text-lg">{qty}</span>
          <button
            onClick={() => onQtyChange(qty + 1)}
            className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 text-lg font-bold transition"
          >
            +
          </button>
        </div>
      </div>

      {/* CTA */}
      <div className="flex items-center gap-3">
        <Button
          onClick={onAddToCart}
          size="lg"
          className="flex-1 font-bold shadow-lg shadow-brand-500/30"
        >
          <ShoppingBag className="w-5 h-5 mr-1" />
          Add to Cart
        </Button>
        <button
          onClick={onToggleWishlist}
          title="Add to Wishlist"
          className={cn(
            "w-14 h-14 rounded-xl border-2 flex items-center justify-center transition-all duration-150",
            wishlisted
              ? "border-red-400 bg-red-50"
              : "border-gray-200 hover:border-red-400 hover:bg-red-50"
          )}
        >
          <Heart
            className={cn("w-6 h-6 transition", wishlisted ? "text-red-500 fill-red-500 scale-110" : "text-gray-400")}
          />
        </button>
      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-3 gap-3 pt-1">
        {[
          { icon: <Truck className="w-5 h-5 text-brand-500" />, label: "Free Shipping" },
          { icon: <RotateCcw className="w-5 h-5 text-brand-500" />, label: "30-Day Returns" },
          { icon: <ShieldCheck className="w-5 h-5 text-brand-500" />, label: "2-Year Warranty" },
        ].map(({ icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-1 bg-gray-50 rounded-xl p-3 text-center">
            {icon}
            <span className="text-xs text-gray-500 font-medium">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
