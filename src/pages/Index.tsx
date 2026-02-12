import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import MarqueeSection from "@/components/home/MarqueeSection";
import StatsSection from "@/components/home/StatsSection";
import ProductsSection from "@/components/home/ProductsSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import TeamSection from "@/components/home/TeamSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";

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
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <MarqueeSection />
      <ProductsSection />
      <WhyChooseSection />
      <TeamSection />
      <TestimonialsSection />
      <CTASection />
    </Layout>
  </>
);

export default Index;
