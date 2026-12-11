import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import SituationPicker from "@/components/sections/SituationPicker";
import ServicesSection from "@/components/sections/ServicesSection";
import StockPillar from "@/components/sections/StockPillar";
import HowItWorks from "@/components/sections/HowItWorks";
import WhyUs from "@/components/sections/WhyUs";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SituationPicker />
        <ServicesSection />
        <StockPillar />
        <HowItWorks />
        <WhyUs />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
