import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-platform-dark">
      <Navbar />
      <main className="flex min-h-0 flex-1 flex-col">
        <Hero />
      </main>
      <Footer />
    </div>
  );
}
