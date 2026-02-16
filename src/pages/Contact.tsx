import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import HeroVideo from "@/components/HeroVideo";
import AnimatedHeading from "@/components/AnimatedHeading";
import { companyInfo } from "@/data/siteData";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", message: "", honeypot: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.honeypot) return;
    setLoading(true);
    setTimeout(() => {
      toast({ title: "Message Sent!", description: "We'll get back to you within 24 hours." });
      setForm({ name: "", email: "", phone: "", company: "", message: "", honeypot: "" });
      setLoading(false);
    }, 1000);
  };

  const inputClass = "w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors";

  return (
    <>
      <Helmet>
        <title>Contact Us — Kragos Technologies</title>
        <meta name="description" content="Get in touch with Kragos Technologies. Reach out for custom ERP, web, and app development solutions." />
        <link rel="canonical" href="https://www.kragos.com/contact" />
      </Helmet>
      <Layout>
        <HeroVideo overlayOpacity={0.5}>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary text-sm font-semibold uppercase tracking-[0.2em]"
          >
            Contact Us
          </motion.span>
          <AnimatedHeading
            as="h1"
            variant="fadeIn"
            text="Let's Build Something Great Together"
            className="font-heading text-4xl md:text-5xl font-bold text-secondary mt-3"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-secondary/60"
          >
            Have a question or project in mind? Reach out — we're here to help.
          </motion.p>
        </HeroVideo>

        <section className="section-padding bg-background">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
              {/* Form */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-3">
                <AnimatedHeading
                  as="h2"
                  variant="slideLeft"
                  text="Send us a message"
                  className="font-heading text-2xl font-bold text-foreground mb-6"
                />
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="text" name="honeypot" value={form.honeypot} onChange={(e) => setForm({ ...form, honeypot: e.target.value })} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input type="text" placeholder="Full Name *" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} maxLength={100} />
                    <input type="email" placeholder="Email Address *" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} maxLength={255} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input type="tel" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
                    <input type="text" placeholder="Company Name" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className={inputClass} maxLength={100} />
                  </div>
                  <textarea placeholder="Your Message *" required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputClass} resize-none`} maxLength={2000} />
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {loading ? "Sending..." : "Send Message"} <Send className="w-4 h-4" />
                  </button>
                </form>
              </motion.div>

              {/* Contact Info */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="lg:col-span-2 space-y-8">
                <AnimatedHeading
                  as="h2"
                  variant="slideLeft"
                  text="Get in touch"
                  className="font-heading text-2xl font-bold text-foreground mb-6"
                />
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Phone</p>
                      <a href={`tel:${companyInfo.phone}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">{companyInfo.phone}</a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Email</p>
                      <a href={`mailto:${companyInfo.email}`} className="text-sm text-muted-foreground hover:text-primary transition-colors">{companyInfo.email}</a>
                    </div>
                  </div>
                  {companyInfo.offices.map((o) => (
                    <div key={o.city} className="flex gap-4">
                      <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{o.city}</p>
                        <p className="text-sm text-muted-foreground">{o.address}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Contact;
