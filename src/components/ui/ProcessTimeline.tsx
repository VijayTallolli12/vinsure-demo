import { ArrowDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Step = {
  number: number;
  icon: LucideIcon;
  title: string;
  description: string;
};

type Props = {
  steps: Step[];
  variant?: "default" | "dark";
};

export default function ProcessTimeline({ steps, variant = "default" }: Props) {
  if (variant === "dark") {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={step.number} className="group relative">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] backdrop-blur-xl p-8 shadow-dark transition-all duration-500 hover:shadow-dark-hover hover:-translate-y-0.5 hover:border-white/20">
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/5 blur-2xl" />
                <div className="absolute -bottom-4 -left-4 h-16 w-16 rounded-full bg-primary/[0.03] blur-xl" />
                <span className="absolute right-6 top-6 text-2xl font-bold text-white/[0.08] select-none">
                  0{step.number}
                </span>
                <div className="relative">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-primary transition-transform duration-500 group-hover:scale-110 group-hover:bg-primary/20">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="absolute -top-1 -left-1 h-4 w-4 rounded-full bg-primary/20 text-[10px] font-bold flex items-center justify-center text-white">
                    {step.number}
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-white">{step.title}</h3>
                  <p className="mt-3 leading-7 text-white/70">{step.description}</p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:flex lg:absolute lg:-right-5 lg:top-1/2 lg:-translate-y-1/2 lg:items-center lg:justify-center">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/40">
                    <ArrowDown className="h-4 w-4 -rotate-90" />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => {
        const Icon = step.icon;
        return (
          <div key={step.number} className="group relative">
            <div className="relative overflow-hidden rounded-[1.75rem] bg-white shadow-card transition-all duration-500 hover:shadow-card-hover hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/[0.03] blur-2xl" />
              <span className="absolute right-6 top-6 text-2xl font-bold text-primary/[0.08] select-none">
                0{step.number}
              </span>
              <div className="relative p-8">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/12 text-secondary transition-transform duration-500 group-hover:scale-110 group-hover:bg-primary/20">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="absolute top-8 left-8 h-4 w-4 rounded-full bg-primary text-[10px] font-bold flex items-center justify-center text-white">
                  {step.number}
                </div>
                <h3 className="mt-4 text-xl font-semibold text-secondary transition-colors duration-300 group-hover:text-primary">
                  {step.title}
                </h3>
                <p className="mt-3 leading-7 text-ink/70">{step.description}</p>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div className="hidden lg:flex lg:absolute lg:-right-5 lg:top-1/2 lg:-translate-y-1/2 lg:items-center lg:justify-center">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/5 bg-white text-ink/30 shadow-sm">
                  <ArrowDown className="h-4 w-4 -rotate-90" />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
