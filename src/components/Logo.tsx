import { ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3 focus-ring rounded-md group" aria-label="VInsure home">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-secondary shadow-premium transition-transform duration-300 group-hover:scale-105">
        <ShieldCheck className="h-6 w-6" aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span className="block text-xl font-display font-bold tracking-tight text-secondary">VInsure</span>
        <span className="block text-[11px] font-nav font-semibold uppercase tracking-wider text-ink/60">Health Protection</span>
      </span>
    </Link>
  );
}
