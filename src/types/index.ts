// ─── Shared data-shape types used across components ──────────────────────────

export interface NavLink {
  label: string;
  href: string;
  isCta?: boolean;
}

export interface HeroStat {
  bold: string;
  text: string;
}

export interface Pillar {
  title: string;
  description: string;
}

export interface MvCard {
  num: string;
  eyebrow: string;
  heading: string;
  body: string;
}

export interface Objective {
  n: string;
  title: string;
  body: string;
}

export interface Service {
  tag: string;
  title: string;
  body: string;
  chip: string;
  image?: string;
  imageAlt?: string;
}

export interface WhyItem {
  title: string;
  body: string;
}

export interface TradeCategory {
  k: string;
  title: string;
  body: string;
  image?: string;
  imageAlt?: string;
}

export interface ContactInfo {
  icon: string;
  label: string;
  value: string;
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export interface InquiryFormData {
  name: string;
  company: string;
  email: string;
  country: string;
  interest: string;
  message: string;
}
