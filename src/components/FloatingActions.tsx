import { MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, Language } from "@/data/siteContent";

interface FloatingActionsProps {
  lang: Language;
}

export function FloatingActions({ lang }: FloatingActionsProps) {
  const whatsappUrl = `${BUSINESS.whatsappBase}?text=${encodeURIComponent(
    lang === "en"
      ? "Vanakkam Nalachitra Restaurant! I'd like to enquire about food / parcels / directions."
      : "வணக்கம் நளசித்ரா உணவகம்! உணவு / பார்சல் / வழித்தடம் விவரம் தேவை."
  )}`;

  return (
    <>
      {/* Desktop & Tablet Floating WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === "en" ? "Chat on WhatsApp" : "வாட்ஸ்அப்பில் பேச"}
        className="fixed bottom-5 right-5 z-50 hidden min-h-[54px] items-center gap-2.5 rounded-full border-2 border-[#FCF8EE] bg-[#164B23] px-5 py-3 text-sm font-extrabold text-[#FCF8EE] shadow-xl transition-transform hover:scale-105 hover:bg-[#1E5E2D] sm:inline-flex"
      >
        <MessageCircle className="h-5 w-5 text-[#4ADE80]" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>

      {/* Mobile Highway Quick-Bar (360px+ one-thumb Call, Directions, WhatsApp) */}
      <div
        role="region"
        aria-label={lang === "en" ? "Quick Highway Actions" : "விரைவு செயல்கள்"}
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[#C48F28]/45 bg-[#2A150A]/95 px-2.5 py-2 backdrop-blur-md sm:hidden"
      >
        <div className="grid grid-cols-3 gap-2">
          <a
            href={BUSINESS.phoneHref}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#D9A73E] px-2 text-xs font-extrabold text-[#24140B]"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{lang === "en" ? "Call" : "அழைக்க"}</span>
          </a>

          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#FCF8EE]/30 bg-[#3A1E10] px-2 text-xs font-bold text-[#FCF8EE]"
          >
            <MapPin className="h-4 w-4 shrink-0 text-[#F3CA6B]" aria-hidden="true" />
            <span>{lang === "en" ? "Map" : "வழி"}</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#164B23] px-2 text-xs font-extrabold text-[#FCF8EE]"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
            <span>{lang === "en" ? "WhatsApp" : "வாட்ஸ்அப்"}</span>
          </a>
        </div>
      </div>
    </>
  );
}
