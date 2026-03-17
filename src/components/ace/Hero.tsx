import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const STATS = [
  { value: "150+", label: "Brands Scaled" },
  { value: "3.2B", label: "Impressions" },
  { value: "98%", label: "Client Retention" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    // Heading lines reveal
    const lines = headingRef.current?.querySelectorAll(".word-wrap");
    if (lines) {
      tl.fromTo(
        Array.from(lines).map((el) => el.querySelector(".word-inner")),
        { y: "100%", opacity: 0 },
        { y: "0%", opacity: 1, stagger: 0.12, duration: 1, ease: "power4.out" }
      );
    }

    tl.fromTo(
      subRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
      "-=0.4"
    )
      .fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
        "-=0.3"
      )
      .fromTo(
        statsRef.current?.querySelectorAll(".stat-item") ?? [],
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: "power3.out" },
        "-=0.3"
      )
      .fromTo(
        scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        "-=0.2"
      );

    return () => { tl.kill(); };
  }, []);

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToWork = () => {
    document.querySelector("#portfolio")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-end overflow-hidden"
      style={{ background: "var(--ace-black)" }}
    >
      {/* Video background */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-20"
          style={{ filter: "brightness(0.6) saturate(0.8)" }}
        >
          <source
            src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            type="video/mp4"
          />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.4) 0%, rgba(10,10,10,0.2) 40%, rgba(10,10,10,0.85) 80%, rgba(10,10,10,1) 100%)",
          }}
        />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 z-0 grid-bg opacity-40" />

      {/* Gold accent glow */}
      <div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle, rgba(255,184,0,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="container-ace relative z-10 pb-16 md:pb-24 pt-32">
        {/* Label */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-px" style={{ background: "var(--ace-gold)" }} />
          <span className="label-tag">Full-Service Media Agency</span>
        </div>

        {/* Heading */}
        <div ref={headingRef} className="mb-8 max-w-5xl">
          <div className="word-wrap block">
            <div className="word-inner display-heading" style={{ color: "var(--ace-white)" }}>
              We Don't Just
            </div>
          </div>
          <div className="word-wrap block">
            <div className="word-inner display-heading text-gradient-gold">
              Market.
            </div>
          </div>
          <div className="word-wrap block">
            <div className="word-inner display-heading" style={{ color: "var(--ace-white)" }}>
              We Build Empires.
            </div>
          </div>
        </div>

        {/* Sub */}
        <p
          ref={subRef}
          className="text-lg md:text-xl max-w-xl mb-10 leading-relaxed"
          style={{ color: "var(--ace-gray)", fontFamily: "Inter, sans-serif" }}
        >
          A creative powerhouse turning bold ideas into revenue-generating machines.
          Strategy. Content. Growth. All under one roof.
        </p>

        {/* CTA */}
        <div ref={ctaRef} className="flex flex-wrap items-center gap-4 mb-20">
          <button onClick={scrollToContact} className="btn-gold">
            Let's Talk
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button onClick={scrollToWork} className="btn-outline">
            View Our Work
          </button>
        </div>

        {/* Stats row */}
        <div
          ref={statsRef}
          className="flex flex-wrap gap-x-12 gap-y-6 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          {STATS.map((s) => (
            <div key={s.label} className="stat-item">
              <div
                className="font-black text-3xl md:text-4xl"
                style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-gold)" }}
              >
                {s.value}
              </div>
              <div className="text-xs mt-1 tracking-wider uppercase" style={{ color: "var(--ace-gray)" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 right-8 md:right-16 flex flex-col items-center gap-2 z-10"
      >
        <span className="label-tag" style={{ writingMode: "vertical-rl" }}>
          Scroll
        </span>
        <div className="scroll-bounce" style={{ color: "var(--ace-gold)" }}>
          <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
            <path d="M8 1v18M2 13l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}
