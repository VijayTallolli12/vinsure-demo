import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { contact, navItems } from "../data/site";
import ButtonLink from "../components/ButtonLink";
import Logo from "../components/Logo";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-secondary/10 bg-white/95 backdrop-blur-xl">
      <div className="container-pad flex h-20 items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-10 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                `text-sm font-nav transition-all duration-200 ${isActive ? "text-secondary font-semibold" : "text-ink/70 hover:text-secondary"}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-6 lg:flex">
          <a className="flex items-center gap-2 text-sm font-nav font-semibold text-secondary" href={`tel:${contact.phone}`}>
            <div className="grid h-8 w-8 place-items-center rounded-full bg-primary/15">
              <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
            </div>
            {contact.phone}
          </a>
          <ButtonLink to="/contact">Get Consultation</ButtonLink>
        </div>
        <button
          type="button"
          className="focus-ring inline-grid h-12 w-12 place-items-center rounded-2xl border border-secondary/10 text-secondary lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-secondary/10 bg-white lg:hidden">
          <nav className="container-pad grid gap-3 py-6" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-5 py-4 text-base font-nav font-semibold text-secondary hover:bg-primary/15 transition-all"
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2">
              <ButtonLink to="/contact">Get Consultation</ButtonLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
