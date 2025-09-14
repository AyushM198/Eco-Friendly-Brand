"use client";

import { useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ChevronRight, Star, Zap, Leaf } from "lucide-react";
import { gsap } from "gsap";

export function Hero() {
  const imageRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<HTMLDivElement[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  // NEW refs
  const energyBadgeRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  // Store refs for floating badges
  const setBadgeRef = (el: HTMLDivElement | null, i: number) => {
    if (el) badgeRefs.current[i] = el;
  };

  useEffect(() => {
    const tl = gsap.timeline();

    // Heading & subtitle
    tl.fromTo(
      headingRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
    ).fromTo(
      subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "+=0.2"
    );


    // Image animation
    tl.fromTo(
      imageRef.current,
      { scale: 0.9, opacity: 0, y: 50 },
      { scale: 1, opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );


    // Energy badge + all sections below subtitle
    tl.fromTo(
      [energyBadgeRef.current, buttonsRef.current, reviewsRef.current, statsRef.current],
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
      },
      "-=0.6"
    );

    // Floating badges (after image)
    tl.fromTo(
      badgeRefs.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
      },
      "-=0.9"
    );
  }, []);

  return (
    <section className="relative bg-gradient-to-br from-background to-secondary py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT SIDE */}
          <div className="space-y-8">
            <div className="space-y-4">
              {/* Energy Badge */}
              <div ref={energyBadgeRef}>
                <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
                  <Leaf className="h-4 w-4 mr-2" />
                  90% Energy Savings
                </Badge>
              </div>

              {/* Heading */}
              <h1
                ref={headingRef}
                className="text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight"
              >
                The Future of
                <span className="text-green-600"> Eco-Friendly</span>
                <br />
                Air Conditioning
              </h1>

              {/* Subtitle */}
              <p
                ref={subtitleRef}
                className="text-lg text-muted-foreground max-w-xl"
              >
                Experience unparalleled comfort while reducing your carbon footprint. 
                Our revolutionary EcoBreeze AC uses 90% less energy than traditional units, 
                saving you money and protecting the planet.
              </p>
            </div>

            {/* CTA Buttons */}
            <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4 opacity-0">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
                Get Free Quote
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-green-600 text-green-600 hover:bg-green-50"
              >
                Watch Demo
              </Button>
            </div>

            {/* Reviews */}
            <div ref={reviewsRef} className="flex items-center space-x-8 text-sm opacity-0">
              <div className="flex items-center space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-muted-foreground">4.9/5 from 2,847 reviews</span>
              </div>
            </div>

            {/* Stats Grid */}
            <div ref={statsRef} className="grid grid-cols-3 gap-4 pt-4 opacity-0">
              <div className="text-center">
                <div className="text-2xl font-medium text-foreground">90%</div>
                <div className="text-sm text-muted-foreground">Energy Savings</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-medium text-foreground">5-Year</div>
                <div className="text-sm text-muted-foreground">Warranty</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-medium text-foreground">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE IMAGE WITH GSAP */}
          <div className="relative flex justify-center items-center">
            <div
              ref={imageRef}
              className="relative z-10 w-[350px] h-[350px] sm:w-[400px] sm:h-[400px] lg:w-[480px] lg:h-[480px]"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1678616143792-77d4091e9bbc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhaXIlMjBjb25kaXRpb25lciUyMHVuaXQlMjB3aGl0ZSUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzU3ODMzNzExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="EcoBreeze Air Conditioner Unit"
                className="w-full h-full rounded-2xl shadow-2xl object-cover"
              />
            </div>

            {/* Floating badges */}
            <div
              ref={(el) => setBadgeRef(el, 0)}
              className="absolute -top-4 z-20 -right-4 bg-white rounded-lg shadow-lg p-3 flex items-center space-x-2 opacity-0"
            >
              <Zap className="h-5 w-5 text-yellow-500" />
              <div>
                <div className="text-sm font-medium">Energy Star</div>
                <div className="text-xs text-muted-foreground">Certified</div>
              </div>
            </div>

            <div
              ref={(el) => setBadgeRef(el, 1)}
              className="absolute -bottom-4 z-20 -left-4 bg-white rounded-lg shadow-lg p-3 flex items-center space-x-2 opacity-0"
            >
              <Leaf className="h-5 w-5 text-green-500" />
              <div>
                <div className="text-sm font-medium">CO2 Neutral</div>
                <div className="text-xs text-muted-foreground">Operation</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
