import { useParams, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import HeroVideo from "@/components/shared/HeroVideo";
import AnimatedHeading from "@/components/shared/AnimatedHeading";
import { products } from "@/data/siteData";
import { GraduationCap, BarChart3, UserCheck, Building2, BookOpen, Hotel, ArrowRight, CheckCircle2 } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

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
  const navigate = useNavigate();
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <Layout>
        <div className="section-padding text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground">Product not found</h1>
          <Link to="/" className="mt-4 inline-flex items-center gap-2 text-primary font-medium">Back to Home</Link>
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
        <HeroVideo
          posterSrc={heroBg}
          title={product.name}
          subtitle={product.description}
          label={product.tagline}
          overlayOpacity={0.85}
        >
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-base hover:opacity-90 transition-opacity"
          >
            Request a Demo <ArrowRight className="w-4 h-4" />
          </Link>
        </HeroVideo>

        {/* Main content with sidebar */}
        <section className="section-padding bg-background">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
              {/* Left sidebar - product nav */}
              <aside className="lg:col-span-1">
                <div className="sticky top-24">
                  <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                    Our Products
                  </h3>
                  <nav className="space-y-1" aria-label="Products">
                    {products.map((p) => {
                      const PIcon = iconMap[p.icon] || BarChart3;
                      const isActive = p.slug === slug;
                      return (
                        <button
                          key={p.slug}
                          onClick={() => navigate(`/products/${p.slug}`)}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left text-sm font-medium transition-all ${
                            isActive
                              ? "bg-primary/10 text-primary border border-primary/20"
                              : "text-muted-foreground hover:text-foreground hover:bg-muted"
                          }`}
                          aria-current={isActive ? "page" : undefined}
                        >
                          <PIcon className="w-4 h-4 shrink-0" />
                          <span>{p.name}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </aside>

              {/* Right content */}
              <div className="lg:col-span-3">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-xl bg-primary/15 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground">{product.name}</h2>
                    <p className="text-primary font-medium text-sm">{product.tagline}</p>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-10">{product.description}</p>

                {features.length > 0 && (
                  <>
                    <AnimatedHeading variant="slideUp" as="h3" className="font-heading text-xl font-bold text-foreground mb-6">
                      Key Features
                    </AnimatedHeading>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                      {features.map((f, i) => (
                        <motion.div
                          key={f}
                          initial={{ opacity: 0, y: 15 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.06 }}
                          className="flex gap-3 items-start p-4 rounded-lg bg-card border border-border"
                        >
                          <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-sm text-card-foreground">{f}</span>
                        </motion.div>
                      ))}
                    </div>
                  </>
                )}

                {/* CTA */}
                <div className="p-8 rounded-xl bg-muted/50 border border-border text-center">
                  <h3 className="font-heading text-xl font-bold text-foreground mb-2">Interested in {product.name}?</h3>
                  <p className="text-muted-foreground mb-6 text-sm">Get in touch with our team for a personalized demo and pricing.</p>
                  <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
                    Contact Us <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default ProductPage;
