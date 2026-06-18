import { Star } from "lucide-react";

type Props = {
  name: string;
  place: string;
  quote: string;
  service: string;
  rating: number;
  initials: string;
  featured?: boolean;
};

const gradients = [
  "from-primary to-amber-600",
  "from-blue-500 to-indigo-700",
  "from-emerald-500 to-teal-700",
  "from-violet-500 to-purple-700",
  "from-rose-500 to-pink-700",
  "from-cyan-500 to-blue-700",
];

function Stars({ size = "sm" }: { size?: "sm" | "md" | "lg" }) {
  const cls = size === "lg" ? "h-5 w-5" : size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${cls} fill-primary text-primary`} />
      ))}
    </div>
  );
}

function TestimonialCard({ name, place, quote, service, initials, featured }: Props) {
  const gradient = gradients[Math.abs(name.length) % gradients.length];

  if (featured) {
    return (
      <article className="relative overflow-hidden rounded-[1.75rem] bg-white shadow-card">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] to-transparent" />
        <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-primary/[0.03] blur-3xl" />
        <div className="relative p-8 xl:p-10">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className={`grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${gradient} shadow-md xl:h-24 xl:w-24`}>
              <span className="text-2xl font-bold text-white xl:text-3xl">{initials}</span>
            </div>
            <div>
              <Stars size="lg" />
              <h3 className="mt-2 text-xl font-bold text-secondary xl:text-2xl">{name}</h3>
              <p className="mt-0.5 text-sm text-ink/50">{place}</p>
            </div>
          </div>
          <div className="relative mt-6 xl:mt-8">
            <blockquote className="text-lg leading-8 text-ink/85 xl:text-xl xl:leading-9">
              &ldquo;{quote}&rdquo;
            </blockquote>
          </div>
          <span className="mt-6 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
            {service}
          </span>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative overflow-hidden rounded-[1.5rem] bg-white shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative flex items-center gap-4 p-5">
        <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${gradient} shadow-sm transition-transform duration-300 group-hover:scale-110`}>
          <span className="text-sm font-bold text-white">{initials}</span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-base font-semibold text-secondary">{name}</p>
              <p className="truncate text-xs text-ink/50">{place}</p>
            </div>
            <Stars size="sm" />
          </div>
          <p className="mt-1.5 line-clamp-2 text-sm leading-5 text-ink/75">
            &ldquo;{quote}&rdquo;
          </p>
          <span className="mt-2 inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-medium text-primary">
            {service}
          </span>
        </div>
      </div>
    </article>
  );
}

export { Stars };
export default TestimonialCard;
