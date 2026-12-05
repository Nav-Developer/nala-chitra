"use client";

import { useState } from "react";
import { Expand, X } from "lucide-react";
import { GALLERY_ITEMS, GalleryItem, Language } from "@/data/siteContent";
import { OrnamentalDivider } from "./OrnamentalDivider";

interface GallerySectionProps {
  lang: Language;
}

export function GallerySection({ lang }: GallerySectionProps) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="bg-leaf-pattern py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E8F3EA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#164B23]">
            {lang === "en" ? "Photo Gallery" : "உணவகக் காட்சிகள்"}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#2A150A] sm:text-4xl">
            {lang === "en"
              ? "A Glimpse of Our Space & Plate"
              : "எங்கள் உணவகம் & சுவைகளின் காட்சி"}
          </h2>
          <OrnamentalDivider />
          <p className="mt-2 text-sm text-[#593E2E] sm:text-base">
            {lang === "en"
              ? "From our brick-and-wood highway facade to gleaming steel tumblers and fresh banana leaves."
              : "செங்கல்-மர முகப்பு முதல் வாழைஇலை சாப்பாடு மற்றும் எவர்சில்வர் டம்ளர் தேநீர் வரை."}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group relative overflow-hidden rounded-3xl border border-[#C48F28]/45 bg-[#2A150A] text-left shadow-[0_12px_28px_-14px_rgba(42,21,10,0.28)] transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#164B23]"
            >
              <img
                src={item.src}
                alt={item.alt[lang]}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1E0E06]/88 via-[#1E0E06]/15 to-transparent"
              />
              <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FCF8EE]/90 text-[#2A150A] opacity-90 transition-transform group-hover:scale-105">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <span className="inline-block rounded-full bg-[#164B23]/90 px-2.5 py-0.5 text-[11px] font-bold text-[#F9EDD2]">
                  {item.category[lang]}
                </span>
                <p className="mt-1.5 text-sm font-bold text-[#FFFDF7] sm:text-base">
                  {item.caption[lang]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.caption[lang]}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1E0E06]/90 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#D9A73E]/50 bg-[#2A150A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FCF8EE] text-[#2A150A] shadow-md hover:bg-[#F9EDD2]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selected.src}
              alt={selected.alt[lang]}
              className="max-h-[75vh] w-full object-contain bg-black/40"
            />
            <div className="px-5 py-4 text-[#FCF8EE]">
              <p className="text-xs font-bold uppercase tracking-wider text-[#D9A73E]">
                {selected.category[lang]}
              </p>
              <p className="mt-1 text-base font-bold">{selected.caption[lang]}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
