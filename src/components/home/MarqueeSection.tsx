const items = [
  "Enterprise Resource Planning",
  "Web and Mobile App Development",
  "Custom Software Solutions",
  "UI/UX and Digital Design",
  "Cloud Services",
  "AI & Automation",
];

const MarqueeSection = () => (
  <section className="py-6 bg-primary overflow-hidden">
    <div className="flex animate-marquee whitespace-nowrap">
      {[...items, ...items, ...items].map((item, i) => (
        <span key={i} className="mx-8 text-primary-foreground font-heading font-semibold text-sm uppercase tracking-wider">
          / {item}
        </span>
      ))}
    </div>
  </section>
);

export default MarqueeSection;
