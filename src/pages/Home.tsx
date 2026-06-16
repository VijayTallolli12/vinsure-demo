import { ArrowRight } from "lucide-react";
import HeroSection from "../components/HeroSection";
import SectionHeading from "../components/SectionHeading";
import ServiceShowcase from "../components/ServiceShowcase";
import ServiceCard from "../components/ServiceCard";
import StatsCounters from "../components/StatsCounters";
import TestimonialCards from "../components/TestimonialCards";
import FAQSection from "../components/FAQSection";
import CTASection from "../components/CTASection";
import Reveal from "../components/Reveal";
import QuoteForm from "../components/forms/QuoteForm";
import Seo from "../components/Seo";
import { images, insights, processSteps, seo, services, whyChoose } from "../data/site";
import ButtonLink from "../components/ButtonLink";

export default function Home() {
  return (
    <>
      <Seo {...seo.home} path="/" />
      <HeroSection
        eyebrow="Healthy Villages, Secure Families"
        title="Health Insurance For Every Rural Family"
        text="Helping Rural India access affordable healthcare protection through trusted insurance solutions."
        image={images.hero}
        primaryCta="Explore Plans"
        primaryTo="/services"
        secondaryCta="Contact Us"
        secondaryTo="/contact"
      />

      <ServiceShowcase />

      <section className="bg-surface py-24">
        <div className="container-pad grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative rounded-[2rem] overflow-hidden shadow-premium-lg">
              <img className="aspect-[4/3] w-full object-cover" src={images.rural} alt="Indian rural family protected by healthcare insurance" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading eyebrow="About VInsure" title="Protecting Rural India's Health & Future" text="VInsure is committed to helping families secure quality healthcare through affordable insurance solutions and awareness initiatives." />
            <div className="mt-10"><ButtonLink to="/about">Learn More About Us</ButtonLink></div>
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="container-pad">
          <SectionHeading centered eyebrow="Why choose VInsure" title="Guidance That Feels Clear Before It Feels Urgent" />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="group relative rounded-[1.5rem] bg-white p-8 shadow-premium transition-all duration-300 hover:-translate-y-3 hover:shadow-premium-lg">
                  <div className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative">
                    <Icon className="h-10 w-10 text-primary" />
                    <h3 className="mt-6 text-xl font-subheading font-bold text-secondary transition-colors group-hover:text-primary">{item.title}</h3>
                    <p className="mt-4 leading-7 text-ink/70 font-body">{item.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-pad">
          <SectionHeading centered eyebrow="Services" title="Complete Health Insurance Support" />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-pad">
          <SectionHeading centered eyebrow="How it works" title="Simple Steps To Stay Protected" />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article key={step.title} className="group relative rounded-[1.5rem] bg-white p-8 shadow-premium transition-all duration-300 hover:-translate-y-3 hover:shadow-premium-lg">
                  <div className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute right-6 top-6 text-lg font-display font-bold text-primary/40">0{index + 1}</span>
                  <div className="relative">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-secondary/10 text-secondary transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 text-xl font-subheading font-bold text-secondary transition-colors group-hover:text-primary">{step.title}</h3>
                    <p className="mt-4 leading-7 text-ink/70 font-body">{step.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <StatsCounters />
      <TestimonialCards />
      <FAQSection />

      <section className="py-24">
        <div className="container-pad grid items-center gap-12 lg:grid-cols-[0.8fr_1fr]">
          <div>
            <SectionHeading centered eyebrow="Latest insights" title="Insurance Knowledge For Better Decisions" text="Short, practical explainers for families comparing health insurance options." />
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {insights.map((item) => (
              <article key={item.title} className="group relative rounded-[1.5rem] bg-white p-6 shadow-premium transition-all duration-300 hover:-translate-y-2 hover:shadow-premium-lg">
                <div className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <h3 className="font-subheading font-bold text-secondary">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink/70 font-body">{item.text}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-nav font-semibold text-primary transition-all duration-300 group-hover:gap-3">Read more <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface">
        <div className="container-pad grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading eyebrow="Quote request" title="Get A Free Quote Now We Operate For You" text="Share your requirement and our team will help you understand suitable health insurance options." />
          <QuoteForm />
        </div>
      </section>
      <CTASection />
    </>
  );
}
