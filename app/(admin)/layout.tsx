import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import RootDocument from '@/components/RootDocument';
import '../globals.css';
import '../styles/resources.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin | Impulse Digital',
  robots: { index: false, follow: false, nocache: true },
  alternates: {},
  metadataBase: new URL(SITE_URL),
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RootDocument region="in" disableAnalytics>
      {children}
    </RootDocument>
  );
}
