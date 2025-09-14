"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { TreePine, Droplets, Wind, Recycle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const impacts = [
  {
    icon: TreePine,
    title: "Carbon Neutral",
    description: "Every EcoBreeze unit operates with net-zero carbon emissions",
    metric: "0 tons CO2/year",
  },
  {
    icon: Droplets,
    title: "Water Conservation",
    description: "Advanced condensation recovery system reduces water waste",
    metric: "500L saved/year",
  },
  {
    icon: Wind,
    title: "Clean Air Technology",
    description: "Removes pollutants while using eco-friendly refrigerants",
    metric: "99.97% filtration",
  },
  {
    icon: Recycle,
    title: "Recyclable Materials",
    description: "95% of components can be recycled at end of life",
    metric: "95% recyclable",
  },
];

export function Environmental() {
  const textRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!textRefs.current) return;

    gsap.from(textRefs.current, {
      x: -40,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.25,
      scrollTrigger: {
        trigger: "#impact",
        start: "top 30%",
      },
    });
  }, []);

  return (
    <section id="impact" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side */}
          <div className="space-y-8">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1664857867579-e378a6ef8e67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGZvcmVzdCUyMG5hdHVyZSUyMGVudmlyb25tZW50fGVufDF8fHx8MTc1Nzc0NDkyMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Lush green forest representing environmental conservation"
              className="w-full rounded-2xl shadow-xl"
            />

            <div className="bg-green-50 rounded-lg p-6">
              <h3 className="text-xl text-foreground mb-3">
                Our Environmental Commitment
              </h3>
              <p className="text-muted-foreground mb-4">
                For every EcoBreeze unit sold, we plant 10 trees and offset 5
                tons of CO2 through verified carbon credit programs.
              </p>
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-2xl font-medium text-green-600">
                    500K+
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Trees planted
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-medium text-green-600">
                    2.5M tons
                  </div>
                  <div className="text-sm text-muted-foreground">
                    CO2 offset
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl text-foreground">
                Protecting Our Planet, One Home at a Time
              </h2>
              <p className="text-lg text-muted-foreground">
                EcoBreeze isn't just about cooling your home – it's about
                cooling the planet. Our revolutionary technology minimizes
                environmental impact while maximizing comfort.
              </p>
            </div>

            {/* Impact Cards */}
            <div className="space-y-6">
              {impacts.map((impact, index) => (
                <Card
                  key={index}
                  className="border-l-4 border-l-green-500 border-t-0 border-r-0 border-b-0 shadow-sm"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <impact.icon className="h-6 w-6 text-green-600" />
                      </div>
                      {/* 🔥 Animated Text */}
                      <div
                        ref={(el) => {
                          if (el) textRefs.current[index] = el;
                        }}
                        className="flex-1 space-y-2"
                      >
                        <div className="flex justify-between items-start">
                          <h4 className="text-lg text-foreground">
                            {impact.title}
                          </h4>
                          <span className="text-green-600 font-medium text-sm">
                            {impact.metric}
                          </span>
                        </div>
                        <p className="text-muted-foreground">
                          {impact.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="w-full bg-secondary border-l-4 border-l-primary px-4 py-3">
              <h3 className="text-lg text-foreground mb-1">
                Climate Impact Calculator
              </h3>
              <p className="text-muted-foreground text-sm mb-2">
                By choosing EcoBreeze, your household will prevent 3.8 tons of
                CO2 emissions annually – equivalent to planting 47 trees every
                year.
              </p>
              <div className="text-lg text-foreground">
                🌱 47 trees = 1 EcoBreeze AC
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
