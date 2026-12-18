import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import SearchEngineOptimisation from '@/components/pages/SearchEngineOptimisation';
import { searchEngineOptimisationData } from '@/data/searchEngineOptimisationData';
import JsonLd from '@/components/JsonLd';
import { buildServicePageGraph } from '@/lib/structuredData';
import { withRegistryMetadata } from '@/seo/registries/pages';

const title = 'SEO Services in India | Impulse Digital';
const description = 'SEO services across India covering technical SEO, search-led content, local visibility, ecommerce SEO, B2B SEO, and measurable organic search programmes.';

export const metadata: Metadata = withRegistryMetadata('/brand-infrastructure/search-engine-optimisation/', {
  title,
  description,
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/brand-infrastructure/search-engine-optimisation/`,
    images: [{ url: `https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg` }],
    type: 'website',
    siteName: 'Impulse Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [`https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg`],
    site: '@impulsedigi',
  },
});

export default function SearchEngineOptimisationPage() {
  const schema = buildServicePageGraph({
    path: '/brand-infrastructure/search-engine-optimisation/',
    name: title,
    description,
    market: 'in',
    areaServed: 'India',
  });

  return (
    <>
      <JsonLd data={schema} id="service-page-schema" />
      <SearchEngineOptimisation data={searchEngineOptimisationData} />
    </>
  );
}
