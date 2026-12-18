import JsonLd from '@/components/JsonLd';
import { buildCaseStudyPageGraph } from '@/lib/structuredData';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import UppercaseCaseStudy from '@/components/pages/UppercaseCaseStudy';
import { withRegistryMetadata } from '@/seo/registries/pages';
export const metadata: Metadata = withRegistryMetadata('/ae/case-studies/uppercase/', {
  title: 'Uppercase Case Study | Impulse Digital',
  description: 'How Impulse Digital helped Uppercase build digital brand presence and drive growth through strategic digital marketing and content.',
  keywords: 'uppercase case study, digital marketing case study',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Uppercase Case Study | Impulse Digital',
    description: 'How Impulse Digital helped Uppercase build digital brand presence and drive growth through strategic digital marketing and content.',
    url: `${SITE_URL}/ae/case-studies/uppercase/`,
    images: [{ url: `https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg` }],
    type: 'website',
    siteName: 'Impulse Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Uppercase Case Study | Impulse Digital',
    description: 'How Impulse Digital helped Uppercase build digital brand presence and drive growth through strategic digital marketing and content.',
    images: [`https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg`],
    site: '@impulsedigi',
  },
});

export default function UppercaseCaseStudyPage() {
  const schema = buildCaseStudyPageGraph({
    path: '/ae/case-studies/uppercase/',
    name: "Uppercase Case Study | Impulse Digital",
    description: "How Impulse Digital helped Uppercase build digital brand presence and drive growth through strategic digital marketing and content.",
    market: 'ae',
  });

  return (
    <>
      <JsonLd data={schema} id="case-study-schema" />
      <UppercaseCaseStudy />
    </>
  );
}
