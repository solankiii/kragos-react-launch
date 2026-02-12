import { motion } from "framer-motion";
import { User } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { team } from "@/data/siteData";

const TeamSection = () => (
  <section className="section-padding bg-background">
    <div className="container mx-auto">
      <SectionHeading label="Team" title="The Kragos Experts" description="Uniting talent for intelligent solutions." />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {team.map((member, i) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="text-center group"
          >
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center border-2 border-border group-hover:border-primary/40 transition-colors">
              <User className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="font-heading font-semibold text-sm text-foreground">{member.name}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{member.role}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TeamSection;
