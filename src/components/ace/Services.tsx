import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    icon: "📱",
    title: "Social Media Management",
    desc: "We own your feeds. Strategy, scheduling, community growth, and analytics — executed daily to build real audiences that convert.",
    tag: "Always On",
  },
  {
    icon: "🎬",
    title: "Content Production",
    desc: "Studio-quality shoots, cinematic reels, and scroll-stopping graphics. We produce content that people actually watch.",
    tag: "Visual First",
  },
  {
    icon: "🚀",
    title: "Paid Advertising",
    desc: "Meta, Google, TikTok — we know the algorithms. ROAS-obsessed campaigns built for scale and performance.",
    tag: "ROI Focused",
  },
  {
    icon: "🧠",
    title: "Brand Strategy",
    desc: "Positioning, identity, messaging. We craft brand stories that resonate and architectures that stand the test of time.",
    tag: "Foundation",
  },
  {
    icon: "💻",
    title: "Website Development",
    desc: "High-converting, blazing-fast websites and landing pages. From concept to launch, we build digital homes worth visiting.",
    tag: "Always Live",
  },
  {
    icon: "🌟",
    title: "Influencer Marketing",
    desc: "Access to a curated network of creators. We manage end-to-end campaigns that authentically extend your brand's reach.",
    tag: "Network Power",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading
      gsap.fromTo(
        headingRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      // Cards stagger
      const cards = cardsRef.current?.querySelectorAll(".service-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 60, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.1, duration: 0.7, ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 75%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-pad relative"
      style={{ background: "var(--ace-black)" }}
    >
      <div className="container-ace">
        {/* Header */}
        <div ref={headingRef} className="mb-16 md:mb-20">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px" style={{ background: "var(--ace-gold)" }} />
            <span className="label-tag">What We Do</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="section-heading" style={{ color: "var(--ace-white)" }}>
              Everything You Need<br />
              <span className="text-gradient-gold">Under One Roof</span>
            </h2>
            <p
              className="max-w-sm text-base leading-relaxed"
              style={{ color: "var(--ace-gray)", fontFamily: "Inter, sans-serif" }}
            >
              No outsourcing. No gaps. Every service is handled in-house by specialists
              who eat, sleep, and breathe media.
            </p>
          </div>
        </div>

        {/* Cards grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {SERVICES.map((service, i) => (
            <div key={i} className="ace-card service-card p-7 group cursor-none">
              <div className="flex items-start justify-between mb-6">
                <div className="service-icon">{service.icon}</div>
                <span className="sticker-badge">{service.tag}</span>
              </div>
              <h3
                className="text-xl font-bold mb-3"
                style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-white)" }}
              >
                {service.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--ace-gray)", fontFamily: "Inter, sans-serif" }}
              >
                {service.desc}
              </p>
              <div
                className="mt-6 flex items-center gap-2 text-xs font-semibold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: "var(--ace-gold)" }}
              >
                Learn More
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
