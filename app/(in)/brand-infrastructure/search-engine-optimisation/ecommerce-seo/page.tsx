import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import ECommerceSEO from '@/components/pages/ECommerceSEO';
import { buildSeoCaseStudiesData } from '@/data/seoCaseStudiesData';
import { getFAQSchema } from "@/lib/schemaHelper";
import { withRegistryMetadata } from '@/seo/registries/pages';
export const metadata: Metadata = withRegistryMetadata('/brand-infrastructure/search-engine-optimisation/ecommerce-seo/', {
  title: 'eCommerce SEO Services & Agency in Mumbai | Impulse Digital',
  description: 'Impulse Digital\'s is a trusted eCommerce SEO company in Mumbai and India. Fix category bloat, scale Shopify and WooCommerce rankings, and grow non-brand store sales.',
  keywords: 'ecommerce seo, ecommerce seo agency, ecommerce seo services',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'eCommerce SEO Services & Agency in Mumbai | Impulse Digital',
    description: 'Impulse Digital\'s is a trusted eCommerce SEO company in Mumbai and India. Fix category bloat, scale Shopify and WooCommerce rankings, and grow non-brand store sales.',
    url: `${SITE_URL}/brand-infrastructure/search-engine-optimisation/ecommerce-seo/`,
    images: [{ url: `https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg` }],
    type: 'website',
    siteName: 'Impulse Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'eCommerce SEO Services & Agency in Mumbai | Impulse Digital',
    description: 'Impulse Digital\'s is a trusted eCommerce SEO company in Mumbai and India. Fix category bloat, scale Shopify and WooCommerce rankings, and grow non-brand store sales.',
    images: [`https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg`],
    site: '@impulsedigi',
  },
});

export default function ECommerceSEOPage() {

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://www.theimpulsedigital.com/brand-infrastructure/search-engine-optimisation/ecommerce-seo/#service",
      "name": "eCommerce SEO Services",
      "alternateName": [
        "eCommerce SEO Agency",
        "eCommerce SEO Company",
        "eCommerce SEO Services in Mumbai"
      ],
      "serviceType": "eCommerce Search Engine Optimization",
      "url": "https://www.theimpulsedigital.com/brand-infrastructure/search-engine-optimisation/ecommerce-seo/",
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
        { "@type": "Country", "name": "United Arab Emirates" }
      ],
      "description": "eCommerce SEO agency and company in Mumbai and India helping D2C and retail brands fix category bloat, scale Shopify and WooCommerce rankings, and grow organic store sales."
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <ECommerceSEO caseStudies={buildSeoCaseStudiesData('Proven Outcomes From Our eCommerce SEO Service')} />
    </>
  );

}
