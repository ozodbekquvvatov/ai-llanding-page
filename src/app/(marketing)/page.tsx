import Hero from "@/components/sections/hero";
import Features from "@/components/sections/features";
import PricingSection from "@/components/sections/pricing-section";
import Testimonials from "@/components/sections/testimonials";
import FAQ from "@/components/sections/faq";
import CTA from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <PricingSection />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
