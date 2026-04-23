import { Navbar } from "../../../components/layout/Navbar";
import { Footer } from "../../../components/layout/Footer";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { WhyChooseUs } from "../components/WhyChooseUs";
import { Testimonials } from "../components/Testimonials";
import { Services } from "../components/Services";
import { FAQ } from "../components/FAQ";
import { Contact } from "../components/Contact";
import { Location } from "../components/Location";
import { WhatsAppWidget } from "../../../components/ui/WhatsAppWidget";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        <Hero />
        <About />
        <WhyChooseUs />
        <Testimonials />
        <Services />
        <FAQ />
        <Contact />
        <Location />
      </main>

      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
