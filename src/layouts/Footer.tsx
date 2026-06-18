import { Mail, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo";
import { contact, navItems, services } from "../data/site";
import NewsletterForm from "../components/forms/NewsletterForm";

export default function Footer() {
  return (
    <footer className="relative bg-secondary text-white">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary to-[#0e1b36]" />

      <div className="container-pad relative pb-0 pt-12 md:pt-16">
        <div className="rounded-[1.75rem] border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] backdrop-blur-xl p-6 md:p-10">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50">Stay Informed</p>
          <NewsletterForm dark />
        </div>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-2 md:gap-12 lg:grid-cols-4">
          <div>
            <div className="[&_span_span:first-child]:text-white [&_span_span:last-child]:text-white/60">
              <Logo />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/60 md:mt-5 md:text-base md:leading-7">
              VInsure helps rural families understand health insurance, choose suitable protection, and navigate claims with confidence.
            </p>
            <div className="mt-5 grid gap-3 md:mt-6">
              <a href="https://wa.me/919128891988" className="inline-flex items-center gap-2.5 text-sm text-primary transition-colors hover:text-primary/80">
                <MessageCircle className="h-4 w-4" />
                WhatsApp: +91 9128891988
              </a>
              <a href={`tel:${contact.phone}`} className="inline-flex items-center gap-2.5 text-sm text-white/60 transition-colors hover:text-white">
                <Phone className="h-4 w-4" />
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2.5 text-sm text-white/60 transition-colors hover:text-white">
                <Mail className="h-4 w-4" />
                {contact.email}
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/50">Quick Links</h3>
            <ul className="mt-4 grid gap-3 md:mt-5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link className="text-sm text-white/70 transition-colors hover:text-primary" to={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/50">Services</h3>
            <ul className="mt-4 grid gap-3 md:mt-5">
              {services.slice(0, 4).map((service) => (
                <li key={service.slug}>
                  <Link className="text-sm text-white/70 transition-colors hover:text-primary" to={`/services#${service.slug}`}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/50">Contact</h3>
            <div className="mt-4 grid gap-3 text-white/70 md:mt-5">
              <a className="flex items-center gap-2.5 transition-colors hover:text-primary" href={`tel:${contact.phone}`}>
                <div className="grid h-7 w-7 place-items-center rounded-full bg-primary/15">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                <span className="text-sm">{contact.phone}</span>
              </a>
              <a className="flex items-center gap-2.5 transition-colors hover:text-primary" href={`mailto:${contact.email}`}>
                <div className="grid h-7 w-7 place-items-center rounded-full bg-primary/15">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                <span className="text-sm">{contact.email}</span>
              </a>
              <div className="flex items-center gap-2.5">
                <div className="grid h-7 w-7 place-items-center rounded-full bg-primary/15">
                  <span className="text-[10px] font-bold text-primary">@</span>
                </div>
                <span className="text-sm text-white/60">{contact.website}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-pad relative mt-8 border-t border-white/10">
        <div className="flex flex-col items-center gap-3 py-4 text-center md:flex-row md:justify-between md:py-4">
          <p className="text-xs text-white/40 md:text-left">
            &copy; {new Date().getFullYear()} VInsure. All Rights Reserved.
          </p>
          <div className="flex items-center gap-3 text-xs">
            <Link className="text-white/50 transition-colors hover:text-primary" to="/privacy-policy">Privacy Policy</Link>
            <span className="text-white/20">|</span>
            <Link className="text-white/50 transition-colors hover:text-primary" to="/terms-conditions">Terms &amp; Conditions</Link>
          </div>
          <p className="text-xs text-white/30 md:text-right">
            Healthy Villages, Secure Families &ndash; VInsure by Your Side
          </p>
        </div>
      </div>
    </footer>
  );
}
