import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CLIENTS = [
  { name: "Nike", abbr: "NK" },
  { name: "Shopify", abbr: "SH" },
  { name: "Red Bull", abbr: "RB" },
  { name: "Glossier", abbr: "GL" },
  { name: "Spotify", abbr: "SP" },
  { name: "Notion", abbr: "NT" },
  { name: "Figma", abbr: "FG" },
  { name: "Stripe", abbr: "ST" },
  { name: "Mailchimp", abbr: "MC" },
  { name: "Hubspot", abbr: "HS" },
];

export default function ClientLogos() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: headingRef.current, start: "top 80%", once: true },
        }
      );

      gsap.fromTo(
        sectionRef.current?.querySelectorAll(".client-logo-item") ?? [],
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.08, duration: 0.5, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%", once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20"
      style={{ background: "var(--ace-black)", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}
    >
      <div className="container-ace">
        <div ref={headingRef} className="text-center mb-14">
          <span className="label-tag block mb-3">Trusted By</span>
          <h2
            className="text-2xl md:text-3xl font-bold"
            style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-white)" }}
          >
            Brands That Chose to{" "}
            <span className="text-gradient-gold">Build Differently</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {CLIENTS.map((client, i) => (
            <div
              key={i}
              className="client-logo-item flex items-center justify-center py-6 px-4 rounded-xl group cursor-none"
              style={{
                background: "var(--ace-card)",
                border: "1px solid rgba(255,255,255,0.05)",
                filter: "brightness(0.55)",
                transition: "filter 0.4s ease, border-color 0.4s ease, transform 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.filter = "brightness(1)";
                e.currentTarget.style.borderColor = "rgba(255,184,0,0.3)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.filter = "brightness(0.55)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div className="flex flex-col items-center gap-2">
                {/* Logo placeholder - styled text logo */}
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center font-black text-xs"
                  style={{
                    background: "rgba(255,184,0,0.15)",
                    color: "var(--ace-gold)",
                    fontFamily: "Syne, sans-serif",
                    letterSpacing: "0.05em",
                  }}
                >
                  {client.abbr}
                </div>
                <span
                  className="text-xs font-semibold tracking-wider"
                  style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-white)" }}
                >
                  {client.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-px"
          style={{ background: "rgba(255,255,255,0.06)", borderRadius: 16, overflow: "hidden" }}
        >
          {[
            { val: "150+", label: "Brands Partnered" },
            { val: "$50M+", label: "Revenue Generated" },
            { val: "12", label: "Industries Served" },
          ].map((stat, i) => (
            <div
              key={i}
              className="flex flex-col items-center py-8 px-6 text-center"
              style={{ background: "var(--ace-card)" }}
            >
              <span
                className="text-4xl font-black mb-1"
                style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-gold)" }}
              >
                {stat.val}
              </span>
              <span className="text-xs tracking-widest uppercase" style={{ color: "var(--ace-gray)" }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
