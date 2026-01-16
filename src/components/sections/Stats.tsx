"use client";

import React from "react";
import { Users, Award, Clock, CheckCircle } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "500+",
    label: "Happy Clients",
    description: "Satisfied customers across Cape Town",
  },
  {
    icon: Award,
    value: "10+",
    label: "Years Experience",
    description: "Dedicated to excellence since day one",
  },
  {
    icon: CheckCircle,
    value: "1000+",
    label: "Projects Completed",
    description: "Residential and commercial projects",
  },
  {
    icon: Clock,
    value: "24hr",
    label: "Response Time",
    description: "Quick quotes and fast service",
  },
];

export function Stats() {
  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Numbers That Speak for Themselves
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Our track record of excellence demonstrates our commitment to
            quality and customer satisfaction.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-white/10 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                <stat.icon className="h-8 w-8 text-accent group-hover:text-white transition-colors" />
              </div>
              <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-lg font-semibold text-accent mb-1">
                {stat.label}
              </div>
              <p className="text-sm text-white/60">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
