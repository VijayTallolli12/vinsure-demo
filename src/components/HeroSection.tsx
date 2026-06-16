import { ArrowRight, CheckCircle2 } from "lucide-react";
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
  compact?: boolean;
};

export default function HeroSection({ eyebrow, title, text, image, primaryCta, primaryTo, secondaryCta, secondaryTo, compact = false }: Props) {
  return (
    <section className={`relative overflow-hidden bg-secondary text-white ${compact ? "py-20 sm:py-24" : "py-16 sm:py-24 lg:py-28"}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,179,53,0.24),transparent_34%)]" aria-hidden="true" />
      <div className="container-pad relative grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          {eyebrow && <p className="mb-4 text-sm font-nav uppercase tracking-wide text-primary">{eyebrow}</p>}
          <h1 className="max-w-4xl text-4xl font-display text-white sm:text-5xl lg:text-7xl leading-tight">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg font-body leading-8 text-white/80 sm:text-xl">{text}</p>
          {(primaryCta || secondaryCta) && (
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              {primaryCta && primaryTo && <ButtonLink to={primaryTo} className="px-8 py-4 text-base font-nav">{primaryCta}</ButtonLink>}
              {secondaryCta && secondaryTo && <ButtonLink to={secondaryTo} variant="ghost" className="px-8 py-4 text-base font-nav">{secondaryCta}</ButtonLink>}
            </div>
          )}
          {!compact && (
            <div className="mt-10 grid gap-4 text-sm font-nav text-white/80 sm:grid-cols-3">
              {["Affordable premiums", "Claim guidance", "Rural-first advisory"].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" /> {item}
                </span>
              ))}
            </div>
          )}
        </motion.div>
        {image && (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.65 }} className="relative">
            <div className="relative rounded-[2rem] overflow-hidden shadow-premium-lg">
              <img className="aspect-[4/3] w-full object-cover" src={image} alt="" loading="eager" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" aria-hidden="true" />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-2xl bg-white p-5 text-secondary shadow-premium sm:left-auto sm:w-80">
              <p className="text-base font-subheading">Healthy Villages, Secure Families</p>
              <p className="mt-2 text-sm leading-5 text-ink/70">VInsure by Your Side <ArrowRight className="ml-1 inline h-3 w-3" /></p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
