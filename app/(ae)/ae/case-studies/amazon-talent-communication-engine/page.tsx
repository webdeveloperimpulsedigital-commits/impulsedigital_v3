import JsonLd from '@/components/JsonLd';
import { buildCaseStudyPageGraph } from '@/lib/structuredData';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import AmazonTalentCommunicationCaseStudy from '@/components/pages/AmazonTalentCommunicationCaseStudy';
import { withRegistryMetadata } from '@/seo/registries/pages';
export const metadata: Metadata = withRegistryMetadata('/ae/case-studies/amazon-talent-communication-engine/', {
  title: 'Amazon Talent Communication Case Study | Employer Branding by Impulse Digital',
  description: 'See how Impulse Digital supported Amazon’s employer branding engine across Prime Day storytelling, employee advocacy, social media, job boards, and internal referral campaigns.',
  keywords: 'amazon talent communication engine, employer branding, employee advocacy, job board optimisation, social media management',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Amazon Talent Communication Case Study | Employer Branding by Impulse Digital',
    description: 'See how Impulse Digital supported Amazon’s employer branding engine across Prime Day storytelling, employee advocacy, social media, job boards, and internal referral campaigns.',
    url: `${SITE_URL}/ae/case-studies/amazon-talent-communication-engine/`,
    images: [{ url: `https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg` }],
    type: 'website',
    siteName: 'Impulse Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amazon Talent Communication Case Study | Employer Branding by Impulse Digital',
    description: 'See how Impulse Digital supported Amazon’s employer branding engine across Prime Day storytelling, employee advocacy, social media, job boards, and internal referral campaigns.',
    images: [`https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg`],
    site: '@impulsedigi',
  },
});

export default function AmazonTalentCommunicationPage() {
  const schema = buildCaseStudyPageGraph({
    path: '/ae/case-studies/amazon-talent-communication-engine/',
    name: "Amazon Talent Communication Case Study | Employer Branding by Impulse Digital",
    description: "See how Impulse Digital supported Amazon’s employer branding engine across Prime Day storytelling, employee advocacy, social media, job boards, and internal referral campaigns.",
    market: 'ae',
  });

  return (
    <>
      <JsonLd data={schema} id="case-study-schema" />
      <AmazonTalentCommunicationCaseStudy />
    </>
  );
}
