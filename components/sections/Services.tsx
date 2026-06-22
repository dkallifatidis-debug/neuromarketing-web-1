'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassCard from '@/components/ui/GlassCard';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="3" fill="#64FED7" />
        <circle cx="24" cy="24" r="10" stroke="#64FED7" strokeWidth="1" opacity="0.45" />
        <circle cx="24" cy="24" r="19" stroke="#64FED7" strokeWidth="0.5" opacity="0.2" />
        <line x1="24" y1="5" x2="24" y2="12" stroke="#64FED7" strokeWidth="1.5" />
        <line x1="24" y1="36" x2="24" y2="43" stroke="#64FED7" strokeWidth="1.5" />
        <line x1="5" y1="24" x2="12" y2="24" stroke="#64FED7" strokeWidth="1.5" />
        <line x1="36" y1="24" x2="43" y2="24" stroke="#64FED7" strokeWidth="1.5" />
      </svg>
    ),
    number: '01',
    title: 'Attention Mapping',
    description: 'Eye tracking and EEG heatmaps that reveal exactly where attention flows — and where it drops. We make every pixel earn its place.',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M6 30 Q12 12 24 24 Q36 36 42 18" stroke="#64FED7" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="6" cy="30" r="3" fill="#DE369D" />
        <circle cx="42" cy="18" r="3" fill="#64FED7" />
        <circle cx="24" cy="24" r="2" fill="#64FED7" opacity="0.6" />
      </svg>
    ),
    number: '02',
    title: 'Emotional Response',
    description: 'Biometric signal analysis — heart rate, skin conductance, facial action — decoded into emotional arcs that predict purchase behaviour.',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="8" y="30" width="7" height="10" fill="#64FED7" opacity="0.9" rx="1" />
        <rect x="20" y="20" width="7" height="20" fill="#64FED7" opacity="0.65" rx="1" />
        <rect x="32" y="10" width="7" height="30" fill="#64FED7" opacity="0.4" rx="1" />
        <polyline points="11.5,30 23.5,20 35.5,10" stroke="#DE369D" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
      </svg>
    ),
    number: '03',
    title: 'Decision Architecture',
    description: 'Messaging and CTA optimisation built from behavioural economics and real neural response data. Design the pathway to yes.',
  },
];

interface ServicesProps {
  isMobile?: boolean;
}

export default function Services({ isMobile = false }: ServicesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.7, ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
        }
      );
      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { opacity: 0, y: 50 },
          {
            opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.15,
            scrollTrigger: { trigger: cardsRef.current, start: 'top 80%', once: true },
            delay: 0.2,
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-services"
      className="relative z-10 flex flex-col justify-center min-h-screen px-8 md:px-16 lg:px-24 py-24"
      aria-label="Services"
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, rgba(13,13,13,0.82) 0%, rgba(13,13,13,0.5) 50%, rgba(13,13,13,0.78) 100%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div ref={headerRef} className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6" style={{ position: 'relative', zIndex: 1 }}>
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
            03 — Method
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5.5vw, 5rem)',
              lineHeight: '1.0',
              letterSpacing: '-0.02em',
              color: 'var(--color-text-primary)',
            }}
          >
            What we measure.
          </h2>
        </div>
        <p
          className="lg:max-w-[360px]"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            lineHeight: '1.7',
            color: 'var(--color-text-muted)',
          }}
        >
          Three disciplines. One unified methodology. Grounded entirely in how the brain actually works.
        </p>
      </div>

      <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6" style={{ position: 'relative', zIndex: 1 }}>
        {services.map((service) => (
          <div
            key={service.title}
            onMouseEnter={(e) => {
              const card = e.currentTarget.querySelector<HTMLDivElement>('[data-glass]');
              if (card) {
                card.style.borderColor = 'rgba(100, 254, 215, 0.32)';
                card.style.boxShadow = '0 16px 56px rgba(0,0,0,0.6), inset 0 1px 0 rgba(100, 254, 215, 0.12)';
                card.style.transform = 'translateY(-4px)';
              }
            }}
            onMouseLeave={(e) => {
              const card = e.currentTarget.querySelector<HTMLDivElement>('[data-glass]');
              if (card) {
                card.style.borderColor = 'rgba(100, 254, 215, 0.14)';
                card.style.boxShadow = '0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(100, 254, 215, 0.06)';
                card.style.transform = 'translateY(0)';
              }
            }}
          >
            <GlassCard
              isMobile={isMobile}
              data-glass=""
              className="h-full flex flex-col"
              style={{ transition: 'border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease' }}
            >
              <div className="mb-8">{service.icon}</div>
              <div
                className="mb-3"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--font-size-caption)',
                  letterSpacing: '0.1em',
                  color: 'var(--color-signal)',
                  opacity: 0.6,
                }}
              >
                {service.number}
              </div>
              <h3
                className="mb-4"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.5rem',
                  lineHeight: '1.15',
                  color: 'var(--color-text-primary)',
                }}
              >
                {service.title}
              </h3>
              <p
                className="mt-auto"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--font-size-body)',
                  lineHeight: '1.75',
                  color: 'var(--color-text-muted)',
                }}
              >
                {service.description}
              </p>
            </GlassCard>
          </div>
        ))}
      </div>
    </section>
  );
}
