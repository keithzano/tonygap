"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
  CheckCircle,
  Target,
  Users,
  Award,
  Clock,
  Shield,
  Phone,
} from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Precision",
    description: "Every measurement and cut is made with meticulous accuracy.",
  },
  {
    icon: Shield,
    title: "Quality",
    description: "We use only premium materials that stand the test of time.",
  },
  {
    icon: Clock,
    title: "Reliability",
    description: "On-time delivery and installation you can count on.",
  },
  {
    icon: Users,
    title: "Customer First",
    description: "Your satisfaction is at the heart of everything we do.",
  },
];

const highlights = [
  "Premium aluminium materials",
  "Expert craftsmanship",
  "Custom design solutions",
  "Competitive pricing",
  "Timely project completion",
  "After-sales support",
];

export function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div
                  className="h-48 rounded-2xl bg-cover bg-center shadow-lg"
                  style={{
                    backgroundImage: `url('/images/work-1.jpg')`,
                  }}
                />
                <div
                  className="h-64 rounded-2xl bg-cover bg-center shadow-lg"
                  style={{
                    backgroundImage: `url('/images/sliding-door.jpg')`,
                  }}
                />
              </div>
              <div className="space-y-4 pt-8">
                <div
                  className="h-64 rounded-2xl bg-cover bg-center shadow-lg"
                  style={{
                    backgroundImage: `url('/images/window-scene.jpg')`,
                  }}
                />
                <div
                  className="h-48 rounded-2xl bg-cover bg-center shadow-lg"
                  style={{
                    backgroundImage: `url('/images/work-3.jpg')`,
                  }}
                />
              </div>
            </div>

            {/* Floating Stats Card */}
            <div className="absolute -bottom-8 -right-8 bg-primary text-white p-6 rounded-2xl shadow-xl hidden md:block">
              <div className="text-4xl font-bold text-accent">10+</div>
              <div className="text-sm text-white/80">Years of Excellence</div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8">
            <div>
              <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
                About Us
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Your Partner in{" "}
                <span className="text-primary">Premium</span> Windows & Doors
              </h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              At Tony Glass & Aluminium Productions, we pride ourselves on
              delivering top-quality aluminium windows and doors that enhance
              the beauty and functionality of your spaces. With a commitment to
              precision, exceptional workmanship, and timely service, we provide
              solutions that are as durable as they are stylish.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              From design to installation, your satisfaction is at the heart of
              everything we do. We use only the best materials and the latest
              techniques to create windows and doors that not only look great
              but stand the test of time.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-3">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button variant="default" size="lg" asChild>
                <a href="#contact">Learn More About Us</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="tel:+27612982047">
                  <Phone className="h-5 w-5 mr-2" />
                  +27 61 298 2047
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-24 pt-16 border-t">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
              Our Core Values
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <value.icon className="h-8 w-8 text-primary group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-lg font-bold text-foreground mb-2">
                  {value.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
