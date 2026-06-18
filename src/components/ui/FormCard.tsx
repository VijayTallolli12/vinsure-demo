import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  title?: string;
  description?: string;
  icon?: ReactNode;
  variant?: "light" | "dark";
};

export default function FormCard({ children, title, description, icon, variant = "light" }: Props) {
  const bgLight = variant === "dark"
    ? "bg-gradient-to-br from-secondary to-[#0e1b36] text-white"
    : "bg-white text-ink";

  const overlayLight = variant === "dark"
    ? "bg-gradient-to-br from-primary/10 to-transparent"
    : "bg-gradient-to-br from-primary/5 to-transparent";

  return (
    <div className={`relative rounded-[1.75rem] p-8 shadow-card md:p-10 ${bgLight}`}>
      <div className={`absolute inset-0 rounded-[1.75rem] ${overlayLight}`} />
      <div className="relative">
        {(title || icon) && (
          <div className="mb-6 flex items-center gap-3">
            {icon}
            <div>
              {title && <h3 className="text-xl font-bold">{title}</h3>}
              {description && (
                <p className={`text-sm ${variant === "dark" ? "text-white/80" : "text-ink/70"}`}>
                  {description}
                </p>
              )}
            </div>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
