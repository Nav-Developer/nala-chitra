"use client";

import { useState } from "react";
import { Language } from "@/data/siteContent";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/TrustStrip";
import { SignatureHighlights } from "@/components/SignatureHighlights";
import { MenuSection } from "@/components/MenuSection";
import { StorySection } from "@/components/StorySection";
import { WhyStopSection } from "@/components/WhyStopSection";
import { GallerySection } from "@/components/GallerySection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { CateringForm } from "@/components/CateringForm";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";

export default function HomePage() {
  const [lang, setLang] = useState<Language>("en");

  return (
    <div lang={lang} className="min-h-screen bg-[#FCF8EE] text-[#24140B]">
      <Navbar lang={lang} onToggleLang={setLang} />

      <main id="main-content">
        <HeroSection lang={lang} />
        <TrustStrip lang={lang} />
        <SignatureHighlights lang={lang} />
        <MenuSection lang={lang} />
        <StorySection lang={lang} />
        <WhyStopSection lang={lang} />
        <GallerySection lang={lang} />
        <ReviewsSection lang={lang} />
        <CateringForm lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} />
      <FloatingActions lang={lang} />
    </div>
  );
}
