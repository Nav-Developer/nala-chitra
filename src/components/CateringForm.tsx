"use client";

import { FormEvent, useState } from "react";
import { Calendar, CheckCircle2, MessageCircle, Phone, Users } from "lucide-react";
import { BUSINESS, Language } from "@/data/siteContent";

interface CateringFormProps {
  lang: Language;
}

export function CateringForm({ lang }: CateringFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const buildWhatsappHref = () => {
    const message =
      lang === "en"
        ? `Vanakkam Nalachitra Restaurant! I'd like to enquire about a Parcel / Bulk Catering Order:\n• Name: ${name}\n• Phone: ${phone}\n• Date: ${date}\n• Guests / Packs: ${guests}${notes ? `\n• Notes: ${notes}` : ""}`
        : `வணக்கம் நளசித்ரா உணவகம்! பார்சல் / மொத்த உணவு ஆர்டர் விவரம்:\n• பெயர்: ${name}\n• தொலைபேசி: ${phone}\n• தேதி: ${date}\n• நபர்கள் / எண்ணிக்கை: ${guests}${notes ? `\n• குறிப்பு: ${notes}` : ""}`;
    return `${BUSINESS.whatsappBase}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="catering" className="bg-[#FCF8EE] py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl border-2 border-[#C48F28]/45 bg-[#FFFDF7] shadow-md lg:grid lg:grid-cols-12">
          {/* Left Warm Info Panel */}
          <div className="flex flex-col justify-between bg-[#164B23] p-6 text-[#FCF8EE] sm:p-8 lg:col-span-5">
            <div>
              <span className="inline-block rounded-full bg-[#236B33] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F9EDD2]">
                {lang === "en" ? "Parcels & Event Orders" : "பார்சல் & விசேஷ ஆர்டர்கள்"}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
                {lang === "en"
                  ? "Bulk Tiffins, Family Functions & Group Travel"
                  : "குடும்ப நிகழ்வுகள் & குழு பயணப் பார்சல்கள்"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#E8F3EA]/90">
                {lang === "en"
                  ? "Need 15+ breakfast parcels for a Kodaikanal or Kumily trip, or traditional banana-leaf meals packed in clean food containers for a family gathering in Theni? Send your details below."
                  : "கொடைக்கானல் / குமுளி பயணக் குழுக்களுக்கும், தேனியில் நடைபெறும் குடும்ப விசேஷங்களுக்கும் சுகாதாரமான உணவுப் பெட்டிகளில் மொத்த ஆர்டர்கள் செய்து தரப்படும்."}
              </p>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-[#FCF8EE]/20 pt-5 text-sm">
              <p className="font-bold text-[#F3CA6B]">
                {lang === "en" ? "Prefer talking directly?" : "நேரடியாகப் பேச விருப்பமா?"}
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 font-bold text-[#FFFDF7] underline-offset-4 hover:underline"
              >
                <Phone className="h-4 w-4 text-[#D9A73E]" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center space-y-4 py-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E8F3EA] text-[#164B23]">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-extrabold text-[#2A150A]">
                  {lang === "en"
                    ? "Enquiry Ready! Send Directly on WhatsApp"
                    : "விவரங்கள் தயார்! வாட்ஸ்அப்பில் உடனே அனுப்பவும்"}
                </h3>
                <p className="text-sm text-[#593E2E]">
                  {lang === "en"
                    ? `Thank you, ${name}. Tap below to send your ${guests}-guest enquiry for ${date} directly to our kitchen desk on WhatsApp, or call us on ${BUSINESS.phoneDisplay}.`
                    : `நன்றி ${name}. ${date} தேதியில் ${guests} நபர்களுக்கான உங்கள் ஆர்டர் விவரத்தை கீழே கிளிக் செய்து வாட்ஸ்அப்பில் அனுப்பவும்.`}
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={buildWhatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#164B23] px-6 py-3 text-sm font-bold text-[#FCF8EE] shadow-sm hover:bg-[#1E5E2D]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                    <span>
                      {lang === "en" ? "Send on WhatsApp Now" : "வாட்ஸ்அப்பில் அனுப்பு"}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="min-h-[48px] rounded-full border border-[#C48F28]/50 px-5 py-3 text-sm font-bold text-[#2A150A] hover:bg-[#F4EBD4]"
                  >
                    {lang === "en" ? "Edit Details" : "விவரங்களை மாற்று"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[#2A150A]"
                    >
                      {lang === "en" ? "Your Name *" : "உங்கள் பெயர் *"}
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === "en" ? "e.g. Muruganandam" : "எ.கா. முருகானந்தம்"}
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#C48F28]/50 bg-[#FCF8EE] px-3.5 text-sm text-[#24140B] placeholder:text-[#593E2E]/60 focus:border-[#164B23] focus:outline-none focus:ring-2 focus:ring-[#164B23]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-[#2A150A]"
                    >
                      {lang === "en" ? "Phone / WhatsApp *" : "தொலைபேசி எண் *"}
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 98421 00000"
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#C48F28]/50 bg-[#FCF8EE] px-3.5 text-sm text-[#24140B] placeholder:text-[#593E2E]/60 focus:border-[#164B23] focus:outline-none focus:ring-2 focus:ring-[#164B23]/20"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-date"
                      className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2A150A]"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#164B23]" aria-hidden="true" />
                      {lang === "en" ? "Event / Pickup Date *" : "தேதி *"}
                    </label>
                    <input
                      id="enquiry-date"
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#C48F28]/50 bg-[#FCF8EE] px-3.5 text-sm text-[#24140B] focus:border-[#164B23] focus:outline-none focus:ring-2 focus:ring-[#164B23]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-guests"
                      className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2A150A]"
                    >
                      <Users className="h-3.5 w-3.5 text-[#164B23]" aria-hidden="true" />
                      {lang === "en" ? "Guest / Parcel Count *" : "நபர்கள் / பார்சல் எண்ணிக்கை *"}
                    </label>
                    <input
                      id="enquiry-guests"
                      type="number"
                      min={1}
                      required
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      placeholder={lang === "en" ? "e.g. 25" : "எ.கா. 25"}
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#C48F28]/50 bg-[#FCF8EE] px-3.5 text-sm text-[#24140B] placeholder:text-[#593E2E]/60 focus:border-[#164B23] focus:outline-none focus:ring-2 focus:ring-[#164B23]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-notes"
                    className="block text-xs font-bold uppercase tracking-wider text-[#2A150A]"
                  >
                    {lang === "en"
                      ? "Meal Preference / Pickup Time (Optional)"
                      : "உணவு விருப்பம் / நேரம் (விருப்பம்)"}
                  </label>
                  <input
                    id="enquiry-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      lang === "en"
                        ? "e.g. 25 Breakfast Oothappam & Idli parcels at 7:30 AM"
                        : "எ.கா. காலை 7:30 மணிக்கு 25 இட்லி-ஊத்தப்பம் பார்சல்"
                    }
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#C48F28]/50 bg-[#FCF8EE] px-3.5 text-sm text-[#24140B] placeholder:text-[#593E2E]/60 focus:border-[#164B23] focus:outline-none focus:ring-2 focus:ring-[#164B23]/20"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#164B23] px-6 py-3 text-sm font-extrabold text-[#FCF8EE] shadow-sm transition-transform hover:bg-[#1E5E2D] active:scale-[0.99]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D9A73E]" aria-hidden="true" />
                  <span>
                    {lang === "en"
                      ? "Prepare Bulk / Parcel Enquiry"
                      : "மொத்த ஆர்டர் விவரத்தை அனுப்புக"}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
