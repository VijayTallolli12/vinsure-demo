import { CheckCircle2 } from "lucide-react";
import Button from "../Button";

export default function CTABannerSection() {
  return (
    <section className="relative overflow-hidden py-20 bg-primary">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(245,185,66,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_70%,rgba(245,185,66,0.06),transparent_50%)]" />
      <div className="absolute top-1/4 left-[10%] h-64 w-64 rounded-full bg-secondary/5 blur-[80px]" />
      <div className="absolute bottom-1/4 right-[15%] h-48 w-48 rounded-full bg-secondary/5 blur-[60px]" />

      <div className="container-pad relative">
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-10 shadow-[0_8px_32px_rgba(0,0,0,0.2)] sm:p-14 lg:p-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-secondary/80">
                Free consultation
              </p>
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Ready To Protect Your Family?
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/75">
                Talk to VInsure and understand the right health protection options for your family, village access, and budget.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-white/75">
                {["Free first consultation", "No hidden costs", "Expert advice"].map((f) => (
                  <span key={f} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-secondary" /> {f}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <Button to="/contact" variant="primary" glow className="px-10 py-5 text-base">
                Get Free Consultation
              </Button>
              <p className="text-center text-sm text-white/60">
                Serving rural families across India
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
