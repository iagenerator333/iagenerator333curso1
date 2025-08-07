import { useEffect } from "react";
import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import Features from "@/components/features";
import Testimonials from "@/components/testimonials";
import Pricing from "@/components/pricing";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Landing() {
  useEffect(() => {
    // Handle hash-based navigation when coming from other pages
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300); // Small delay to ensure components are rendered
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <section id="inicio">
        <Hero />
      </section>
      <section id="caracteristicas">
        <Features />
      </section>
      <section id="testimonios">
        <Testimonials />
      </section>
      <section id="precio">
        <Pricing />
      </section>
      <section id="contacto">
        <Contact />
      </section>
      <Footer />
    </div>
  );
}
