import ButtonLink from "./ButtonLink";

export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-[#0e1b36] to-secondary">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(245,179,53,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(245,179,53,0.1),transparent_50%)]" />
      </div>
      
      <div className="container-pad relative">
        <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-secondary to-[#0e1b36] p-10 text-white shadow-premium-lg sm:p-14 lg:p-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-primary/20">
                  <span className="text-2xl">👨‍👩‍👧‍👦</span>
                </div>
                <div>
                  <p className="text-sm font-nav uppercase tracking-wide text-primary">Free consultation</p>
                </div>
              </div>
              <h2 className="text-4xl font-display font-bold leading-tight sm:text-5xl lg:text-6xl">Ready To Protect Your Family?</h2>
              <p className="mt-6 max-w-2xl text-lg font-body leading-8 text-white/85">
                Talk to VInsure and understand the right health protection options for your family, village access, and budget. Get personalized guidance from rural insurance experts.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-body text-white/80">
                <div className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> Free first consultation
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> No hidden costs
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> Expert advice
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <ButtonLink to="/contact" className="px-10 py-5 text-base font-nav font-semibold shadow-premium hover:shadow-premium-lg hover:scale-105 transition-all duration-300">
                Get Free Consultation
              </ButtonLink>
              <p className="text-center text-sm font-body text-white/70">
                Serving rural families across India
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
