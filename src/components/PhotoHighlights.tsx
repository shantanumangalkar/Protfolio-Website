"use client";

import Image from "next/image";
import { useState } from "react";
import { X, Camera, Sparkles, Maximize2 } from "lucide-react";

interface HighlightPhoto {
  src: string;
  alt: string;
  caption: string;
  tag: string;
  description: string;
}

const photos: HighlightPhoto[] = [
  {
    src: "/highlights/hackathon-winner.jpg",
    alt: "Hackathon 1.0 — 1st Runner Up at Nagpur Institute of Technology",
    caption: "Hackathon 1.0 — 1st Runner Up",
    tag: "🏆 Hackathon Winner",
    description: "Secured 1st Runner Up position at Rising India Hackathon 1.0 organized by Nagpur Institute of Technology.",
  },
  {
    src: "/highlights/speaking-event.jpg",
    alt: "Addressing as CSI President at St. Vincent Pallotti College of Engineering & Technology",
    caption: "Addressing as CSI President",
    tag: "👑 CSI President",
    description: "Leading the Computer Society of India (CSI) student chapter at St. Vincent Pallotti College of Engineering & Technology.",
  },
  {
    src: "/highlights/idea-pitch-arena.jpg",
    alt: "Idea Pitch Arena 2026 — Technotsav",
    caption: "Idea Pitch Arena 2026 Winner",
    tag: "💡 Idea Pitch Arena",
    description: "Awarded top honor at the Idea Pitch Arena 2026 event during Technotsav annual technical fest.",
  },
];

interface PhotoHighlightsProps {
  /** Show the section heading — set false when embedding inside another section */
  showHeading?: boolean;
  /** Variant controls layout: "grid" = 3-col grid, "row" = horizontal scroll */
  variant?: "grid" | "row";
}

export default function PhotoHighlights({
  showHeading = true,
  variant = "grid",
}: PhotoHighlightsProps) {
  const [lightbox, setLightbox] = useState<HighlightPhoto | null>(null);

  return (
    <>
      <section id="highlights" className="space-y-4 my-4">
        {showHeading && (
          <div className="border-b border-neutral-200/50 pb-2.5 dark:border-neutral-800/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="relative">
                <Camera className="h-4.5 w-4.5 text-amber-500 animate-pulse" />
                <Sparkles className="h-2.5 w-2.5 text-amber-400 absolute -top-1 -right-1.5 animate-spin-slow" />
              </div>
              <h2 className="font-serif italic font-normal text-2xl text-neutral-900 dark:text-neutral-50 tracking-tight">
                Highlights<span className="text-amber-500">.</span>
              </h2>
            </div>
            <span className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5 font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping inline-block" />
              Featured Moments
            </span>
          </div>
        )}

        <div
          className={
            variant === "grid"
              ? "grid grid-cols-1 sm:grid-cols-3 gap-4"
              : "flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-thin"
          }
        >
          {photos.map((photo, idx) => (
            <div
              key={idx}
              onClick={() => setLightbox(photo)}
              className={`group relative rounded-2xl overflow-hidden glass-card cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-amber-500/10 hover:border-amber-500/40 dark:hover:border-amber-500/40 flex flex-col ${
                variant === "row" ? "min-w-[280px] snap-center shrink-0" : ""
              }`}
            >
              {/* Photo Container - FULL Photo Visible with zero cropping */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-950/95 p-1 flex items-center justify-center">
                {/* Subtle blurred background fill for vertical photos */}
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  aria-hidden
                  className="object-cover blur-xl opacity-30 scale-110 pointer-events-none"
                />
                
                {/* Main Image - FULL photo displayed completely */}
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-contain z-10 transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Floating Tag Badge in Corner */}
                <div className="absolute top-2.5 left-2.5 z-20">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-950/85 backdrop-blur-md px-3 py-1 text-[10.5px] font-semibold text-neutral-100 border border-white/20 shadow-md group-hover:border-amber-500/50 transition-all duration-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                    {photo.tag}
                  </span>
                </div>

                {/* Hover Maximize Action Badge */}
                <div className="absolute top-2.5 right-2.5 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-neutral-950/80 text-white opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 backdrop-blur-md border border-white/20 shadow-md">
                  <Maximize2 className="h-3.5 w-3.5" />
                </div>

                {/* Sheen sweep line effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out z-20 pointer-events-none" />
              </div>

              {/* Card Footer Content - Placed cleanly BELOW the photo */}
              <div className="p-4 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border-t border-neutral-200/60 dark:border-neutral-800/60 flex-1 flex flex-col justify-between z-20">
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-black dark:text-neutral-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-snug">
                    {photo.caption}
                  </h3>
                  <p className="text-[11px] text-black dark:text-neutral-300 line-clamp-2 mt-1.5 leading-relaxed font-medium">
                    {photo.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute top-5 right-5 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 hover:scale-110 transition-all duration-200 backdrop-blur-md border border-white/20 cursor-pointer shadow-lg"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Modal Container */}
          <div
            className="relative max-w-4xl w-full max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl border border-white/15 animate-scale-in bg-neutral-950 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full max-h-[75vh]">
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                sizes="100vw"
                className="object-contain bg-neutral-950"
                priority
              />
            </div>
            
            <div className="bg-neutral-900/95 border-t border-white/10 p-5 backdrop-blur-lg">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-0.5 text-xs font-bold text-amber-300 border border-amber-500/30">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  {lightbox.tag}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {lightbox.caption}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 mt-1 leading-relaxed">
                {lightbox.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
