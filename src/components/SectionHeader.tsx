import type { ReactNode } from "react";

type Props = {
  badge?: string;
  title: string;
  description?: string;
  light?: boolean;
  action?: ReactNode;
  centered?: boolean;
};

export default function SectionHeader({
  badge,
  title,
  description,
  light,
  action,
  centered,
}: Props) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      {badge && (
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-secondary">
          {badge}
        </p>
      )}
      <h2
        className={`text-4xl font-semibold leading-[1.2] tracking-tight ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base leading-7 ${
            light ? "text-white/80" : "text-ink-body"
          }`}
        >
          {description}
        </p>
      )}
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
}
