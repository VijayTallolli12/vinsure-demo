import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "../data/site";
import SectionHeading from "./SectionHeading";

export default function FAQSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-24 bg-surface">
      <div className="container-pad grid gap-12 lg:grid-cols-[0.75fr_1fr]">
        <SectionHeading eyebrow="FAQ" title="Questions Families Ask Before Choosing Insurance" text="Clear answers for common health insurance decisions, from affordability to cashless treatment and claim support." />
        <div className="grid gap-4">
          {faqs.map((item, index) => (
            <div key={item.q} className="group rounded-2xl bg-white shadow-premium transition-all duration-300 hover:shadow-premium-lg">
              <button className="flex w-full items-center justify-between gap-4 p-6 text-left text-base font-subheading font-bold text-secondary transition-colors group-hover:text-primary" onClick={() => setOpen(open === index ? -1 : index)} type="button">
                {item.q}
                <ChevronDown className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${open === index ? "rotate-180" : ""}`} />
              </button>
              {open === index && <div className="px-6 pb-6"><p className="leading-8 text-ink/80 font-body">{item.a}</p></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
