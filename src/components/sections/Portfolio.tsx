"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const categories = ["All", "Windows", "Doors", "Sliding Doors", "Repairs", "Commercial"];

const projects = [
  {
    id: 1,
    title: "Modern Aluminium Windows",
    category: "Windows",
    image: "/images/window-scene.jpg",
    description: "Complete window replacement for a modern family home in Cape Town.",
  },
  {
    id: 2,
    title: "Luxury Sliding Doors",
    category: "Sliding Doors",
    image: "/images/sliding-door.jpg",
    description: "Custom sliding doors installation for seamless indoor-outdoor living.",
  },
  {
    id: 3,
    title: "Premium Aluminium Doors",
    category: "Doors",
    image: "/images/work-1.jpg",
    description: "Full aluminium door installation for residential and commercial properties.",
  },
  {
    id: 4,
    title: "Window Frames Installation",
    category: "Windows",
    image: "/images/hero-1.jpg",
    description: "Custom-designed aluminium window frames with modern aesthetics.",
  },
  {
    id: 5,
    title: "Door Repairs & Maintenance",
    category: "Repairs",
    image: "/images/work-6.jpg",
    description: "Professional door repair services restoring functionality and appearance.",
  },
  {
    id: 6,
    title: "Professional Installation",
    category: "Commercial",
    image: "/images/work-5.jpg",
    description: "Expert installation services for all aluminium products.",
  },
];

export function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<typeof projects[0] | null>(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-4">
            Our Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Recent <span className="text-primary">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore our gallery of completed projects showcasing our
            craftsmanship and attention to detail.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="rounded-full"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-xl cursor-pointer"
              onClick={() => setLightboxImage(project)}
            >
              <div
                className="aspect-[4/3] bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url('${project.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-xs font-medium text-accent uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold mt-1">{project.title}</h3>
                  <p className="text-sm text-white/80 mt-2">
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <a href="#contact">View More Projects</a>
          </Button>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-accent transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <X className="h-8 w-8" />
          </button>
          <div
            className="max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="aspect-video bg-cover bg-center rounded-xl"
              style={{ backgroundImage: `url('${lightboxImage.image}')` }}
            />
            <div className="text-center mt-6 text-white">
              <span className="text-accent text-sm uppercase tracking-wider">
                {lightboxImage.category}
              </span>
              <h3 className="text-2xl font-bold mt-2">{lightboxImage.title}</h3>
              <p className="text-white/70 mt-2">{lightboxImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
