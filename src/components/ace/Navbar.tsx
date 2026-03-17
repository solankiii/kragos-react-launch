import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);

    // Entrance animation
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 }
    );

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuRef.current) return;
    if (menuOpen) {
      gsap.fromTo(
        mobileMenuRef.current,
        { clipPath: "inset(0 0 100% 0)", opacity: 0 },
        { clipPath: "inset(0 0 0% 0)", opacity: 1, duration: 0.5, ease: "power3.out" }
      );
      gsap.fromTo(
        mobileMenuRef.current.querySelectorAll("a"),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.4, ease: "power3.out", delay: 0.1 }
      );
    } else {
      gsap.to(mobileMenuRef.current, {
        clipPath: "inset(0 0 100% 0)",
        opacity: 0,
        duration: 0.35,
        ease: "power3.in",
      });
    }
  }, [menuOpen]);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,184,0,0.08)" : "none",
        }}
      >
        <div className="container-ace flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => scrollTo("#hero")}
            className="flex items-center gap-3 group"
            style={{ cursor: "none" }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm transition-transform group-hover:rotate-12"
              style={{ background: "var(--ace-gold)", color: "var(--ace-black)", fontFamily: "Syne, sans-serif" }}
            >
              A
            </div>
            <span
              className="font-bold text-base tracking-tight"
              style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-white)" }}
            >
              Ace House <span style={{ color: "var(--ace-gold)" }}>Media</span>
            </span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className="text-sm font-medium tracking-wide transition-colors"
                style={{
                  fontFamily: "Inter, sans-serif",
                  color: "var(--ace-gray)",
                  cursor: "none",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ace-white)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ace-gray)")}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollTo("#contact")}
              className="hidden md:inline-flex btn-gold text-xs py-3 px-6"
            >
              Let's Talk
            </button>

            {/* Hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2"
              style={{ cursor: "none" }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span
                className="hamburger-line"
                style={{
                  transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "none",
                }}
              />
              <span
                className="hamburger-line"
                style={{ opacity: menuOpen ? 0 : 1 }}
              />
              <span
                className="hamburger-line"
                style={{
                  transform: menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none",
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        ref={mobileMenuRef}
        className="fixed inset-0 z-40 md:hidden flex flex-col items-center justify-center gap-6"
        style={{
          background: "var(--ace-black)",
          clipPath: "inset(0 0 100% 0)",
          opacity: 0,
        }}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
            className="text-4xl font-bold tracking-tight"
            style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-white)", cursor: "none" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ace-gold)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ace-white)")}
          >
            {link.label}
          </a>
        ))}
        <button
          onClick={() => scrollTo("#contact")}
          className="btn-gold mt-4"
        >
          Let's Talk
        </button>
      </div>
    </>
  );
}
