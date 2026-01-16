"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Phone, ArrowRight, Sparkles } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/images/work-4.jpg')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary-dark/90 to-primary/95" />
      </div>
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium text-white mb-6">
          <Sparkles className="h-4 w-4 text-accent" />
          Committed to Quality and Innovation
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
          Ready to Transform Your Space with{" "}
          <span className="text-accent">Premium</span> Aluminium Solutions?
        </h2>

        <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
          At Tony Glass & Aluminium Productions, quality is the foundation of
          everything we do. We use premium materials and innovative techniques
          to deliver products that stand the test of time.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="accent" size="xl" asChild>
            <a href="#contact" className="group">
              Get Your Free Quote
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          <Button variant="outlineWhite" size="xl" asChild>
            <a href="tel:+27612982047">
              <Phone className="h-5 w-5" />
              +27 61 298 2047
            </a>
          </Button>
        </div>

        <p className="mt-8 text-white/60 text-sm">
          Free consultation • No obligation • Quick response guaranteed
        </p>
      </div>
    </section>
  );
}
