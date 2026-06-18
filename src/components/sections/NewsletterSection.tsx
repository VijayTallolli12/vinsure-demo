import NewsletterForm from "../forms/NewsletterForm";
import SectionHeader from "../SectionHeader";

export default function NewsletterSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container-pad">
        <div className="mx-auto max-w-xl text-center">
          <SectionHeader
            centered
            badge="Stay informed"
            title="Health Insurance Tips For Your Family"
            description="Get health insurance tips, claim guidance, and updates designed for rural families."
          />
          <div className="mt-8">
            <NewsletterForm />
          </div>
        </div>
      </div>
    </section>
  );
}
