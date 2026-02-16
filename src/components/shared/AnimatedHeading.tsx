import { motion, type Variants } from "framer-motion";

type AnimationVariant = "slideUp" | "slideLeft" | "fadeIn" | "staggerWords";

interface AnimatedHeadingProps {
  children: string;
  variant?: AnimationVariant;
  as?: "h1" | "h2" | "h3" | "h4";
  className?: string;
}

const containerVariants: Record<string, Variants> = {
  slideUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  },
  slideLeft: {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8 } },
  },
  staggerWords: {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  },
};

const wordVariant: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const AnimatedHeading = ({
  children,
  variant = "slideUp",
  as: Tag = "h2",
  className = "",
}: AnimatedHeadingProps) => {
  if (variant === "staggerWords") {
    const words = children.split(" ");
    return (
      <motion.div
        variants={containerVariants.staggerWords}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className={className}
      >
        <Tag>
          {words.map((word, i) => (
            <motion.span
              key={i}
              variants={wordVariant}
              className="inline-block mr-[0.3em]"
            >
              {word}
            </motion.span>
          ))}
        </Tag>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
    >
      <Tag className={className}>{children}</Tag>
    </motion.div>
  );
};

export default AnimatedHeading;
