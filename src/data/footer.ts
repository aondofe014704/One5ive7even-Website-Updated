import type { FooterColumn } from '@/types';

export const footerColumns: FooterColumn[] = [
  {
    heading: 'Company',
    links: [
      { label: 'About Us',          href: '#about' },
      { label: 'Mission & Vision',  href: '#purpose' },
      { label: 'Core Objectives',   href: '#objectives' },
      { label: 'Why Choose Us',     href: '#why' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { label: 'Agro-Produce Export',  href: '#services' },
      { label: 'Merchandise Import',   href: '#services' },
      { label: 'Electronics Sourcing', href: '#services' },
      { label: 'Trade Facilitation',   href: '#services' },
    ],
  },
  {
    heading: 'Connect',
    links: [
      { label: 'Partner With Us',   href: '#contact' },
      { label: 'Contact',           href: '#contact' },
      { label: 'Business Inquiry',  href: '#contact' },
      { label: 'Trade Categories',  href: '#products' },
    ],
  },
];
