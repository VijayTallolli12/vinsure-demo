import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { testimonialsSpec } from "../../data/site";
import SectionHeader from "../SectionHeader";

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const total = testimonialsSpec.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [total]);

  const t = testimonialsSpec[current];

  return (
    <section className="py-24 bg-white">
      <div className="container-pad">
        <SectionHeader
          centered
          badge="Testimonials"
          title="Trusted By Families Across Rural India"
        />
        <div className="mt-14 max-w-2xl mx-auto">
          <div className="rounded-2xl bg-surface p-8 shadow-card text-center md:p-12">
            <img
              src={t.image}
              alt={t.name}
              className="mx-auto h-20 w-20 rounded-full object-cover shadow-md"
            />
            <div className="mt-5 flex items-center justify-center gap-1">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
              ))}
            </div>
            <blockquote className="mt-6 text-lg leading-8 text-ink-body italic">
              &ldquo;{t.review}&rdquo;
            </blockquote>
            <h3 className="mt-6 text-lg font-semibold text-ink">{t.name}</h3>
            <p className="text-sm text-ink-muted">{t.designation}</p>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2">
            {testimonialsSpec.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current
                    ? "w-8 bg-secondary"
                    : "w-2 bg-primary/20 hover:bg-primary/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
