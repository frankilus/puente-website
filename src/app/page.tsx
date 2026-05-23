import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { TiersSection } from "@/components/sections/TiersSection";
import { CategoriesSection } from "@/components/sections/CategoriesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ConsultCTA } from "@/components/ui/ConsultCTA";

export const metadata: Metadata = {
  title: "Puente Health & Concierge — World-Class Care in Colombia",
  description:
    "Vetted dental and health providers in Colombia, fully coordinated by a bilingual concierge. Save 60–80% vs. US prices.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <HowItWorksSection />
      <TrustSection />
      <TiersSection />
      <CategoriesSection />
      <TestimonialsSection />
      <FAQSection />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <ConsultCTA />
      </div>
    </>
  );
}
