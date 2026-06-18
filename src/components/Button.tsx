import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type Props = {
  to?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  glow?: boolean;
  type?: "button" | "submit";
};

const base =
  "focus-ring inline-flex items-center justify-center gap-2 rounded-3xl px-8 py-4 text-base font-semibold transition-all duration-300 hover:scale-[1.03]";

const variants: Record<string, string> = {
  primary: "bg-secondary text-primary hover:brightness-110",
  secondary: "bg-primary text-white hover:bg-primary/90",
  ghost: "bg-white text-primary ring-1 ring-primary/20 hover:bg-primary/5",
};

export default function Button({
  to,
  onClick,
  children,
  variant = "primary",
  className = "",
  glow = false,
  type = "button",
}: Props) {
  const classes = `${base} ${variants[variant]} ${glow ? "shadow-[0_0_24px_rgba(245,185,66,0.35)] hover:shadow-[0_0_32px_rgba(245,185,66,0.5)]" : "shadow-card hover:shadow-card-hover"} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}
