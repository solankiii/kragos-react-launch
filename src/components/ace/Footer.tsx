import MarqueeBanner from "./MarqueeBanner";

const FOOTER_LINKS = {
  Services: [
    "Social Media Management",
    "Content Production",
    "Paid Advertising",
    "Brand Strategy",
    "Web Development",
    "Influencer Marketing",
  ],
  Company: ["About Us", "Our Work", "Careers", "Press"],
  Connect: ["Instagram", "LinkedIn", "Twitter", "TikTok", "YouTube"],
};

const FOOTER_MARQUEE = [
  "Build Empires",
  "Scale Brands",
  "Create Culture",
  "Drive Revenue",
  "Tell Stories",
  "Make Impact",
];

export default function Footer() {
  return (
    <footer
      className="relative"
      style={{ background: "#080808", borderTop: "1px solid rgba(255,255,255,0.04)" }}
    >
      {/* Top marquee (dark bg, gold text) */}
      <MarqueeBanner
        items={FOOTER_MARQUEE}
        background="rgba(255,184,0,0.05)"
        textColor="rgba(255,184,0,0.7)"
        showDot
        speed={30}
      />

      {/* Main footer */}
      <div className="container-ace py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand col */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center font-black text-sm"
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
            </div>
            <p
              className="text-sm leading-relaxed mb-6 max-w-xs"
              style={{ color: "var(--ace-gray)", fontFamily: "Inter, sans-serif" }}
            >
              An all-in-house media agency building the brands of tomorrow. Strategy, content,
              and growth — under one roof.
            </p>
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-gold text-xs py-3 px-5"
            >
              Start a Project
            </button>
          </div>

          {/* Link cols */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4
                className="font-bold text-xs tracking-widest uppercase mb-5"
                style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-white)" }}
              >
                {heading}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="footer-link block">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-xs" style={{ color: "var(--ace-gray)", fontFamily: "Inter, sans-serif" }}>
            © 2024 Ace House Media. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Terms of Service</a>
            <a href="#" className="footer-link">Cookie Policy</a>
          </div>
        </div>
      </div>

      {/* Bottom marquee */}
      <div
        className="overflow-hidden py-3"
        style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
      >
        <div
          className="marquee-animate reverse flex items-center"
          style={{ animationDuration: "40s" }}
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="flex-shrink-0 mx-8 font-black tracking-wider uppercase"
              style={{
                fontFamily: "Syne, sans-serif",
                fontSize: "clamp(60px, 10vw, 120px)",
                color: "rgba(255,255,255,0.025)",
                whiteSpace: "nowrap",
              }}
            >
              ACE HOUSE MEDIA
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
