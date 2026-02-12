import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GraduationCap, BarChart3, UserCheck, Building2, BookOpen, Hotel, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { products } from "@/data/siteData";

const iconMap: Record<string, React.ElementType> = { GraduationCap, BarChart3, UserCheck, Building2, BookOpen, Hotel };

const ProductsSection = () => (
  <section className="section-padding bg-navy">
    <div className="container mx-auto">
      <SectionHeading label="Products" title="Smart Digital Solutions" description="Innovative products designed for specific industry needs." light />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p, i) => {
          const Icon = iconMap[p.icon] || BarChart3;
          return (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to={`/products/${p.slug}`}
                className="group block p-6 rounded-xl bg-secondary/5 border border-secondary/10 hover:border-primary/40 hover:bg-secondary/10 transition-all duration-300 h-full"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-secondary mb-1.5">{p.name}</h3>
                <p className="text-sm text-secondary/50 leading-relaxed mb-4">{p.tagline}</p>
                <span className="inline-flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all">
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default ProductsSection;
