"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Callan J.",
    location: "Cape Town",
    rating: 5,
    text: "Tony and his team replaced our old wooden windows with aluminium frames. The difference in our home's look and energy efficiency is night and day. Very happy with the workmanship.",
    initials: "CJ",
  },
  {
    name: "Zita G.",
    location: "Cape Town",
    rating: 5,
    text: "Called Tony on a Sunday for an urgent door repair and he came out same day. That's the kind of service you don't find anymore. Fair pricing too.",
    initials: "ZG",
  },
  {
    name: "David M.",
    location: "Bellville",
    rating: 5,
    text: "We used TonyGAP for our new office building. 15 windows and 4 doors installed over two weeks. Professional team, minimal disruption to our work. Would recommend for commercial projects.",
    initials: "DM",
  },
  {
    name: "Nomsa K.",
    location: "Somerset West",
    rating: 5,
    text: "Got quotes from 3 companies - Tony was competitively priced and the quality is excellent. Our sliding doors work perfectly and look beautiful. Good communication throughout.",
    initials: "NK",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            What Our <span className="text-primary">Clients</span> Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Here's what our satisfied customers
            have to say about their experience with TonyGAP.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <CardContent className="p-8">
                {/* Quote Icon */}
                <Quote className="h-10 w-10 text-primary/20 mb-4" />

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-accent text-accent"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-muted-foreground leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.initials}
                  </div>
                  <div>
                    <div className="font-bold text-foreground">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-6">
            Trusted by homeowners and businesses across the Western Cape
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-2xl font-bold text-foreground">⭐ 5.0</div>
            <div className="text-sm text-muted-foreground">
              Average Customer Rating
            </div>
            <div className="h-8 w-px bg-border hidden sm:block" />
            <div className="text-2xl font-bold text-foreground">100%</div>
            <div className="text-sm text-muted-foreground">
              Customer Satisfaction
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
