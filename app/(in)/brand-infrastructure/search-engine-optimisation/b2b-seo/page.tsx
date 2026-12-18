import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import B2BSEO from '@/components/pages/B2BSEO';
import { buildSeoCaseStudiesData } from '@/data/seoCaseStudiesData';
import { getFAQSchema } from "@/lib/schemaHelper";
import { withRegistryMetadata } from '@/seo/registries/pages';
export const metadata: Metadata = withRegistryMetadata('/brand-infrastructure/search-engine-optimisation/b2b-seo/', {
  title: 'B2B SEO Agency in Mumbai & Services India | Impulse Digital',
  description: 'Impulse Digital\'s B2B SEO Agency help b2b companies rank for high-intent commercial keywords & generate qualified leads through B2b SEO services.',
  keywords: 'b2b seo service, b2b seo agency, b2b search engine optimisation, impulse digital, mumbai, india',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'B2B SEO Agency in Mumbai & Services India | Impulse Digital',
    description: 'Impulse Digital\'s B2B SEO Agency help b2b companies rank for high-intent commercial keywords & generate qualified leads through B2b SEO services.',
    url: `${SITE_URL}/brand-infrastructure/search-engine-optimisation/b2b-seo/`,
    images: [{ url: `https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg` }],
    type: 'website',
    siteName: 'Impulse Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'B2B SEO Agency in Mumbai & Services India | Impulse Digital',
    description: 'Impulse Digital\'s B2B SEO Agency help b2b companies rank for high-intent commercial keywords & generate qualified leads through B2b SEO services.',
    images: [`https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg`],
    site: '@impulsedigi',
  },
});

export default function B2BSEOPage() {

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://www.theimpulsedigital.com/brand-infrastructure/search-engine-optimisation/b2b-seo/#service",
      "name": "B2B SEO Services",
      "alternateName": [
        "B2B SEO Agency",
        "B2B SEO Company",
        "B2B SEO Agency in Mumbai"
      ],
      "serviceType": "B2B Search Engine Optimization",
      "url": "https://www.theimpulsedigital.com/brand-infrastructure/search-engine-optimisation/b2b-seo/",
      "provider": {
        "@type": "ProfessionalService",
        "name": "Impulse Digital",
        "url": "https://www.theimpulsedigital.com/",
        "telephone": "+91-9769285224",
        "email": "collabs@theimpulsedigital.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Chirag Infotech, 304 - 305, Road No. 16/Z, Ambica Nagar, Wagle Industrial Estate",
          "addressLocality": "Thane",
          "addressRegion": "Maharashtra",
          "postalCode": "400604",
          "addressCountry": "IN"
        }
      },
      "areaServed": [
        { "@type": "City", "name": "Mumbai" },
        { "@type": "City", "name": "Thane" },
        { "@type": "Country", "name": "India" },
        { "@type": "Country", "name": "United Arab Emirates" },
        { "@type": "Country", "name": "United States" }
      ],
      "description": "B2B SEO agency and company in Mumbai and India helping SaaS, industrial manufacturing, healthcare, and corporate teams turn buyer research into qualified sales pipeline."
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <B2BSEO caseStudies={buildSeoCaseStudiesData('Proven Outcomes From Our B2B SEO Service')} />
    </>
  );
}
