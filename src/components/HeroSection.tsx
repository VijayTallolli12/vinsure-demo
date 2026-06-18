import { CheckCircle2, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import ButtonLink from "./ButtonLink";

type Props = {
  eyebrow?: string;
  title: string;
  text: string;
  image?: string;
  primaryCta?: string;
  primaryTo?: string;
  secondaryCta?: string;
  secondaryTo?: string;
  trustMetric?: { value: string; label: string };
};

export default function HeroSection({
  eyebrow,
  title,
  text,
  image,
  primaryCta,
  primaryTo,
  secondaryCta,
  secondaryTo,
  trustMetric,
}: Props) {
  return (
    <section className="relative overflow-hidden bg-secondary py-20 text-white sm:py-28 lg:py-32">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,179,53,0.20),transparent_40%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(245,179,53,0.08),transparent_30%)]" />
      </div>
      <div className="absolute top-1/4 left-[5%] h-96 w-96 rounded-full bg-primary/5 blur-[120px]" />
      <div className="absolute bottom-1/4 right-[10%] h-64 w-64 rounded-full bg-primary/[0.03] blur-[100px]" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      {/* Decorative shield */}
      <div className="absolute top-20 right-[15%] text-primary/[0.04] hidden lg:block">
        <ShieldCheck className="h-32 w-32 animate-float" />
      </div>
      <div className="absolute bottom-20 left-[10%] text-primary/[0.03] hidden lg:block">
        <ShieldCheck className="h-24 w-24 animate-float-delayed" />
      </div>

      <div className="container-pad relative grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          {eyebrow && (
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
          )}
          <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75 sm:text-xl">{text}</p>

          {(primaryCta || secondaryCta) && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              {primaryCta && primaryTo && (
                <ButtonLink to={primaryTo} className="px-8 py-4 text-base font-semibold">
                  {primaryCta}
                </ButtonLink>
              )}
              {secondaryCta && secondaryTo && (
                <ButtonLink to={secondaryTo} variant="ghost" className="px-8 py-4 text-base font-semibold">
                  {secondaryCta}
                </ButtonLink>
              )}
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 grid gap-3 text-sm text-white/75 sm:grid-cols-3"
          >
            {["Affordable premiums", "Claim guidance", "Rural-first advisory"].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" /> {item}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[1.75rem] shadow-dark">
              <img className="aspect-[4/3] w-full object-cover" src={image} alt="" loading="eager" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              <div className="absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/10" />
            </div>

            {trustMetric && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute -bottom-5 -left-5 rounded-[1.25rem] bg-white/95 backdrop-blur-xl p-4 shadow-dark sm:p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-secondary">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-secondary">{trustMetric?.value}</p>
                    <p className="text-xs text-ink/60">{trustMetric?.label}</p>
                  </div>
                </div>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -top-4 -right-4 hidden rounded-xl bg-white/95 backdrop-blur-sm px-4 py-3 shadow-dark sm:block"
            >
              <div className="flex items-center gap-2 text-sm text-secondary">
                <span className="text-primary">&#10022;</span>
                <span className="font-semibold">Family Protection</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
