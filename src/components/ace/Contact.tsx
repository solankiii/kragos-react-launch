import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_INFO = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M2.5 6.667l7.5 5 7.5-5M3.333 15h13.334A.833.833 0 0017.5 14.167V5.833A.833.833 0 0016.667 5H3.333A.833.833 0 002.5 5.833v8.334A.833.833 0 003.333 15z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "Email",
    value: "hello@acehousemedia.com",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M17.5 14.1v2.4a1.6 1.6 0 01-1.747 1.6A15.84 15.84 0 012.1 4.247 1.6 1.6 0 013.693 2.5H6.1a1.6 1.6 0 011.6 1.377 10.27 10.27 0 00.56 2.246 1.6 1.6 0 01-.36 1.687l-1.02 1.02a12.8 12.8 0 005.77 5.77l1.02-1.02a1.6 1.6 0 011.687-.36 10.27 10.27 0 002.246.56A1.6 1.6 0 0117.5 14.1z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    label: "Phone",
    value: "+1 (555) 000-0000",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 11.25a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16.25 8.75c0 5.625-6.25 9.375-6.25 9.375S3.75 14.375 3.75 8.75a6.25 6.25 0 1112.5 0z" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    label: "Location",
    value: "New York, NY / Remote",
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "", email: "", phone: "", message: "",
  });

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

      gsap.fromTo(
        formRef.current?.querySelectorAll(".form-field") ?? [],
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: "power3.out",
          scrollTrigger: { trigger: formRef.current, start: "top 75%", once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Animate out form
    gsap.to(formRef.current, {
      opacity: 0, y: -20, duration: 0.4, ease: "power2.in",
      onComplete: () => setSubmitted(true),
    });
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-pad relative overflow-hidden"
      style={{ background: "var(--ace-black)" }}
    >
      {/* BG glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(255,184,0,0.04) 0%, transparent 70%)" }}
      />

      <div className="container-ace">
        {/* Header */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-8 h-px" style={{ background: "var(--ace-gold)" }} />
            <span className="label-tag">Get In Touch</span>
            <div className="w-8 h-px" style={{ background: "var(--ace-gold)" }} />
          </div>
          <h2 className="section-heading mb-4" style={{ color: "var(--ace-white)" }}>
            Ready to Build<br />
            <span className="text-gradient-gold">Your Empire?</span>
          </h2>
          <p className="text-base max-w-md mx-auto" style={{ color: "var(--ace-gray)", fontFamily: "Inter, sans-serif" }}>
            Tell us about your brand and we'll come back with a custom growth plan. No fluff, just results.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — contact info */}
          <div>
            <div className="space-y-8 mb-12">
              {CONTACT_INFO.map((info, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(255,184,0,0.1)", color: "var(--ace-gold)" }}
                  >
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-xs tracking-widest uppercase mb-0.5" style={{ color: "var(--ace-gray)" }}>
                      {info.label}
                    </div>
                    <div
                      className="font-semibold text-sm"
                      style={{ fontFamily: "Inter, sans-serif", color: "var(--ace-white)" }}
                    >
                      {info.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div>
              <div className="label-tag mb-4 block">Find Us On</div>
              <div className="flex gap-3">
                {["Instagram", "LinkedIn", "Twitter", "TikTok"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold transition-all"
                    style={{
                      background: "var(--ace-card)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      color: "var(--ace-gray)",
                      fontFamily: "Syne, sans-serif",
                      cursor: "none",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "rgba(255,184,0,0.1)";
                      e.currentTarget.style.color = "var(--ace-gold)";
                      e.currentTarget.style.borderColor = "rgba(255,184,0,0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "var(--ace-card)";
                      e.currentTarget.style.color = "var(--ace-gray)";
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                    }}
                  >
                    {social.slice(0, 2)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div>
            {submitted ? (
              <div
                className="text-center py-16"
                style={{ animation: "fadeIn 0.5s ease" }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ background: "rgba(255,184,0,0.15)", color: "var(--ace-gold)" }}
                >
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M5 14l7 7 11-11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3
                  className="text-2xl font-bold mb-2"
                  style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-white)" }}
                >
                  Message Received!
                </h3>
                <p style={{ color: "var(--ace-gray)", fontFamily: "Inter, sans-serif" }}>
                  We'll get back to you within 24 hours with a custom plan.
                </p>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
                <div className="form-field grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="label-tag block mb-2">Name *</label>
                    <input
                      className="ace-input"
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label-tag block mb-2">Email *</label>
                    <input
                      className="ace-input"
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label className="label-tag block mb-2">Phone</label>
                  <input
                    className="ace-input"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label className="label-tag block mb-2">Message *</label>
                  <textarea
                    className="ace-input resize-none"
                    rows={5}
                    required
                    placeholder="Tell us about your brand and goals..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <button type="submit" className="btn-gold w-full justify-center text-sm py-4">
                    Send Message
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M2 8h12M10 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
