import JsonLd from '@/components/JsonLd';
import { buildCaseStudyPageGraph } from '@/lib/structuredData';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import LGHingCaseStudy from '@/components/pages/LGHingCaseStudy';
import { withRegistryMetadata } from '@/seo/registries/pages';
export const metadata: Metadata = withRegistryMetadata('/ae/case-studies/lg-hing/', {
  title: 'LG Hing Case Study | Impulse Digital',
  description: 'How Impulse Digital created impactful digital marketing solutions for LG Hing, building brand awareness and driving consumer engagement.',
  keywords: 'lg hing case study, fmcg digital marketing case study',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'LG Hing Case Study | Impulse Digital',
    description: 'How Impulse Digital created impactful digital marketing solutions for LG Hing, building brand awareness and driving consumer engagement.',
    url: `${SITE_URL}/ae/case-studies/lg-hing/`,
    images: [{ url: `https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg` }],
    type: 'website',
    siteName: 'Impulse Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LG Hing Case Study | Impulse Digital',
    description: 'How Impulse Digital created impactful digital marketing solutions for LG Hing, building brand awareness and driving consumer engagement.',
    images: [`https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg`],
    site: '@impulsedigi',
  },
});

export default function LGHingCaseStudyPage() {
  const schema = buildCaseStudyPageGraph({
    path: '/ae/case-studies/lg-hing/',
    name: "LG Hing Case Study | Impulse Digital",
    description: "How Impulse Digital created impactful digital marketing solutions for LG Hing, building brand awareness and driving consumer engagement.",
    market: 'ae',
  });

  return (
    <>
      <JsonLd data={schema} id="case-study-schema" />
      <LGHingCaseStudy />
    </>
  );
}
