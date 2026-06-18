import { CheckCircle2 } from "lucide-react";
import { seo, services } from "../data/site";
import PageBanner from "../components/PageBanner";
import SectionHeader from "../components/ui/SectionHeader";
import CTABanner from "../components/ui/CTABanner";
import Seo from "../components/Seo";
import ButtonLink from "../components/ButtonLink";

export default function Services() {
  return (
    <>
      <Seo {...seo.services} path="/services" />
      <PageBanner
        title="Our Services"
        text="Comprehensive rural health insurance solutions including family protection, advisory services, claims assistance, and village awareness programs."
        image="https://picsum.photos/seed/vinsure-services/1200/600?grayscale&blur=2"
      />

      <section className="bg-surface py-24">
        <div className="container-pad">
          <SectionHeader
            centered
            label="Services"
            title="Complete Health Insurance Support"
            description="Every service is designed around rural family needs, from choosing the right plan to filing a claim with confidence."
          />
          <div className="mt-14 grid gap-10">
            {services.map((service, index) => (
              <ServiceDetail key={service.slug} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        label="Free consultation"
        title="Talk To An Advisor Today"
        description="Get personalized guidance on health insurance plans, claims, and family protection from rural insurance experts."
        primaryCta={{ label: "Get Free Consultation", to: "/contact" }}
        features={["Free first consultation", "No hidden costs", "Expert advice"]}
      />
    </>
  );
}

function ServiceDetail({ service, index }: { service: (typeof services)[number]; index: number }) {
  const Icon = service.icon;
  const isReversed = index % 2 !== 0;

  return (
    <article
      id={service.slug}
      className={`group relative grid scroll-mt-28 items-center gap-10 rounded-[1.75rem] bg-white p-8 shadow-card transition-all duration-500 hover:shadow-card-hover hover:-translate-y-1 lg:grid-cols-2 lg:p-10 ${
        isReversed ? "[&>img]:lg:order-2" : ""
      }`}
    >
      <div className="relative overflow-hidden rounded-[1.5rem] shadow-card">
        <img
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={service.image}
          alt={service.title}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>
      <div className="relative">
        <div className="mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-primary/15 text-secondary transition-transform duration-300 group-hover:scale-110">
          <Icon className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-secondary sm:text-4xl">{service.title}</h2>
        <p className="mt-5 leading-8 text-ink/80">{service.description}</p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-4 text-lg font-semibold text-secondary">Benefits</h3>
            <ul className="grid gap-3">
              {service.benefits.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink/80">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold text-secondary">Features</h3>
            <ul className="grid gap-3">
              {service.features.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink/80">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10">
          <ButtonLink to="/contact" className="px-8 py-4 text-base font-semibold shadow-card transition-all duration-300 hover:scale-[1.03] hover:shadow-card-hover">
            Talk To Advisor
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
