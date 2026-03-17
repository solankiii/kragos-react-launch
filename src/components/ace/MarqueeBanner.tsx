interface MarqueeBannerProps {
  items?: string[];
  reverse?: boolean;
  speed?: number;
  background?: string;
  textColor?: string;
  showDot?: boolean;
}

const DEFAULT_ITEMS = [
  "Social Media Management",
  "Content Production",
  "Paid Advertising",
  "Brand Strategy",
  "Web Development",
  "Influencer Marketing",
  "Video Production",
  "SEO & Growth",
];

export default function MarqueeBanner({
  items = DEFAULT_ITEMS,
  reverse = false,
  speed = 25,
  background = "var(--ace-gold)",
  textColor = "var(--ace-black)",
  showDot = true,
}: MarqueeBannerProps) {
  const doubled = [...items, ...items, ...items, ...items];

  return (
    <div
      className="overflow-hidden py-4 w-full"
      style={{ background }}
    >
      <div
        className={`marquee-animate${reverse ? " reverse" : ""} flex items-center`}
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-6 px-4 flex-shrink-0"
          >
            <span
              className="text-sm font-bold tracking-widest uppercase whitespace-nowrap"
              style={{ fontFamily: "Syne, sans-serif", color: textColor }}
            >
              {item}
            </span>
            {showDot && (
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: `${textColor}60` }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
