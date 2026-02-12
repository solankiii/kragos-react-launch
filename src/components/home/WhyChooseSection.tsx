import { motion } from "framer-motion";
import { Shield, Layers, Zap, Puzzle } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { whyChoose } from "@/data/siteData";

const icons = [Shield, Layers, Zap, Puzzle];

const WhyChooseSection = () => (
  <section className="section-padding bg-muted/50">
    <div className="container mx-auto">
      <SectionHeading label="Why Kragos" title="Why Choose Kragos" description="We combine deep technical expertise with clear business understanding." />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {whyChoose.map((item, i) => {
          const Icon = icons[i];
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 p-6 rounded-xl bg-card border border-border"
            >
              <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-card-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default WhyChooseSection;
