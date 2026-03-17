import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const topPanelRef = useRef<HTMLDivElement>(null);
  const bottomPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ onComplete });
    const counter = { val: 0 };

    tl.to(counter, {
      val: 100,
      duration: 2.2,
      ease: "power2.inOut",
      onUpdate() {
        if (counterRef.current) {
          counterRef.current.textContent = Math.round(counter.val).toString();
        }
      },
    })
      .to(barRef.current, { width: "100%", duration: 2.2, ease: "power2.inOut" }, 0)
      .to([counterRef.current, labelRef.current], { opacity: 0, duration: 0.3, ease: "power2.out" }, "-=0.2")
      .to(topPanelRef.current, { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, "+=0.1")
      .to(bottomPanelRef.current, { yPercent: 100, duration: 0.8, ease: "power4.inOut" }, "<");

    return () => { tl.kill(); };
  }, [onComplete]);

  return (
    <div ref={containerRef} className="preloader">
      {/* Split panels */}
      <div
        ref={topPanelRef}
        className="absolute inset-x-0 top-0 h-1/2"
        style={{ background: "var(--ace-black)", zIndex: 1 }}
      />
      <div
        ref={bottomPanelRef}
        className="absolute inset-x-0 bottom-0 h-1/2"
        style={{ background: "var(--ace-black)", zIndex: 1 }}
      />

      {/* Content (above panels) */}
      <div className="relative z-10 flex flex-col items-center">
        <div ref={counterRef} className="preloader-counter">0</div>
        <p ref={labelRef} className="preloader-label">Loading Experience</p>
      </div>

      {/* Logo mark */}
      <div className="absolute top-8 left-8 z-10 flex items-center gap-2">
        <div
          className="w-8 h-8 rounded"
          style={{ background: "var(--ace-gold)" }}
        />
        <span
          className="font-bold text-sm tracking-widest uppercase"
          style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-white)" }}
        >
          Ace House
        </span>
      </div>

      <div ref={barRef} className="preloader-bar" />
    </div>
  );
}
