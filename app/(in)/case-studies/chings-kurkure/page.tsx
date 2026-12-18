import JsonLd from '@/components/JsonLd';
import { buildCaseStudyPageGraph } from '@/lib/structuredData';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import ChingsKurkureCaseStudy from '@/components/pages/ChingsKurkureCaseStudy';
import { withRegistryMetadata } from '@/seo/registries/pages';
export const metadata: Metadata = withRegistryMetadata('/case-studies/chings-kurkure/', {
  title: 'Chings Kurkure Case Study | Impulse Digital',
  description: 'How Impulse Digital created engaging digital campaigns for Chings Kurkure, driving brand awareness and consumer engagement across digital platforms.',
  keywords: 'chings kurkure case study, snack brand digital marketing',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Chings Kurkure Case Study | Impulse Digital',
    description: 'How Impulse Digital created engaging digital campaigns for Chings Kurkure, driving brand awareness and consumer engagement across digital platforms.',
    url: `${SITE_URL}/case-studies/chings-kurkure/`,
    images: [{ url: `https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg` }],
    type: 'website',
    siteName: 'Impulse Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chings Kurkure Case Study | Impulse Digital',
    description: 'How Impulse Digital created engaging digital campaigns for Chings Kurkure, driving brand awareness and consumer engagement across digital platforms.',
    images: [`https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg`],
    site: '@impulsedigi',
  },
});

export default function ChingsKurkureCaseStudyPage() {
  const schema = buildCaseStudyPageGraph({
    path: '/case-studies/chings-kurkure/',
    name: "Chings Kurkure Case Study | Impulse Digital",
    description: "How Impulse Digital created engaging digital campaigns for Chings Kurkure, driving brand awareness and consumer engagement across digital platforms.",
    market: 'in',
  });

  return (
    <>
      <JsonLd data={schema} id="case-study-schema" />
      <ChingsKurkureCaseStudy />
    </>
  );
}
