import { Award, Flame, Heart, Leaf, ShieldCheck, Sprout } from "lucide-react";
import { Language, TRUST_BADGES } from "@/data/siteContent";

interface TrustStripProps {
  lang: Language;
}

const ICONS = {
  leaf: Leaf,
  shield: ShieldCheck,
  flame: Flame,
  sprout: Sprout,
  heart: Heart,
  award: Award,
} as const;

export function TrustStrip({ lang }: TrustStripProps) {
  return (
    <section
      aria-label={lang === "en" ? "Quality and Purity Promises" : "தரம் மற்றும் நம்பிக்கை"}
      className="border-b border-[#C48F28]/30 bg-gradient-to-b from-[#F4EBD4] to-[#FCF8EE] py-7 sm:py-9"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {TRUST_BADGES.map((badge) => {
            const Icon = ICONS[badge.icon as keyof typeof ICONS] ?? Leaf;
            return (
              <div
                key={badge.id}
                className="flex h-full flex-col items-center justify-start rounded-2xl border border-[#C48F28]/40 bg-[#FFFDF7] px-3 py-4 text-center shadow-[0_6px_18px_-10px_rgba(42,21,10,0.2)] transition-transform hover:-translate-y-0.5"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#164B23]/20 bg-[#E8F3EA] text-[#164B23]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-2.5 text-xs font-extrabold leading-snug text-[#2A150A] sm:text-[13px]">
                  {badge.title[lang]}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[#593E2E]">
                  {badge.desc[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
