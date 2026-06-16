import { Clock, MapPin, ThumbsUp, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { stats } from "../data/site";

const statIcons = [Users, MapPin, ThumbsUp, Clock];

function useReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return prefersReduced;
}

function Count({ value, suffix, animate }: { value: number; suffix: string; animate: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!animate) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setCount(value);
      return;
    }

    let frame = 0;
    const total = 48;
    const timer = window.setInterval(() => {
      frame += 1;
      setCount(Math.round((value * frame) / total));
      if (frame >= total) window.clearInterval(timer);
    }, 24);

    return () => window.clearInterval(timer);
  }, [value, animate]);

  return <>{count.toLocaleString("en-IN")}{suffix}</>;
}

export default function StatsCounters() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReduced]);

  return (
    <section ref={sectionRef} className="bg-surface py-20 md:py-24">
      <div className="container-pad">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = statIcons[index];
            return (
              <div
                key={stat.label}
                className="group relative rounded-2xl bg-white shadow-premium ring-1 ring-secondary/[0.04] transition-all duration-300 hover:-translate-y-2 hover:shadow-premium-lg md:rounded-[1.75rem]"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/[0.04] to-transparent md:rounded-[1.75rem]" />
                <div className="absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r from-primary/60 to-primary/10 rounded-full" />
                <div className="relative flex items-start gap-5 p-6 md:p-8">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-secondary text-white md:h-14 md:w-14 md:rounded-2xl">
                    <Icon className="h-6 w-6 md:h-7 md:w-7" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-3xl font-display font-bold text-secondary md:text-4xl">
                      <Count value={stat.value} suffix={stat.suffix} animate={visible} />
                    </p>
                    <p className="mt-1 text-sm font-nav leading-tight text-ink/60 md:text-base">{stat.label}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
