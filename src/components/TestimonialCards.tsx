import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { testimonials } from "../data/site";
import SectionHeading from "./SectionHeading";

const avatarGradients = [
  "from-primary to-amber-600",
  "from-blue-500 to-indigo-700",
  "from-emerald-500 to-teal-700",
  "from-violet-500 to-purple-700",
  "from-rose-500 to-pink-700",
  "from-cyan-500 to-blue-700",
];

function Stars({ size = "sm" }: { size?: "sm" | "md" | "lg" }) {
  const cls = size === "lg" ? "h-5 w-5" : size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${cls} fill-primary text-primary`} />
      ))}
    </div>
  );
}

export default function TestimonialCards() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<number | null>(null);
  const touchX = useRef(0);

  const total = testimonials.length;
  const featured = testimonials.find((t) => t.featured) ?? testimonials[0];
  const supporting = testimonials.filter((t) => t !== featured).slice(0, 3);

  const goTo = useCallback((index: number) => {
    setCurrent(((index % total) + total) % total);
  }, [total]);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = window.setInterval(next, 5000);
    return () => { if (timerRef.current !== null) window.clearInterval(timerRef.current); };
  }, [isPaused, next]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
    }
  };

  return (
    <section className="py-20 md:py-24">
      <div className="container-pad">
        <SectionHeading
          centered
          eyebrow="Real families, real stories"
          title="What Families Say About VInsure"
          text="Human guidance, practical choices, and claim support families can actually understand."
        />
      </div>

      <div className="container-pad mt-10 md:mt-14">
        {/* ---------- Desktop: featured + supporting ---------- */}
        <div className="hidden md:grid md:grid-cols-[1.3fr_1fr] md:gap-6">
          {/* Featured */}
          <article className="relative rounded-[1.75rem] bg-white shadow-premium ring-1 ring-secondary/[0.04]">
            <div className="absolute inset-0 rounded-[1.75rem] bg-gradient-to-br from-primary/[0.04] to-transparent" />
            <div className="relative p-8 xl:p-10">
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <div className={`grid h-20 w-20 shrink-0 place-items-center rounded-full bg-gradient-to-br ${avatarGradients[0]} shadow-md xl:h-24 xl:w-24`}>
                  <span className="text-2xl font-display font-bold text-white xl:text-3xl">{featured.initials}</span>
                </div>
                <div>
                  <Stars size="lg" />
                  <h3 className="mt-2 text-xl font-subheading font-bold text-secondary xl:text-2xl">{featured.name}</h3>
                  <p className="mt-0.5 text-sm font-body text-ink/50">{featured.place}</p>
                </div>
              </div>
              <div className="relative mt-6 xl:mt-8">
                <Quote className="absolute -top-1 -left-2 h-7 w-7 text-primary/15 xl:h-9 xl:w-9" />
                <blockquote className="pl-6 text-lg font-body leading-8 text-ink/85 xl:text-xl xl:leading-9">
                  "{featured.quote}"
                </blockquote>
              </div>
              <span className="mt-6 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-nav font-semibold text-primary">
                {featured.service}
              </span>
            </div>
          </article>

          {/* Supporting */}
          <div className="grid gap-5">
            {supporting.map((item, index) => (
              <article
                key={item.name}
                className="group relative rounded-2xl bg-white shadow-premium ring-1 ring-secondary/[0.04] transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/[0.04] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative flex items-center gap-4 p-5">
                  <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br ${avatarGradients[(index + 1) % avatarGradients.length]} shadow-sm`}>
                    <span className="text-sm font-display font-bold text-white">{item.initials}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-base font-subheading font-bold text-secondary">{item.name}</p>
                        <p className="truncate text-xs font-body text-ink/50">{item.place}</p>
                      </div>
                      <Stars size="sm" />
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-sm font-body leading-5 text-ink/75">
                      "{item.quote}"
                    </p>
                    <span className="mt-2 inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-nav font-medium text-primary">
                      {item.service}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* ---------- Mobile: carousel ---------- */}
        <div className="md:hidden">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="overflow-hidden rounded-2xl"
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((item, index) => {
                const grd = index % avatarGradients.length;
                return (
                  <div key={item.name} className="min-w-0 w-full shrink-0 px-0.5">
                    <article className="relative rounded-2xl bg-white shadow-premium ring-1 ring-secondary/[0.04]">
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/[0.04] to-transparent" />
                      <div className="relative p-6">
                        <div className="flex flex-col items-center text-center">
                          <div className={`grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br ${avatarGradients[grd]} shadow-md`}>
                            <span className="text-lg font-display font-bold text-white">{item.initials}</span>
                          </div>
                          <div className="mt-3">
                            <Stars size="md" />
                          </div>
                          <div className="relative mt-4">
                            <Quote className="absolute -top-1 -left-5 h-5 w-5 text-primary/20" />
                            <blockquote className="text-sm font-body leading-6 text-ink/85">"{item.quote}"</blockquote>
                          </div>
                          <div className="mt-4 border-t border-secondary/10 pt-4">
                            <p className="text-base font-subheading font-bold text-secondary">{item.name}</p>
                            <p className="mt-0.5 text-xs font-body text-ink/50">{item.place}</p>
                            <span className="mt-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-[10px] font-nav font-medium text-primary">
                              {item.service}
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`focus-ring h-2 rounded-full transition-all duration-300 ${
                  index === current ? "w-8 bg-primary" : "w-2 bg-secondary/15 hover:bg-secondary/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
