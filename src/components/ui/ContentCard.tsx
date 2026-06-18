import { ArrowRight } from "lucide-react";

type Props = {
  title: string;
  description: string;
};

export default function ContentCard({ title, description }: Props) {
  return (
    <article className="group relative overflow-hidden rounded-[1.5rem] bg-white shadow-card transition-all duration-500 hover:shadow-card-hover hover:-translate-y-1">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute -right-10 -top-10 h-20 w-20 rounded-full bg-primary/[0.03] blur-xl" />
      <div className="relative p-6">
        <h3 className="text-base font-semibold text-secondary">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-ink/70">{description}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all duration-300 group-hover:gap-3">
          Read more <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
