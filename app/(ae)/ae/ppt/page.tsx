import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import PPTGalleryClient from './PPTGalleryClient';
import { withRegistryMetadata } from '@/seo/registries/pages';

export const metadata: Metadata = withRegistryMetadata('/ae/ppt/', {
  title: 'Digital Marketing PPT | Impulse Digital Presentations',
  description: 'Browse free digital marketing PPT and PowerPoint presentations by Impulse Digital. Download strategy decks on social media, content, SEO, Google Ads, and more.',
  keywords: ['digital marketing ppt', 'digital marketing powerpoint presentation', 'Dubai', 'uae', 'Impulse digital'],
  alternates: { canonical: `${SITE_URL}/ae/ppt/` },
  openGraph: {
    title: 'Digital Marketing PPT | Impulse Digital Presentations',
    description: 'Browse free digital marketing PPT and PowerPoint presentations by Impulse Digital. Download strategy decks on social media, content, SEO, Google Ads, and more.',
    url: `${SITE_URL}/ae/ppt/`,
    siteName: 'Impulse Digital',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Marketing PPT | Impulse Digital Presentations',
    description: 'Browse free digital marketing PPT and PowerPoint presentations by Impulse Digital. Download strategy decks on social media, content, SEO, Google Ads, and more.',
    site: '@impulsedigi',
  }
});

export default function Page() {
  return <PPTGalleryClient />;
}
