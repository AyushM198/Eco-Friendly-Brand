"use client";

import { useEffect, useRef } from "react";
import { Card, CardContent } from "./ui/card";
import { Progress } from "./ui/progress";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { DollarSign, TrendingDown, Home, Award } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const savings = [
  { label: "Monthly Energy Costs", traditional: "$180", ecobreeze: "$18", savings: "90%" },
  { label: "Annual CO2 Emissions", traditional: "4.2 tons", ecobreeze: "0.4 tons", savings: "90%" },
  { label: "Maintenance Costs", traditional: "$300/year", ecobreeze: "$50/year", savings: "83%" },
  { label: "Lifespan", traditional: "8 years", ecobreeze: "15+ years", savings: "87%" }
];

export function Benefits() {
  const progressRefs = useRef<HTMLDivElement[]>([]);

  const setProgressRef = (el: HTMLDivElement | null, i: number) => {
    if (el) progressRefs.current[i] = el;
  };

  useEffect(() => {
    progressRefs.current.forEach((bar, i) => {
      const value = parseInt(savings[i].savings.replace("%", ""), 10);

      gsap.fromTo(
        bar.querySelector("div"), // inner filled div of Progress
        { width: "0%" },
        {
          width: `${value}%`,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: bar,
            start: "top 95%", // when bar comes into view
            toggleActions: "play none none none",
          },
        }
      );
    });
  }, []);

  return (
    <section id="benefits" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT SIDE */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl text-foreground">
                Savings That Make a Difference
              </h2>
              <p className="text-lg text-muted-foreground">
                See how EcoBreeze compares to traditional air conditioning systems.
                The numbers speak for themselves – better for your wallet and the planet.
              </p>
            </div>

            <div className="space-y-6">
              {savings.map((item, index) => (
                <Card key={index} className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="text-foreground">{item.label}</h4>
                      <span className="text-green-600 font-medium">{item.savings} savings</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Traditional AC: {item.traditional}</span>
                        <span className="text-green-600">EcoBreeze: {item.ecobreeze}</span>
                      </div>
                      <div ref={(el) => setProgressRef(el, index)}>
                        <Progress
                          value={parseInt(item.savings.replace("%", ""), 10)}
                          className="h-2"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 text-center">
                <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-medium text-foreground">$1,944</div>
                <div className="text-sm text-muted-foreground">Avg. annual savings</div>
              </div>
              <div className="bg-white rounded-lg p-4 text-center">
                <TrendingDown className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-medium text-foreground">3.8 tons</div>
                <div className="text-sm text-muted-foreground">CO2 reduced yearly</div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-8">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1715163794558-4fa52e2e4bf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmVyZ3klMjBlZmZpY2llbnQlMjBob21lJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU3ODMzNzEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Energy efficient modern home interior"
              className="w-full rounded-2xl shadow-xl"
            />

            <div className="grid grid-cols-2 gap-4">
              <Card className="border-0 shadow-sm">
                <CardContent className="p-4 text-center">
                  <Home className="h-6 w-6 text-green-600 mx-auto mb-2" />
                  <div className="text-lg font-medium text-foreground">50,000+</div>
                  <div className="text-sm text-muted-foreground">Homes upgraded</div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm">
                <CardContent className="p-4 text-center">
                  <Award className="h-6 w-6 text-green-600 mx-auto mb-2" />
                  <div className="text-lg font-medium text-foreground">2024</div>
                  <div className="text-sm text-muted-foreground">Green Tech Award</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
