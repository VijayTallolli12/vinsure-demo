import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { contact, footerLinks } from "../data/site";
import { ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-primary text-white">
      <div className="absolute inset-0 bg-gradient-to-b from-primary to-[#0c1f42]" />
      <div className="container-pad relative pt-16 pb-0">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-3 group" aria-label="VInsure home">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-secondary text-primary transition-transform duration-300 group-hover:scale-105">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-xl font-bold tracking-tight text-white">VInsure</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/60">
              Helping rural families access affordable health insurance through trusted guidance, clear explanations, and dedicated claim support.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/50">Quick Links</h3>
            <ul className="mt-5 grid gap-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link className="text-sm text-white/70 transition-colors hover:text-secondary" to={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/50">Contact Details</h3>
            <ul className="mt-5 grid gap-4">
              <li className="flex items-center gap-3 text-sm text-white/70">
                <Phone className="h-4 w-4 shrink-0 text-secondary" />
                <a href={`tel:${contact.phone}`} className="hover:text-secondary transition-colors">{contact.phone}</a>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/70">
                <Mail className="h-4 w-4 shrink-0 text-secondary" />
                <a href={`mailto:${contact.email}`} className="hover:text-secondary transition-colors">{contact.email}</a>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/70">
                <MapPin className="h-4 w-4 shrink-0 text-secondary" />
                <span>{contact.address}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/50">Social Media</h3>
            <div className="mt-5 flex items-center gap-3">
              {[
                { icon: Facebook, label: "Facebook", href: "#" },
                { icon: Instagram, label: "Instagram", href: "#" },
                { icon: Linkedin, label: "LinkedIn", href: "#" },
                { icon: Youtube, label: "YouTube", href: "#" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-white/70 transition-all duration-300 hover:bg-secondary hover:text-primary hover:scale-110"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container-pad relative mt-12 border-t border-white/10">
        <div className="flex flex-col items-center gap-3 py-5 text-center md:flex-row md:justify-between">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} VInsure. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-xs">
            <Link className="text-white/50 transition-colors hover:text-secondary" to="/privacy-policy">
              Privacy Policy
            </Link>
            <span className="text-white/20">|</span>
            <Link className="text-white/50 transition-colors hover:text-secondary" to="/terms-conditions">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
