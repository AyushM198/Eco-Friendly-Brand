"use client";

import { Card, CardContent } from "./ui/card";
import {
  Leaf,
  Zap,
  Thermometer,
  Shield,
  Wifi,
  Volume2,
} from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Eco-Friendly Refrigerant",
    description:
      "Uses R-32 refrigerant with 68% lower global warming potential than traditional refrigerants.",
  },
  {
    icon: Zap,
    title: "Inverter Technology",
    description:
      "Variable speed compressor adjusts cooling output to maintain optimal temperature with minimal energy use.",
  },
  {
    icon: Thermometer,
    title: "Smart Temperature Control",
    description:
      "AI-powered sensors learn your preferences and adjust automatically for perfect comfort.",
  },
  {
    icon: Shield,
    title: "Advanced Filtration",
    description:
      "Multi-stage HEPA filtration removes 99.97% of airborne particles and allergens.",
  },
  {
    icon: Wifi,
    title: "WiFi Connected",
    description:
      "Control your AC remotely, monitor energy usage, and receive maintenance alerts via smartphone app.",
  },
  {
    icon: Volume2,
    title: "Whisper Quiet",
    description:
      "Operating at just 19dB, quieter than a library, ensuring peaceful sleep and work environments.",
  },
];

interface FeaturesProps {
  id?: string;
  title?: string;
  subtitle?: string;
  containerClass?: string; // for padding/margin
  gridClass?: string; // for controlling grid layout
}

export function Features({
  id = "features",
  title = "Advanced Features for Modern Living",
  subtitle = "Every feature is designed with sustainability and efficiency in mind, delivering superior comfort while protecting the environment.",
  containerClass = "py-16 md:py-24 px-4 ",
  gridClass = "grid md:grid-cols-2 lg:grid-cols-3 gap-8",
}: FeaturesProps) {
  return (
    <section id={id} className={`bg-white relative overflow-hidden py-6`}>
      <div className={`container mx-auto relative z-10  ${containerClass}`}>
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl text-foreground">{title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto ">
            {subtitle}
          </p>
        </div>

        {/* Features Grid */}
        <div className={gridClass}>
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group border-0 shadow-lg bg-white/20 backdrop-blur-sm 
              transition-transform transform cursor-pointer 
              hover:shadow-2xl hover:-translate-y-1 duration-300"
            >
              <CardContent className="p-6 space-y-4">
                <div
                  className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center 
                    transition-colors group-hover:bg-green-200"
                >
                  <feature.icon className="h-6 w-6 text-green-900" />
                </div>
                <h3 className="text-xl text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
