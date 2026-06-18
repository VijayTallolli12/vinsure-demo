import {
  BadgeCheck,
  Banknote,
  BookOpenCheck,
  ClipboardCheck,
  FileHeart,
  HeartHandshake,
  Home,
  Hospital,
  ShieldCheck,
  Stethoscope,
  Users,
  WalletCards,
} from "lucide-react";
import heroImage from "../assets/images/hero-family.png";
import ruralImage from "../assets/images/rural-family.png";
import claimsImage from "../assets/images/claims-assistance.png";
import awarenessImage from "../assets/images/awareness-program.png";
import teamImage from "../assets/images/team-consultants.png";
import type {
  NavItem,
  Service,
  Stat,
  Testimonial,
  FAQ,
  WhyChooseItem,
  ProcessStep,
  Insight,
  HeroSlide,
  HighlightItem,
  BenefitItem,
  CoverageItem,
  TestimonialSpec,
} from "../types/content";

/* ───── Existing data for all pages ───── */
export const contact = {
  phone: "+91 9128891988",
  email: "info@v-insure.in",
  website: "www.v-insure.in",
  address: "Rural health insurance advisory serving families across India",
};

export const images = {
  hero: heroImage,
  rural: ruralImage,
  claims: claimsImage,
  awareness: awarenessImage,
  team: teamImage,
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const services: Service[] = [
  {
    title: "Rural Health Insurance",
    slug: "rural-health-insurance",
    summary: "Affordable health insurance plans designed specifically for rural families.",
    description:
      "We help rural households understand and choose plans that protect them from hospitalization expenses, treatment delays, and sudden medical costs.",
    benefits: ["Financial protection against hospitalization", "Cashless treatment options", "Critical illness protection", "Affordable premiums"],
    features: ["Village-focused guidance", "Simple policy explanations", "Family budget matching", "Renewal reminders"],
    icon: Home,
    image: ruralImage,
  },
  {
    title: "Family Protection Plans",
    slug: "family-protection-plans",
    summary: "Comprehensive coverage for spouse, children, parents, and dependent family members.",
    description:
      "Family protection plans bring the household under one coverage strategy, helping families stay prepared without managing scattered policies.",
    benefits: ["Coverage for spouse and children", "Parent coverage guidance", "Shared protection planning", "Lower paperwork burden"],
    features: ["Family needs assessment", "Plan comparison", "Hospital network checks", "Coverage review"],
    icon: Users,
    image: heroImage,
  },
  {
    title: "Individual Health Insurance",
    slug: "individual-health-insurance",
    summary: "Personalized plans based on age, health needs, income, and hospital access.",
    description:
      "From working professionals to senior citizens, we guide individuals toward coverage that reflects their real healthcare requirements.",
    benefits: ["Personalized coverage", "Tax-aware guidance", "Senior citizen support", "Flexible premium choices"],
    features: ["Requirement analysis", "Policy comparison", "Exclusion explanation", "Renewal support"],
    icon: Stethoscope,
    image: teamImage,
  },
  {
    title: "Insurance Advisory",
    slug: "insurance-advisory",
    summary: "Expert guidance for choosing the right insurance plan with confidence.",
    description:
      "Our advisors simplify policy language, explain benefits clearly, and recommend practical options based on family risk and affordability.",
    benefits: ["Personalized consultation", "Simplified policy explanations", "Trusted recommendations", "Transparent comparisons"],
    features: ["One-to-one consultation", "Policy education", "Cost-benefit review", "Decision support"],
    icon: HeartHandshake,
    image: teamImage,
  },
  {
    title: "Claims Assistance",
    slug: "claims-assistance",
    summary: "Support through claim filing, documentation, follow-ups, and settlement steps.",
    description:
      "We stand beside families during stressful claim moments, helping them understand the process and keep documents organized.",
    benefits: ["Claim filing assistance", "Documentation guidance", "Settlement support", "Status follow-ups"],
    features: ["Checklist preparation", "Hospital coordination guidance", "Document verification", "Claim progress support"],
    icon: ClipboardCheck,
    image: claimsImage,
  },
  {
    title: "Rural Awareness Programs",
    slug: "rural-awareness-programs",
    summary: "Village awareness campaigns that explain health insurance benefits in simple language.",
    description:
      "We conduct education-led programs to help rural communities understand why health protection matters before a medical emergency arrives.",
    benefits: ["Community education", "Financial security awareness", "Local language discussions", "Preventive decision-making"],
    features: ["Village meetings", "Advisor-led sessions", "Family Q&A", "Enrollment guidance"],
    icon: BookOpenCheck,
    image: awarenessImage,
  },
];

export const stats: Stat[] = [
  { value: 10000, suffix: "+", label: "Families Protected" },
  { value: 500, suffix: "+", label: "Villages Reached" },
  { value: 98, suffix: "%", label: "Claim Assistance Satisfaction" },
  { value: 24, suffix: "/7", label: "Customer Support" },
];

export const whyChoose: WhyChooseItem[] = [
  { title: "Rural Market Expertise", text: "Guidance shaped around village access, family income, and local healthcare realities.", icon: Hospital },
  { title: "Trusted Insurance Guidance", text: "Clear explanations that make policy terms understandable before families commit.", icon: BadgeCheck },
  { title: "Affordable Solutions", text: "Plan recommendations balanced around meaningful protection and practical premiums.", icon: Banknote },
  { title: "Dedicated Claim Support", text: "Assistance with documents and process steps when families need help the most.", icon: FileHeart },
];

export const processSteps: ProcessStep[] = [
  { title: "Talk To Our Advisor", text: "Share your family details, location, health needs, and budget.", icon: HeartHandshake },
  { title: "Choose The Right Plan", text: "Compare suitable options with simple explanations and transparent tradeoffs.", icon: WalletCards },
  { title: "Complete Documentation", text: "Get guided through forms, identity proofs, and policy requirements.", icon: ClipboardCheck },
  { title: "Stay Protected", text: "Receive support for renewals, claims, and future coverage reviews.", icon: ShieldCheck },
];

export const testimonials: Testimonial[] = [
  { name: "Ramesh Patil", place: "Belagavi, Karnataka", quote: "VInsure explained health insurance in simple words and helped us choose a plan for our parents.", service: "Family Protection Plan", rating: 5, initials: "RP", featured: true },
  { name: "Savita More", place: "Satara, Maharashtra", quote: "Their claim guidance made a difficult hospital situation much easier for our family.", service: "Claims Assistance", rating: 5, initials: "SM" },
  { name: "Mahesh Kumar", place: "Mandya, Karnataka", quote: "The advisor compared options clearly and never pushed us into a costly policy.", service: "Insurance Advisory", rating: 5, initials: "MK" },
  { name: "Anita Devi", place: "Gaya, Bihar", quote: "Our village awareness session helped many families understand cashless treatment.", service: "Rural Awareness Program", rating: 5, initials: "AD" },
  { name: "Prakash Reddy", place: "Anantapur, Andhra Pradesh", quote: "We finally understood what is covered, what is not, and how renewal works.", service: "Individual Health Insurance", rating: 5, initials: "PR" },
  { name: "Nirmala Bai", place: "Dharwad, Karnataka", quote: "VInsure helped us protect the whole family under one practical plan.", service: "Family Protection Plan", rating: 5, initials: "NB" },
];

export const faqs: FAQ[] = [
  { q: "Why is health insurance important?", a: "It helps families manage hospitalization and treatment expenses without exhausting savings or borrowing during emergencies." },
  { q: "Can rural families afford health insurance?", a: "Yes. VInsure helps families compare affordable plans and choose coverage that fits their income and healthcare needs." },
  { q: "What is cashless treatment?", a: "Cashless treatment allows eligible hospitalization bills to be settled directly between the insurer and network hospital as per policy terms." },
  { q: "How does VInsure help with claims?", a: "We guide families with claim forms, document checklists, process steps, and follow-up support." },
  { q: "Which family members can be covered?", a: "Depending on the plan, coverage may include self, spouse, children, parents, and sometimes extended dependent members." },
];

export const insights: Insight[] = [
  { title: "How Rural Families Can Choose Health Insurance", text: "A practical guide to premiums, hospital networks, exclusions, and renewal habits." },
  { title: "Cashless Hospitalization Explained Simply", text: "What families should know before using a network hospital for treatment." },
  { title: "Documents Needed For Health Insurance Claims", text: "Keep these records ready to reduce stress during hospitalization and reimbursement." },
];

export const seo = {
  home: {
    title: "VInsure | Health Insurance For Every Rural Family",
    description: "VInsure helps rural Indian families access affordable health insurance, family protection plans, claims assistance, and trusted advisory.",
  },
  about: {
    title: "About VInsure | Rural Health Insurance Advisory",
    description: "Learn about VInsure's mission to make health insurance accessible, understandable, and affordable for every rural household.",
  },
  services: {
    title: "VInsure Services | Rural Health Insurance, Claims Assistance & Advisory",
    description: "Explore VInsure services including rural health insurance, family plans, individual coverage, insurance advisory, claims assistance, and awareness programs.",
  },
  contact: {
    title: "Contact VInsure | Get Free Health Insurance Consultation",
    description: "Contact VInsure for rural health insurance guidance, claims support, and family protection plan consultation.",
  },
};

/* ───── New spec-based homepage data ───── */
export const heroSlides: HeroSlide[] = [
  {
    badge: "Rural Health Insurance",
    headline: "Health Protection For Every Rural Family",
    description: "Affordable health insurance plans designed specifically for rural and semi-urban families across India.",
    image: ruralImage,
    cta: "Explore Plans",
    ctaLink: "/services",
  },
  {
    badge: "Family Health Protection",
    headline: "Secure Your Family's Future Today",
    description: "Comprehensive family protection plans that cover your spouse, children, and parents under one policy.",
    image: heroImage,
    cta: "View Plans",
    ctaLink: "/services#family-protection-plans",
  },
  {
    badge: "Affordable Medical Coverage",
    headline: "Quality Healthcare Within Your Budget",
    description: "Access cashless treatment at network hospitals with premiums that fit your family's income.",
    image: heroImage,
    cta: "Get Free Quote",
    ctaLink: "/contact",
  },
];

export const highlights: HighlightItem[] = [
  {
    icon: "Heart",
    title: "Tailored Health Insurance",
    description: "Plans customized for rural families with flexible premiums, cashless options, and critical illness coverage.",
  },
  {
    icon: "Users",
    title: "Term and Family Plans",
    description: "Comprehensive coverage for you and your loved ones with simple terms and transparent policies.",
  },
  {
    icon: "Shield",
    title: "Guidance and Assistance",
    description: "Expert advisors help you understand policy details, compare options, and choose the right plan.",
  },
];

export const benefits: BenefitItem[] = [
  {
    icon: "MapPin",
    title: "Rural Market Expertise",
    description: "Guidance shaped around village access, family income, and local healthcare realities.",
  },
  {
    icon: "BadgeCheck",
    title: "Affordable Solutions",
    description: "Plan recommendations balanced around meaningful protection and practical premiums.",
  },
  {
    icon: "HeadphonesIcon",
    title: "Dedicated Assistance",
    description: "Personalized support throughout your insurance journey from selection to renewal.",
  },
  {
    icon: "ClipboardCheck",
    title: "Claim Support",
    description: "Assistance with documents and process steps when families need help the most.",
  },
];

export const coverages: CoverageItem[] = [
  {
    icon: "Heart",
    title: "Health Insurance",
    description: "Comprehensive medical coverage for hospitalization, treatment, and preventive care.",
  },
  {
    icon: "Shield",
    title: "Accident Coverage",
    description: "Financial protection against unexpected accidents and emergency medical expenses.",
  },
  {
    icon: "Users",
    title: "Family Protection",
    description: "Policies that cover your entire family under a single affordable plan.",
  },
  {
    icon: "Hospital",
    title: "Cashless Hospital Access",
    description: "Network hospitals across India where treatment is settled directly by the insurer.",
  },
  {
    icon: "Heart",
    title: "Senior Citizen Plans",
    description: "Specialized health coverage for elderly family members with age-specific benefits.",
  },
  {
    icon: "ClipboardCheck",
    title: "Preventive Health Support",
    description: "Regular health check-ups and wellness programs to keep your family healthy.",
  },
];

export const processStepsSpec = [
  { number: 1, title: "Choose a Plan", description: "Browse our insurance plans and select the one that matches your family's needs." },
  { number: 2, title: "Submit Details", description: "Fill in your information and our advisor will guide you through the process." },
  { number: 3, title: "Get Coverage", description: "Complete the documentation and receive your policy with full support." },
];

export const testimonialsSpec: TestimonialSpec[] = [
  {
    name: "Ramesh Patil",
    designation: "Belagavi, Karnataka",
    review: "VInsure explained health insurance in simple words and helped us choose a plan for our parents. The claim process was smooth and stress-free.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=ramesh",
  },
  {
    name: "Savita More",
    designation: "Satara, Maharashtra",
    review: "Their claim guidance made a difficult hospital situation much easier for our family. We are grateful for their support.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=savita",
  },
  {
    name: "Mahesh Kumar",
    designation: "Mandya, Karnataka",
    review: "The advisor compared options clearly and never pushed us into a costly policy. Transparent and trustworthy service.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=mahesh",
  },
  {
    name: "Anita Devi",
    designation: "Gaya, Bihar",
    review: "Our village awareness session helped many families understand cashless treatment. VInsure is making a real difference.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=anita",
  },
  {
    name: "Prakash Reddy",
    designation: "Anantapur, Andhra Pradesh",
    review: "We finally understood what is covered, what is not, and how renewal works. Clear guidance from start to finish.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=prakash",
  },
];

export const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Plans", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks = [
  { label: "Facebook", href: "#", icon: "Facebook" },
  { label: "Instagram", href: "#", icon: "Instagram" },
  { label: "LinkedIn", href: "#", icon: "LinkedIn" },
  { label: "YouTube", href: "#", icon: "Youtube" },
];
