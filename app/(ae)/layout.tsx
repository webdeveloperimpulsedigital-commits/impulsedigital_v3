import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import RootDocument from '@/components/RootDocument';
import '../globals.css';
import '../styles/resources.css';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: {
    default: 'Best Digital Marketing Agency in UAE | Impulse Digital',
    template: '%s',
  },
  description:
    'Impulse Digital is a top digital marketing agency in UAE that helps businesses expand their reach in the digital space with strategy, performance marketing, SEO, social media, content, and creative solutions.',
  keywords: ['digital marketing agency in uae', 'digital marketing company', 'impulse digital'],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    siteName: 'Impulse Digital',
    title: 'Best Digital Marketing Agency in UAE | Impulse Digital',
    description:
      'Impulse Digital is a top digital marketing agency in UAE helping brands with SEO, social media, performance marketing, content, website development, branding, Agentic AI, and AI video production.',
    url: `${SITE_URL}/ae`,
    images: [{ url: 'https://www.theimpulsedigital.com/ImpulseDigital_Logo.svg' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@impulsedigi',
  },
  verification: {
    google: 'L2DP6cEE1zUFFR1Sf-AMVqeFURObeTfpBRPnTOGZ6xw',
  },
  metadataBase: new URL(SITE_URL),
};

export default function UaeRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootDocument region="ae">{children}</RootDocument>;
}
