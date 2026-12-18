import React from 'react';
import type { Metadata } from 'next';
import TermsAndConditions from '@/components/pages/TermsAndConditions';
import { getFAQSchema } from "@/lib/schemaHelper";
import { withRegistryMetadata } from '@/seo/registries/pages';
export const metadata: Metadata = withRegistryMetadata('/ae/terms-and-conditions/', {
  title: 'Terms & Conditions | Impulse Digital',
  description: 'Terms and Conditions for Impulse Digital',
});

export default function TermsAndConditionsPage() {
    const schemas: any[] = [];

  return <TermsAndConditions />;
}
