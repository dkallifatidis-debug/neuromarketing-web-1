'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  isMobile?: boolean;
}

export default function About({ isMobile = false }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const chainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });

      tl.fromTo(eyebrowRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' })
        .fromTo(headlineRef.current, { opacity: 0, y: 40, clipPath: 'inset(0 0 100% 0)' }, { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'power3.out' }, '-=0.2')
        .fromTo(bodyRef.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.4')
        .fromTo(chainRef.current, { opacity: 0, scaleX: 0, transformOrigin: 'left' }, { opacity: 1, scaleX: 1, duration: 0.8, ease: 'power2.out' }, '-=0.2');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-about"
      className="relative z-10 flex flex-col justify-center min-h-screen px-8 md:px-16 lg:px-24 py-24"
      aria-label="About"
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(13,13,13,0.85) 0%, rgba(13,13,13,0.55) 50%, rgba(13,13,13,0.72) 100%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <p
        ref={eyebrowRef}
        className="mb-10"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 'var(--font-size-caption)',
          letterSpacing: '0.12em',
          color: 'var(--color-signal)',
          textTransform: 'uppercase',
          position: 'relative',
          zIndex: 1,
        }}
      >
        02 — Origin
      </p>

      <div className="flex flex-col lg:flex-row lg:gap-24 gap-10" style={{ position: 'relative', zIndex: 1 }}>
        <div className="lg:w-1/2">
          <h2
            ref={headlineRef}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 5.5vw, 5rem)',
              lineHeight: '1.0',
              letterSpacing: '-0.02em',
              color: 'var(--color-text-primary)',
            }}
          >
            The brain is not
            <br />
            <span style={{ color: 'var(--color-signal)' }}>a black box.</span>
          </h2>
        </div>

        <div
          ref={bodyRef}
          className="lg:w-1/2 flex flex-col justify-center space-y-6"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(1rem, 1.4vw, 1.1rem)',
            lineHeight: '1.75',
            color: 'var(--color-text-muted)',
          }}
        >
          <p>
            Every decision your audience makes runs through predictive coding loops — the brain
            constantly generating expectations and updating them against sensory input. We intercept
            that process at the signal level.
          </p>
          <p>
            Through attention mapping and biometric analysis, we trace the exact pathways from
            stimulus to decision. Not what consumers say they think — what their neurons actually do.
          </p>
          <p>
            Decision architecture is the discipline of designing those pathways intentionally.
            We&apos;ve built a methodology that makes it repeatable, measurable, and scalable.
          </p>
        </div>
      </div>

      <div
        ref={chainRef}
        className="mt-20 flex items-center gap-0 w-full overflow-hidden"
        aria-hidden="true"
        style={{ position: 'relative', zIndex: 1 }}
      >
        {['attention', 'signal', 'decision', 'impact'].map((word, i, arr) => (
          <div key={word} className="flex items-center flex-1 min-w-0">
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              flexShrink: 0,
              backgroundColor: i === 0 ? 'var(--color-signal)' : 'var(--color-teal-deep)',
              border: '1.5px solid',
              borderColor: i === 0 ? 'var(--color-signal)' : 'var(--color-teal-deep)',
            }} />
            <span
              className="mx-3 truncate"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--font-size-caption)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: i === 0 ? 'var(--color-signal)' : 'var(--color-teal-deep)',
                flexShrink: 0,
              }}
            >
              {word}
            </span>
            {i < arr.length - 1 && (
              <div style={{
                flex: 1,
                height: '1px',
                background: 'linear-gradient(to right, var(--color-teal-deep), transparent)',
                opacity: 0.3,
              }} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
