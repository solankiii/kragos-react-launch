import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import HeroVideo from "@/components/HeroVideo";
import AnimatedHeading from "@/components/AnimatedHeading";
import { products } from "@/data/siteData";
import { GraduationCap, BarChart3, UserCheck, Building2, BookOpen, Hotel, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";

const iconMap: Record<string, React.ElementType> = { GraduationCap, BarChart3, UserCheck, Building2, BookOpen, Hotel };

const productFeatures: Record<string, string[]> = {
  "kragos-edumart": ["Private e-commerce for schools", "Parent-vendor direct connection", "Uniform, stationery & book ordering", "School-branded storefront", "Order tracking & delivery management", "Launched with Times of India"],
  "kragos-erp": ["Cloud-based POS", "Inventory management", "Financial reporting & accounting", "Multi-branch support", "Real-time dashboards", "Role-based access control"],
  "kragos-crm": ["Lead tracking & pipeline management", "Customer interaction history", "Automated follow-ups", "Sales analytics & reporting", "Email integration", "Customizable workflows"],
  "kragos-neighbourly": ["Visitor management & gate security", "Real-time entry/exit notifications", "Society billing & accounting", "Complaint management", "Amenity booking", "Communication broadcasts"],
  "kragos-campussoft": ["Admissions management", "Attendance tracking", "Gradebook & report cards", "Timetable scheduling", "Parent communication portal", "Library management system"],
  "kragos-hospitality": ["Front desk management", "Room booking & availability", "Housekeeping tracking", "Guest profile management", "Billing & invoicing", "Multi-property support"],
};

const ProductPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <Layout>
        <div className="section-padding text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground">Product not found</h1>
          <Link to="/" className="mt-4 inline-flex items-center gap-2 text-primary font-medium"><ArrowLeft className="w-4 h-4" /> Back to Home</Link>
        </div>
      </Layout>
    );
  }

  const Icon = iconMap[product.icon] || BarChart3;
  const features = productFeatures[product.slug] || [];

  return (
    <>
      <Helmet>
        <title>{product.name} — Kragos Technologies</title>
        <meta name="description" content={product.description} />
        <link rel="canonical" href={`https://www.kragos.com/products/${product.slug}`} />
      </Helmet>
      <Layout>
        <HeroVideo overlayOpacity={0.55}>
          <Link to="/" className="inline-flex items-center gap-1.5 text-secondary/50 text-sm hover:text-primary transition-colors mb-8">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="w-14 h-14 rounded-xl bg-primary/15 flex items-center justify-center mb-6">
              <Icon className="w-7 h-7 text-primary" />
            </div>
          </motion.div>
          <AnimatedHeading
            as="h1"
            variant="slideUp"
            text={product.name}
            className="font-heading text-4xl md:text-5xl font-bold text-secondary leading-tight"
          />
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-2 text-xl text-primary font-medium"
          >
            {product.tagline}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-4 text-secondary/60 text-lg leading-relaxed"
          >
            {product.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
              Request a Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </HeroVideo>

        {features.length > 0 && (
          <section className="section-padding bg-background">
            <div className="container mx-auto max-w-4xl">
              <AnimatedHeading
                as="h2"
                variant="slideUp"
                text="Key Features"
                className="font-heading text-3xl font-bold text-foreground text-center mb-12"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((f, i) => (
                  <motion.div key={f} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="flex gap-3 items-start p-4 rounded-lg bg-card border border-border">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm text-card-foreground">{f}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="section-padding bg-muted/50">
          <div className="container mx-auto text-center">
            <AnimatedHeading
              as="h2"
              variant="fadeIn"
              text={`Interested in ${product.name}?`}
              className="font-heading text-3xl font-bold text-foreground mb-4"
            />
            <p className="text-muted-foreground mb-8">Get in touch with our team for a personalized demo and pricing.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default ProductPage;
