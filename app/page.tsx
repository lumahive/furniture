import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import AdvantagesSection from "@/components/AdvantagesSection";
import CustomFurnitureSection from "@/components/CustomFurnitureSection";
import GallerySection from "@/components/GallerySection";
import CtaSection from "@/components/CtaSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[var(--color-background)]">
      <Navbar />
      <Hero />
      <CategorySection />
      <AdvantagesSection />
      <CustomFurnitureSection />
      <GallerySection />
      <CtaSection />
      <ContactSection />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
