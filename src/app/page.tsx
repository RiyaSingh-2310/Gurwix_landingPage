import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import ModulesSection from "@/components/ModulesSection";
import PortalEcosystem from "@/components/PortalEcosystem";
import ProductIntro from "@/components/ProductIntro";
import ScreenshotGallery from "@/components/ScreenshotGallery";
import WhyGurwix from "@/components/WhyGurwix";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProductIntro />
        <PortalEcosystem />
        <ScreenshotGallery />
        <ModulesSection />
        <HowItWorks />
        <WhyGurwix />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
