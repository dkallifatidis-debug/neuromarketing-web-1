'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface HeroProps {
  isMobile?: boolean;
}

const DATA_ITEMS = [
  { label: 'Neural Accuracy', value: '94.7%' },
  { label: 'Avg. Lift', value: '+34%' },
  { label: 'Signal Depth', value: '12ms' },
  { label: 'Clients', value: '48+' },
];

export default function Hero({ isMobile = false }: HeroProps) {
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const dataStripRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScrollToAbout = () => {
    const el = document.getElementById('section-about');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const els = [
      eyebrowRef.current,
      line1Ref.current,
      line2Ref.current,
      subRef.current,
      btnRef.current,
      dataStripRef.current,
      scrollRef.current,
    ];

    gsap.set(els, { opacity: 0, y: 32 });

    const tl = gsap.timeline({ delay: 0.2 });
    tl.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      .to(line1Ref.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.3')
      .to(line2Ref.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5')
      .to(subRef.current, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3')
      .to(btnRef.current, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.3')
      .to(dataStripRef.current, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.2')
      .to(scrollRef.current, { opacity: 1, y: 0, duration: 0.4, ease: 'power1.out' }, '-=0.1');

    return () => { tl.kill(); };
  }, []);

  return (
    <section
      id="section-hero"
      className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6"
      aria-label="Hero"
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 70% 65% at 50% 50%, rgba(13,13,13,0.75) 0%, rgba(13,13,13,0.35) 55%, transparent 100%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <p
        ref={eyebrowRef}
        className="mb-6"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--font-size-caption)',
          letterSpacing: '0.22em',
          color: 'var(--color-signal)',
          textTransform: 'uppercase',
          position: 'relative',
          zIndex: 1,
        }}
      >
        Neuromarketing Intelligence
      </p>

      <h1
        className="mb-8 max-w-[1000px]"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--font-size-display)',
          lineHeight: 'var(--line-height-display)',
          letterSpacing: '-0.03em',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <span
          ref={line1Ref}
          style={{
            display: 'block',
            color: 'var(--color-text-primary)',
          }}
        >
          We read minds.
        </span>
        <span
          ref={line2Ref}
          style={{
            display: 'block',
            color: 'var(--color-impulse)',
          }}
        >
          Then write them.
        </span>
      </h1>

      <p
        ref={subRef}
        className="mb-12 max-w-[480px]"
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(1rem, 1.6vw, 1.15rem)',
          lineHeight: '1.75',
          color: 'var(--color-text-muted)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        Precision marketing grounded in neuroscience. We intercept the decision at the signal level.
      </p>

      <button
        ref={btnRef}
        onClick={handleScrollToAbout}
        className="group inline-flex items-center gap-3 px-10 py-4 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent mb-20"
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '1rem',
          fontWeight: 500,
          color: 'var(--color-void)',
          backgroundColor: 'var(--color-impulse)',
          border: 'none',
          borderRadius: '12px',
          outlineColor: 'var(--color-signal)',
          position: 'relative',
          zIndex: 1,
        }}
        onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.88'; }}
        onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
        aria-label="Begin the tour — scroll to About section"
      >
        <span>Begin the tour</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-1"
        >
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className="sr-only">scroll to about section</span>
      </button>

      <div
        ref={dataStripRef}
        className="flex items-center gap-8 md:gap-16 flex-wrap justify-center"
        aria-hidden="true"
        style={{
          position: 'relative',
          zIndex: 1,
          borderTop: '1px solid rgba(100, 254, 215, 0.12)',
          paddingTop: '1.5rem',
          width: '100%',
          maxWidth: '700px',
        }}
      >
        {DATA_ITEMS.map((item) => (
          <div key={item.label} className="flex flex-col items-center gap-1">
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
                lineHeight: 1,
                letterSpacing: '-0.02em',
                color: 'var(--color-signal)',
              }}
            >
              {item.value}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--color-text-muted)',
                opacity: 0.6,
              }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <div
        ref={scrollRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
        style={{ zIndex: 1 }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6rem',
            letterSpacing: '0.18em',
            color: 'var(--color-text-muted)',
            textTransform: 'uppercase',
            opacity: 0.45,
          }}
        >
          scroll
        </span>
        <div
          style={{
            width: '1px',
            height: '44px',
            background: 'linear-gradient(to bottom, var(--color-signal), transparent)',
            opacity: 0.35,
          }}
        />
      </div>
    </section>
  );
}
