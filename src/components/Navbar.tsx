"use client";

import { useState } from "react";
import { Clock, MapPin, Menu, Phone, Star, X } from "lucide-react";
import { BUSINESS, Language, NAV_LINKS } from "@/data/siteContent";

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
}

export function Navbar({ lang, onToggleLang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#C48F28]/35 bg-[#FCF8EE]/95 shadow-[0_4px_20px_-8px_rgba(42,21,10,0.14)] backdrop-blur-md">
      {/* Subtle Heritage Top Info Strip */}
      <div className="hidden border-b border-[#C48F28]/25 bg-[#164B23] text-[#F9EDD2] sm:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-1.5 text-[11px] font-semibold tracking-wide">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#D9A73E]" aria-hidden="true" />
              {BUSINESS.hours[lang]}
            </span>
            <span className="text-[#D9A73E]/60">•</span>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#F3CA6B]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#D9A73E]" aria-hidden="true" />
              {lang === "en"
                ? "NH 183, Meenakshipuram Vilakku, Theni"
                : "NH 183, மீனாட்சிபுரம் விலக்கு, தேனி"}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-[#F3CA6B]">
              <Star className="h-3 w-3 fill-current" aria-hidden="true" />
              {BUSINESS.rating} Google ({BUSINESS.reviewCount})
            </span>
            <span className="text-[#D9A73E]/60">•</span>
            <span>{BUSINESS.priceRange[lang]}</span>
          </div>
        </div>
      </div>

      {/* Main Nav Row */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-6 sm:py-2.5">
        {/* Brand Badge + Bilingual Name (never truncates) */}
        <a
          href="#home"
          className="flex min-w-0 shrink-0 items-center gap-2 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#164B23] sm:gap-2.5"
        >
          <img
            src="/images/logo.webp"
            alt="Nalachitra Restaurant Pure Veg Badge"
            width={48}
            height={48}
            className="h-9 w-9 shrink-0 rounded-full border-[1.5px] border-[#C48F28] bg-white object-cover shadow-sm sm:h-12 sm:w-12"
          />
          <div className="whitespace-nowrap leading-tight">
            <p className="text-[13px] font-extrabold tracking-tight text-[#2A150A] sm:text-base">
              {lang === "en" ? BUSINESS.brandName.en : BUSINESS.tamilBrand}
            </p>
            <p className="font-tamil text-[10px] font-bold text-[#164B23] sm:text-xs">
              {lang === "en" ? (
                <>
                  {BUSINESS.tamilBrand} ·{" "}
                  <span className="text-[#9E6E16]">{BUSINESS.tamilSub}</span>
                </>
              ) : (
                <>
                  {BUSINESS.tamilSub} ·{" "}
                  <span className="text-[#9E6E16]">PURE VEG</span>
                </>
              )}
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group relative whitespace-nowrap py-1 text-[13px] font-bold text-[#2A150A] transition-colors hover:text-[#164B23] focus:outline-none focus-visible:text-[#164B23] xl:text-sm"
            >
              {item.label[lang]}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-[#C48F28] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Actions: Language Toggle + Call Now + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full border border-[#C48F28]/60 bg-[#F4EBD4] p-0.5 text-[11px] font-bold shadow-inner sm:text-xs"
          >
            <button
              type="button"
              onClick={() => onToggleLang("en")}
              className={`min-h-[32px] rounded-full px-2 py-1 transition-all sm:min-h-[34px] sm:px-2.5 ${
                lang === "en"
                  ? "bg-[#164B23] text-[#FCF8EE] shadow-sm"
                  : "text-[#2A150A] hover:text-[#164B23]"
              }`}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang("ta")}
              className={`font-tamil min-h-[32px] whitespace-nowrap rounded-full px-2 py-1 transition-all sm:min-h-[34px] sm:px-2.5 ${
                lang === "ta"
                  ? "bg-[#164B23] text-[#FCF8EE] shadow-sm"
                  : "text-[#2A150A] hover:text-[#164B23]"
              }`}
              aria-pressed={lang === "ta"}
            >
              தமிழ்
            </button>
          </div>

          <a
            href={BUSINESS.phoneHref}
            className="hidden min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#164B23] px-4 py-2 text-xs font-extrabold text-[#FCF8EE] ring-1 ring-[#D9A73E]/50 shadow-sm transition-all hover:bg-[#1E5E2D] active:scale-[0.98] sm:inline-flex xl:text-sm"
          >
            <Phone className="h-4 w-4 text-[#F3CA6B]" aria-hidden="true" />
            <span>{lang === "en" ? "Call Now" : "அழைக்க"}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-full border border-[#C48F28]/55 bg-[#FFFDF7] text-[#2A150A] lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="border-t border-[#C48F28]/25 bg-[#FFFDF7] px-4 py-4 lg:hidden">
          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl border border-[#C48F28]/20 bg-[#F4EBD4]/60 px-3.5 py-2 text-sm font-bold text-[#2A150A] transition-colors hover:bg-[#E8F3EA] hover:text-[#164B23]"
              >
                {item.label[lang]}
              </a>
            ))}
          </nav>
          <a
            href={BUSINESS.phoneHref}
            className="mt-3 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#164B23] px-5 py-2.5 text-sm font-bold text-[#FCF8EE] sm:hidden"
          >
            <Phone className="h-4 w-4 text-[#F3CA6B]" aria-hidden="true" />
            <span>
              {lang === "en"
                ? `Call ${BUSINESS.phoneDisplay}`
                : `அழைக்க ${BUSINESS.phoneDisplay}`}
            </span>
          </a>
        </div>
      )}
    </header>
  );
}
