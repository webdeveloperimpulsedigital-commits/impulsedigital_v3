import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import LocalSEO from '@/components/pages/LocalSEO';
import { buildSeoCaseStudiesData } from '@/data/seoCaseStudiesData';
import { getFAQSchema } from "@/lib/schemaHelper";
import { withRegistryMetadata } from '@/seo/registries/pages';
export const metadata: Metadata = withRegistryMetadata('/brand-infrastructure/search-engine-optimisation/local-seo/', {
  title: 'Local SEO Services & Agency in Mumbai | Impulse Digital',
  description: 'Trusted local SEO company in Mumbai for Google Maps 3-Pack rankings, multi-location SEO, and inbound calls across Mumbai, Thane, and Navi Mumbai.',
  keywords: 'local seo company, local seo services, local seo agency in mumbai, impulse digital, india',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Local SEO Services & Agency in Mumbai | Impulse Digital',
    description: 'Trusted local SEO company in Mumbai for Google Maps 3-Pack rankings, multi-location SEO, and inbound calls across Mumbai, Thane, and Navi Mumbai.',
    url: `${SITE_URL}/brand-infrastructure/search-engine-optimisation/local-seo/`,
    images: [{ url: `https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg` }],
    type: 'website',
    siteName: 'Impulse Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Local SEO Services & Agency in Mumbai | Impulse Digital',
    description: 'Trusted local SEO company in Mumbai for Google Maps 3-Pack rankings, multi-location SEO, and inbound calls across Mumbai, Thane, and Navi Mumbai.',
    images: [`https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg`],
    site: '@impulsedigi',
  },
});

export default function LocalSEOPage() {

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://www.theimpulsedigital.com/brand-infrastructure/search-engine-optimisation/local-seo/#service",
      "name": "Local SEO Services in Mumbai",
      "alternateName": [
        "Local SEO Agency in Mumbai",
        "Local SEO Company in Mumbai",
        "Google Business Profile Optimisation Mumbai"
      ],
      "serviceType": "Local Search Engine Optimization",
      "url": "https://www.theimpulsedigital.com/brand-infrastructure/search-engine-optimisation/local-seo/",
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
        { "@type": "City", "name": "Navi Mumbai" }
      ],
      "description": "Local SEO agency and company in Mumbai helping single-location and multi-branch businesses win Google Maps 3-Pack rankings, local calls, and neighbourhood enquiries."
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <LocalSEO caseStudies={buildSeoCaseStudiesData('Proven Outcomes From Our Local SEO Service')} />
    </>
  );

}
