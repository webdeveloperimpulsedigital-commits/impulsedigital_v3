import React from 'react';
import type { Metadata } from 'next';
import PrivacyPolicy from '@/components/pages/PrivacyPolicy';
import { getFAQSchema } from "@/lib/schemaHelper";
import { withRegistryMetadata } from '@/seo/registries/pages';
export const metadata: Metadata = withRegistryMetadata('/ae/privacy-policy/', {
  title: 'Privacy Policy | Impulse Digital',
  description: 'Privacy Policy for Impulse Digital',
});

export default function PrivacyPolicyPage() {
    const schemas: any[] = [];

  return <PrivacyPolicy />;
}
