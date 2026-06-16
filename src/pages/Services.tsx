import { CheckCircle2 } from "lucide-react";
import PageBanner from "../components/PageBanner";
import CTASection from "../components/CTASection";
import Seo from "../components/Seo";
import ButtonLink from "../components/ButtonLink";
import { seo, services } from "../data/site";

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
        <div className="container-pad grid gap-10">
          {services.map((service, index) => (
            <ServiceDetail key={service.slug} service={service} index={index} />
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}

function ServiceDetail({ service, index }: { service: (typeof services)[number]; index: number }) {
  const Icon = service.icon;

  return (
    <article id={service.slug} className={`group relative grid scroll-mt-28 items-center gap-10 rounded-[2rem] bg-white p-8 shadow-premium transition-all duration-300 hover:-translate-y-2 hover:shadow-premium-lg lg:grid-cols-2 lg:p-10 ${index % 2 ? "lg:[&>img]:order-2" : ""}`}>
      <div className="relative overflow-hidden rounded-[1.5rem] shadow-premium">
        <img className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" src={service.image} alt={service.title} loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>
      <div className="relative">
        <div className="mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-primary/15 text-secondary transition-transform duration-300 group-hover:scale-110">
          <Icon className="h-8 w-8 text-primary" />
        </div>
        <h2 className="text-3xl font-display font-bold text-secondary sm:text-4xl">{service.title}</h2>
        <p className="mt-5 leading-8 text-ink/80 font-body">{service.description}</p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-4 text-lg font-subheading font-bold text-secondary">Benefits</h3>
            <ul className="grid gap-3">
              {service.benefits.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink/80">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600 mt-0.5" />
                  <span className="font-body">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-subheading font-bold text-secondary">Features</h3>
            <ul className="grid gap-3">
              {service.features.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink/80">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-600 mt-0.5" />
                  <span className="font-body">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10">
          <ButtonLink to="/contact" className="px-8 py-4 text-base font-nav font-semibold shadow-premium hover:shadow-premium-lg hover:scale-105 transition-all duration-300">
            Talk To Advisor
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
