'use client';

import React, { useEffect, useRef } from 'react';
import Link from '@/components/RegionLink';
import { useGsapSafeEffect } from '@/hooks/useGsapSafeEffect';

export interface ServiceCaseStudyItem {
  client: string;
  category: string;
  outcome: string;
  secondaryOutcome?: string;
  description: string;
  imgSrc: string;
  imgAlt: string;
  imgWidth: number;
  imgHeight: number;
  link: string;
}

export interface ServiceCaseStudiesData {
  kicker?: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  items: ServiceCaseStudyItem[];
}

const ServiceCaseStudies: React.FC<{ data: ServiceCaseStudiesData }> = ({ data }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = Array.from(section.querySelectorAll<HTMLElement>('.svc-cs-card'));
    const cleanups: (() => void)[] = [];

    cards.forEach((card) => {
      const handleMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      };
      card.addEventListener('mousemove', handleMove);
      cleanups.push(() => card.removeEventListener('mousemove', handleMove));
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [data.items.length]);

  useGsapSafeEffect((gsap, ScrollTrigger) => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = section.querySelectorAll('.svc-cs-card');
    if (!cards.length) return;

    const trigger = ScrollTrigger.create({
      trigger: section.querySelector('.svc-cs-grid') || section,
      start: 'top 78%',
      once: true,
      onEnter: () => {
        gsap.from(cards, {
          y: 28,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      },
    });

    return () => {
      trigger?.kill();
    };
  }, [data.items.length]);

  if (!data?.items?.length) return null;

  const plainTitleLength = data.title.replace(/<[^>]*>/g, '').trim().length;
  const isLongTitle = plainTitleLength > 40;

  return (
    <section
      ref={sectionRef}
      className="svc-case-studies"
      id="seo-case-studies"
      aria-labelledby="svc-cs-heading"
    >
      <div className="container">
        <div className="svc-cs-header">
          <h2
            id="svc-cs-heading"
            className={`svc-h2 split-text svc-cs-title${isLongTitle ? ' svc-cs-title--compact' : ''}`}
            dangerouslySetInnerHTML={{ __html: data.title }}
          />
        </div>

        <div className="svc-cs-grid">
          {data.items.map((item) => (
            <Link
              key={item.link}
              href={item.link}
              className="svc-cs-card"
              data-cursor="VIEW"
            >
              <div className="svc-cs-media">
                <img
                  src={item.imgSrc}
                  alt={item.imgAlt}
                  width={item.imgWidth}
                  height={item.imgHeight}
                  loading="lazy"
                  decoding="async"
                  className="svc-cs-img"
                />
                <div className="svc-cs-media-overlay" aria-hidden="true" />
                <span className="svc-cs-category">{item.category}</span>
              </div>

              <div className="svc-cs-body">
                <div className="svc-cs-outcomes">
                  <span className="svc-cs-metric">{item.outcome}</span>
                  {item.secondaryOutcome && (
                    <span className="svc-cs-metric-sub">{item.secondaryOutcome}</span>
                  )}
                </div>

                <h3 className="svc-cs-client">{item.client}</h3>
                <p className="svc-cs-desc">{item.description}</p>

                <div className="svc-cs-footer">
                  <span className="svc-cs-read-more">
                    <span>Read Case Study</span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {data.ctaHref && data.ctaLabel && (
          <div className="svc-cs-cta-wrap">
            <Link href={data.ctaHref} className="svc-cs-all-link" data-cursor="EXPLORE">
              <span>{data.ctaLabel}</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServiceCaseStudies;
