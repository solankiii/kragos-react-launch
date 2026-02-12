import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { testimonials } from "@/data/siteData";

const TestimonialsSection = () => (
  <section className="section-padding bg-navy">
    <div className="container mx-auto">
      <SectionHeading label="Testimonials" title="Hear What Customers Say" description="Trusted by businesses across the globe." light />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.slice(0, 6).map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="p-6 rounded-xl bg-secondary/5 border border-secondary/10"
          >
            <Quote className="w-8 h-8 text-primary/40 mb-3" />
            <p className="text-sm text-secondary/70 leading-relaxed mb-4">"{t.quote}"</p>
            <div>
              <p className="font-heading font-semibold text-sm text-secondary">{t.name}</p>
              <p className="text-xs text-secondary/50">{t.role}, {t.company}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
