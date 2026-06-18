import { seo } from "../data/site";
import Seo from "../components/Seo";
import HeroCarousel from "../components/sections/HeroCarousel";
import HighlightCards from "../components/sections/HighlightCards";
import AboutSection from "../components/sections/AboutSection";
import BenefitsGrid from "../components/sections/BenefitsGrid";
import CoverageSection from "../components/sections/CoverageSection";
import ProcessSteps from "../components/sections/ProcessSteps";
import StatsSection from "../components/sections/StatsSection";
import TrustMetricsSection from "../components/sections/TrustMetricsSection";
import TestimonialSection from "../components/sections/TestimonialSection";
import FAQSection from "../components/sections/FAQSection";
import InsightsSection from "../components/sections/InsightsSection";
import QuoteFormSection from "../components/sections/QuoteFormSection";
import CTABannerSection from "../components/sections/CTABannerSection";
import NewsletterSection from "../components/sections/NewsletterSection";

export default function Home() {
  return (
    <>
      <Seo {...seo.home} path="/" />
      <HeroCarousel />
      <HighlightCards />
      <AboutSection />
      <BenefitsGrid />
      <CoverageSection />
      <ProcessSteps />
      <StatsSection />
      <TrustMetricsSection />
      <TestimonialSection />
      <FAQSection />
      <InsightsSection />
      <QuoteFormSection />
      <CTABannerSection />
      <NewsletterSection />
    </>
  );
}
