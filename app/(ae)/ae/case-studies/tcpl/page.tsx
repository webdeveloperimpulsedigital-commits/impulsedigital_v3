import JsonLd from '@/components/JsonLd';
import { buildCaseStudyPageGraph } from '@/lib/structuredData';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import TcplCaseStudy from '@/components/pages/TcplCaseStudy';
import { withRegistryMetadata } from '@/seo/registries/pages';
export const metadata: Metadata = withRegistryMetadata('/ae/case-studies/tcpl/', {
  title: 'TCPL Case Study | Impulse Digital',
  description: 'How Impulse Digital helped TCPL execute effective digital marketing campaigns that drove brand awareness and consumer engagement.',
  keywords: 'tcpl case study, fmcg digital marketing',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'TCPL Case Study | Impulse Digital',
    description: 'How Impulse Digital helped TCPL execute effective digital marketing campaigns that drove brand awareness and consumer engagement.',
    url: `${SITE_URL}/ae/case-studies/tcpl/`,
    images: [{ url: `https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg` }],
    type: 'website',
    siteName: 'Impulse Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TCPL Case Study | Impulse Digital',
    description: 'How Impulse Digital helped TCPL execute effective digital marketing campaigns that drove brand awareness and consumer engagement.',
    images: [`https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg`],
    site: '@impulsedigi',
  },
});

export default function TcplCaseStudyPage() {
  const schema = buildCaseStudyPageGraph({
    path: '/ae/case-studies/tcpl/',
    name: "TCPL Case Study | Impulse Digital",
    description: "How Impulse Digital helped TCPL execute effective digital marketing campaigns that drove brand awareness and consumer engagement.",
    market: 'ae',
  });

  return (
    <>
      <JsonLd data={schema} id="case-study-schema" />
      <TcplCaseStudy />
    </>
  );
}
