import { ExternalLink, Quote, Star } from "lucide-react";
import { BUSINESS, Language, REVIEWS } from "@/data/siteContent";

interface ReviewsSectionProps {
  lang: Language;
}

export function ReviewsSection({ lang }: ReviewsSectionProps) {
  return (
    <section
      id="reviews"
      className="border-t border-[#C48F28]/25 bg-[#F4EBD4]/60 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Google Rating Summary Banner */}
        <div className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-[#C48F28]/45 bg-[#FFFDF7] p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-[#164B23] text-[#FCF8EE] shadow-sm">
              <span className="text-2xl font-extrabold leading-none">
                {BUSINESS.rating}
              </span>
              <span className="mt-1 flex items-center gap-0.5 text-[#D9A73E]">
                <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              </span>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#164B23]">
                {lang === "en" ? "Google Guest Rating" : "Google வாடிக்கையாளர் மதிப்பீடு"}
              </p>
              <h2 className="mt-0.5 text-xl font-extrabold text-[#2A150A] sm:text-2xl">
                {lang === "en"
                  ? `Loved by ${BUSINESS.reviewCount}+ Happy Travellers & Families`
                  : `${BUSINESS.reviewCount}+ பயணிகள் & குடும்பங்களின் நம்பிக்கை`}
              </h2>
              <div className="mt-1 flex items-center gap-1 text-[#D9A73E]">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
                <span className="ml-1.5 text-xs font-semibold text-[#593E2E]">
                  {lang === "en"
                    ? `${BUSINESS.rating} out of 5 stars (${BUSINESS.reviewCount} reviews)`
                    : `5-க்கு ${BUSINESS.rating} நட்சத்திரங்கள் (${BUSINESS.reviewCount} மதிப்புரைகள்)`}
                </span>
              </div>
            </div>
          </div>

          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[#164B23] bg-[#E8F3EA] px-5 py-2.5 text-sm font-bold text-[#164B23] transition-colors hover:bg-[#164B23] hover:text-[#FCF8EE]"
          >
            <span>
              {lang === "en" ? "View on Google Maps" : "Google Maps-ல் பார்க்க"}
            </span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Review Cards */}
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col rounded-3xl border border-[#C48F28]/35 bg-[#FFFDF7] p-6 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[#D9A73E]">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </span>
                <Quote className="h-5 w-5 text-[#C48F28]/60" aria-hidden="true" />
              </div>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#24140B]">
                “{review.text[lang]}”
              </p>

              <div className="mt-5 border-t border-[#C48F28]/20 pt-3.5">
                <p className="text-sm font-extrabold text-[#2A150A]">{review.author}</p>
                <p className="text-xs text-[#593E2E]">{review.context[lang]}</p>
                <span className="mt-2 inline-block rounded-full bg-[#E8F3EA] px-2.5 py-0.5 text-[11px] font-bold text-[#164B23]">
                  {review.dishTag[lang]}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
