import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  title: string;
  slug: string;
  summary: string;
  description: string;
  benefits: string[];
  features: string[];
  icon: LucideIcon;
  image?: string;
};

export type Stat = {
  label: string;
  value: number;
  suffix: string;
};

export type Testimonial = {
  name: string;
  place: string;
  quote: string;
  service: string;
  rating: number;
  initials: string;
  featured?: boolean;
};

export type FAQ = {
  q: string;
  a: string;
};

export type WhyChooseItem = {
  title: string;
  text: string;
  icon: LucideIcon;
};

export type ProcessStep = {
  title: string;
  text: string;
  icon: LucideIcon;
};

export type Insight = {
  title: string;
  text: string;
};
