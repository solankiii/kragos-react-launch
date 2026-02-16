import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";

interface StatItem {
  label: string;
  value: number;
  suffix?: string;
  /** Display string override, e.g. "50K+" instead of "50000+" */
  displaySuffix?: string;
}

interface StatsCounterProps {
  stats: StatItem[];
  className?: string;
}

const StatsCounter = ({ stats, className = "" }: StatsCounterProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || hasEntered) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasEntered]);

  /** Format large numbers: 50000 → "50K" */
  const formatValue = (val: number): string => {
    if (val >= 1000) return `${Math.round(val / 1000)}K`;
    return String(val);
  };

  return (
    <section className={`py-16 bg-background ${className}`} ref={sectionRef}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="font-heading text-4xl md:text-5xl font-bold text-gradient-orange">
                {prefersReduced || !hasEntered ? (
                  /* Show final value immediately when reduced-motion or not yet in view */
                  prefersReduced ? (
                    <>
                      {s.displaySuffix
                        ? s.displaySuffix
                        : `${formatValue(s.value)}${s.suffix ?? ""}`}
                    </>
                  ) : (
                    /* Not yet in view — show 0 placeholder */
                    <>0{s.suffix ?? ""}</>
                  )
                ) : (
                  <CountUp
                    start={0}
                    end={s.value}
                    duration={2.5}
                    separator=","
                    formattingFn={
                      s.value >= 1000
                        ? (val: number) =>
                            `${formatValue(val)}${s.suffix ?? ""}`
                        : undefined
                    }
                    suffix={s.value < 1000 ? (s.suffix ?? "") : undefined}
                  />
                )}
              </p>
              <p className="mt-2 text-sm font-medium text-muted-foreground uppercase tracking-wider">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
