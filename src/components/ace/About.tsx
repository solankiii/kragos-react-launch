import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TEAM_HIGHLIGHTS = [
  { number: "2019", label: "Founded" },
  { number: "40+", label: "Team Members" },
  { number: "6", label: "Countries" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading line draw
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0, transformOrigin: "left" },
        {
          scaleX: 1, duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true },
        }
      );

      // Left text reveal
      const leftEls = leftRef.current?.querySelectorAll(".reveal-el");
      if (leftEls) {
        gsap.fromTo(
          leftEls,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.15, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: leftRef.current, start: "top 75%", once: true },
          }
        );
      }

      // Right image + text
      gsap.fromTo(
        rightRef.current,
        { x: 60, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: rightRef.current, start: "top 75%", once: true },
        }
      );

      // Number counters
      const numbers = sectionRef.current?.querySelectorAll(".about-number");
      numbers?.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0, duration: 0.6, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-pad relative overflow-hidden"
      style={{ background: "var(--ace-black)" }}
    >
      {/* BG accent */}
      <div
        className="absolute -right-40 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(255,184,0,0.05) 0%, transparent 70%)" }}
      />

      <div className="container-ace">
        <div ref={lineRef} className="gold-line mb-16 md:mb-24" style={{ scaleX: 0 }} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left */}
          <div ref={leftRef}>
            <div className="reveal-el flex items-center gap-3 mb-6">
              <div className="w-8 h-px" style={{ background: "var(--ace-gold)" }} />
              <span className="label-tag">Our Story</span>
            </div>

            <h2 className="section-heading reveal-el mb-8" style={{ color: "var(--ace-white)" }}>
              Built Different.<br />
              <span className="text-gradient-gold">On Purpose.</span>
            </h2>

            <p
              className="reveal-el text-base leading-relaxed mb-6"
              style={{ color: "var(--ace-gray)", fontFamily: "Inter, sans-serif" }}
            >
              Ace House Media was built on a simple frustration: most agencies were too slow,
              too siloed, and too disconnected from real results. So we burned the playbook
              and started fresh.
            </p>

            <p
              className="reveal-el text-base leading-relaxed mb-10"
              style={{ color: "var(--ace-gray)", fontFamily: "Inter, sans-serif" }}
            >
              We embedded strategists with creators, placed data analysts next to content teams,
              and gave every client a dedicated growth squad. The result? An agency that moves
              at the speed of culture and delivers like a machine.
            </p>

            {/* Highlights */}
            <div className="reveal-el flex gap-8 mb-10">
              {TEAM_HIGHLIGHTS.map((item, i) => (
                <div key={i} className="about-number">
                  <div
                    className="text-3xl md:text-4xl font-black mb-1"
                    style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-gold)" }}
                  >
                    {item.number}
                  </div>
                  <div className="text-xs tracking-widest uppercase" style={{ color: "var(--ace-gray)" }}>
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            <button className="reveal-el btn-gold">
              Meet The Team
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Right */}
          <div ref={rightRef} className="relative">
            {/* Main image */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ aspectRatio: "4/5", background: "var(--ace-card)" }}
            >
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80"
                alt="Ace House Media team"
                className="w-full h-full object-cover"
                style={{ filter: "brightness(0.75) saturate(0.9)" }}
              />
              {/* Gold tint overlay */}
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(135deg, rgba(255,184,0,0.08) 0%, transparent 60%)" }}
              />
            </div>

            {/* Floating badge */}
            <div
              className="absolute -bottom-6 -left-6 p-5 rounded-2xl"
              style={{ background: "var(--ace-gold)", maxWidth: 200 }}
            >
              <div
                className="text-2xl font-black mb-1"
                style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-black)" }}
              >
                #1
              </div>
              <div
                className="text-xs font-semibold leading-tight"
                style={{ color: "rgba(10,10,10,0.7)", fontFamily: "Syne, sans-serif" }}
              >
                Rated Media Agency 2024
              </div>
            </div>

            {/* Floating stat */}
            <div
              className="absolute -top-6 -right-4 p-4 rounded-xl"
              style={{ background: "var(--ace-card)", border: "1px solid rgba(255,184,0,0.15)" }}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ background: "#22c55e" }}
                />
                <span
                  className="text-xs font-semibold"
                  style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-white)" }}
                >
                  Active Campaigns
                </span>
              </div>
              <div
                className="text-xl font-black mt-1"
                style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-gold)" }}
              >
                47
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
