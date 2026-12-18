import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import EnterpriseSEO from '@/components/pages/EnterpriseSEO';
import { buildSeoCaseStudiesData } from '@/data/seoCaseStudiesData';
import { getFAQSchema } from "@/lib/schemaHelper";
import { withRegistryMetadata } from '@/seo/registries/pages';
export const metadata: Metadata = withRegistryMetadata('/brand-infrastructure/search-engine-optimisation/enterprise-seo/', {
  title: 'Enterprise SEO Agency & Services in India | Impulse Digital',
  description: 'Enterprise SEO services for multi-team, 10,000+ page websites across India, UAE, and the US. Template technical control, clean migrations, and real leads.',
  keywords: 'enterprise seo, enterprise seo agency, large scale seo services',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Enterprise SEO Agency & Services in India | Impulse Digital',
    description: 'Enterprise SEO services for multi-team, 10,000+ page websites across India, UAE, and the US. Template technical control, clean migrations, and real leads.',
    url: `${SITE_URL}/brand-infrastructure/search-engine-optimisation/enterprise-seo/`,
    images: [{ url: `https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg` }],
    type: 'website',
    siteName: 'Impulse Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Enterprise SEO Agency & Services in India | Impulse Digital',
    description: 'Enterprise SEO services for multi-team, 10,000+ page websites across India, UAE, and the US. Template technical control, clean migrations, and real leads.',
    images: [`https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg`],
    site: '@impulsedigi',
  },
});

export default function EnterpriseSEOPage() {

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://www.theimpulsedigital.com/brand-infrastructure/search-engine-optimisation/enterprise-seo/#service",
      "name": "Enterprise SEO Services",
      "url": "https://www.theimpulsedigital.com/brand-infrastructure/search-engine-optimisation/enterprise-seo/",
      "description": "Impulse Digital provides enterprise SEO services for large websites, multi-location brands, complex digital ecosystems, multilingual websites, scalable technical SEO, and long-term organic growth.",
      "serviceType": [
        "Enterprise SEO",
        "Large Website SEO",
        "Scalable Technical SEO",
        "Multi-Location SEO",
        "Multilingual SEO",
        "Organic Growth Strategy"
      ],
      "areaServed": [
        "IN",
        "US"
      ],
      "provider": {
        "@type": "Organization",
        "name": "Impulse Digital",
        "url": "https://www.theimpulsedigital.com/"
      }
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <EnterpriseSEO caseStudies={buildSeoCaseStudiesData('Proven Outcomes From Our Enterprise SEO Service')} />
    </>
  );

}
