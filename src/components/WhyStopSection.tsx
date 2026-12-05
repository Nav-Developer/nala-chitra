import { Car, Music, Navigation, PackageCheck, Trees, Users } from "lucide-react";
import { Language, WHY_STOP_FEATURES } from "@/data/siteContent";
import { OrnamentalDivider } from "./OrnamentalDivider";

interface WhyStopSectionProps {
  lang: Language;
}

const FEATURE_ICONS = {
  navigation: Navigation,
  car: Car,
  trees: Trees,
  users: Users,
  music: Music,
  package: PackageCheck,
} as const;

export function WhyStopSection({ lang }: WhyStopSectionProps) {
  return (
    <section className="bg-[#2A150A] py-14 text-[#FCF8EE] sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#D9A73E]/50 bg-[#4A2414] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F3CA6B]">
            {lang === "en" ? "Why Stop at Nalachitra" : "ஏன் நளசித்ராவைத் தேர்ந்தெடுக்க வேண்டும்?"}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#FFFDF7] sm:text-4xl">
            {lang === "en"
              ? "Designed for Happy Highway Halts"
              : "நெடுஞ்சாலைப் பயணிகளுக்கும் குடும்பங்களுக்கும் ஏற்ற இடம்"}
          </h2>
          <OrnamentalDivider tone="light" />
          <p className="mt-2 text-sm text-[#F4EBD4]/85 sm:text-base">
            {lang === "en"
              ? "Fine-dining warmth meets effortless NH 183 highway comfort between Dindigul, Theni, and Kumily."
              : "திண்டுக்கல் – தேனி – குமுளி சாலையில் வசதியான பார்க்கிங் மற்றும் மகிழ்ச்சியான உணவு அனுபவம்."}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_STOP_FEATURES.map((feature) => {
            const Icon =
              FEATURE_ICONS[feature.icon as keyof typeof FEATURE_ICONS] ?? Navigation;
            return (
              <div
                key={feature.id}
                className="rounded-3xl border border-[#D9A73E]/25 bg-[#3A1E10]/90 p-6 transition-colors hover:border-[#D9A73E]/60"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#164B23] text-[#F3CA6B] ring-1 ring-[#D9A73E]/40">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-[#FFFDF7]">
                  {feature.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F4EBD4]/85">
                  {feature.desc[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
