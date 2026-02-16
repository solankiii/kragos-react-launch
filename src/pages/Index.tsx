import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import HeroVideo from "@/components/shared/HeroVideo";
import StatsCounter from "@/components/shared/StatsCounter";
import ServicesSection from "@/components/home/ServicesSection";
import MarqueeSection from "@/components/home/MarqueeSection";
import ProductsSection from "@/components/home/ProductsSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import TeamSection from "@/components/home/TeamSection";
import TestimonialsCarousel from "@/components/shared/TestimonialsCarousel";
import CTASection from "@/components/home/CTASection";
import { stats, testimonials } from "@/data/siteData";
import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const videoTestimonials = testimonials.map((t) => ({
  name: t.name,
  title: t.role,
  company: t.company,
  quote: t.quote,
  videoUrl: "",
  thumbnailUrl: "",
}));

const Index = () => (
  <>
    <Helmet>
      <title>Kragos Technologies — Smart ERP, Web & App Solutions</title>
      <meta name="description" content="Kragos Technologies delivers custom ERP, web and mobile app development, and IT consulting across 12 countries since 2005. 500+ clients trust us." />
      <meta property="og:title" content="Kragos Technologies — Smart ERP, Web & App Solutions" />
      <meta property="og:description" content="From software development to custom web and app design, we bring innovation, speed, and zero fuss to every project." />
      <link rel="canonical" href="https://www.kragos.com/" />
    </Helmet>
    <Layout>
      <HeroVideo
        posterSrc={heroBg}
        title='Smart ERP, Web <span class="text-gradient-orange">& App Solutions</span>'
        subtitle="From software development to custom web and app design, we bring innovation, speed, and zero fuss to every project."
        label="Since 2005 — 12 Countries — 500+ Clients"
      >
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-base hover:opacity-90 transition-opacity"
        >
          Get Started <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/about"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-white/20 text-white font-semibold text-base hover:bg-white/5 transition-colors"
        >
          Discover More
        </Link>
      </HeroVideo>
      <StatsCounter stats={stats} />
      <ServicesSection />
      <MarqueeSection />
      <ProductsSection />
      <WhyChooseSection />
      <TeamSection />
      <TestimonialsCarousel testimonials={videoTestimonials} light />
      <CTASection />
    </Layout>
  </>
);

export default Index;
