import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import AboutUs from '@/components/pages/AboutUs';
import JsonLd from '@/components/JsonLd';
import { aboutData } from '@/data/ae/aboutData';
import { buildAboutGraph } from '@/lib/structuredData';
import { withRegistryMetadata } from '@/seo/registries/pages';

export const metadata: Metadata = withRegistryMetadata('/ae/about-us/', {
  title: 'About Impulse Digital - Creative Digital Marketing Agency',
  description: 'Get to know Impulse Digital, a trusted digital marketing agency delivering SEO, paid media, branding, agentic ai, and website solutions that drive measurable business growth.',
  keywords: 'digital marketing agency, impulse digital',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'About Impulse Digital - Creative Digital Marketing Agency',
    description: 'Get to know Impulse Digital, a trusted digital marketing agency delivering SEO, paid media, branding, agentic ai, and website solutions that drive measurable business growth.',
    url: `${SITE_URL}/ae/about-us/`,
    images: [{ url: `https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg` }],
    type: 'website',
    siteName: 'Impulse Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Impulse Digital - Creative Digital Marketing Agency',
    description: 'Get to know Impulse Digital, a trusted digital marketing agency delivering SEO, paid media, branding, agentic ai, and website solutions that drive measurable business growth.',
    images: [`https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg`],
    site: '@impulsedigi',
  },
});

export default function AboutUsPage() {
  return (
    <>
      <JsonLd data={buildAboutGraph('ae')} id="about-entity-graph" />
      <AboutUs data={aboutData} />
    </>
  );
}
