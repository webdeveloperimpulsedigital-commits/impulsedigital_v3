import type { Metadata } from 'next';
import Home from '@/components/pages/Home';
import ChatbotWrapper from '@/components/Chatbot/ChatbotWrapper';
import { getFAQSchema } from "@/lib/schemaHelper";
import { withRegistryMetadata } from '@/seo/registries/pages';
export const metadata: Metadata = withRegistryMetadata('/ae/test-chatbot/', {
  title: 'Chatbot Testing Page | Impulse Digital',
  description: 'Impulse Digital Chatbot testing environment.',
  robots: { index: false, follow: false }, // Prevent search engine indexing for test page
});

export default function TestChatbotPage() {
    const schemas: any[] = [];

  return (
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />
          <Home />
          <ChatbotWrapper />
        </>
      );
}
