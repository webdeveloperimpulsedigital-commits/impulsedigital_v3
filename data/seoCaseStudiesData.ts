import type { ServiceCaseStudiesData } from '@/components/Service/ServiceCaseStudies';

export function buildSeoCaseStudiesData(title: string): ServiceCaseStudiesData {
  return {
    title,
    ctaLabel: 'View All Case Studies',
    ctaHref: '/case-studies/',
    items: [
      {
        client: 'Qure.ai',
        category: 'Healthcare AI · SEO',
        outcome: '20 Organic Leads / Month',
        secondaryOutcome: '31% organic sessions · Page 1 diagnostic AI rankings',
        description:
          'Rebuilt Qure.ai’s US presence from a single-page site into a multi-page B2B healthcare SEO system mapped to clinical and enterprise buyer intent.',
        imgSrc: '/case studies/Written Content/Qure.ai/QureAI Title.webp',
        imgAlt: 'Qure.ai healthcare AI SEO case study by Impulse Digital',
        imgWidth: 1200,
        imgHeight: 675,
        link: '/case-studies/qure-ai/',
      },
      {
        client: 'Automag India',
        category: 'Industrial B2B · SEO',
        outcome: '45+ Leads / Month',
        secondaryOutcome: '48% organic traffic growth in 90 days',
        description:
          'Turned an industrial website generating 1–2 inbound enquiries a month into a consistent organic lead-generation engine for high-intent conveyor searches.',
        imgSrc: '/case studies/Written Content/Automag India/Automag SEO/Automag Title.webp',
        imgAlt: 'Automag India B2B SEO case study by Impulse Digital',
        imgWidth: 1200,
        imgHeight: 801,
        link: '/case-studies/automag-india/',
      },
      {
        client: 'ElectroMech',
        category: 'Enterprise B2B · Website & SEO',
        outcome: '20x Verified Leads',
        secondaryOutcome: '200% increase in first-page rankings',
        description:
          'Restructured a multi-country, multi-vertical industrial domain to strengthen crawlability, close keyword gaps, and capture qualified B2B enquiries.',
        imgSrc: '/case studies/Written Content/ElectroMech/ElectroMech title.webp',
        imgAlt: 'ElectroMech website and SEO case study by Impulse Digital',
        imgWidth: 1200,
        imgHeight: 675,
        link: '/case-studies/electromech/',
      },
    ],
  };
}
