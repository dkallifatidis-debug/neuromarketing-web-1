'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const insights = [
  {
    vertical: 'Consumer Packaged Goods',
    headline: 'Attention dwell on hero imagery predicted purchase intent with 87% accuracy.',
    stat: '+34%',
    statLabel: 'conversion lift',
  },
  {
    vertical: 'Financial Services',
    headline: 'Resequencing CTA placement reduced cognitive load by 40% in decision flow.',
    stat: '−40%',
    statLabel: 'drop-off rate',
  },
  {
    vertical: 'Digital Media',
    headline: 'Emotional arc engineering increased content completion across all formats.',
    stat: '2.8×',
    statLabel: 'completion rate',
  },
];

interface InsightsProps {
  isMobile?: boolean;
}

export default function Insights({ isMobile = false }: InsightsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
      });
      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current.children,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out', stagger: 0.12,
            scrollTrigger: { trigger: statsRef.current, start: 'top 80%', once: true },
            delay: 0.25,
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-insights"
      className="relative z-10 flex flex-col justify-center min-h-screen px-8 md:px-16 lg:px-24 py-24"
      aria-label="Insights"
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(13,13,13,0.8) 0%, rgba(13,13,13,0.55) 40%, rgba(13,13,13,0.8) 100%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div ref={headerRef} className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-20 gap-6" style={{ position: 'relative', zIndex: 1 }}>
        <div>
          <p
            className="mb-4"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--font-size-caption)',
              letterSpacing: '0.12em',
              color: 'var(--color-signal)',
              textTransform: 'uppercase',
            }}
          >
            04 — Evidence
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--font-size-display)',
              lineHeight: '1.0',
              letterSpacing: '-0.02em',
              color: 'var(--color-text-primary)',
            }}
          >
            Signals from the field.
          </h2>
        </div>
        <p
          className="lg:max-w-[340px]"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            lineHeight: '1.7',
            color: 'var(--color-text-muted)',
          }}
        >
          Real results from real campaigns. Every number verified against control groups.
        </p>
      </div>

      <div ref={statsRef} className="grid grid-cols-1 md:grid-cols-3 gap-0" style={{ position: 'relative', zIndex: 1 }}>
        {insights.map((insight, i) => (
          <article
            key={insight.vertical}
            style={{
              borderLeft: i === 0 ? 'none' : '1px solid rgba(100, 254, 215, 0.1)',
              paddingLeft: i === 0 ? 0 : '2rem',
              paddingRight: i === insights.length - 1 ? 0 : '2rem',
              paddingTop: '2rem',
              paddingBottom: '2rem',
            }}
          >
            <p
              className="mb-5"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--font-size-caption)',
                letterSpacing: '0.1em',
                color: 'var(--color-signal)',
                textTransform: 'uppercase',
                opacity: 0.65,
              }}
            >
              {insight.vertical}
            </p>

            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                lineHeight: '0.9',
                letterSpacing: '-0.03em',
                color: 'var(--color-signal)',
                marginBottom: '1.25rem',
              }}
              aria-label={`${insight.stat} ${insight.statLabel}`}
            >
              {insight.stat}
            </div>

            <p
              className="mb-4"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--font-size-caption)',
                letterSpacing: '0.06em',
                color: 'var(--color-text-muted)',
                textTransform: 'uppercase',
              }}
            >
              {insight.statLabel}
            </p>

            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(0.9rem, 1.2vw, 1.05rem)',
                lineHeight: '1.7',
                color: 'var(--color-text-muted)',
                opacity: 0.8,
              }}
            >
              {insight.headline}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
