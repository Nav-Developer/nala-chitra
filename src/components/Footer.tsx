import { ExternalLink, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, Language, NAV_LINKS } from "@/data/siteContent";

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="border-t-4 border-[#C48F28] bg-[#2A150A] pb-24 pt-12 text-[#F4EBD4] sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Brand Column with Badge */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/logo.webp"
                alt="Nalachitra Restaurant Pure Veg Emblem"
                width={68}
                height={68}
                loading="lazy"
                className="h-16 w-16 shrink-0 rounded-full border-2 border-[#D9A73E] bg-white object-contain p-0.5 shadow-md"
              />
              <div>
                <p className="text-lg font-extrabold text-[#FFFDF7]">
                  {BUSINESS.brandName.en}
                </p>
                <p className="font-tamil text-sm font-bold text-[#F3CA6B]">
                  {BUSINESS.tamilBrand} · {BUSINESS.tamilSub}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#8CE09E]">
                  {BUSINESS.pureVegLabel[lang]} · {BUSINESS.rating} ★ Google
                </p>
              </div>
            </div>
            <p
              className={`mt-4 text-[#F3CA6B] ${
                lang === "en"
                  ? "font-script text-xl font-bold"
                  : "font-tamil text-sm font-semibold"
              }`}
            >
              {lang === "en"
                ? "“Tea is not just a drink... It's an Emotion! Simple Food... Big Happiness!”"
                : "“தேநீர் என்பது வெறும் பானம் அல்ல... அது ஒரு உணர்வு! எளிய உணவு... நிறைவான மகிழ்ச்சி!”"}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#D9A73E]">
              {lang === "en" ? "Quick Links" : "விரைவு இணைப்புகள்"}
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm md:grid-cols-1">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-block py-1 text-[#F4EBD4]/90 transition-colors hover:text-[#F3CA6B]"
                  >
                    {item.label[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Socials */}
          <div className="md:col-span-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#D9A73E]">
              {lang === "en" ? "Highway Location & Socials" : "முகவரி & சமூக வலைதளம்"}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#F4EBD4]/90">
              {BUSINESS.addressGoogle[lang]}
            </p>
            <p className="mt-2 text-xs font-semibold text-[#F3CA6B]">
              {BUSINESS.hours[lang]}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={BUSINESS.phoneHref}
                aria-label="Call Nalachitra Restaurant"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#164B23] px-3.5 py-2 text-xs font-bold text-[#FCF8EE] hover:bg-[#1E5E2D]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D9A73E]" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Nalachitra Restaurant"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#D9A73E]/40 bg-[#3A1E10] px-3.5 py-2 text-xs font-bold text-[#FCF8EE] hover:bg-[#4A2414]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @nalachitra_restaurant"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#D9A73E]/40 bg-[#3A1E10] px-3.5 py-2 text-xs font-bold text-[#FCF8EE] hover:bg-[#4A2414]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#F3CA6B]" aria-hidden="true" />
                @nalachitra_restaurant
              </a>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Directions on Google Maps"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#D9A73E]/40 bg-[#3A1E10] px-3.5 py-2 text-xs font-bold text-[#FCF8EE] hover:bg-[#4A2414]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#F3CA6B]" aria-hidden="true" />
                Maps
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Developer Credit */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#D9A73E]/25 pt-6 text-center text-xs text-[#F4EBD4]/80 md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} Nalachitra Restaurant (Pure Veg) · நளசித்ரா உணவகம்.{" "}
            {lang === "en" ? "All rights reserved." : "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை."}
          </p>

          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs">
            <span className="text-[#F4EBD4]/75">Design &amp; Developed by</span>
            <a
              href="https://naveenkumar.site"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[#F3CA6B] underline decoration-[#D9A73E]/50 underline-offset-4 transition-colors hover:text-[#FFFDF7]"
            >
              naveenkumar.site
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            <span className="text-[#D9A73E]/60">·</span>
            <a
              href="https://www.instagram.com/nk_freaky/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[#F3CA6B] underline decoration-[#D9A73E]/50 underline-offset-4 transition-colors hover:text-[#FFFDF7]"
            >
              <Instagram className="h-3 w-3" aria-hidden="true" />
              @nk_freaky
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
