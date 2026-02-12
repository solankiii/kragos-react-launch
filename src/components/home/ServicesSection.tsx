import { motion } from "framer-motion";
import { Settings, Smartphone, Monitor, Users } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { services } from "@/data/siteData";

const iconMap: Record<string, React.ElementType> = { Settings, Smartphone, Monitor, Users };

const ServicesSection = () => (
  <section className="section-padding bg-background">
    <div className="container mx-auto">
      <SectionHeading label="Services" title="Our Services" description="We deliver end-to-end technology solutions that power businesses worldwide." />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => {
          const Icon = iconMap[s.icon] || Settings;
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-card-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default ServicesSection;
