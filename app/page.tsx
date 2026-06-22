'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Insights from '@/components/sections/Insights';
import Contact from '@/components/sections/Contact';
import NavDots from '@/components/ui/NavDots';
import TransitionCopy from '@/components/ui/TransitionCopy';
import Loader from '@/components/ui/Loader';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { scrollStore } from '@/lib/scrollStore';

const Scene = dynamic(() => import('@/components/canvas/Scene'), {
  ssr: false,
});

const CustomCursor = dynamic(() => import('@/components/ui/CustomCursor'), {
  ssr: false,
});

const SECTION_COUNT = 5;

export default function HomePage() {
  const [loaded, setLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [scrollOffset, setScrollOffset] = useState(0);
  const isMobile = useIsMobile();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const offset = docHeight > 0 ? scrollY / docHeight : 0;
      scrollStore.offset = offset;
      setScrollOffset(offset);
      const sectionF = offset * (SECTION_COUNT - 1);
      setActiveSection(Math.round(sectionF));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {!isMobile && !prefersReduced && <CustomCursor />}

      <Scene isMobile={isMobile} />

      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          background: `
            radial-gradient(ellipse 80% 60% at 50% 50%, transparent 0%, rgba(13,13,13,0.55) 60%, rgba(13,13,13,0.88) 100%),
            linear-gradient(to bottom, rgba(13,13,13,0.6) 0%, transparent 15%, transparent 85%, rgba(13,13,13,0.7) 100%)
          `,
        }}
      />

      <NavDots activeSection={activeSection} />

      {!prefersReduced && (
        <TransitionCopy scrollOffset={scrollOffset} />
      )}

      {!loaded && (
        <Loader onComplete={() => setLoaded(true)} />
      )}

      <nav
        className="fixed top-6 left-8 z-30"
        aria-label="Site navigation"
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="focus:outline-none focus-visible:ring-1 transition-opacity duration-200 hover:opacity-70"
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            fontSize: '1rem',
            color: 'var(--color-text-primary)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            outlineColor: 'var(--color-signal)',
          }}
          aria-label="Return to top"
        >
          NMK
        </button>
      </nav>

      <main id="main-content">
        <Hero isMobile={isMobile} />
        <About isMobile={isMobile} />
        <Services isMobile={isMobile} />
        <Insights isMobile={isMobile} />
        <Contact isMobile={isMobile} />
      </main>
    </>
  );
}
