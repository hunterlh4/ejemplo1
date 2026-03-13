import { Headphones, Lightbulb, Mic, Feather, List } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const features = [
  {
    icon: <Headphones className="w-4 h-4 text-brand-500" />,
    title: "Immersive Audio",
    desc: "Experience ultimate immersion with 50mm neodymium drivers that deliver crystal-clear highs and thunderous bass. Virtual 7.1 surround sound puts you right in the middle of the action.",
  },
  {
    icon: <Lightbulb className="w-4 h-4 text-brand-500" />,
    title: "Dynamic RGB Lighting",
    desc: "16.8 million colors with 5 lighting effects that sync with your gameplay via the TechStore app. The RGB strip wraps the ear cup for a stunning visual presence on any desk setup.",
  },
  {
    icon: <Mic className="w-4 h-4 text-brand-500" />,
    title: "Crystal-Clear Mic",
    desc: "Detachable noise-canceling microphone with AI voice enhancement filters background noise. Flexible boom arm positions for optimal clarity during team communication.",
  },
  {
    icon: <Feather className="w-4 h-4 text-brand-500" />,
    title: "All-Day Comfort",
    desc: "Premium memory foam ear cushions wrapped in breathable leatherette, paired with a lightweight self-adjusting headband — engineered for marathon gaming sessions.",
  },
];

const specs = [
  ["Driver Size",       "50mm Neodymium"],
  ["Frequency Response","20Hz – 20,000Hz"],
  ["Impedance",         "32Ω"],
  ["Connectivity",      "2.4GHz Wireless / 3.5mm"],
  ["Battery Life",      "Up to 40 hours"],
  ["Weight",            "295g"],
  ["Compatibility",     "PC, PS5, Xbox, Switch, Mobile"],
];

export default function ProductDescription() {
  return (
    <section className="mt-16" id="description">
      <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Product Description</h2>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map(({ icon, title, desc }) => (
          <Card key={title}>
            <CardContent className="p-6">
              <h3 className="font-bold text-gray-800 mb-3 text-base flex items-center gap-2">
                {icon} {title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Specs Table */}
      <div className="mt-8 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
          <List className="w-4 h-4 text-brand-500" />
          <h3 className="font-bold text-gray-800">Technical Specifications</h3>
        </div>
        <div className="divide-y divide-gray-50">
          {specs.map(([label, value]) => (
            <div key={label} className="grid grid-cols-2 px-6 py-3 text-sm hover:bg-gray-50 transition">
              <span className="text-gray-500">{label}</span>
              <span className="font-medium">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
