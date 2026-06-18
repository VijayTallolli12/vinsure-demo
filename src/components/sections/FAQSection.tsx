import { faqs } from "../../data/site";
import Accordion from "../ui/Accordion";
import SectionHeader from "../SectionHeader";

export default function FAQSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container-pad">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <SectionHeader
            badge="FAQ"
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
        </div>
      </div>
    </section>
  );
}
