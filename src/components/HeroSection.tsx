import {
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import { BUSINESS, HERO_COPY, Language } from "@/data/siteContent";
import { VegIcon } from "./VegIcon";

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const whatsappUrl = `${BUSINESS.whatsappBase}?text=${encodeURIComponent(
    lang === "en"
      ? "Vanakkam Nalachitra Restaurant! I would like to know about today's menu / table / parcel order."
      : "வணக்கம் நளசித்ரா உணவகம்! இன்றைய உணவுப் பட்டியல் / பார்சல் விவரம் தேவை."
  )}`;

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#2A150A] text-[#FCF8EE]"
    >
      {/* Full-width background image */}
      <img
        src="/images/banana-leaf-meal.webp"
        alt={
          lang === "en"
            ? "Traditional South Indian pure vegetarian meal served on a fresh green banana leaf at Nalachitra Restaurant"
            : "நளசித்ரா உணவகத்தில் வாழைஇலையில் பரிமாறப்படும் பாரம்பரிய சைவ சாப்பாடு"
        }
        className="absolute inset-0 -z-20 h-full w-full scale-[1.02] object-cover object-center"
        fetchPriority="high"
      />
      {/* Warm espresso + deep forest leaf scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1B0C05]/88 via-[#2A150A]/78 to-[#143D1D]/88 sm:bg-gradient-to-r sm:from-[#1B0C05]/94 sm:via-[#2A150A]/80 sm:to-[#164B23]/60"
      />
      {/* Subtle golden glow highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-[#D9A73E]/15 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-11 sm:px-6 sm:py-16 lg:grid-cols-12 lg:py-20">
        <div className="animate-soft-rise lg:col-span-8">
          {/* Top badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D9A73E]/70 bg-[#164B23]/95 px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#FCF8EE] shadow-sm">
              <VegIcon className="h-3.5 w-3.5" />
              {BUSINESS.pureVegLabel[lang]}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9A73E]/50 bg-[#2A150A]/85 px-3.5 py-1.5 text-xs font-semibold text-[#F9EDD2]">
              <Star
                className="h-3.5 w-3.5 fill-[#D9A73E] text-[#D9A73E]"
                aria-hidden="true"
              />
              {BUSINESS.rating} ★{" "}
              {lang === "en"
                ? `on Google (${BUSINESS.reviewCount} reviews)`
                : `Google (${BUSINESS.reviewCount})`}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FCF8EE]/25 bg-[#2A150A]/80 px-3.5 py-1.5 text-xs font-medium text-[#F9EDD2]">
              <Clock className="h-3.5 w-3.5 text-[#D9A73E]" aria-hidden="true" />
              {lang === "en"
                ? "Open daily 6 AM – 11 PM"
                : "தினமும் 6 AM – 11 PM"}
            </span>
          </div>

          {/* Tagline — handwritten Caveat in EN, refined Tamil expression in TA */}
          <p
            className={`mt-5 text-[#F3CA6B] ${
              lang === "en"
                ? "font-script text-2xl font-bold sm:text-3xl"
                : "font-tamil text-base font-bold tracking-wide sm:text-xl"
            }`}
          >
            {HERO_COPY.scriptTagline[lang]}
          </p>

          {/* Main headline — balanced scale for both EN and TA */}
          <h1
            className={`mt-2 font-extrabold tracking-tight text-[#FFFDF7] ${
              lang === "en"
                ? "text-3xl leading-[1.15] sm:text-5xl"
                : "font-tamil text-2xl leading-[1.28] sm:text-4xl lg:text-[40px]"
            }`}
          >
            {HERO_COPY.headline[lang]}
          </h1>

          {/* Bilingual sub-identity */}
          <div className="mt-3.5 inline-flex flex-wrap items-center gap-2 rounded-2xl border border-[#D9A73E]/30 bg-[#24140B]/70 px-3.5 py-2 text-xs font-semibold text-[#F9EDD2] backdrop-blur-xs sm:text-sm">
            <span className="font-tamil font-bold text-[#FFFDF7]">
              நளசித்ரா உணவகம்
            </span>
            <span className="text-[#D9A73E]">•</span>
            <span className="font-tamil font-bold text-[#D9A73E]">சைவம்</span>
            <span className="text-[#D9A73E]">•</span>
            <span className="text-[#8CE09E]">{BUSINESS.priceRange[lang]}</span>
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F4EBD4]/95 sm:text-base">
            {HERO_COPY.subcopy[lang]}
          </p>

          {/* Prominent CTA Bar */}
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <a
              href="#menu"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-b from-[#E5B852] to-[#C48F28] px-4 py-3 text-xs font-extrabold text-[#24140B] shadow-lg transition-transform hover:brightness-105 active:scale-[0.98] sm:px-6 sm:text-sm"
            >
              <UtensilsCrossed className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{HERO_COPY.ctaMenu[lang]}</span>
            </a>

            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#164B23] px-4 py-3 text-xs font-bold text-[#FCF8EE] ring-1 ring-[#D9A73E]/70 shadow-lg transition-all hover:bg-[#1E5E2D] active:scale-[0.98] sm:px-6 sm:text-sm"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[#F3CA6B]" aria-hidden="true" />
              <span>{HERO_COPY.ctaDirections[lang]}</span>
            </a>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#FCF8EE]/45 bg-[#2A150A]/85 px-4 py-3 text-xs font-bold text-[#FFFDF7] backdrop-blur-sm transition-colors hover:bg-[#4A2414] sm:px-6 sm:text-sm"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#D9A73E]" aria-hidden="true" />
              <span>{HERO_COPY.ctaCall[lang]}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#4ADE80]/50 bg-[#12381E]/90 px-4 py-3 text-xs font-bold text-[#E8F3EA] transition-colors hover:bg-[#164B23] sm:px-6 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
              <span>{HERO_COPY.ctaWhatsapp[lang]}</span>
            </a>
          </div>
        </div>

        {/* Desktop Heirloom Logo Medallion Card */}
        <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
          <div className="relative w-full max-w-[320px] rounded-[2rem] border-2 border-[#D9A73E]/70 bg-gradient-to-b from-[#FFFDF7] to-[#F7EED8] p-6 text-center text-[#24140B] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.55)]">
            <div className="rounded-[1.45rem] border border-[#164B23]/20 p-4">
              <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-full border-2 border-[#164B23] bg-white p-1.5 shadow-inner ring-4 ring-[#D9A73E]/30">
                <img
                  src="/images/logo.webp"
                  alt="Nalachitra Restaurant Official Emblem"
                  width={180}
                  height={180}
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
              <p className="font-tamil mt-3.5 text-lg font-extrabold text-[#2A150A]">
                நளசித்ரா உணவகம்
              </p>
              <p className="font-tamil text-xs font-extrabold tracking-wider text-[#9E6E16]">
                சைவம் · PURE VEG
              </p>
              <div className="mt-3 rounded-xl border border-[#164B23]/20 bg-[#E8F3EA] px-3 py-2 text-xs font-bold text-[#164B23]">
                {lang === "en"
                  ? "NH 183 · Meenakshipuram Vilakku, Theni"
                  : "NH 183 · மீனாட்சிபுரம் விலக்கு, தேனி"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Antique Gold Accent Rule */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-[#164B23] via-[#D9A73E] to-[#164B23]"
      />
    </section>
  );
}
