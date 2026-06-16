import PageBanner from "../components/PageBanner";
import SectionHeading from "../components/SectionHeading";
import StatsCounters from "../components/StatsCounters";
import CTASection from "../components/CTASection";
import Seo from "../components/Seo";
import { seo, whyChoose } from "../data/site";

const values = ["Trust", "Transparency", "Accessibility", "Commitment"];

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
        <div className="container-pad grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading 
              eyebrow="Company introduction" 
              title="Making Health Insurance Understandable For Every Rural Household" 
              text="VInsure creates awareness about health insurance among Rural India and helps families obtain suitable and affordable insurance solutions." 
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <article className="group relative rounded-[1.5rem] bg-white p-8 shadow-premium transition-all duration-300 hover:-translate-y-2 hover:shadow-premium-lg">
                <div className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <h3 className="relative text-xl font-subheading font-bold text-secondary">Mission</h3>
                <p className="relative mt-4 leading-7 text-ink/80 font-body">To provide quality health protection to every family in Rural India and reduce the financial burden caused by illness and hospitalization.</p>
              </article>
              <article className="group relative rounded-[1.5rem] bg-white p-8 shadow-premium transition-all duration-300 hover:-translate-y-2 hover:shadow-premium-lg">
                <div className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <h3 className="relative text-xl font-subheading font-bold text-secondary">Vision</h3>
                <p className="relative mt-4 leading-7 text-ink/80 font-body">To make health insurance accessible, understandable, and affordable for every rural household.</p>
              </article>
            </div>
          </div>
          <div className="relative">
            <div className="relative rounded-[2rem] overflow-hidden shadow-premium-lg">
              <img className="aspect-[4/3] w-full object-cover" src="https://picsum.photos/seed/vinsure-about-team/800/600?grayscale" alt="Professional Indian insurance consultants" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-6 shadow-premium">
              <p className="text-sm font-nav font-semibold text-secondary">Established 2024</p>
              <p className="text-3xl font-display font-bold text-primary">10k+ Families</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="container-pad">
          <SectionHeading centered eyebrow="Core values" title="The Principles Behind Our Advice" />
          <div className="mt-14 grid gap-6 md:grid-cols-4">
            {values.map((value) => (
              <article key={value} className="group relative rounded-[1.5rem] bg-white p-8 text-center shadow-premium transition-all duration-300 hover:-translate-y-3 hover:shadow-premium-lg">
                <div className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <h3 className="relative text-xl font-subheading font-bold text-secondary transition-colors duration-300 group-hover:text-primary">{value}</h3>
                <p className="relative mt-4 text-sm leading-6 text-ink/70 font-body">Built into every consultation, awareness session, and claim support interaction.</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-surface py-24">
        <div className="container-pad">
          <SectionHeading centered eyebrow="Why choose us" title="A Team Focused On Rural Families" />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="group relative rounded-[1.5rem] bg-surface p-8 shadow-premium transition-all duration-300 hover:-translate-y-3 hover:shadow-premium-lg">
                  <div className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative">
                    <div className="mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-primary/15 text-secondary transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="relative text-lg font-subheading font-bold text-secondary transition-colors duration-300 group-hover:text-primary">{item.title}</h3>
                    <p className="relative mt-4 leading-7 text-ink/70 font-body">{item.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="container-pad grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="relative rounded-[2rem] overflow-hidden shadow-premium-lg">
              <img className="aspect-[4/3] w-full object-cover" src="https://picsum.photos/seed/vinsure-leadership/800/600?grayscale" alt="VInsure leadership team" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 rounded-2xl bg-white p-6 shadow-premium">
              <p className="text-sm font-nav font-semibold text-secondary">Expert Advisors</p>
              <p className="text-3xl font-display font-bold text-primary">15+ Years</p>
            </div>
          </div>
          <SectionHeading 
            eyebrow="Leadership team" 
            title="Professional Consultants With Human-Centered Guidance" 
            text="Our team brings insurance knowledge, process discipline, and patient communication to families that need health protection explained clearly." 
          />
        </div>
      </section>
      <StatsCounters />
      <CTASection />
    </>
  );
}
