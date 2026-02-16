import { useState, useCallback } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, Quote } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export interface VideoTestimonial {
  name: string;
  title: string;
  company: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  quote: string;
}

interface TestimonialsCarouselProps {
  testimonials: VideoTestimonial[];
  light?: boolean;
}

const TestimonialsCarousel = ({ testimonials, light }: TestimonialsCarouselProps) => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const openModal = useCallback((url: string) => setActiveVideo(url), []);
  const closeModal = useCallback(() => setActiveVideo(null), []);

  return (
    <section className={`section-padding ${light ? "bg-navy" : "bg-background"}`}>
      <div className="container mx-auto">
        <SectionHeading
          label="Testimonials"
          title="What Our Clients Say"
          description="Trusted by businesses across the globe."
          light={light}
        />

        <Swiper
          modules={[Navigation, Pagination, A11y]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="testimonials-swiper pb-12"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div
                className={`rounded-xl p-6 h-full flex flex-col ${
                  light
                    ? "bg-white/5 border border-white/10"
                    : "bg-card border border-border"
                }`}
              >
                {/* Video thumbnail */}
                {t.videoUrl && t.thumbnailUrl && (
                  <button
                    onClick={() => openModal(t.videoUrl!)}
                    className="relative w-full aspect-video rounded-lg overflow-hidden mb-4 group"
                    aria-label={`Play testimonial from ${t.name}`}
                  >
                    <img
                      src={t.thumbnailUrl}
                      alt={`${t.name} testimonial`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-kragos-dark/40 flex items-center justify-center group-hover:bg-kragos-dark/60 transition-colors">
                      <Play className="w-12 h-12 text-white fill-white" />
                    </div>
                  </button>
                )}

                <Quote className={`w-7 h-7 mb-3 ${light ? "text-primary/40" : "text-primary/30"}`} />
                <p className={`text-sm leading-relaxed mb-4 flex-1 ${light ? "text-white/70" : "text-muted-foreground"}`}>
                  "{t.quote}"
                </p>
                <div>
                  <p className={`font-heading font-semibold text-sm ${light ? "text-white" : "text-foreground"}`}>
                    {t.name}
                  </p>
                  <p className={`text-xs ${light ? "text-white/50" : "text-muted-foreground"}`}>
                    {t.title}, {t.company}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <button
              onClick={closeModal}
              className="absolute top-6 right-6 text-white hover:text-primary transition-colors"
              aria-label="Close video"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="w-full max-w-4xl aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={activeVideo}
                title="Testimonial video"
                className="w-full h-full rounded-xl"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TestimonialsCarousel;
