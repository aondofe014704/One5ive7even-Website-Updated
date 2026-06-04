import type { TradeCategory } from '@/types';

export const tradeCategories: TradeCategory[] = [
  {
    k: 'Category 01',
    title: 'Agricultural Produce',
    body: 'Nigerian crops and farm produce sourced or prepared for international export markets, subject to buyer and regulatory requirements.',
    image: '/assets/bottledcray.jpeg',
    imageAlt: 'Bottled clay agricultural product',
  },
  {
    k: 'Category 02',
    title: 'Processed Food Ingredients',
    body: 'Value-added and processed food inputs sourced for buyers seeking reliable supply, subject to documentation and compliance requirements.',
    image: '/assets/onecray.jpeg',
    imageAlt: 'Single processed clay product unit',
  },
  {
    k: 'Category 03',
    title: 'Raw & Packaged Agro-Products',
    body: 'Raw commodities and packaged goods matched to buyer needs, supplier capability, and market requirements.',
    image: '/assets/opencray.jpeg',
    imageAlt: 'Open raw clay product',
  },
  {
    k: 'Category 04',
    title: 'Consumer Electronics',
    body: 'In-demand devices and electronics sourced through appropriate supplier review and product specification checks.',
    image: '/assets/twoopen.jpeg',
    imageAlt: 'Two open product units',
  },
  {
    k: 'Category 05',
    title: 'General Merchandise',
    body: 'A broad range of consumer goods for distributors and retail partners.',
    image: '/assets/twocray.jpeg',
    imageAlt: 'Two clay product units — general merchandise',
  },
  {
    k: 'Category 06',
    title: 'Business & Household Goods',
    body: 'Practical goods serving both commercial buyers and everyday consumers.',
    image: '/assets/decortray.jpeg',
    imageAlt: 'Decorative tray — business and household goods',
  },
];

export const productsDisclaimer =
  'Product availability, specifications, certifications, documentation, inspections, and regulatory compliance are subject to supplier capability, buyer requirements, and destination-market rules. Certifications, licenses, or partnerships are not claimed unless specifically verified for the relevant transaction.';
