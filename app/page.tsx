import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#333332]">
      <Navbar />
      <CartDrawer />

      <main>
        <Hero />
        <Features />
        <Testimonials />
        <FAQ />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
