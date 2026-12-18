import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import RootDocument from '@/components/RootDocument';
import NotFound from '@/components/pages/NotFound';
import './globals.css';
import './styles/resources.css';

export const metadata: Metadata = {
  title: 'Page Not Found | Impulse Digital',
  robots: { index: false, follow: false, nocache: true },
  alternates: {},
  metadataBase: new URL(SITE_URL),
};

export default function GlobalNotFound() {
  return (
    <RootDocument region="in" disableAnalytics>
      <NotFound />
    </RootDocument>
  );
}
