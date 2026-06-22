'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { TRANSITION_COPY } from '@/lib/transitionCopy';

interface TransitionCopyProps {
  scrollOffset: number;
}

export default function TransitionCopy({ scrollOffset }: TransitionCopyProps) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const lastTriggeredAt = useRef<number>(-1);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const THRESHOLD = 0.04;

  useEffect(() => {
    for (const entry of TRANSITION_COPY) {
      if (
        Math.abs(scrollOffset - entry.at) < THRESHOLD &&
        lastTriggeredAt.current !== entry.at
      ) {
        lastTriggeredAt.current = entry.at;

        if (!textRef.current || !cursorRef.current) break;

        if (tlRef.current) {
          tlRef.current.kill();
        }

        if (textRef.current) {
          textRef.current.textContent = entry.text;
        }

        tlRef.current = gsap.timeline();
        tlRef.current
          .set(textRef.current.parentElement, { opacity: 0, y: 8 })
          .to(textRef.current.parentElement, {
            opacity: 1,
            y: 0,
            duration: 0.3,
            ease: 'power2.out',
          })
          .to(
            textRef.current.parentElement,
            {
              opacity: 0,
              y: -8,
              duration: 0.4,
              ease: 'power2.in',
            },
            '+=0.8'
          );

        break;
      }
    }
  }, [scrollOffset]);

  useEffect(() => {
    if (!cursorRef.current) return;
    const tl = gsap.timeline({ repeat: -1, yoyo: true });
    tl.to(cursorRef.current, { opacity: 0, duration: 0.5, ease: 'none' });
    return () => { tl.kill(); };
  }, []);

  return (
    <div
      className="fixed inset-x-0 top-1/2 -translate-y-1/2 flex justify-center pointer-events-none"
      style={{ zIndex: 20 }}
      aria-live="polite"
      aria-atomic="true"
    >
      <div style={{ opacity: 0 }}>
        <span
          ref={cursorRef}
          aria-hidden="true"
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
            letterSpacing: '0.12em',
            color: 'var(--color-text-muted)',
            marginRight: '0.5em',
          }}
        >
          ▮
        </span>
        <p
          ref={textRef}
          style={{
            display: 'inline',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
            letterSpacing: '0.12em',
            color: 'var(--color-text-muted)',
          }}
        />
      </div>
    </div>
  );
}
