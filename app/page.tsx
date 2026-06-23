import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarqueeStrip from "@/components/MarqueeStrip";
import AboutSection from "@/components/AboutSection";
import CollectionsGrid from "@/components/CollectionsGrid";
import FeaturedProducts from "@/components/FeaturedProducts";
import SpotlightSection from "@/components/SpotlightSection";
import TrustBar from "@/components/TrustBar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <MarqueeStrip />
      <AboutSection />
      <CollectionsGrid />
      <FeaturedProducts />
      <SpotlightSection />
      <TrustBar />
      <Footer />
    </main>
  );
}
