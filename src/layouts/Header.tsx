import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { navItems } from "../data/site";
import Button from "../components/Button";
import { ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-card"
          : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="container-pad flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group" aria-label="VInsure home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-white transition-transform duration-300 group-hover:scale-105">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-xl font-bold tracking-tight text-primary">VInsure</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-secondary font-semibold"
                    : "text-ink-body hover:text-primary"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Button to="/contact" variant="primary" glow>
            Get Consultation
          </Button>
        </div>

        <button
          type="button"
          className="focus-ring inline-grid h-11 w-11 place-items-center rounded-xl border border-ink/10 text-primary lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink/10 bg-white lg:hidden">
          <nav className="container-pad grid gap-2 py-6" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-5 py-4 text-base font-semibold text-primary hover:bg-primary/5 transition-all"
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2">
              <Button to="/contact" variant="primary" glow>
                Get Consultation
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
