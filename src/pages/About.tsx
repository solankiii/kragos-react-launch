import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import HeroVideo from "@/components/HeroVideo";
import AnimatedHeading from "@/components/AnimatedHeading";
import SectionHeading from "@/components/shared/SectionHeading";
import { companyInfo, team, achievements, industries } from "@/data/siteData";
import { Target, Eye, Heart, Award, Globe, User } from "lucide-react";

const About = () => (
  <>
    <Helmet>
      <title>About Us — Kragos Technologies</title>
      <meta name="description" content="Learn about Kragos Technologies — 20+ years of delivering tailored IT solutions across 12 countries. Meet our leadership team." />
      <link rel="canonical" href="https://www.kragos.com/about" />
    </Helmet>
    <Layout>
      {/* Hero with video */}
      <HeroVideo overlayOpacity={0.5}>
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-primary text-sm font-semibold uppercase tracking-[0.2em]"
        >
          About Us
        </motion.span>
        <AnimatedHeading
          as="h1"
          variant="slideUp"
          text="Partner in Growth Stories Since 2005"
          className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-secondary mt-3 leading-tight"
        />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-lg text-secondary/60 leading-relaxed"
        >
          {companyInfo.intro}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="mt-4 text-base text-secondary/50 leading-relaxed"
        >
          {companyInfo.aboutLong}
        </motion.p>
      </HeroVideo>

      {/* Mission / Vision / Values */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Target, label: "Mission", text: companyInfo.mission },
              { icon: Eye, label: "Vision", text: companyInfo.vision },
              { icon: Heart, label: "Values", text: companyInfo.values },
            ].map((item, i) => (
              <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-6 rounded-xl bg-card border border-border text-center">
                <item.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-heading font-bold text-lg text-card-foreground mb-2">{item.label}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section-padding bg-muted/50">
        <div className="container mx-auto max-w-4xl">
          <SectionHeading label="Leadership" title="The Visionary at the Helm" />
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card rounded-xl border border-border p-8 md:flex gap-8 items-start">
            <div className="w-28 h-28 shrink-0 rounded-full bg-muted flex items-center justify-center mb-6 md:mb-0 border-2 border-primary/20">
              <User className="w-14 h-14 text-muted-foreground" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-card-foreground">Kunal Gala</h3>
              <p className="text-primary text-sm font-medium mb-3">Founder & CEO</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                A lifelong technologist known since youth as the "computer mind." Awarded by Paytm founder Vijay Shekhar Sharma as one of the youngest entrepreneurs to launch his own IT venture. A hands-on expert who personally architects complex AWS and AI solutions.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                With 18+ years of global delivery experience and the determination of an adventurer who summited Mount Everest in 2022, Kunal leads Kragos with relentless innovation and a boundary-pushing spirit.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <SectionHeading label="Team" title="Our Core Leadership" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {team.slice(1).map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="text-center">
                <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-muted flex items-center justify-center border border-border">
                  <User className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="font-heading font-semibold text-sm text-foreground">{m.name}</p>
                <p className="text-xs text-muted-foreground">{m.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section-padding bg-navy">
        <div className="container mx-auto max-w-4xl">
          <SectionHeading label="Achievements" title="Milestones & Recognition" light />
          <div className="space-y-4">
            {achievements.map((a, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="flex gap-4 items-start p-4 rounded-lg bg-secondary/5 border border-secondary/10">
                <Award className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-secondary/70">{a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries & Global Reach */}
      <section className="section-padding bg-background">
        <div className="container mx-auto max-w-4xl">
          <SectionHeading label="Industries" title="Industries We Serve" />
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {industries.map((ind) => (
              <span key={ind} className="px-4 py-2 rounded-full bg-muted text-sm text-muted-foreground border border-border">{ind}</span>
            ))}
          </div>

          <SectionHeading label="Global Reach" title="Serving Clients Worldwide" />
          <div className="flex flex-wrap justify-center gap-3">
            {companyInfo.globalPresence.map((c) => (
              <span key={c} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary/10 text-sm text-primary font-medium">
                <Globe className="w-3.5 h-3.5" /> {c}
              </span>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  </>
);

export default About;
