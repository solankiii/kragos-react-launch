import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    title: "Empire Fitness",
    category: "Brand Strategy + Social",
    result: "400% engagement lift",
    thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    color: "#FFB800",
    size: "large",
  },
  {
    title: "Luxe Skincare",
    category: "Content Production",
    result: "2M+ reel views",
    thumbnail: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=80",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    color: "#D4A853",
    size: "small",
  },
  {
    title: "TechFlow SaaS",
    category: "Paid Ads + Web Dev",
    result: "12x ROAS achieved",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&q=80",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    color: "#7C6AFF",
    size: "small",
  },
  {
    title: "Street Culture Co.",
    category: "Influencer + Content",
    result: "500k new followers",
    thumbnail: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    color: "#FF6B6B",
    size: "large",
  },
];

function PortfolioCard({ project }: { project: typeof PROJECTS[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      ref={cardRef}
      className="portfolio-card group cursor-none relative overflow-hidden rounded-2xl"
      style={{ aspectRatio: project.size === "large" ? "4/5" : "4/5", minHeight: 320 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Thumbnail */}
      <img
        src={project.thumbnail}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />

      {/* Video overlay */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
        style={{ opacity: isHovered ? 1 : 0 }}
      >
        <source src={project.video} type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: "linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.3) 50%, transparent 100%)",
          opacity: isHovered ? 1 : 0.6,
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-between p-6">
        {/* Top badge */}
        <div className="flex justify-between items-start">
          <span
            className="text-xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              color: "var(--ace-white)",
              fontFamily: "Syne, sans-serif",
            }}
          >
            {project.category}
          </span>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center transform translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300"
            style={{ background: project.color }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 12L12 2M12 2H5M12 2v7" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Bottom info */}
        <div>
          <h3
            className="text-xl font-bold mb-1"
            style={{ fontFamily: "Syne, sans-serif", color: "var(--ace-white)" }}
          >
            {project.title}
          </h3>
          <div
            className="text-sm font-semibold"
            style={{ color: project.color, fontFamily: "Inter, sans-serif" }}
          >
            {project.result}
          </div>

          {/* Play indicator */}
          <div
            className="flex items-center gap-2 mt-3 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300"
          >
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center"
              style={{ background: "var(--ace-gold)" }}
            >
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                <path d="M2 1.5L7 4L2 6.5V1.5Z" fill="#0a0a0a" />
              </svg>
            </div>
            <span className="text-xs" style={{ color: "var(--ace-gray)", fontFamily: "Inter, sans-serif" }}>
              Playing preview
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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
        gridRef.current?.querySelectorAll(".portfolio-card") ?? [],
        { y: 80, opacity: 0, scale: 0.95 },
        {
          y: 0, opacity: 1, scale: 1, stagger: 0.12, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: gridRef.current, start: "top 75%", once: true },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="section-pad"
      style={{ background: "#0d0d0d" }}
    >
      <div className="container-ace">
        {/* Header */}
        <div ref={headingRef} className="mb-16">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-8 h-px" style={{ background: "var(--ace-gold)" }} />
            <span className="label-tag">Our Work</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="section-heading" style={{ color: "var(--ace-white)" }}>
              Results That<br />
              <span className="text-gradient-gold">Speak Louder</span>
            </h2>
            <div className="flex flex-col items-start md:items-end gap-3">
              <p className="text-sm max-w-xs text-right" style={{ color: "var(--ace-gray)" }}>
                Hover a card to preview the campaign
              </p>
              <button
                onClick={() => {}}
                className="btn-outline text-xs py-2.5 px-5"
              >
                View All Projects
              </button>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {PROJECTS.map((project, i) => (
            <PortfolioCard key={i} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
