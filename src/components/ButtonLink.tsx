import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type Props = {
  to: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export default function ButtonLink({ to, children, variant = "primary", className = "" }: Props) {
  const styles = {
    primary: "bg-primary text-secondary hover:bg-[#e4a22c] shadow-premium hover:shadow-premium-lg",
    secondary: "bg-secondary text-white hover:bg-[#142648] shadow-premium hover:shadow-premium-lg",
    ghost: "bg-white text-secondary ring-1 ring-secondary/10 hover:bg-primary/10 shadow-premium hover:shadow-premium-lg"
  };

  return (
    <Link
      to={to}
      className={`focus-ring inline-flex min-h-14 items-center justify-center rounded-2xl px-8 text-base font-nav font-semibold transition-all duration-300 hover:scale-105 ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
