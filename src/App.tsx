import Navbar from "./components/Navbar";
import HeroSection from "./components/Hero";
import ServicesSection from "./components/Services";
import AboutSection from "./components/About";
import WhyUsSection from "./components/WhyUs";
import GallerySection from "./components/Gallery";
import TestimonialsSection from "./components/Testimonials";
import ContactSection from "./components/Contact";
import FooterSection from "./components/Footer";
import WhatsAppBubble from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <div className="min-h-screen selection:bg-gold selection:text-black">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <WhyUsSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
      <FooterSection />
      <WhatsAppBubble />
    </div>
  );
}


