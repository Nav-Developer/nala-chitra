import { HeartHandshake, Sparkles } from "lucide-react";
import { Language, STORY_COPY } from "@/data/siteContent";

interface StorySectionProps {
  lang: Language;
}

export function StorySection({ lang }: StorySectionProps) {
  return (
    <section id="about" className="bg-[#FCF8EE] py-14 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        {/* Visual Card */}
        <div className="relative lg:col-span-5">
          <div className="overflow-hidden rounded-[2rem] border-2 border-[#C48F28]/55 bg-[#FFFDF7] p-2.5 shadow-[0_18px_40px_-16px_rgba(42,21,10,0.25)]">
            <img
              src="/images/dining-hall.webp"
              alt={
                lang === "en"
                  ? "Warm family dining space at Nalachitra Restaurant Pure Veg"
                  : "நளசித்ரா உணவகத்தின் குடும்ப உணவுக்கூடம்"
              }
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
            />
          </div>

          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#C48F28]/45 bg-[#FFFDF7] p-4 shadow-md sm:absolute sm:-bottom-5 sm:left-6 sm:right-6 sm:mt-0 sm:bg-[#FFFDF7]/95 sm:backdrop-blur-sm">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#164B23] text-[#F3CA6B]">
              <HeartHandshake className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#164B23]">
                {lang === "en" ? "Family-Owned & Run" : "குடும்ப நடத்தும் உணவகம்"}
              </p>
              <p className="text-xs font-semibold text-[#2A150A]">
                {lang === "en"
                  ? "Personal care from our kitchen to your banana leaf"
                  : "எங்கள் சமையலறையிலிருந்து உங்கள் வாழைஇலை வரை அன்பான கவனிப்பு"}
              </p>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div className="lg:col-span-7 lg:pl-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C48F28]/40 bg-[#F9EDD2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#8B5E12]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {STORY_COPY.eyebrow[lang]}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#2A150A] sm:text-4xl">
            {STORY_COPY.title[lang]}
          </h2>

          <p
            className={`mt-3 leading-snug text-[#164B23] ${
              lang === "en"
                ? "font-script text-2xl font-bold sm:text-3xl"
                : "font-tamil text-base font-bold sm:text-xl"
            }`}
          >
            {STORY_COPY.scriptQuote[lang]}
          </p>

          <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#593E2E] sm:text-base">
            {STORY_COPY.paragraphs[lang].map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {STORY_COPY.pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#C48F28]/40 bg-[#FFFDF7] p-4 shadow-xs"
              >
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#164B23]">
                  {pillar.label[lang]}
                </p>
                <p className="mt-1 text-sm font-bold text-[#2A150A]">
                  {pillar.value[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
