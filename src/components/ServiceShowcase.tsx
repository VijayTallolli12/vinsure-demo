import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../data/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

function FeaturedCard({ service, index }: { service: (typeof services)[number]; index: number }) {
  const Icon = service.icon;
  const benefits = service.benefits.slice(0, 3);

  return (
    <div className="group relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-secondary to-[#0e1b36] shadow-premium-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-12px_rgba(245,179,53,0.25)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(245,179,53,0.12),transparent_60%)]" />
      <div className="relative grid gap-6 p-8 md:grid-cols-[auto_1fr] md:items-center md:p-10">
        <div className="flex items-start gap-5 md:items-center">
          <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-primary/20 text-primary transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/30">
            <Icon className="h-8 w-8" />
          </div>
          <div className="md:hidden">
            <span className="mb-2 inline-block rounded-full bg-primary/20 px-3 py-1 text-xs font-nav font-semibold text-primary">Most Popular</span>
            <h3 className="text-xl font-subheading font-bold text-white">{service.title}</h3>
          </div>
        </div>
        <div>
          <div className="hidden items-center gap-3 md:flex">
            <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-nav font-semibold text-primary">Most Popular</span>
          </div>
          <h3 className="mt-3 hidden text-2xl font-display font-bold text-white md:block">{service.title}</h3>
          <p className="mt-3 text-base font-body leading-7 text-white/80">{service.summary}</p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {benefits.map((benefit) => (
              <span key={benefit} className="flex items-center gap-2 text-sm font-body text-white/70">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                {benefit}
              </span>
            ))}
          </div>
          <Link
            to={`/services#${service.slug}`}
            className="focus-ring mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-sm font-nav font-semibold text-secondary transition-all duration-300 hover:bg-[#e4a22c] hover:scale-105"
          >
            Explore Plan <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function CompactCard({ service, index }: { service: (typeof services)[number]; index: number }) {
  const Icon = service.icon;
  const benefits = service.benefits.slice(0, 3);

  return (
    <Link
      to={`/services#${service.slug}`}
      className="group relative flex h-full flex-col rounded-[1.5rem] bg-white p-6 shadow-premium transition-all duration-300 hover:-translate-y-2 hover:shadow-premium-lg"
    >
      <div className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-br from-primary/[0.04] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative flex flex-1 flex-col">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-primary/15 text-primary transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/25">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-lg font-subheading font-semibold text-secondary transition-colors duration-300 group-hover:text-primary">{service.title}</h3>
        <p className="mt-2 flex-1 text-sm font-body leading-6 text-ink/70">{service.summary}</p>
        <div className="mt-4 border-t border-secondary/5 pt-4">
          <div className="grid gap-2">
            {benefits.map((benefit) => (
              <span key={benefit} className="flex items-start gap-2 text-xs font-body text-ink/60">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                {benefit}
              </span>
            ))}
          </div>
        </div>
        <span className="mt-4 inline-flex items-center gap-1 text-xs font-nav font-semibold text-secondary transition-all duration-300 group-hover:gap-2 group-hover:text-primary">
          Learn more <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

export default function ServiceShowcase() {
  return (
    <section className="py-20">
      <div className="container-pad">
        <SectionHeading centered eyebrow="Protection made simple" title="Built Around Real Family Needs" text="VInsure combines rural awareness, practical advisory, and claim support for everyday Indian families." />
        <div className="mt-10 grid gap-6">
          <Reveal delay={0.0}>
            <FeaturedCard service={services[0]} index={0} />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(1, 4).map((service, index) => (
              <Reveal key={service.slug} delay={0.05 + index * 0.05}>
                <CompactCard service={service} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
