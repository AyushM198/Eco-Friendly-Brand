"use client";

import { useEffect, useRef } from "react";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Star, Quote } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Sarah Johnson",
    location: "Austin, TX",
    rating: 5,
    text: "Our electricity bill dropped by 85% after installing EcoBreeze. The house stays perfectly cool, and we're finally doing our part for the environment. Best investment we've made!",
    savings: "$156/month saved",
  },
  {
    name: "Michael Chen",
    location: "Phoenix, AZ",
    rating: 5,
    text: "Living in Arizona, we were skeptical about eco-friendly AC, but EcoBreeze exceeded expectations. It keeps our home cool even in 115°F heat while using minimal energy.",
    savings: "$201/month saved",
  },
  {
    name: "Emily Rodriguez",
    location: "Miami, FL",
    rating: 5,
    text: "The smart features are incredible. The app shows real-time energy usage, and the unit learns our schedule. Plus, it's so quiet we forget it's running!",
    savings: "$134/month saved",
  },
];

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const ratingRef = useRef<HTMLDivElement | null>(null);
  const percentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {

    // Animate numbers when they come into view (use a simple object target)
    const animateNumber = (
      el: HTMLDivElement | null,
      endValue: number,
      decimals = 0,
      suffix = ""
    ) => {
      if (!el) return;
      const proxy = { val: 0 };
      gsap.to(proxy, {
        val: endValue,
        duration: 1.2,
        ease: "power1.out",
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        onUpdate() {
          el.textContent = proxy.val.toFixed(decimals) + suffix;
        },
      });
    };

    // rating 4.9 with one decimal, percent integer
    animateNumber(ratingRef.current, 4.9, 1, "/5");
    animateNumber(percentRef.current, 98, 0, "%");

    // cleanup
    
  }, []);

  return (
    <section
      id="testimonials"
      className="py-16 md:py-24 bg-gradient-to-br from-blue-50 to-green-50 overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl text-foreground">
            What Our Customers Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of satisfied homeowners who've made the switch to sustainable cooling.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12"> {testimonials.map((testimonial, index) => ( <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300"> <CardContent className="p-6 space-y-4"> <div className="flex items-center justify-between"> <div className="flex"> {[...Array(testimonial.rating)].map((_, i) => ( <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" /> ))} </div> <Quote className="h-6 w-6 text-green-600" /> </div> <p className="text-muted-foreground italic">"{testimonial.text}"</p> <div className="pt-4 border-t border-border"> <div className="flex justify-between items-center"> <div> <div className="font-medium text-foreground">{testimonial.name}</div> <div className="text-sm text-muted-foreground">{testimonial.location}</div> </div> <div className="text-right"> <div className="text-green-600 font-medium text-sm">{testimonial.savings}</div> </div> </div> </div> </CardContent> </Card> ))} </div>
        {/* Stats Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl text-foreground">
                Real Families, Real Savings
              </h3>
              <p className="text-lg text-muted-foreground">
                Over 50,000 families have reduced their energy bills by an average of 87% while enjoying superior comfort and contributing to a cleaner planet.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div
                    ref={ratingRef}
                    className="text-3xl font-medium text-green-600"
                  >
                    0/5
                  </div>
                  <div className="text-sm text-muted-foreground">Customer Rating</div>
                </div>
                <div className="text-center">
                  <div
                    ref={percentRef}
                    className="text-3xl font-medium text-green-600"
                  >
                    0%
                  </div>
                  <div className="text-sm text-muted-foreground">Would Recommend</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1606474551366-cece7c4be4dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGZhbWlseSUyMGhvbWUlMjBjb21mb3J0fGVufDF8fHx8MTc1NzgzMzcxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Happy family enjoying comfortable home environment"
                className="w-full rounded-xl shadow-lg"
              />

              <div className="absolute -bottom-4 -right-4 bg-white rounded-lg shadow-lg p-4">
                <div className="text-2xl font-medium text-green-600">$1,944</div>
                <div className="text-sm text-muted-foreground">Avg. annual savings</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
