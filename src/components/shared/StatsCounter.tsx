import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

interface StatItem {
  value: string;
  label: string;
}

interface StatsCounterProps {
  stats: StatItem[];
}

/** Parse "500+" → { num: 500, suffix: "+" }, "50K+" → { num: 50, suffix: "K+" } */
function parseStatValue(raw: string): { num: number; suffix: string } {
  const match = raw.match(/^([\d,.]+)\s*(.*)$/);
  if (!match) return { num: 0, suffix: raw };
  return { num: parseFloat(match[1].replace(/,/g, "")), suffix: match[2] };
}

const StatsCounter = ({ stats }: StatsCounterProps) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section ref={ref} className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => {
            const { num, suffix } = parseStatValue(s.value);
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="font-heading text-4xl md:text-5xl font-bold text-gradient-orange">
                  {inView ? (
                    <CountUp end={num} duration={2.2} delay={i * 0.15} suffix={suffix} />
                  ) : (
                    `0${suffix}`
                  )}
                </p>
                <p className="mt-2 text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  {s.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
