import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import HeroVideo from "@/components/HeroVideo";
import AnimatedHeading from "@/components/AnimatedHeading";

const HeroSection = () => (
  <HeroVideo overlayOpacity={0.35}>
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="text-primary font-semibold text-sm uppercase tracking-[0.2em] mb-4"
    >
      Since 2005 — 12 Countries — 500+ Clients
    </motion.p>

    <AnimatedHeading
      as="h1"
      variant="staggerWords"
      text="Smart ERP, Web & App Solutions"
      className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-secondary"
    />

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="mt-6 text-lg md:text-xl text-secondary/70 max-w-xl leading-relaxed"
    >
      From software development to custom web and app design, we bring
      innovation, speed, and zero fuss to every project.
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="mt-8 flex flex-col sm:flex-row gap-4"
    >
      <Link
        to="/contact"
        className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-base hover:opacity-90 transition-opacity"
      >
        Get Started <ArrowRight className="w-4 h-4" />
      </Link>
      <Link
        to="/about"
        className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-secondary/20 text-secondary font-semibold text-base hover:bg-secondary/5 transition-colors"
      >
        Discover More
      </Link>
    </motion.div>
  </HeroVideo>
);

export default HeroSection;
