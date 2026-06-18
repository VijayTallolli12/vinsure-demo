import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Testimonial } from "../../types/content";
import SectionHeader from "./SectionHeader";
import TestimonialCard from "./TestimonialCard";

type Props = {
  testimonials: Testimonial[];
};

export default function TestimonialShowcase({ testimonials }: Props) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<number | null>(null);
  const touchX = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const total = testimonials.length;
  const maxIndex = total - 3;

  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.min(Math.max(0, index), maxIndex);
      setCurrent(clamped);
      if (scrollRef.current) {
        const card = scrollRef.current.children[clamped] as HTMLElement;
        if (card) {
          card.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
        }
      }
    },
    [maxIndex],
  );

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    if (isPaused || maxIndex <= 0) return;
    timerRef.current = window.setInterval(next, 5000);
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [isPaused, next, maxIndex]);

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
    <section className="relative overflow-hidden py-20 md:py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-surface via-white to-surface" />
      <div className="absolute top-1/3 left-[5%] h-72 w-72 rounded-full bg-primary/[0.03] blur-[100px]" />
      <div className="absolute bottom-1/3 right-[10%] h-56 w-56 rounded-full bg-primary/[0.02] blur-[80px]" />

      <div className="container-pad relative">
        <SectionHeader
          centered
          label="Real families, real stories"
          title="What Families Say About VInsure"
          description="Human guidance, practical choices, and claim support families can actually understand."
        />
      </div>

      <div className="relative mt-10 md:mt-14">
        <div className="hidden md:block">
          <div
            ref={scrollRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="flex gap-5 overflow-x-auto px-[calc((100%-80rem)/2)] snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {testimonials.map((item) => (
              <div key={item.name} className="min-w-[calc(33.333%-14px)] max-w-[26rem] snap-start shrink-0">
                <TestimonialCard {...item} featured />
              </div>
            ))}
          </div>

          {maxIndex > 0 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                onClick={prev}
                disabled={current === 0}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white shadow-sm text-ink/60 transition-all hover:border-primary/30 hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Previous testimonials"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goTo(index)}
                    aria-label={`Go to testimonial group ${index + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === current ? "w-8 bg-primary" : "w-2 bg-secondary/15 hover:bg-secondary/30"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                disabled={current >= maxIndex}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white shadow-sm text-ink/60 transition-all hover:border-primary/30 hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Next testimonials"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>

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
              {testimonials.map((item) => (
                <div key={item.name} className="min-w-0 w-full shrink-0 px-4">
                  <TestimonialCard {...item} featured />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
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
