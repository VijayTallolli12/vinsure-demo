import { Mail, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo";
import NewsletterForm from "../components/forms/NewsletterForm";
import { contact, navItems, services } from "../data/site";

export default function Footer() {
  return (
    <footer className="relative bg-secondary text-white">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary to-[#0e1b36]" />
      
      <div className="container-pad relative pb-0 pt-14 md:pt-20">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm md:rounded-[2rem] md:p-10">
          <p className="mb-3 text-xs font-nav uppercase tracking-wider text-white/50">Newsletter</p>
          <NewsletterForm dark />
        </div>
        
        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-2 md:gap-12 lg:grid-cols-4">
          <div>
            <div className="[&_span_span:first-child]:text-white [&_span_span:last-child]:text-white/60">
              <Logo />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 font-body text-white/60 md:mt-5 md:text-base md:leading-7">
              VInsure helps rural families understand health insurance, choose suitable protection, and navigate claims with confidence.
            </p>
            <div className="mt-5 grid gap-3 md:mt-6">
              <a href="https://wa.me/919128891988" className="inline-flex items-center gap-2.5 text-sm font-nav text-primary transition-colors hover:text-primary/80">
                <MessageCircle className="h-4 w-4" />
                WhatsApp: +91 9128891988
              </a>
              <a href={`tel:${contact.phone}`} className="inline-flex items-center gap-2.5 text-sm font-nav text-white/60 transition-colors hover:text-white">
                <Phone className="h-4 w-4" />
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2.5 text-sm font-nav text-white/60 transition-colors hover:text-white">
                <Mail className="h-4 w-4" />
                {contact.email}
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-display font-semibold uppercase tracking-wider text-white/50 md:text-xs">Quick Links</h3>
            <ul className="mt-4 grid gap-3 md:mt-5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link className="font-nav text-sm text-white/70 transition-colors hover:text-primary" to={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-display font-semibold uppercase tracking-wider text-white/50 md:text-xs">Services</h3>
            <ul className="mt-4 grid gap-3 md:mt-5">
              {services.slice(0, 4).map((service) => (
                <li key={service.slug}>
                  <Link className="font-nav text-sm text-white/70 transition-colors hover:text-primary" to={`/services#${service.slug}`}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-display font-semibold uppercase tracking-wider text-white/50 md:text-xs">Contact</h3>
            <div className="mt-4 grid gap-3 text-white/70 md:mt-5">
              <a className="flex items-center gap-2.5 transition-colors hover:text-primary" href={`tel:${contact.phone}`}>
                <div className="grid h-7 w-7 place-items-center rounded-full bg-primary/15">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                <span className="font-nav text-sm">{contact.phone}</span>
              </a>
              <a className="flex items-center gap-2.5 transition-colors hover:text-primary" href={`mailto:${contact.email}`}>
                <div className="grid h-7 w-7 place-items-center rounded-full bg-primary/15">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                <span className="font-nav text-sm">{contact.email}</span>
              </a>
              <div className="flex items-center gap-2.5">
                <div className="grid h-7 w-7 place-items-center rounded-full bg-primary/15">
                  <span className="text-[10px] font-bold text-primary">@</span>
                </div>
                <span className="font-nav text-sm">{contact.website}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-pad relative mt-10 border-t border-white/10 md:mt-12">
        <div className="flex flex-col items-center gap-3 py-5 text-center md:flex-row md:justify-between md:py-4">
          <p className="text-xs font-body text-white/40 md:text-left">
            &copy; {new Date().getFullYear()} VInsure. All Rights Reserved.
          </p>
          <div className="flex items-center gap-3 text-xs font-nav">
            <Link className="text-white/50 transition-colors hover:text-primary" to="/privacy-policy">Privacy Policy</Link>
            <span className="text-white/20">|</span>
            <Link className="text-white/50 transition-colors hover:text-primary" to="/terms-conditions">Terms &amp; Conditions</Link>
          </div>
          <p className="text-xs font-body text-white/30 md:text-right">
            Healthy Villages, Secure Families &ndash; VInsure by Your Side
          </p>
        </div>
      </div>
    </footer>
  );
}
