import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

type Props = {
  icon?: LucideIcon;
  title: string;
  description: string;
  benefits?: string[];
  cta?: { label: string; to: string };
  variant?: "default" | "dark" | "glass";
};

export default function FeatureCard({ icon: Icon, title, description, benefits, cta, variant = "default" }: Props) {
  if (variant === "dark") {
    return (
      <article className="group relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-secondary to-[#0e1b36] shadow-dark transition-all duration-500 hover:shadow-dark-hover hover:-translate-y-0.5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(245,179,53,0.10),transparent_60%)]" />
        <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-primary/5 blur-2xl" />
        <div className="absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-primary/[0.04] blur-xl" />
        <div className="relative p-8 md:p-10">
          {Icon && (
            <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-primary/20 text-primary transition-transform duration-500 group-hover:scale-110 group-hover:bg-primary/25">
              <Icon className="h-7 w-7" />
            </div>
          )}
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <p className="mt-3 text-base leading-7 text-white/75">{description}</p>
          {benefits && benefits.length > 0 && (
            <div className="mt-5 grid gap-2">
              {benefits.map((b) => (
                <span key={b} className="flex items-center gap-2.5 text-sm text-white/65">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" /> {b}
                </span>
              ))}
            </div>
          )}
          {cta && (
            <Link to={cta.to}
              className="focus-ring mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-sm font-semibold text-secondary transition-all duration-300 hover:bg-[#e4a22c] hover:scale-[1.03]"
            >
              {cta.label} <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </article>
    );
  }

  if (variant === "glass") {
    return (
      <article className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 backdrop-blur-xl shadow-dark transition-all duration-500 hover:shadow-dark-hover hover:-translate-y-0.5 hover:border-white/20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.06] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-primary/5 blur-2xl" />
        <div className="relative p-8 md:p-10">
          {Icon && (
            <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-white transition-transform duration-500 group-hover:scale-110">
              <Icon className="h-7 w-7 text-primary" />
            </div>
          )}
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <p className="mt-3 text-base leading-7 text-white/70">{description}</p>
          {benefits && benefits.length > 0 && (
            <div className="mt-5 grid gap-2">
              {benefits.map((b) => (
                <span key={b} className="flex items-center gap-2.5 text-sm text-white/60">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" /> {b}
                </span>
              ))}
            </div>
          )}
          {cta && (
            <Link to={cta.to}
              className="focus-ring mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-primary px-6 text-sm font-semibold text-secondary transition-all duration-300 hover:bg-[#e4a22c] hover:scale-[1.03]"
            >
              {cta.label} <ArrowUpRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </article>
    );
  }

  return (
    <article className="group relative overflow-hidden rounded-[1.75rem] bg-white shadow-card transition-all duration-500 hover:shadow-card-hover hover:-translate-y-1">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-primary/[0.03] blur-3xl" />
      <div className="relative p-8 md:p-10">
        {Icon && (
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/12 text-secondary transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/20">
            <Icon className="h-7 w-7" />
          </div>
        )}
        <h3 className="mt-6 text-xl font-semibold text-secondary transition-colors duration-300 group-hover:text-primary">
          {title}
        </h3>
        <p className="mt-4 leading-7 text-ink/70">{description}</p>
        {benefits && benefits.length > 0 && (
          <div className="mt-6 grid gap-3">
            {benefits.map((b) => (
              <span key={b} className="flex items-start gap-3 text-sm text-ink/70">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {b}
              </span>
            ))}
          </div>
        )}
        {cta && (
          <Link to={cta.to}
            className="focus-ring mt-6 inline-flex items-center gap-2 text-sm font-semibold text-secondary transition-all duration-300 group-hover:gap-3 group-hover:text-primary"
          >
            {cta.label} <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
          </Link>
        )}
      </div>
    </article>
  );
}
