import { images, seo, whyChoose } from "../data/site";
import PageBanner from "../components/PageBanner";
import SectionHeader from "../components/ui/SectionHeader";
import FeatureCard from "../components/ui/FeatureCard";
import CTABanner from "../components/ui/CTABanner";
import InfoGrid from "../components/ui/InfoGrid";
import InfoSplit from "../components/ui/InfoSplit";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";

const values = [
  { title: "Trust", desc: "Built into every consultation, awareness session, and claim support interaction." },
  { title: "Transparency", desc: "Built into every consultation, awareness session, and claim support interaction." },
  { title: "Accessibility", desc: "Built into every consultation, awareness session, and claim support interaction." },
  { title: "Commitment", desc: "Built into every consultation, awareness session, and claim support interaction." },
];

export default function About() {
  return (
    <>
      <Seo {...seo.about} path="/about" />
      <PageBanner
        title="About VInsure"
        text="A rural-first health insurance advisory focused on clarity, affordability, and family protection."
        image="https://picsum.photos/seed/vinsure-about/1200/600?grayscale&blur=2"
      />

      <section className="bg-surface py-24">
        <div className="container-pad">
          <InfoSplit>
            <div>
              <SectionHeader
                label="Company introduction"
                title="Making Health Insurance Understandable For Every Rural Household"
                description="VInsure creates awareness about health insurance among Rural India and helps families obtain suitable and affordable insurance solutions."
              />
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                <div className="group relative overflow-hidden rounded-[1.5rem] bg-white p-8 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-primary/[0.03] blur-2xl" />
                  <h3 className="relative text-xl font-semibold text-secondary">Mission</h3>
                  <p className="relative mt-4 leading-7 text-ink/80">
                    To provide quality health protection to every family in Rural India and reduce the financial burden caused by illness and hospitalization.
                  </p>
                </div>
                <div className="group relative overflow-hidden rounded-[1.5rem] bg-white p-8 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-primary/[0.03] blur-2xl" />
                  <h3 className="relative text-xl font-semibold text-secondary">Vision</h3>
                  <p className="relative mt-4 leading-7 text-ink/80">
                    To make health insurance accessible, understandable, and affordable for every rural household.
                  </p>
                </div>
              </div>
            </div>
            <Reveal>
              <div className="relative">
                <div className="relative overflow-hidden rounded-[1.75rem] shadow-card">
                  <img
                    className="aspect-[4/3] w-full object-cover"
                    src={images.team}
                    alt="Professional Indian insurance consultants"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/10" />
                </div>
                <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-6 shadow-card">
                  <p className="text-sm font-semibold text-secondary">Established 2024</p>
                  <p className="text-3xl font-bold tracking-tight text-primary">10k+ Families</p>
                </div>
              </div>
            </Reveal>
          </InfoSplit>
        </div>
      </section>

      <section className="py-24">
        <div className="container-pad">
          <SectionHeader centered label="Core values" title="The Principles Behind Our Advice" />
          <div className="mt-14">
            <InfoGrid columns={4}>
              {values.map((value) => (
                <article
                  key={value.title}
                  className="group relative overflow-hidden rounded-[1.5rem] bg-white p-8 text-center shadow-card transition-all duration-500 hover:shadow-card-hover hover:-translate-y-1"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.04] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-primary/[0.03] blur-2xl" />
                  <h3 className="relative text-xl font-semibold text-secondary transition-colors duration-300 group-hover:text-primary">
                    {value.title}
                  </h3>
                  <p className="relative mt-4 text-sm leading-6 text-ink/70">{value.desc}</p>
                </article>
              ))}
            </InfoGrid>
          </div>
        </div>
      </section>

      <section className="bg-surface py-24">
        <div className="container-pad">
          <SectionHeader centered label="Why choose us" title="A Team Focused On Rural Families" />
          <div className="mt-14">
            <InfoGrid columns={4}>
              {whyChoose.map((item) => (
                <FeatureCard
                  key={item.title}
                  icon={item.icon}
                  title={item.title}
                  description={item.text}
                />
              ))}
            </InfoGrid>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-pad">
          <InfoSplit>
            <Reveal>
              <div className="relative">
                <div className="relative overflow-hidden rounded-[1.75rem] shadow-card">
                  <img
                    className="aspect-[4/3] w-full object-cover"
                    src={images.team}
                    alt="VInsure leadership team"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/10" />
                </div>
                <div className="absolute -bottom-6 -right-6 rounded-2xl bg-white p-6 shadow-card">
                  <p className="text-sm font-semibold text-secondary">Expert Advisors</p>
                  <p className="text-3xl font-bold tracking-tight text-primary">15+ Years</p>
                </div>
              </div>
            </Reveal>
            <SectionHeader
              label="Leadership team"
              title="Professional Consultants With Human-Centered Guidance"
              description="Our team brings insurance knowledge, process discipline, and patient communication to families that need health protection explained clearly."
            />
          </InfoSplit>
        </div>
      </section>

      <CTABanner
        label="Free consultation"
        title="Ready To Protect Your Family?"
        description="Talk to VInsure and understand the right health protection options for your family, village access, and budget."
        primaryCta={{ label: "Get Free Consultation", to: "/contact" }}
        features={["Free first consultation", "No hidden costs", "Expert advice"]}
      />
    </>
  );
}
