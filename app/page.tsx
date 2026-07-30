import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DesignStyles from "@/components/DesignStyles";
import WhyWebsite from "@/components/WhyWebsite";
import ServicesSection from "@/components/ServicesSection";
import FeaturesSection from "@/components/FeaturesSection";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import LeadForm from "@/components/LeadForm";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <HeroSection />
      <DesignStyles />
      <WhyWebsite />
      <ServicesSection />
      <FeaturesSection />
      <PricingSection />
      <FAQSection />
      <LeadForm />
      <FinalCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
