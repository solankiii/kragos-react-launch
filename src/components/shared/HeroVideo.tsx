import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface HeroVideoProps {
  videoSrc?: string;
  posterSrc?: string;
  title: string;
  subtitle?: string;
  overlayOpacity?: number;
  enableParallax?: boolean;
  label?: string;
  children?: React.ReactNode;
}

const HeroVideo = ({
  videoSrc,
  posterSrc,
  title,
  subtitle,
  overlayOpacity = 0.7,
  enableParallax = true,
  label,
  children,
}: HeroVideoProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const shouldParallax = enableParallax && !prefersReducedMotion;
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[70vh] md:min-h-[85vh] flex items-center overflow-hidden"
    >
      {/* Background Video/Image */}
      <motion.div
        className="absolute inset-0"
        style={shouldParallax ? { y } : undefined}
      >
        {videoSrc ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster={posterSrc}
            preload="metadata"
            className="w-full h-full object-cover"
            aria-hidden="true"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : posterSrc ? (
          <img
            src={posterSrc}
            alt=""
            className="w-full h-full object-cover"
            loading="eager"
            aria-hidden="true"
          />
        ) : (
          <div className="w-full h-full bg-kragos-dark" />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-kragos-dark via-kragos-dark to-kragos-dark/50"
          style={{ opacity: overlayOpacity }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        className="container mx-auto px-4 relative z-10 py-20"
        style={shouldParallax ? { opacity } : undefined}
      >
        <div className="max-w-3xl">
          {label && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-primary font-semibold text-sm uppercase tracking-[0.2em] mb-4"
            >
              {label}
            </motion.p>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-white"
            dangerouslySetInnerHTML={{ __html: title }}
          />

          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-6 text-lg md:text-xl text-white/70 max-w-xl leading-relaxed"
            >
              {subtitle}
            </motion.p>
          )}

          {children && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-8 flex flex-col sm:flex-row gap-4"
            >
              {children}
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
};

export default HeroVideo;
