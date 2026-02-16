import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

interface HeroVideoProps {
  title?: string;
  subtitle?: string;
  videoSrc?: string;
  posterSrc?: string;
  overlayOpacity?: number;
  className?: string;
  children?: React.ReactNode;
}

const HeroVideo = ({
  title,
  subtitle,
  videoSrc = "/videos/hero.mp4",
  posterSrc,
  overlayOpacity = 0.4,
  className = "",
  children,
}: HeroVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReduced) {
      video.pause();
    } else {
      video.play().catch(() => {
        /* autoplay blocked — poster or first frame shown */
      });
    }
  }, [prefersReduced]);

  return (
    <section
      className={`relative min-h-[90vh] flex items-center overflow-hidden ${className}`}
    >
      {/* Video background */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src={videoSrc}
        poster={posterSrc}
        autoPlay={!prefersReduced}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: `rgba(0, 0, 0, ${overlayOpacity})` }}
      />
      {/* Extra gradient for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-kragos-dark/80 via-kragos-dark/50 to-transparent" />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 py-20">
        {(title || subtitle || children) && (
          <div className="max-w-3xl">
            {title && (
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-secondary"
                dangerouslySetInnerHTML={{ __html: title }}
              />
            )}
            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 text-lg md:text-xl text-secondary/70 max-w-xl leading-relaxed"
              >
                {subtitle}
              </motion.p>
            )}
            {children}
          </div>
        )}
      </div>
    </section>
  );
};

export default HeroVideo;
