import { useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import CustomCursor from "@/components/ace/CustomCursor";
import Preloader from "@/components/ace/Preloader";
import Navbar from "@/components/ace/Navbar";
import Hero from "@/components/ace/Hero";
import MarqueeBanner from "@/components/ace/MarqueeBanner";
import Services from "@/components/ace/Services";
import Portfolio from "@/components/ace/Portfolio";
import ClientLogos from "@/components/ace/ClientLogos";
import About from "@/components/ace/About";
import Testimonials from "@/components/ace/Testimonials";
import Contact from "@/components/ace/Contact";
import Footer from "@/components/ace/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function AceHouse() {
  const [loading, setLoading] = useState(true);

  const handlePreloaderComplete = () => {
    setLoading(false);
    // Refresh ScrollTrigger after preloader exits
    setTimeout(() => ScrollTrigger.refresh(), 100);
  };

  useEffect(() => {
    // Configure smooth scroll
    gsap.config({ nullTargetWarn: false });
  }, []);

  return (
    <>
      <CustomCursor />

      {loading && <Preloader onComplete={handlePreloaderComplete} />}

      <div
        className="min-h-screen"
        style={{
          background: "var(--ace-black)",
          opacity: loading ? 0 : 1,
          transition: "opacity 0.3s ease",
        }}
      >
        <Navbar />

        <main>
          {/* 1. Hero */}
          <Hero />

          {/* 2. Marquee Banner — after hero */}
          <MarqueeBanner />

          {/* 3. Services */}
          <Services />

          {/* 4. Marquee (reversed, dark) */}
          <MarqueeBanner
            reverse
            background="var(--ace-dark)"
            textColor="rgba(255,255,255,0.35)"
            speed={20}
          />

          {/* 5. Portfolio Grid */}
          <Portfolio />

          {/* 6. Client Logo Grid */}
          <ClientLogos />

          {/* 7. About */}
          <About />

          {/* 8. Marquee before testimonials */}
          <MarqueeBanner
            items={["Built Different", "Results Driven", "Always On", "Creative First", "Data Backed", "Culture Forward"]}
            background="rgba(255,184,0,0.06)"
            textColor="rgba(255,184,0,0.6)"
            speed={22}
          />

          {/* 9. Testimonials */}
          <Testimonials />

          {/* 10. Contact */}
          <Contact />
        </main>

        {/* 11. Footer */}
        <Footer />
      </div>
    </>
  );
}
