import { Star, StarHalf, Plus } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

const products = [
  {
    img: "/images/mouse.png",
    brand: "Titan Gaming",
    name: "Elite Optical Mouse",
    rating: 4.5,
    reviews: 89,
    price: "$79.00",
  },
  {
    img: "/images/keyboard.png",
    brand: "Titan Gaming",
    name: "Mechanical RGB Keyboard",
    rating: 5,
    reviews: 213,
    price: "$149.00",
  },
  {
    img: "/images/webcam.png",
    brand: "StreamPro",
    name: "4K Ultra Streaming Cam",
    rating: 4,
    reviews: 57,
    price: "$199.00",
  },
  {
    img: "/images/smartwatch.png",
    brand: "Titan Wearables",
    name: "Titan Smart Watch",
    rating: 4.5,
    reviews: 301,
    price: "$299.00",
  },
];

function MiniStars({ rating }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="stars flex gap-0.5 text-xs">
      {Array.from({ length: full }).map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
      {half && <StarHalf className="w-3 h-3 fill-current" />}
      {Array.from({ length: Math.ceil(5 - rating) }).map((_, i) => (
        <Star key={`e-${i}`} className="w-3 h-3 text-gray-200 fill-current" />
      ))}
    </div>
  );
}

export default function RecommendedProducts() {
  return (
    <section className="mt-16 pb-16" id="recommended">
      <h2 className="text-2xl font-extrabold text-gray-900 mb-6">You Might Also Like</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {products.map(({ img, brand, name, rating, reviews, price }) => (
          <Card
            key={name}
            className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group hover:-translate-y-1"
          >
            <div className="bg-gradient-to-br from-slate-50 to-gray-100 aspect-square overflow-hidden flex items-center justify-center p-4">
              <img
                src={img}
                alt={name}
                className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4">
              <p className="text-xs text-brand-500 font-semibold mb-0.5">{brand}</p>
              <h3 className="font-bold text-gray-900 text-sm mb-1">{name}</h3>
              <div className="flex items-center gap-1 mb-2">
                <MiniStars rating={rating} />
                <span className="text-gray-400 text-xs">({reviews})</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-gray-900">{price}</span>
                <Button size="sm" className="rounded-lg px-3 py-1.5 text-xs">
                  <Plus className="w-3 h-3 mr-1" />Add
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
