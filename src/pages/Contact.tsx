import { Mail, MapPin, Phone, Globe, MessageCircle, Clock, ShieldCheck } from "lucide-react";
import PageBanner from "../components/PageBanner";
import SectionHeading from "../components/SectionHeading";
import ContactForm from "../components/forms/ContactForm";
import QuoteForm from "../components/forms/QuoteForm";
import Seo from "../components/Seo";
import { contact, seo } from "../data/site";

export default function Contact() {
  const cards = [
    { label: "Phone", value: contact.phone, icon: Phone },
    { label: "Email", value: contact.email, icon: Mail },
    { label: "Website", value: contact.website, icon: Globe },
    { label: "Service Area", value: "Rural India", icon: MapPin }
  ];
  return (
    <>
      <Seo {...seo.contact} path="/contact" />
      <PageBanner 
        title="Contact Us" 
        text="Reach VInsure for health insurance guidance, family protection planning, and claim assistance. We're here to help rural families across India." 
        image="https://picsum.photos/seed/vinsure-contact/1200/600?grayscale&blur=2"
      />
      <section className="bg-surface py-24">
        <div className="container-pad grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <ContactForm />
          <div>
            <SectionHeading 
              eyebrow="Contact us" 
              title="Feel Free To Contact And Reach Us For More Info" 
              text="Our advisors can help you understand suitable plans, documentation, claim support, and rural awareness programs. Get personalized guidance from insurance experts." 
            />
            <div className="mt-10 grid gap-6">
              {cards.map((card) => {
                const Icon = card.icon;
                return (
                  <article key={card.label} className="group relative flex items-center gap-5 rounded-[1.5rem] bg-white p-6 shadow-premium transition-all duration-300 hover:-translate-y-2 hover:shadow-premium-lg">
                    <div className="grid h-14 w-14 place-items-center rounded-full bg-primary/15 text-secondary transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <div>
                      <p className="text-lg font-subheading font-bold text-secondary">{card.label}</p>
                      <p className="text-base font-body text-ink/70">{card.value}</p>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="mt-10 rounded-[1.5rem] bg-gradient-to-br from-primary/10 to-transparent p-8">
              <div className="flex items-center gap-4">
                <MessageCircle className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-nav font-semibold text-secondary">WhatsApp Support</p>
                  <p className="text-sm font-body text-ink/70">Chat with our advisors instantly</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="text-2xl">📱</span>
                <a href="https://wa.me/919128891988" className="font-nav font-bold text-primary hover:text-[#e4a22c]">
                  +91 9128891988
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="container-pad grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading 
            eyebrow="Quote request" 
            title="Request A Free Health Insurance Consultation" 
            text="Share your location and insurance requirement. Our team will help you understand suitable health insurance options for your family and village." 
          />
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
