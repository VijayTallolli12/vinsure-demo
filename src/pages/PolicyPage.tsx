import { ChevronRight } from "lucide-react";
import PageBanner from "../components/PageBanner";
import SectionHeader from "../components/ui/SectionHeader";
import Seo from "../components/Seo";

type Section = {
  id: string;
  title: string;
  content: string | string[];
};

const privacySections: Section[] = [
  {
    id: "introduction",
    title: "Introduction",
    content:
      "VInsure respects your privacy and is committed to protecting any personal information you share with us. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or use our services. We encourage you to read this policy carefully to understand our practices regarding your personal data.",
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    content: [
      "We collect only the information you voluntarily provide through our website forms, including:",
      "Name \u2013 to address you personally in our communications",
      "Phone Number \u2013 to reach you for consultation and follow-ups",
      "Email Address \u2013 to share insurance information and updates",
      "Location \u2013 to understand regional healthcare access and suggest relevant options",
      "Insurance Requirements \u2013 details you share about your family size, health needs, or coverage preferences",
      "We do not collect sensitive financial information such as bank account details, card numbers, or Aadhaar numbers through this website.",
    ],
  },
  {
    id: "how-we-use-information",
    title: "How We Use Information",
    content: [
      "The information you provide helps us serve you better. We use it to:",
      "Respond to your inquiries and consultation requests",
      "Provide health insurance advisory and plan recommendations",
      "Share relevant health insurance information and updates if you subscribe to our newsletter",
      "Improve our website content and services based on common questions and feedback",
      "We do not use your information for automated decision-making or profiling.",
    ],
  },
  {
    id: "information-sharing",
    title: "Information Sharing",
    content:
      "VInsure does not sell, trade, or rent your personal information to third parties. We may share your information only with your consent or when required by law. If you request a specific insurance plan comparison, we may share relevant details with partner insurance providers solely for the purpose of providing you with accurate plan information.",
  },
  {
    id: "data-security",
    title: "Data Security",
    content:
      "We implement reasonable security measures to protect the information you submit through our website. These include secure data transmission practices, restricted access to submitted information, and regular review of our data handling procedures. While no online platform can guarantee complete security, we are committed to maintaining appropriate safeguards for your information.",
  },
  {
    id: "cookies",
    title: "Cookies",
    content:
      "Our website may use basic cookies to improve your browsing experience and understand how visitors interact with our content. These cookies help us analyze website traffic, remember your preferences during navigation, and improve site performance. You can adjust your browser settings to decline cookies if you prefer. Disabling cookies may affect certain features of the website.",
  },
  {
    id: "third-party-links",
    title: "Third-Party Links",
    content:
      "Our website may contain links to external websites, including insurance provider portals, informational resources, or government health schemes. These third-party sites have their own privacy policies, and VInsure is not responsible for their content or data practices. We encourage you to review the privacy policies of any external websites you visit.",
  },
  {
    id: "contact",
    title: "Contact Information",
    content:
      "If you have questions about this Privacy Policy or wish to request access to, correction of, or deletion of your personal information, please contact us:",
  },
];

const termsSections: Section[] = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    content:
      "By accessing or using the VInsure website, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please discontinue use of the website. Continued use of the website constitutes acceptance of any updates to these terms.",
  },
  {
    id: "website-purpose",
    title: "Website Purpose",
    content:
      "VInsure provides health insurance awareness, educational content, advisory services, and consultation support to help rural Indian families understand and access suitable health insurance options. The website serves as an informational platform and does not directly issue insurance policies.",
  },
  {
    id: "no-insurance-guarantee",
    title: "No Insurance Guarantee",
    content:
      "VInsure provides guidance and information to help users make informed decisions. However, insurance eligibility, policy approval, premium amounts, coverage scope, and claim decisions are determined solely by the respective insurance providers. VInsure does not guarantee policy issuance, specific coverage terms, or claim outcomes. Users should review official policy documents carefully before purchasing any insurance plan.",
  },
  {
    id: "accuracy-of-information",
    title: "Accuracy of Information",
    content:
      "Users are responsible for providing accurate and complete information when submitting forms on our website, including consultation requests and quote inquiries. Inaccurate or incomplete information may affect the quality of advice or recommendations we provide. VInsure is not liable for issues arising from incorrect information provided by users.",
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    content:
      "All content on this website including text, graphics, logos, images, and educational materials is the property of VInsure unless otherwise credited. Users may not reproduce, distribute, modify, or republish any website content without prior written permission from VInsure.",
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    content:
      "VInsure provides information on this website for general guidance and awareness purposes. While we strive to keep information accurate and up to date, we make no representations or warranties regarding the completeness or suitability of the content. VInsure shall not be liable for any losses, damages, or expenses arising from reliance on website content alone. Users are encouraged to consult official insurance providers and read policy documents before making decisions.",
  },
  {
    id: "third-party-services",
    title: "Third-Party Services",
    content:
      "Our website may reference or link to third-party services, insurance providers, or government healthcare portals. VInsure does not control the content, terms, or practices of these external platforms. Any interactions with third-party services are governed by their respective terms and policies.",
  },
  {
    id: "changes-to-terms",
    title: "Changes to Terms",
    content:
      "VInsure reserves the right to update or modify these Terms & Conditions at any time without prior notice. Changes will be effective immediately upon posting on this page. We encourage users to review this page periodically to stay informed about current terms. Continued use of the website after changes are posted constitutes acceptance of the updated terms.",
  },
  {
    id: "contact",
    title: "Contact Information",
    content:
      "If you have questions, concerns, or feedback regarding these Terms & Conditions, please reach out to us:",
  },
  {
    id: "governing-law",
    title: "Governing Law",
    content:
      "These Terms & Conditions are governed by and construed in accordance with the applicable laws of India. Any disputes arising from the use of this website shall be subject to the jurisdiction of courts in India.",
  },
];

const tocLinks = [
  { id: "introduction", label: "Introduction" },
  { id: "information-we-collect", label: "Information We Collect" },
  { id: "how-we-use-information", label: "How We Use Information" },
  { id: "information-sharing", label: "Information Sharing" },
  { id: "data-security", label: "Data Security" },
  { id: "cookies", label: "Cookies" },
  { id: "third-party-links", label: "Third-Party Links" },
  { id: "contact", label: "Contact Information" },
];

const termsTocLinks = [
  { id: "acceptance", label: "Acceptance of Terms" },
  { id: "website-purpose", label: "Website Purpose" },
  { id: "no-insurance-guarantee", label: "No Insurance Guarantee" },
  { id: "accuracy-of-information", label: "Accuracy of Information" },
  { id: "intellectual-property", label: "Intellectual Property" },
  { id: "limitation-of-liability", label: "Limitation of Liability" },
  { id: "third-party-services", label: "Third-Party Services" },
  { id: "changes-to-terms", label: "Changes to Terms" },
  { id: "contact", label: "Contact Information" },
  { id: "governing-law", label: "Governing Law" },
];

function SectionCard({ section, index }: { section: Section; index: number }) {
  const isContact = section.id === "contact";
  return (
    <div id={section.id} className="scroll-mt-24">
      <div className="rounded-2xl bg-white p-6 shadow-card sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-sm font-bold text-primary">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h2 className="text-lg font-bold text-secondary sm:text-xl">{section.title}</h2>
        </div>
        <div className="mt-4 space-y-3 text-sm leading-7 text-ink/80 sm:text-base sm:leading-7">
          {isContact ? (
            <>
              <p>{section.content as string}</p>
              <div className="mt-4 rounded-xl bg-surface p-5 sm:p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">Phone</p>
                    <a
                      href="tel:+919128891988"
                      className="mt-1 block text-sm font-semibold text-secondary transition-colors hover:text-primary sm:text-base"
                    >
                      +91 9128891988
                    </a>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">Email</p>
                    <a
                      href="mailto:info@v-insure.in"
                      className="mt-1 block text-sm font-semibold text-secondary transition-colors hover:text-primary sm:text-base"
                    >
                      info@v-insure.in
                    </a>
                  </div>
                </div>
              </div>
            </>
          ) : Array.isArray(section.content) ? (
            <>
              <p>{section.content[0]}</p>
              <ul className="space-y-2 pl-5">
                {section.content.slice(1).map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p>{section.content}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PolicyPage({ type }: { type: "privacy" | "terms" }) {
  const isPrivacy = type === "privacy";
  const sections = isPrivacy ? privacySections : termsSections;
  const links = isPrivacy ? tocLinks : termsTocLinks;

  return (
    <>
      <Seo
        title={isPrivacy ? "Privacy Policy | VInsure" : "Terms & Conditions | VInsure"}
        description={
          isPrivacy
            ? "VInsure Privacy Policy explains how we collect, use, and protect your personal information when you use our health insurance advisory services."
            : "VInsure Terms & Conditions outline the terms of use for our website, advisory services, and health insurance information platform."
        }
        path={isPrivacy ? "/privacy-policy" : "/terms-conditions"}
      />
      <PageBanner
        title={isPrivacy ? "Privacy Policy" : "Terms & Conditions"}
        text={
          isPrivacy
            ? "How we collect, use, and protect your personal information"
            : "Terms governing the use of VInsure website and advisory services"
        }
      />
      <section className="bg-surface py-20 md:py-24">
        <div className="container-pad">
          <SectionHeader
            centered
            label={isPrivacy ? "Privacy Policy" : "Terms & Conditions"}
            title={isPrivacy ? "Your Privacy Matters" : "Terms of Use"}
            description={
              isPrivacy
                ? "Last updated: June 2026"
                : "Please read these terms carefully before using VInsure services"
            }
          />

          <div className="mt-10 lg:grid lg:grid-cols-[220px_1fr] lg:gap-10 xl:grid-cols-[260px_1fr] xl:gap-14">
            <nav className="lg:sticky lg:top-24 lg:self-start">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink/50">On this page</p>
              <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0.5 lg:pb-0">
                {links.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm text-ink/60 transition-colors hover:bg-primary/10 hover:text-secondary lg:px-4 lg:py-2.5"
                  >
                    <ChevronRight className="hidden h-3.5 w-3.5 text-primary/60 lg:block" />
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>

            <div className="mt-8 space-y-6 lg:mt-0">
              {sections.map((section, index) => (
                <SectionCard key={section.id} section={section} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
