import JsonLd from '@/components/JsonLd';
import { buildCaseStudyPageGraph } from '@/lib/structuredData';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import QureAICaseStudy from '@/components/pages/QureAICaseStudy';
import { withRegistryMetadata } from '@/seo/registries/pages';
export const metadata: Metadata = withRegistryMetadata('/ae/case-studies/qure-ai/', {
  title: 'Qure.ai Case Study | Impulse Digital',
  description: 'How Impulse Digital helped Qure.ai expand their digital presence and reach healthcare decision-makers through targeted digital marketing.',
  keywords: 'qure ai case study, healthcare digital marketing case study',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Qure.ai Case Study | Impulse Digital',
    description: 'How Impulse Digital helped Qure.ai expand their digital presence and reach healthcare decision-makers through targeted digital marketing.',
    url: `${SITE_URL}/ae/case-studies/qure-ai/`,
    images: [{ url: `https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg` }],
    type: 'website',
    siteName: 'Impulse Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Qure.ai Case Study | Impulse Digital',
    description: 'How Impulse Digital helped Qure.ai expand their digital presence and reach healthcare decision-makers through targeted digital marketing.',
    images: [`https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg`],
    site: '@impulsedigi',
  },
});

export default function QureAICaseStudyPage() {
  const schema = buildCaseStudyPageGraph({
    path: '/ae/case-studies/qure-ai/',
    name: "Qure.ai Case Study | Impulse Digital",
    description: "How Impulse Digital helped Qure.ai expand their digital presence and reach healthcare decision-makers through targeted digital marketing.",
    market: 'ae',
  });

  return (
    <>
      <JsonLd data={schema} id="case-study-schema" />
      <QureAICaseStudy />
    </>
  );
}
