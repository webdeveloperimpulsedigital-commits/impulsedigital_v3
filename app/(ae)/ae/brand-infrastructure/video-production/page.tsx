import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/siteUrl';
import VideoProduction from '@/components/pages/VideoProduction';
import { videoProductionData } from '@/data/ae/videoProductionData';
;
import { getFAQSchema } from "@/lib/schemaHelper";
import { withRegistryMetadata } from '@/seo/registries/pages';
export const metadata: Metadata = withRegistryMetadata('/ae/brand-infrastructure/video-production/', {
  title: 'Video Production Company in Dubai | Production Agency | Impulse Digital',
  description: 'Impulse Digital is a leading video production company in Dubai offering creative video production services in Dubai for brands, campaigns, and corporate storytelling with measurable impact.',
  keywords: 'video production company in Dubai, video production agency in Dubai, video production services, thane, navi Dubai, uae, impulse digital',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Video Production Company in Dubai | Production Agency | Impulse Digital',
    description: 'Impulse Digital is a leading video production company in Dubai offering creative video production services in Dubai for brands, campaigns, and corporate storytelling with measurable impact.',
    url: `${SITE_URL}/ae/brand-infrastructure/video-production/`,
    images: [{ url: `${SITE_URL}/ae/video-production.webp` }],
    type: 'website',
    siteName: 'Impulse Digital',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Video Production Company in Dubai | Production Agency | Impulse Digital',
    description: 'Impulse Digital is a leading video production company in Dubai offering creative video production services in Dubai for brands, campaigns, and corporate storytelling with measurable impact.',
    images: [`${SITE_URL}/ae/video-production.webp`],
    site: '@impulsedigi',
  },
});

export default function VideoProductionPage() {

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://www.theimpulsedigital.com/ae/brand-infrastructure/video-production/#service",
      "name": "Video Production Services",
      "url": "https://www.theimpulsedigital.com/ae/brand-infrastructure/video-production/",
      "description": "Impulse Digital provides video production services including brand films, corporate videos, product videos, explainer videos, testimonial videos, event videos, animation, motion graphics, and short-form video content.",
      "serviceType": [
        "Video Production",
        "Brand Films",
        "Corporate Videos",
        "Product Videos",
        "Explainer Videos",
        "Testimonial Videos",
        "Event Videos",
        "Animation",
        "Motion Graphics",
        "Short-Form Video Content"
      ],
      "areaServed": [
        "AE",
        "US"
      ],
      "provider": {
        "@type": "Organization",
        "name": "Impulse Digital",
        "url": "https://www.theimpulsedigital.com/ae/"
      }
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <VideoProduction data={videoProductionData} />
    </>
  );

}
