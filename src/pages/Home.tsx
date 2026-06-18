import { images, insights, processSteps, seo, services, whyChoose, stats, faqs, testimonials } from "../data/site";
import ButtonLink from "../components/ButtonLink";
import HeroSection from "../components/HeroSection";
import SectionHeader from "../components/ui/SectionHeader";
import FeatureCard from "../components/ui/FeatureCard";
import TrustMetricCard from "../components/ui/TrustMetricCard";
import TestimonialShowcase from "../components/ui/TestimonialShowcase";
import Accordion from "../components/ui/Accordion";
import ContentCard from "../components/ui/ContentCard";
import CTABanner from "../components/ui/CTABanner";
import InfoGrid from "../components/ui/InfoGrid";
import InfoSplit from "../components/ui/InfoSplit";
import ProcessTimeline from "../components/ui/ProcessTimeline";
import QuoteForm from "../components/forms/QuoteForm";
import Seo from "../components/Seo";
import Reveal from "../components/Reveal";
import { ShieldCheck, HeartPulse } from "lucide-react";

function SectionBg({ variant = "primary" }: { variant?: "primary" | "secondary" }) {
  return (
    <>
      <div className={`absolute inset-0 ${variant === "secondary" ? "bg-gradient-to-b from-secondary via-[#0e1b36] to-secondary" : "bg-gradient-to-b from-surface via-white to-surface"}`} />
      <div className={`absolute top-[10%] left-[3%] h-64 w-64 rounded-full blur-[100px] ${variant === "secondary" ? "bg-primary/5" : "bg-primary/[0.03]"}`} />
      <div className={`absolute bottom-[15%] right-[5%] h-48 w-48 rounded-full blur-[80px] ${variant === "secondary" ? "bg-primary/[0.04]" : "bg-primary/[0.02]"}`} />
    </>
  );
}

function DecorativeShield({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute text-primary/[0.03] select-none ${className}`}>
      <ShieldCheck className="h-20 w-20 md:h-28 md:w-28" />
    </div>
  );
}

function DecorativeCircle({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute rounded-full bg-primary/[0.03] select-none ${className}`} />
  );
}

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
        trustMetric={{ value: "10,000+", label: "Families Protected" }}
      />

      {/* Featured Services - Showcase Pattern */}
      <section className="relative overflow-hidden py-20 md:py-24">
        <SectionBg />
        <div className="container-pad relative">
          <SectionHeader
            centered
            label="Protection made simple"
            title="Built Around Real Family Needs"
            description="VInsure combines rural awareness, practical advisory, and claim support for everyday Indian families."
          />
          <div className="mt-14 grid gap-6">
            <Reveal>
              <FeatureCard
                icon={services[0].icon}
                title={services[0].title}
                description={services[0].summary}
                benefits={services[0].benefits.slice(0, 3)}
                cta={{ label: "Explore Plan", to: `/services#${services[0].slug}` }}
                variant="dark"
              />
            </Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              {services.slice(1, 4).map((service) => (
                <Reveal key={service.slug}>
                  <FeatureCard
                    icon={service.icon}
                    title={service.title}
                    description={service.summary}
                    benefits={service.benefits.slice(0, 3)}
                    cta={{ label: "Learn more", to: `/services#${service.slug}` }}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About / Story Section */}
      <section className="relative overflow-hidden py-20 md:py-24">
        <SectionBg variant="secondary" />
        <DecorativeShield className="top-16 right-[8%] hidden lg:block" />
        <DecorativeCircle className="bottom-20 left-[15%] h-32 w-32 hidden lg:block" />
        <div className="container-pad relative">
          <InfoSplit>
            <Reveal>
              <div className="relative overflow-hidden rounded-[1.75rem] shadow-dark">
                <img
                  className="aspect-[4/3] w-full object-cover"
                  src={images.rural}
                  alt="Indian rural family protected by healthcare insurance"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-white/10" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <SectionHeader
                label="About VInsure"
                title="Protecting Rural India's Health & Future"
                description="VInsure is committed to helping families secure quality healthcare through affordable insurance solutions and awareness initiatives."
                light
                action={<ButtonLink to="/about">Learn More About Us</ButtonLink>}
              />
            </Reveal>
          </InfoSplit>
        </div>
      </section>

      {/* Why Choose Us - Premium Elevated Cards */}
      <section className="relative overflow-hidden py-20 md:py-24">
        <SectionBg />
        <DecorativeCircle className="top-32 right-[20%] h-40 w-40 hidden lg:block" />
        <DecorativeCircle className="bottom-20 left-[10%] h-24 w-24 hidden lg:block" />
        <div className="container-pad relative">
          <SectionHeader
            centered
            label="Why choose VInsure"
            title="Guidance That Feels Clear Before It Feels Urgent"
          />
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

      {/* Services - Dark Themed Showcase */}
      <section className="relative overflow-hidden py-20 md:py-24">
        <SectionBg variant="secondary" />
        <DecorativeShield className="top-1/3 left-[5%] hidden lg:block" />
        <DecorativeShield className="bottom-1/4 right-[8%] hidden lg:block" />
        <div className="container-pad relative">
          <SectionHeader
            centered
            label="Services"
            title="Complete Health Insurance Support"
            description="From rural health insurance to claims assistance, every service is built around real family needs."
            light
          />
          <div className="mt-14 rounded-[1.75rem] border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] backdrop-blur-xl p-8 shadow-dark md:p-10">
            <InfoGrid columns={3} gap="lg">
              {services.map((service) => (
                <FeatureCard
                  key={service.slug}
                  icon={service.icon}
                  title={service.title}
                  description={service.summary}
                  cta={{ label: "Learn more", to: `/services#${service.slug}` }}
                  variant="glass"
                />
              ))}
            </InfoGrid>
          </div>
        </div>
      </section>

      {/* Process - Interactive Product Flow Cards */}
      <section className="relative overflow-hidden py-20 md:py-24">
        <SectionBg />
        <DecorativeCircle className="top-20 right-[15%] h-36 w-36 hidden lg:block" />
        <DecorativeCircle className="bottom-32 left-[20%] h-20 w-20 hidden lg:block" />
        <div className="container-pad relative">
          <SectionHeader
            centered
            label="How it works"
            title="Simple Steps To Stay Protected"
            description="Four straightforward steps from your first conversation to lasting coverage."
          />
          <div className="mt-14">
            <ProcessTimeline
              steps={processSteps.map((step, i) => ({
                number: i + 1,
                icon: step.icon,
                title: step.title,
                description: step.text,
              }))}
            />
          </div>
        </div>
      </section>

      {/* Statistics - Single Section Before Testimonials */}
      <section className="relative overflow-hidden py-16 md:py-20">
        <SectionBg variant="secondary" />
        <div className="container-pad relative">
          <div className="rounded-[1.75rem] border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] backdrop-blur-xl p-8 shadow-dark md:p-10">
            <InfoGrid columns={4} gap="md">
              {stats.map((stat) => (
                <TrustMetricCard
                  key={stat.label}
                  value={`${stat.value.toLocaleString("en-IN")}${stat.suffix}`}
                  label={stat.label}
                />
              ))}
            </InfoGrid>
          </div>
        </div>
      </section>

      {/* Testimonials - Carousel */}
      <TestimonialShowcase testimonials={testimonials} />

      {/* FAQ */}
      <section className="relative overflow-hidden py-20 md:py-24">
        <SectionBg />
        <DecorativeCircle className="top-10 left-[8%] h-40 w-40 hidden lg:block" />
        <DecorativeCircle className="bottom-10 right-[15%] h-28 w-28 hidden lg:block" />
        <div className="container-pad relative">
          <InfoSplit>
            <SectionHeader
              centered
              label="FAQ"
              title="Questions Families Ask Before Choosing Insurance"
              description="Clear answers for common health insurance decisions, from affordability to cashless treatment and claim support."
            />
            <Accordion
              items={faqs.map((f) => ({
                id: f.q.slice(0, 20).replace(/\s+/g, "-"),
                title: f.q,
                content: f.a,
              }))}
            />
          </InfoSplit>
        </div>
      </section>

      {/* Insights */}
      <section className="relative overflow-hidden py-20 md:py-24">
        <SectionBg variant="secondary" />
        <DecorativeShield className="top-20 left-[12%] hidden lg:block" />
        <div className="container-pad relative">
          <SectionHeader
            centered
            label="Latest insights"
            title="Insurance Knowledge For Better Decisions"
            description="Short, practical explainers for families comparing health insurance options."
            light
          />
          <div className="mt-14">
            <InfoGrid columns={3} gap="lg">
              {insights.map((item) => (
                <ContentCard
                  key={item.title}
                  title={item.title}
                  description={item.text}
                />
              ))}
            </InfoGrid>
          </div>
        </div>
      </section>

      {/* Quote Form - Premium Dark Widget */}
      <section className="relative overflow-hidden py-20 md:py-24">
        <SectionBg />
        <DecorativeCircle className="top-40 left-[5%] h-32 w-32 hidden lg:block" />
        <DecorativeCircle className="bottom-20 right-[10%] h-48 w-48 hidden lg:block" />
        <div className="container-pad relative">
          <div className="rounded-[1.75rem] bg-gradient-to-br from-secondary to-[#0e1b36] p-8 shadow-dark md:p-12">
            <div className="absolute inset-0 rounded-[1.75rem] bg-gradient-to-br from-primary/8 to-transparent" />
            <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-primary/5 blur-[80px]" />
            <div className="absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-primary/5 blur-[60px]" />
            <div className="relative">
              <InfoSplit>
                <SectionHeader
                  label="Quote request"
                  title="Get A Free Quote Now"
                  description="Share your requirement and our team will help you understand suitable health insurance options."
                  light
                  action={
                    <div className="flex flex-wrap gap-4 text-sm text-white/60">
                      <span className="flex items-center gap-2"><HeartPulse className="h-4 w-4 text-primary" /> Free consultation</span>
                      <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> No commitment</span>
                    </div>
                  }
                />
                <QuoteForm />
              </InfoSplit>
            </div>
          </div>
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
