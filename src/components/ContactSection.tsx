import { Clock, Instagram, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { BUSINESS, Language } from "@/data/siteContent";

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const whatsappHref = `${BUSINESS.whatsappBase}?text=${encodeURIComponent(
    lang === "en"
      ? "Vanakkam! I am on the Theni highway and would like directions or table/parcel info for Nalachitra Restaurant."
      : "வணக்கம்! தேனி நெடுஞ்சாலையில் நளசித்ரா உணவகத்திற்கான வழித்தடம் / உணவு விவரம் தேவை."
  )}`;

  return (
    <section
      id="contact"
      className="border-t border-[#C48F28]/30 bg-[#F4EBD4]/75 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#164B23] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FCF8EE]">
            {lang === "en" ? "Visit or Contact Us" : "முகவரி & தொடர்புக்கு"}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#2A150A] sm:text-4xl">
            {lang === "en"
              ? "Find Us on NH 183 · Meenakshipuram Vilakku"
              : "NH 183 · மீனாட்சிபுரம் விலக்கு, தேனி"}
          </h2>
          <p className="mt-2 text-sm text-[#593E2E] sm:text-base">
            {BUSINESS.addressHighwayNote[lang]}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Contact Details Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#C48F28]/45 bg-[#FFFDF7] p-6 shadow-sm sm:p-8 lg:col-span-5">
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8F3EA] text-[#164B23]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#164B23]">
                    {lang === "en" ? "Highway Address" : "முகவரி"}
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-[#2A150A]">
                    {BUSINESS.addressGoogle[lang]}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8F3EA] text-[#164B23]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#164B23]">
                    {lang === "en" ? "Opening Hours" : "திறந்திருக்கும் நேரம்"}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#2A150A]">
                    {BUSINESS.hours[lang]}
                  </p>
                  <p className="text-xs text-[#593E2E]">
                    {lang === "en"
                      ? "Morning Oothappam from 6 AM · Afternoon Banana-Leaf Meals · Night Tiffin"
                      : "காலை 6 முதல் டிபன் · மதியம் வாழைஇலை சாப்பாடு · இரவு 11 வரை"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8F3EA] text-[#164B23]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#164B23]">
                    {lang === "en" ? "Phone & Takeaway Desk" : "தொலைபேசி எண்"}
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="mt-1 inline-block text-lg font-extrabold text-[#2A150A] hover:text-[#164B23]"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#164B23] px-4 py-3 text-sm font-bold text-[#FCF8EE] shadow-xs hover:bg-[#1E5E2D]"
              >
                <Phone className="h-4 w-4 text-[#D9A73E]" aria-hidden="true" />
                <span>{lang === "en" ? "Call Now" : "அழைக்கவும்"}</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#D9A73E] px-4 py-3 text-sm font-extrabold text-[#24140B] shadow-xs hover:bg-[#E5B852]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{lang === "en" ? "WhatsApp Us" : "வாட்ஸ்அப்"}</span>
              </a>

              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#164B23]/40 bg-[#E8F3EA] px-4 py-2.5 text-sm font-bold text-[#164B23] hover:bg-[#164B23] hover:text-[#FCF8EE]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>{lang === "en" ? "Get Directions" : "வழித்தடம்"}</span>
              </a>

              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#C48F28]/50 bg-[#FCF8EE] px-4 py-2.5 text-sm font-bold text-[#2A150A] hover:bg-[#F9EDD2]"
              >
                <Instagram className="h-4 w-4 text-[#6B2D1F]" aria-hidden="true" />
                <span>{BUSINESS.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="overflow-hidden rounded-3xl border border-[#C48F28]/45 bg-[#FFFDF7] p-2 shadow-sm lg:col-span-7">
            <iframe
              title="Nalachitra Restaurant Pure Veg Location on Google Maps"
              src={BUSINESS.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full rounded-2xl border-0 sm:h-full sm:min-h-[420px]"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
