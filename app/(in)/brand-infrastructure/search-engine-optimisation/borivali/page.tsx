import JsonLd from '@/components/JsonLd';
import { buildServicePageGraph } from '@/lib/structuredData';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import SeoBorivaliLocation from '@/components/pages/seo-locations/SeoBorivaliLocation';
import { seoBorivaliData } from "@/data/seoBorivaliData";
import { withRegistryMetadata } from '@/seo/registries/pages';

export const metadata: Metadata = withRegistryMetadata('/brand-infrastructure/search-engine-optimisation/borivali/', {
  title: 'SEO Agency in Borivali | Best SEO Company | Impulse Digital',
  description: 'Impulse Digital is a leading SEO company in Borivali that helps businesses rank higher and drive more organic traffic. Contact us for best SEO services in Borivali.',
  keywords: 'seo agency in borivali, seo company in borivali, seo services in borivali, local seo borivali, impulse digital',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'SEO Agency in Borivali | Best SEO Company | Impulse Digital',
    description: 'Impulse Digital is a leading SEO company in Borivali that helps businesses rank higher and drive more organic traffic. Contact us for best SEO services in Borivali.',
    url: `${SITE_URL}/brand-infrastructure/search-engine-optimisation/borivali/`,
    images: [{ url: `https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg` }],
    type: 'website',
    siteName: 'Impulse Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SEO Agency in Borivali | Best SEO Company | Impulse Digital',
    description: 'Impulse Digital is a leading SEO company in Borivali that helps businesses rank higher and drive more organic traffic. Contact us for best SEO services in Borivali.',
    images: [`https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg`],
    site: '@impulsedigi',
  },
});

export default function SeoBorivaliLocationPage() {
  const serviceSchema = buildServicePageGraph({
    path: '/brand-infrastructure/search-engine-optimisation/borivali/',
    name: 'SEO Services in Borivali | Impulse Digital',
    description: 'Comprehensive SEO services in Borivali covering local search, technical SEO, B2B search marketing, and organic growth.',
    market: 'in',
    areaServed: 'Borivali, Mumbai',
  });

  return (
    <>
      <JsonLd data={serviceSchema} id="service-page-schema" />
      <SeoBorivaliLocation />
    </>
  );
}
