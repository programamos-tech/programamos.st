import BrandsMatte from "@/components/BrandsMatte";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import OfferingsSection from "@/components/OfferingsSection";
import VideosCarousel from "@/components/VideosCarousel";
import WorkflowBoardSection from "@/components/WorkflowBoardSection";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-hero-black">
      <Navbar />
      <main className="flex min-h-0 flex-1 flex-col">
        <Hero />
        <OfferingsSection />
        <WorkflowBoardSection />
        <VideosCarousel />
        <BrandsMatte />
        <CtaSection />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
