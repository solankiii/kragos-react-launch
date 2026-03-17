import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    quote:
      "Ace House took us from 12k followers to 280k in 8 months. Their content strategy is unlike anything we've seen. Real storytelling, real growth.",
    name: "Jordan Pierce",
    title: "Founder, Empire Fitness",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
    rating: 5,
    metric: "23x follower growth",
  },
  {
    quote:
      "The paid ads team delivered a 12x ROAS in month two. We stopped guessing and started scaling. Best investment we've ever made in our marketing stack.",
    name: "Maya Chen",
    title: "CMO, TechFlow SaaS",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&q=80",
    rating: 5,
    metric: "12x ROAS",
  },
  {
    quote:
      "They don't just create content — they create moments. Our brand recognition skyrocketed after one campaign with Ace House. Absolutely world class.",
    name: "Marcus Webb",
    title: "CEO, Street Culture Co.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80",
    rating: 5,
    metric: "500k new followers",
  },
  {
    quote:
      "Working with Ace House feels like having an elite in-house team. They're fast, strategic, and deliver quality that makes our competitors look slow.",
    name: "Priya Sharma",
    title: "Director of Marketing, Luxe Skincare",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&q=80",
    rating: 5,
    metric: "2M+ reel views",
  },
];

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="var(--ace-gold)">
          <path d="M7 1l1.8 3.6L13 5.35l-3 2.92.7 4.1L7 10.35l-3.7 1.92.7-4.1L1 5.35l4.2-.75L7 1z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: headingRef.current, start: "top 80%", once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const goTo = (index: number) => {
    if (transitioning || index === active) return;
    setTransitioning(true);
    gsap.to(cardRef.current, {
      opacity: 0, y: 20, duration: 0.25, ease: "power2.in",
      onComplete: () => {
        setActive(index);
        gsap.fromTo(cardRef.current, { opacity: 0, y: -20 }, {
          opacity: 1, y: 0, duration: 0.35, ease: "power2.out",
          onComplete: () => setTransitioning(false),
        });
      },
    });
  };

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => {
      goTo((active + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [active, transitioning]);

  const t = TESTIMONIALS[active];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="section-pad"
      style={{ background: "#0d0d0d" }}
    >
      <div className="container-ace">
        {/* Header */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-8 h-px" style={{ background: "var(--ace-gold)" }} />
            <span className="label-tag">Testimonials</span>
            <div className="w-8 h-px" style={{ background: "var(--ace-gold)" }} />
          </div>
          <h2 className="section-heading" style={{ color: "var(--ace-white)" }}>
            Don't Take Our Word<br />
            <span className="text-gradient-gold">Take Theirs</span>
          </h2>
        </div>

        {/* Main card */}
        <div
          ref={cardRef}
          className="testimonial-card max-w-3xl mx-auto mb-10 relative"
        >
          {/* Quote mark */}
          <div
            className="absolute top-6 right-8 text-8xl font-black leading-none select-none"
            style={{ color: "rgba(255,184,0,0.08)", fontFamily: "Syne, sans-serif" }}
          >
            "
          </div>

          <StarRating count={t.rating} />

          <blockquote
            className="text-xl md:text-2xl font-medium leading-relaxed mt-6 mb-8"
            style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-white)" }}
          >
            "{t.quote}"
          </blockquote>

          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-12 h-12 rounded-full object-cover"
                style={{ border: "2px solid rgba(255,184,0,0.3)" }}
              />
              <div>
                <div
                  className="font-bold text-sm"
                  style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-white)" }}
                >
                  {t.name}
                </div>
                <div className="text-xs" style={{ color: "var(--ace-gray)" }}>
                  {t.title}
                </div>
              </div>
            </div>
            <div
              className="px-4 py-2 rounded-full text-xs font-bold tracking-wide"
              style={{
                background: "rgba(255,184,0,0.1)",
                color: "var(--ace-gold)",
                fontFamily: "Syne, sans-serif",
                border: "1px solid rgba(255,184,0,0.2)",
              }}
            >
              {t.metric}
            </div>
          </div>
        </div>

        {/* Navigation dots */}
        <div className="flex items-center justify-center gap-3">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className="transition-all duration-300"
              style={{ cursor: "none" }}
              aria-label={`Go to testimonial ${i + 1}`}
            >
              <div
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === active ? 28 : 8,
                  height: 8,
                  background: i === active ? "var(--ace-gold)" : "rgba(255,255,255,0.2)",
                }}
              />
            </button>
          ))}
        </div>

        {/* Avatar strip */}
        <div className="flex items-center justify-center gap-3 mt-8">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              style={{ cursor: "none" }}
            >
              <img
                src={t.avatar}
                alt={t.name}
                className="w-10 h-10 rounded-full object-cover transition-all duration-300"
                style={{
                  border: i === active ? "2px solid var(--ace-gold)" : "2px solid transparent",
                  opacity: i === active ? 1 : 0.4,
                  transform: i === active ? "scale(1.15)" : "scale(1)",
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
