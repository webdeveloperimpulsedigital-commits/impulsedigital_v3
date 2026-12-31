// @ts-nocheck
'use client';

import React, { useEffect } from 'react';
import ServiceHero from '@/components/Service/ServiceHero';
import CaseStudies from '@/components/CaseStudies';
import Logos from '@/components/Logos';
import BrandFilm from '@/components/BrandFilm';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import { thaneLocationFaqs } from "@/lib/data/seoLocations/thaneLocationFaqs";

const ThaneLocation: React.FC = () => {
  useEffect(() => {
    document.body.classList.add('service-page');

    // Re-initialize GSAP DOM animations specifically for the page
    if (typeof window !== 'undefined' && (window as any).initHomeDOMAnimations) {
      setTimeout(() => {
        (window as any).initHomeDOMAnimations();
      }, 100); // Slight delay to ensure DOM is fully painted
    }

    return () => {
      document.body.classList.remove('service-page');
      const { ScrollTrigger } = window as any;
      if (ScrollTrigger) {
        ScrollTrigger.getAll().forEach((t: any) => {
          if (t.trigger && (t.trigger.closest('.scrub-item') || t.trigger.closest('.logos') || t.trigger.closest('#connect') || t.trigger.closest('#cases-pin'))) {
            t.kill();
          }
        });
      }
    };
  }, []);

  const headline = `Digital Marketing Agency in Thane`;
  const description = `Headquartered in Wagle Industrial Estate, Thane West, Impulse Digital is a full - service digital marketing agency in Thane built for measurable pipeline.Backed by 34 + years of senior leadership, we have delivered 20x verified leads for <a href="/case-studies/electromech/" target="_blank" rel="noopener noreferrer">ElectroMech</a>, 12, 548 + customer journeys for <a href="/case-studies/hul/" target="_blank" rel="noopener noreferrer">HUL</a>, and 5.49M plays for <a href="/case-studies/uppercase/" target="_blank" rel="noopener noreferrer">Uppercase</a> through Growth Intelligence, AI Marketing Systems, SEO, social media, paid media, and web development.
< br > Choose Impulse Digital - your trusted digital marketing company in Thane.`;

  return (
    <main id="main-content">


      <ServiceHero
        headlineParts={[headline]}
        headlineAccent="Thane"
        description={description}
        buttons={[
          { text: "Connect Now", link: "/contact-us/", cursor: "GO" }
        ]}
      />

      <CaseStudies />
      <Logos title={`Trusted by Teams in Thane & Beyond`} />
      <BrandFilm />
      <Services />
      <Testimonials />
      <FAQ data={thaneLocationFaqs} />
      <Contact />
    </main>
  );
};

export default ThaneLocation;
