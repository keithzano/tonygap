"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DoorOpen,
  Wrench,
  Square,
  Settings,
  Layers,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: DoorOpen,
    title: "Aluminium Doors",
    description:
      "As expert aluminium door manufacturers, we design and create high-quality doors, including sleek sliding doors. Our doors combine modern aesthetics with durability to enhance any space.",
    features: ["Custom designs", "Premium materials", "Modern aesthetics"],
    image: "/images/work-1.jpg",
  },
  {
    icon: Wrench,
    title: "Door Repairs",
    description:
      "We specialize in repairing all types of aluminium doors. Whether it's a broken frame, damaged glass, or malfunctioning locks, our team will quickly restore your doors to full functionality.",
    features: ["Fast turnaround", "All door types", "Affordable pricing"],
    image: "/images/work-3.jpg",
  },
  {
    icon: Square,
    title: "Aluminium Windows",
    description:
      "Our custom-made aluminium windows, fitted with toughened glass, are designed to replace old and worn-out frames. We offer stylish, energy-efficient solutions that improve both form and function.",
    features: ["Energy efficient", "Toughened glass", "Custom sizing"],
    image: "/images/window-scene.jpg",
  },
  {
    icon: Settings,
    title: "Repairs & Maintenance",
    description:
      "Our dedicated team handles all aspects of aluminium window and door repairs, from fixing frames to replacing glass. Count on us to keep your aluminium products in top condition.",
    features: ["Frame repairs", "Glass replacement", "Regular maintenance"],
    image: "/images/work-6.jpg",
  },
  {
    icon: Layers,
    title: "Sliding Doors",
    description:
      "Perfect for maximizing space and natural light, our aluminium sliding doors are a sleek addition to any property. We offer both standard and custom sizes to suit your requirements.",
    features: ["Space-saving", "Natural light", "Smooth operation"],
    image: "/images/sliding-door.jpg",
  },
  {
    icon: CheckCircle,
    title: "Installation",
    description:
      "Our expert team ensures that your aluminium windows and doors are installed with precision and care. We also offer ongoing service and repair, keeping your installations in top shape.",
    features: ["Professional fitting", "Clean installation", "Warranty included"],
    image: "/images/work-5.jpg",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Comprehensive Aluminium{" "}
            <span className="text-primary">Solutions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We specialize in custom aluminium windows, doors, and repairs,
            offering durable and stylish solutions for your home or office.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-8">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <service.icon className="h-7 w-7 text-primary group-hover:text-white transition-colors" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle className="h-4 w-4 text-accent flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </a>
              </CardContent>

              {/* Accent Border */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Can't find what you're looking for? We offer custom solutions.
          </p>
          <Button variant="default" size="lg" asChild>
            <a href="#contact">
              Discuss Your Project
              <ArrowRight className="h-5 w-5 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
