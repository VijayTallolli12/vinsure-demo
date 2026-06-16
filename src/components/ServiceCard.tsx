import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Service } from "../types/content";

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <Link to={`/services#${service.slug}`} className="group relative rounded-[1.5rem] bg-white p-8 shadow-premium transition-all duration-300 hover:-translate-y-2 hover:shadow-premium-lg">
      <div className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="relative grid h-16 w-16 place-items-center rounded-2xl bg-primary/15 text-secondary transition-transform duration-300 group-hover:scale-110">
        <Icon className="h-7 w-7" />
      </span>
      <h3 className="relative mt-6 text-xl font-subheading text-secondary transition-colors duration-300 group-hover:text-primary">{service.title}</h3>
      <p className="relative mt-4 leading-7 text-ink/70 font-body">{service.summary}</p>
      <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-nav text-secondary transition-all duration-300 group-hover:gap-3 group-hover:text-primary">
        Learn more <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
      </span>
    </Link>
  );
}
