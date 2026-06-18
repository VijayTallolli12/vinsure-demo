import { ShieldCheck, Users, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { stats } from "../../data/site";
import SectionHeader from "../SectionHeader";

const icons = [ShieldCheck, Users, MapPin, Clock];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

function useCountUp(target: number, active: boolean, duration = 2200) {
  const [count, setCount] = useState(0);
  const done = useRef(false);
  const raf = useRef(0);

  useEffect(() => {
    if (!active || done.current) return;
    done.current = true;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setCount(target);
      return;
    }

    const start = performance.now();

    function step(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.min(Math.floor(eased * target), target));
      if (progress < 1) {
        raf.current = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    }

    raf.current = requestAnimationFrame(step);

    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [active, target, duration]);

  return count;
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const triggered = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true;
          setIsVisible(true);
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const c0 = useCountUp(stats[0].value, isVisible);
  const c1 = useCountUp(stats[1].value, isVisible);
  const c2 = useCountUp(stats[2].value, isVisible);
  const c3 = useCountUp(stats[3].value, isVisible);
  const counts = [c0, c1, c2, c3];

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="container-pad">
        <SectionHeader
          centered
          badge="Our impact"
          title="Trusted By Families Across Rural India"
        />
        <motion.div
          variants={container}
          initial="hidden"
          animate={isVisible ? "show" : "hidden"}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((s, i) => {
            const Icon = icons[i] ?? ShieldCheck;
            return (
              <motion.div
                key={s.label}
                variants={item}
                className="group relative overflow-hidden rounded-2xl bg-surface p-8 text-center shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary/60 via-secondary/30 to-transparent" />
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-7 w-7" />
                </div>
                <p className="mt-5 text-4xl font-bold tracking-tight text-primary">
                  {counts[i].toLocaleString("en-IN")}{s.suffix}
                </p>
                <p className="mt-2 text-sm text-ink-body">{s.label}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
