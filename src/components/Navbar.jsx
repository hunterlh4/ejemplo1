import { useState, useEffect } from "react";
import { ShoppingBag, Heart, User, Search, Zap } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { cn } from "../lib/utils";

export default function Navbar({ cartCount, wishlisted }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={cn("sticky top-0 z-50 bg-white transition-shadow duration-300", scrolled && "nav-scrolled")}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <a href="#" className="flex items-center gap-2 font-extrabold text-xl text-brand-600">
            <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" fill="white" />
            </div>
            TechStore
          </a>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {["Audio", "Gaming", "Sale"].map((link) => (
              <a key={link} href="#" className="text-sm font-medium text-gray-500 hover:text-brand-600 transition-colors">
                {link}
              </a>
            ))}
            <a href="#" className="text-sm font-medium text-brand-600 border-b-2 border-brand-600 pb-0.5">
              Accessories
            </a>
          </div>

          {/* Search + Icons */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center bg-gray-100 rounded-full px-4 py-2 gap-2">
              <Search className="w-4 h-4 text-gray-400" />
              <Input placeholder="Search products…" className="w-40 text-sm" />
            </div>

            <Button variant="ghost" size="icon" className="rounded-full relative" title="Wishlist">
              <Heart
                className={cn("w-5 h-5 transition-colors", wishlisted ? "text-red-500 fill-red-500" : "text-gray-600")}
              />
            </Button>

            <Button variant="ghost" size="icon" className="rounded-full relative" title="Cart">
              <ShoppingBag className="w-5 h-5 text-gray-600" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-brand-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-bounce">
                  {cartCount}
                </span>
              )}
            </Button>

            <Button variant="ghost" size="icon" className="rounded-full" title="Account">
              <User className="w-5 h-5 text-gray-600" />
            </Button>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <nav className="flex items-center gap-1.5 text-xs text-gray-400">
            {["Home", "Gaming", "Audio"].map((crumb) => (
              <span key={crumb} className="flex items-center gap-1.5">
                <a href="#" className="hover:text-brand-600 transition">{crumb}</a>
                <i className="fa-solid fa-chevron-right text-[10px]" />
              </span>
            ))}
            <span className="text-gray-600 font-medium">Pro Gaming RGB Headset</span>
          </nav>
        </div>
      </div>
    </nav>
  );
}
