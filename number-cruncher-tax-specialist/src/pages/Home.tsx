import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Compliance from "@/components/Compliance";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0d1b2a] text-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Compliance />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
