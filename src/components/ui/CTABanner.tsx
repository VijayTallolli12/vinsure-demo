import { CheckCircle2 } from "lucide-react";
import ButtonLink from "../ButtonLink";

type Props = {
  label?: string;
  title: string;
  description: string;
  primaryCta: { label: string; to: string };
  features?: string[];
};

export default function CTABanner({ label, title, description, primaryCta, features }: Props) {
  return (
    <section className="relative overflow-hidden py-20 md:py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-[#0e1b36] to-secondary">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(245,179,53,0.12),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(245,179,53,0.06),transparent_50%)]" />
      </div>
      <div className="absolute top-1/4 left-[10%] h-64 w-64 rounded-full bg-primary/5 blur-[80px]" />
      <div className="absolute bottom-1/4 right-[15%] h-48 w-48 rounded-full bg-primary/[0.04] blur-[60px]" />

      <div className="container-pad relative">
        <div className="rounded-[1.75rem] border border-white/[0.06] bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-xl p-10 shadow-dark sm:p-14 lg:p-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              {label && (
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary/80">
                  {label}
                </p>
              )}
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {title}
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
                {description}
              </p>
              {features && features.length > 0 && (
                <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-white/75">
                  {features.map((f) => (
                    <span key={f} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-400" /> {f}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-col gap-4">
              <ButtonLink
                to={primaryCta.to}
                className="px-10 py-5 text-base font-semibold shadow-dark transition-all duration-300 hover:scale-[1.03] hover:shadow-dark-hover"
              >
                {primaryCta.label}
              </ButtonLink>
              <p className="text-center text-sm text-white/60">
                Serving rural families across India
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
