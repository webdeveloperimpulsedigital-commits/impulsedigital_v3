import { buildSeoLandingData } from '@/data/buildSeoLandingData';
import { buildSeoCaseStudiesData } from '@/data/seoCaseStudiesData';

export const searchEngineOptimisationData = {
  ...buildSeoLandingData({
    market: 'India',
    place: 'India',
    scope: 'national',
  }),
  caseStudies: buildSeoCaseStudiesData('Proven Outcomes From Our SEO Service'),
};
