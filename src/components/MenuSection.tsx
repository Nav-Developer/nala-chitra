"use client";

import { useState } from "react";
import { Clock, Info, Phone } from "lucide-react";
import {
  BUSINESS,
  Language,
  MENU_CATEGORIES,
  MENU_NOTE,
  MenuCategoryId,
} from "@/data/siteContent";
import { VegIcon } from "./VegIcon";

interface MenuSectionProps {
  lang: Language;
}

export function MenuSection({ lang }: MenuSectionProps) {
  const [activeTab, setActiveTab] = useState<MenuCategoryId>("breakfast");

  const currentCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeTab) ?? MENU_CATEGORIES[0];

  return (
    <section
      id="menu"
      className="border-t border-[#C48F28]/30 bg-gradient-to-b from-[#F4EBD4]/75 to-[#FCF8EE] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#164B23] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FCF8EE]">
              <VegIcon className="h-3 w-3" />
              {lang === "en" ? "100% Pure Veg Menu" : "100% சுத்த சைவ உணவுப் பட்டியல்"}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#2A150A] sm:text-4xl">
              {lang === "en"
                ? "Fresh From Dawn Till Night"
                : "அதிகாலை முதல் இரவு வரை"}
            </h2>
            <p className="mt-1.5 text-sm text-[#593E2E] sm:text-base">
              {lang === "en"
                ? "Wholesome South Indian favourites priced kindly at ₹1–200 per person."
                : "நபருக்கு ₹1–200 என்ற நியாயமான விலையில் சுத்த சைவ உணவுகள்."}
            </p>
          </div>

          <a
            href={BUSINESS.phoneHref}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[#164B23] bg-[#FFFDF7] px-5 py-2 text-sm font-bold text-[#164B23] shadow-xs transition-colors hover:bg-[#164B23] hover:text-[#FCF8EE]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{lang === "en" ? "Order / Pre-Book" : "ஆர்டர் செய்ய"}</span>
          </a>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label={lang === "en" ? "Menu Categories" : "உணவுப் பிரிவுகள்"}
          className="mt-7 flex gap-2 overflow-x-auto pb-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeTab;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(category.id)}
                className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-full px-5 py-2 text-sm font-bold transition-all ${
                  isActive
                    ? "bg-[#164B23] text-[#FCF8EE] ring-2 ring-[#C48F28]/60 shadow-sm"
                    : "border border-[#C48F28]/50 bg-[#FFFDF7] text-[#2A150A] hover:bg-[#F9EDD2]"
                }`}
              >
                {category.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Heritage Framed Menu Card */}
        <div
          role="tabpanel"
          className="mt-4 rounded-[1.75rem] border-2 border-[#C48F28]/50 bg-[#FFFDF7] p-1.5 shadow-[0_14px_34px_-16px_rgba(42,21,10,0.22)]"
        >
          <div className="overflow-hidden rounded-[1.35rem] border border-[#164B23]/15">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C48F28]/30 bg-gradient-to-r from-[#2A150A] to-[#4A2414] px-5 py-3.5 text-[#FCF8EE]">
              <h3 className="text-base font-extrabold tracking-wide sm:text-lg">
                {currentCategory.label[lang]}
              </h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9A73E]/50 bg-[#164B23] px-3 py-1 text-xs font-bold text-[#F9EDD2]">
                <Clock className="h-3.5 w-3.5 text-[#D9A73E]" aria-hidden="true" />
                {currentCategory.timing[lang]}
              </span>
            </div>

            <ul className="divide-y divide-[#C48F28]/20">
              {currentCategory.items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#FCF8EE]"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <VegIcon className="mt-1 h-4 w-4" />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-base font-bold text-[#2A150A]">
                          {item.name[lang]}
                        </p>
                        {item.tag && (
                          <span className="rounded-full border border-[#C48F28]/35 bg-[#F9EDD2] px-2.5 py-0.5 text-[11px] font-bold text-[#8B5E12]">
                            {item.tag[lang]}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[#593E2E]">
                        {item.description[lang]}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-xl border border-[#164B23]/20 bg-[#E8F3EA] px-3.5 py-1 text-sm font-extrabold text-[#164B23]">
                    {item.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Indicative Menu Note */}
        <p className="mt-4 flex items-start gap-2 rounded-2xl border border-[#C48F28]/35 bg-[#FFFDF7] px-4 py-3 text-xs leading-relaxed text-[#593E2E]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9E6E16]" aria-hidden="true" />
          <span>{MENU_NOTE[lang]}</span>
        </p>
      </div>
    </section>
  );
}
