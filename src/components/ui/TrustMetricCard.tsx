import type { LucideIcon } from "lucide-react";

type Props = {
  icon?: LucideIcon;
  value: string;
  label: string;
};

export default function TrustMetricCard({ icon: Icon, value, label }: Props) {
  return (
    <div className="group relative overflow-hidden rounded-[1.75rem] bg-white shadow-card transition-all duration-500 hover:shadow-card-hover hover:-translate-y-0.5">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.03] to-transparent" />
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary/60 via-primary/30 to-transparent" />
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/[0.04] blur-2xl" />
      <div className="relative flex items-start gap-5 p-6 md:p-8">
        {Icon && (
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-secondary text-white transition-transform duration-500 group-hover:scale-110 md:h-14 md:w-14 md:rounded-2xl">
            <Icon className="h-6 w-6 md:h-7 md:w-7" />
          </div>
        )}
        <div className="min-w-0">
          <p className="text-3xl font-bold tracking-tight text-secondary md:text-4xl">{value}</p>
          <p className="mt-1 text-sm leading-tight text-ink/60 md:text-base">{label}</p>
        </div>
      </div>
    </div>
  );
}
