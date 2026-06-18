import type { ReactNode } from "react";

type Props = {
  label?: string;
  title: string;
  description?: string;
  centered?: boolean;
  action?: ReactNode;
  light?: boolean;
};

export default function SectionHeader({ label, title, description, centered, action, light }: Props) {
  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      {label && (
        <p className={`mb-4 text-xs font-semibold uppercase tracking-[0.18em] ${light ? "text-primary/80" : "text-primary"}`}>
          {label}
        </p>
      )}
      <h2 className={`text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-secondary"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/70" : "text-ink/70"}`}>
          {description}
        </p>
      )}
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
}
