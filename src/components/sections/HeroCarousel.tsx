import { ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { heroSlides } from "../../data/site";

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const total = heroSlides.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [total]);

  const slide = heroSlides[current];

  return (
    <section className="relative min-h-[90vh] bg-gradient-to-br from-[#102A56] to-[#183B75] overflow-hidden">
      {/* Background graphics */}
      <div className="absolute inset-0 pointer-events-none">
        <ShieldCheck className="absolute top-[15%] left-[5%] h-40 w-40 text-white/[0.03]" />
        <ShieldCheck className="absolute bottom-[20%] right-[8%] h-32 w-32 text-white/[0.02]" />
        <div className="absolute top-1/3 right-[40%] h-96 w-96 rounded-full bg-secondary/5 blur-[120px]" />
        <div className="absolute bottom-1/4 left-[20%] h-64 w-64 rounded-full bg-secondary/[0.03] blur-[100px]" />
        <div className="absolute top-[60%] left-[60%] h-48 w-48 rounded-full bg-white/[0.02] blur-[80px]" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />

      <div className="container-pad relative min-h-[90vh] flex flex-col justify-center">
        <div className="grid items-center gap-14 py-16 lg:grid-cols-2 lg:gap-20 lg:py-0">
          {/* Left: Content */}
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" as const }}
          >
            <span className="inline-block rounded-full bg-secondary/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-secondary">
              {slide.badge}
            </span>
            <h1 className="mt-7 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              {slide.headline}
            </h1>
            <p className="mt-6 text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
              {slide.description}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to={slide.ctaLink}
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-3xl bg-secondary px-8 py-4 text-base font-semibold text-primary transition-all duration-300 hover:brightness-110 hover:scale-[1.03] shadow-[0_0_24px_rgba(245,185,66,0.35)]"
              >
                {slide.cta}
              </Link>
              <Link
                to="/contact"
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-3xl border border-white/25 px-8 py-4 text-base font-semibold text-white/90 transition-all duration-300 hover:bg-white/10 hover:scale-[1.03]"
              >
                Talk to Advisor
              </Link>
            </div>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            key={`img-${current}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="relative p-6"
          >
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                <img
                  className="aspect-[4/3] w-full object-cover object-[center_30%]"
                  src={slide.image}
                  alt={slide.headline}
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
              <div className="absolute -bottom-4 -left-4 rounded-xl bg-white/95 backdrop-blur-sm p-4 shadow-lg sm:-bottom-6 sm:-left-6 sm:p-5">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-6 w-6 text-secondary" />
                  <div>
                    <p className="text-sm font-bold text-primary">Trusted Advisor</p>
                    <p className="text-xs text-ink-muted">PAN India Presence</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current
                ? "w-8 bg-secondary"
                : "w-2 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
