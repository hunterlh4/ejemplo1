import { useState } from "react";
import Navbar from "../components/Navbar";
import ProductGallery from "../components/ProductGallery";
import ProductDetails from "../components/ProductDetails";
import AddToCartSection from "../components/AddToCartSection";
import ProductDescription from "../components/ProductDescription";
import ReviewsSection from "../components/ReviewsSection";
import RecommendedProducts from "../components/RecommendedProducts";
import Toast from "../components/Toast";

export default function ProductPage() {
  const [cartCount, setCartCount] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);
  
  const [selectedColor, setSelectedColor] = useState("Midnight Black");
  const [connectivity, setConnectivity] = useState("Wireless");
  const [edition, setEdition] = useState("Pro RGB");
  const [qty, setQty] = useState(1);
  const [toast, setToast] = useState(null);

  const showToast = (icon, iconClass, msg) => {
    setToast({ icon, iconClass, msg });
    setTimeout(() => setToast(null), 2800);
  };

  const handleAddToCart = () => {
    setCartCount((c) => c + qty);
    showToast("fa-bag-shopping", "text-brand-400", `${qty} item${qty > 1 ? "s" : ""} added to cart!`);
  };

  const handleToggleWishlist = () => {
    const nextState = !wishlisted;
    setWishlisted(nextState);
    showToast(
      nextState ? "fa-heart" : "fa-heart-crack",
      nextState ? "text-red-400" : "text-gray-400",
      nextState ? "Added to wishlist!" : "Removed from wishlist"
    );
  };

  return (
    <div className="bg-gray-50 min-h-screen text-gray-900 font-inter antialiased">
      <Navbar cartCount={cartCount} wishlisted={wishlisted} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* LEFT: Gallery */}
          <ProductGallery />

          {/* RIGHT: Product Info */}
          <div className="flex flex-col gap-5">
            <ProductDetails 
              selectedColor={selectedColor} 
              onColorChange={setSelectedColor} 
            />

            <AddToCartSection
              connectivity={connectivity}
              onConnectivityChange={setConnectivity}
              edition={edition}
              onEditionChange={setEdition}
              qty={qty}
              onQtyChange={setQty}
              onAddToCart={handleAddToCart}
              wishlisted={wishlisted}
              onToggleWishlist={handleToggleWishlist}
            />
          </div>
        </div>

        {/* BOTTOM: Detail Sections */}
        <ProductDescription />
        <ReviewsSection />
        <RecommendedProducts />
      </main>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-extrabold text-brand-600">
            <div className="w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center">
              <i className="fa-solid fa-bolt text-white text-xs" />
            </div>
            TechStore
          </div>
          <p className="text-sm text-gray-400">© 2026 TechStore. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-400 hover:text-brand-500 transition"><i className="fa-brands fa-twitter" /></a>
            <a href="#" className="text-gray-400 hover:text-brand-500 transition"><i className="fa-brands fa-instagram" /></a>
            <a href="#" className="text-gray-400 hover:text-brand-500 transition"><i className="fa-brands fa-youtube" /></a>
          </div>
        </div>
      </footer>

      <Toast toast={toast} />
    </div>
  );
}
