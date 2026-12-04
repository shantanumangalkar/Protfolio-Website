"use client";

import Image from "next/image";
import { useState } from "react";
import { X, Camera, Maximize2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

interface HighlightPhoto {
  src: string;
  alt: string;
  caption: string;
  tag: string;
  description: string;
  objectPosition?: string;
}

const photos: HighlightPhoto[] = [
  {
    src: "/highlights/hackathon-winner.jpg",
    alt: "Hackathon 1.0 — 1st Runner Up at Nagpur Institute of Technology",
    caption: "Hackathon 1.0 — 1st Runner Up",
    tag: "Hackathon Winner",
    description: "Secured 1st Runner Up at Rising India Hackathon 1.0, NIT Nagpur.",
    objectPosition: "object-[50%_22%]",
  },
  {
    src: "/highlights/speaking-event.jpg",
    alt: "Addressing as CSI President at St. Vincent Pallotti College of Engineering & Technology",
    caption: "Addressing as CSI President",
    tag: "CSI President",
    description: "Leading the CSI student chapter at SVPCET, Nagpur.",
    objectPosition: "object-[50%_18%]",
  },
  {
    src: "/highlights/idea-pitch-arena.jpg",
    alt: "Idea Pitch Arena 2026 — Technotsav",
    caption: "Idea Pitch Arena 2026 Winner",
    tag: "Idea Pitch Arena",
    description: "Awarded top honor at Idea Pitch Arena 2026 during Technotsav.",
    objectPosition: "object-center",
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
      <section id="highlights" className="space-y-4">
        {showHeading && (
          <SectionHeading
            title="Highlights"
            icon={<Camera className="h-5 w-5 text-amber-500" />}
            action={
              <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                Featured Moments
              </span>
            }
          />
        )}

        <div
          className={
            variant === "grid"
              ? "grid grid-cols-1 sm:grid-cols-3 gap-3.5"
              : "flex gap-3.5 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-thin"
          }
        >
          {photos.map((photo, idx) => (
            <div
              key={idx}
              onClick={() => setLightbox(photo)}
              className={`group relative rounded-2xl overflow-hidden glass-card glass-card-interactive cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 flex flex-col h-full ${
                variant === "row" ? "min-w-[260px] snap-center shrink-0" : ""
              }`}
            >
              {/* Bigger Edge-to-Edge Photo Container */}
              <div className="relative aspect-[4/4] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-200/60 dark:border-neutral-800/60">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className={`object-cover ${photo.objectPosition || "object-center"} transition-transform duration-500 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Hover Maximize Action Badge */}
                <div className="absolute top-2.5 right-2.5 z-20 flex h-6.5 w-6.5 items-center justify-center rounded-full bg-black/55 text-white opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 backdrop-blur-md border border-white/20">
                  <Maximize2 className="h-3 w-3" />
                </div>
              </div>

              {/* Compact, Properly Aligned Card Body */}
              <div className="p-3 flex-1 flex flex-col items-start text-left gap-1.5">
                <span className="inline-flex items-center rounded-md bg-amber-500/10 px-1.5 py-0.5 text-[9px] font-mono font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300 border border-amber-500/20">
                  {photo.tag}
                </span>

                <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-50 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-snug">
                  {photo.caption}
                </h3>

                <p className="text-[11px] text-neutral-600 dark:text-neutral-400 leading-snug">
                  {photo.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute top-5 right-5 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 hover:scale-105 transition-all duration-200 backdrop-blur-md border border-white/20 cursor-pointer shadow-lg"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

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
                <span className="inline-flex items-center rounded-md bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-amber-300 border border-amber-500/25">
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
