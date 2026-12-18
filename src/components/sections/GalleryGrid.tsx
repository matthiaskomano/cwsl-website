"use client";

import { useState } from "react";
import Image from "next/image";
import { Calendar, MapPin, X, ZoomIn } from "lucide-react";
import { galleryCategories, galleryItems } from "@/config/gallery";
import type { GalleryCategory, GalleryItem } from "@/types";
import { cn } from "@/lib/utils";

export function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Category Filter Tabs */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
        {galleryCategories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:text-sm",
                isActive
                  ? "bg-navy text-gold shadow-xs"
                  : "border border-border-subtle bg-white text-muted-text hover:border-corporate-blue/40 hover:text-navy"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Photo Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            onClick={() => setSelectedItem(item)}
            className="group cursor-pointer overflow-hidden rounded-xl border border-border-subtle bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-corporate-blue/40 hover:shadow-md"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy/10">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-navy/0 transition-colors duration-300 group-hover:bg-navy/35">
                <span className="flex h-11 w-11 scale-90 items-center justify-center rounded-full bg-white/95 text-navy opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                  <ZoomIn className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <span className="absolute top-3 left-3 rounded-full bg-navy/90 px-3 py-1 text-[11px] font-semibold text-gold backdrop-blur-xs">
                {item.category}
              </span>
            </div>

            <div className="p-5">
              <h3 className="font-heading text-base font-bold text-navy group-hover:text-corporate-blue">
                {item.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-text">
                {item.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-border-subtle pt-3 text-xs text-muted-text">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-corporate-blue" />
                  {item.location}
                </span>
                {item.date && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-corporate-blue" />
                    {item.date}
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/85 p-4 backdrop-blur-xs"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-navy/85 text-white hover:bg-navy"
              aria-label="Close photo preview"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-navy">
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
              />
            </div>

            <div className="p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-corporate-blue">
                {selectedItem.category}
              </span>
              <h3 className="mt-1 font-heading text-xl font-bold text-navy">
                {selectedItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-text">
                {selectedItem.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-muted-text">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-gold-dark" />
                  {selectedItem.location}
                </span>
                {selectedItem.date && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-gold-dark" />
                    {selectedItem.date}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}