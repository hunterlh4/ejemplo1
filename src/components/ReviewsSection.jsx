import { Star, StarHalf, ThumbsUp, ArrowRight } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";

const ratingBars = [
  { stars: 5, pct: 85, color: "bg-brand-500" },
  { stars: 4, pct: 10, color: "bg-brand-500" },
  { stars: 3, pct:  3, color: "bg-yellow-400" },
  { stars: 2, pct:  1, color: "bg-red-400"   },
  { stars: 1, pct:  1, color: "bg-red-400"   },
];

const reviews = [
  {
    initials: "A",
    name: "Alex M.",
    date: "2 days ago",
    rating: 5,
    text: "The sound stage is incredible. I can hear exactly where enemies are coming from. The RGB lighting looks amazing on stream. Highly recommended for competitive gaming!",
    helpful: 24,
    gradient: "from-brand-500 to-blue-700",
  },
  {
    initials: "L",
    name: "Liam W.",
    date: "1 week ago",
    rating: 5,
    text: "Most comfortable headset I've owned. I wear glasses and usually get pressure points, but these are so soft. Battery life is also top-notch — 36 hours on a single charge!",
    helpful: 18,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    initials: "J",
    name: "Jordan K.",
    date: "3 weeks ago",
    rating: 5,
    text: "Build quality is super solid. It doesn't feel like cheap plastic. Mic quality is clear enough for Discord and gaming with friends. The wireless range is also impressive.",
    helpful: 11,
    gradient: "from-green-500 to-teal-500",
  },
];

function StarRow({ rating }) {
  return (
    <div className="stars flex gap-0.5 text-sm">
      {Array.from({ length: Math.floor(rating) }).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-current" />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  return (
    <section className="mt-16" id="reviews">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-extrabold text-gray-900">
          Reviews <span className="text-gray-400 font-normal text-xl">(142)</span>
        </h2>
        <a href="#" className="text-brand-600 text-sm font-semibold hover:underline flex items-center gap-1">
          See All <ArrowRight className="w-3 h-3" />
        </a>
      </div>

      {/* Summary */}
      <Card className="p-6 mb-6 flex flex-col sm:flex-row gap-6 items-center">
        <div className="text-center shrink-0">
          <div className="text-6xl font-extrabold text-gray-900">4.9</div>
          <div className="stars flex justify-center gap-0.5 text-xl mt-1">
            {[1,2,3,4].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
            <StarHalf className="w-5 h-5 fill-current" />
          </div>
          <p className="text-sm text-gray-400 mt-1">out of 5</p>
        </div>
        <div className="flex-1 w-full space-y-1.5">
          {ratingBars.map(({ stars, pct, color }) => (
            <div key={stars} className="flex items-center gap-3">
              <span className="text-xs text-gray-500 w-3">{stars}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-2">
                <div className={`${color} h-2 rounded-full`} style={{ width: `${pct}%` }} />
              </div>
              <span className="text-xs text-gray-500 w-8">{pct}%</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Review Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {reviews.map(({ initials, name, date, rating, text, helpful, gradient }) => (
          <Card
            key={name}
            className="p-5 flex flex-col gap-3 hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className={`bg-gradient-to-br ${gradient}`}>{initials}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{name}</p>
                  <p className="text-xs text-gray-400">{date}</p>
                </div>
              </div>
              <StarRow rating={rating} />
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
            <button className="text-xs text-gray-400 hover:text-brand-500 transition flex items-center gap-1 pt-1">
              <ThumbsUp className="w-3 h-3" /> Helpful ({helpful})
            </button>
          </Card>
        ))}
      </div>
    </section>
  );
}
