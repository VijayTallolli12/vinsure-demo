import { insights } from "../../data/site";
import ContentCard from "../ui/ContentCard";
import InfoGrid from "../ui/InfoGrid";
import SectionHeader from "../SectionHeader";

export default function InsightsSection() {
  return (
    <section className="py-16 bg-surface">
      <div className="container-pad">
        <SectionHeader
          centered
          badge="Latest insights"
          title="Insurance Knowledge For Better Decisions"
          description="Short, practical explainers for families comparing health insurance options."
        />
        <div className="mt-10">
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
  );
}
