import { useRef, useEffect, useState } from "react";
import { motion, type Variant } from "framer-motion";

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
type AnimationVariant = "slideUp" | "slideLeft" | "fadeIn" | "staggerWords";

interface AnimatedHeadingProps {
  as?: HeadingTag;
  variant?: AnimationVariant;
  text: string;
  className?: string;
  once?: boolean;
}

/* ---------- variant configs ---------- */

const variantMap: Record<
  Exclude<AnimationVariant, "staggerWords">,
  { hidden: Variant; visible: Variant }
> = {
  slideUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  slideLeft: {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
};

const wordContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const wordChild = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

/* ---------- component ---------- */

const AnimatedHeading = ({
  as: Tag = "h2",
  variant = "slideUp",
  text,
  className = "",
  once = true,
}: AnimatedHeadingProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  /* No animation if user prefers reduced motion */
  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  /* staggerWords variant: split text, animate each word */
  if (variant === "staggerWords") {
    const MotionTag = motion[Tag] as typeof motion.h2;
    const words = text.split(" ");

    return (
      <MotionTag
        ref={ref}
        className={className}
        variants={wordContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: "-50px" }}
      >
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            variants={wordChild}
            className="inline-block mr-[0.3em]"
          >
            {word}
          </motion.span>
        ))}
      </MotionTag>
    );
  }

  /* slideUp / slideLeft / fadeIn variants */
  const MotionTag = motion[Tag] as typeof motion.h2;
  const v = variantMap[variant];

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-50px" }}
      variants={{ hidden: v.hidden, visible: v.visible }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      {text}
    </MotionTag>
  );
};

export default AnimatedHeading;
