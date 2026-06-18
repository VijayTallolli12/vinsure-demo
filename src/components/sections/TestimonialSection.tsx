import { Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { testimonialsSpec } from "../../data/site";
import SectionHeader from "../SectionHeader";

export default function TestimonialSection() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = testimonialsSpec.length;

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(next, 5000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, next]);

  const visible = [
    testimonialsSpec[current],
    testimonialsSpec[(current + 1) % total],
    testimonialsSpec[(current + 2) % total],
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="container-pad">
        <SectionHeader
          centered
          badge="Testimonials"
          title="Trusted By Families Across Rural India"
        />
        <div
          className="mt-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="hidden lg:grid lg:grid-cols-3 lg:gap-6">
            {visible.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl bg-white p-8 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
              >
                <img
                  src={t.image}
                  alt={t.name}
                  className="h-16 w-16 rounded-full object-cover shadow-md"
                />
                <div className="mt-4 flex items-center gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-6 text-ink-body italic">
                  &ldquo;{t.review}&rdquo;
                </blockquote>
                <h3 className="mt-5 text-base font-semibold text-ink">{t.name}</h3>
                <p className="text-sm text-ink-muted">{t.designation}</p>
              </div>
            ))}
          </div>

          <div className="lg:hidden">
            <div className="rounded-2xl bg-white p-8 shadow-card text-center">
              <img
                src={testimonialsSpec[current].image}
                alt={testimonialsSpec[current].name}
                className="mx-auto h-16 w-16 rounded-full object-cover shadow-md"
              />
              <div className="mt-4 flex items-center justify-center gap-1">
                {Array.from({ length: testimonialsSpec[current].rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-6 text-ink-body italic">
                &ldquo;{testimonialsSpec[current].review}&rdquo;
              </blockquote>
              <h3 className="mt-5 text-base font-semibold text-ink">{testimonialsSpec[current].name}</h3>
              <p className="text-sm text-ink-muted">{testimonialsSpec[current].designation}</p>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2">
            {testimonialsSpec.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? "w-8 bg-secondary" : "w-2 bg-primary/20 hover:bg-primary/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
