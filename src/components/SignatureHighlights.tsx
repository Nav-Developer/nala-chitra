import { ArrowRight } from "lucide-react";
import { HIGHLIGHTS, Language } from "@/data/siteContent";
import { OrnamentalDivider } from "./OrnamentalDivider";
import { VegIcon } from "./VegIcon";

interface SignatureHighlightsProps {
  lang: Language;
}

export function SignatureHighlights({ lang }: SignatureHighlightsProps) {
  return (
    <section className="bg-leaf-pattern py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#164B23]/25 bg-[#E8F3EA] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#164B23]">
            <VegIcon className="h-3 w-3" />
            {lang === "en" ? "Signature Kitchen" : "நளசித்ரா சிறப்புகள்"}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#2A150A] sm:text-4xl">
            {lang === "en"
              ? "Why Travellers & Families Love Stopping Here"
              : "குடும்பங்களும் பயணிகளும் விரும்பும் சிறப்பு உணவுகள்"}
          </h2>
          <OrnamentalDivider />
          <p
            className={
              lang === "en"
                ? "font-script text-2xl font-bold text-[#9E6E16]"
                : "font-tamil text-base font-bold text-[#9E6E16]"
            }
          >
            {lang === "en"
              ? "Good Food, Good Mood — served fresh every hour"
              : "நல்ல உணவு, நல்ல மனநிலை — ஒவ்வொரு வேளையும் புத்தம் புதிதாக"}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#C48F28]/45 bg-[#FFFDF7] shadow-[0_12px_30px_-14px_rgba(42,21,10,0.22)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#164B23]/50 hover:shadow-[0_20px_38px_-14px_rgba(22,75,35,0.25)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#2A150A]">
                <img
                  src={item.image}
                  alt={item.title[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#2A150A]/45 to-transparent"
                />
                <span className="absolute left-3 top-3 rounded-full border border-[#D9A73E]/60 bg-[#164B23]/95 px-3 py-1 text-[11px] font-bold text-[#FCF8EE] shadow-sm">
                  {item.badge[lang]}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-extrabold leading-snug text-[#2A150A]">
                  {item.title[lang]}
                </h3>
                <p
                  className={`mt-1.5 leading-snug text-[#9E6E16] ${
                    lang === "en"
                      ? "font-script text-lg font-bold"
                      : "font-tamil text-xs font-bold"
                  }`}
                >
                  “{item.quote[lang]}”
                </p>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#593E2E]">
                  {item.desc[lang]}
                </p>
                <a
                  href={item.id === "parcel" ? "#catering" : "#menu"}
                  className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-extrabold text-[#164B23] transition-colors hover:text-[#236B33]"
                >
                  <span>
                    {item.id === "parcel"
                      ? lang === "en"
                        ? "Enquire Bulk / Parcels"
                        : "மொத்த ஆர்டர் விசாரிக்க"
                      : lang === "en"
                      ? "Explore in Menu"
                      : "மெனுவில் பார்க்க"}
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
