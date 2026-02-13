import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CustomGridFeatures from "@/components/CustomGridFeatures";
import PriceListSection from "@/components/PriceListSection";
import ParallaxDivider from "@/components/ParallaxDivider";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <CustomGridFeatures />
      <PriceListSection />
      <ParallaxDivider />
      <CTASection />
      <Footer />
    </main>
  );
}
