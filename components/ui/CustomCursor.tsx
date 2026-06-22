'use client';

import { useEffect, useRef } from 'react';

const TRAIL_LENGTH = 8;
const LERP_FACTOR = 0.12;

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<HTMLDivElement[]>([]);
  const mouse = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const trail = useRef<{ x: number; y: number }[]>(
    Array(TRAIL_LENGTH).fill({ x: -100, y: -100 })
  );
  const rafRef = useRef<number>(0);
  const isHovering = useRef(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [role="button"], input, textarea, select')) {
        isHovering.current = true;
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [role="button"], input, textarea, select')) {
        isHovering.current = false;
      }
    };

    const tick = () => {
      const dot = dotRef.current;
      const ringEl = ringRef.current;

      if (dot && ringEl) {
        dot.style.transform = `translate(${mouse.current.x - 3}px, ${mouse.current.y - 3}px)`;

        ring.current.x += (mouse.current.x - ring.current.x) * LERP_FACTOR;
        ring.current.y += (mouse.current.y - ring.current.y) * LERP_FACTOR;

        ringEl.style.transform = `translate(${ring.current.x - 16}px, ${ring.current.y - 16}px)`;

        if (isHovering.current) {
          dot.style.transform = `translate(${mouse.current.x - 6}px, ${mouse.current.y - 6}px) scale(2)`;
          ringEl.style.transform = `translate(${ring.current.x - 26}px, ${ring.current.y - 26}px) scale(1.6)`;
          ringEl.style.opacity = '0.8';
        } else {
          ringEl.style.opacity = '0.4';
        }
      }

      trail.current = [
        { x: mouse.current.x, y: mouse.current.y },
        ...trail.current.slice(0, TRAIL_LENGTH - 1),
      ];

      trailRefs.current.forEach((el, i) => {
        if (!el) return;
        const pos = trail.current[i];
        const opacity = ((TRAIL_LENGTH - i) / TRAIL_LENGTH) * 0.15;
        const size = 6 + i * 1.5;
        el.style.transform = `translate(${pos.x - size / 2}px, ${pos.y - size / 2}px)`;
        el.style.opacity = `${opacity}`;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: 'var(--color-signal)',
          zIndex: 9999,
          pointerEvents: 'none',
          willChange: 'transform',
          transition: 'transform 0.1s ease, width 0.2s, height 0.2s',
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          border: '1.5px solid var(--color-impulse)',
          zIndex: 9998,
          pointerEvents: 'none',
          willChange: 'transform',
          opacity: '0.4',
          transition: 'opacity 0.2s, transform 0.05s linear',
        }}
      />
      {Array.from({ length: TRAIL_LENGTH }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            if (el) trailRefs.current[i] = el;
          }}
          aria-hidden="true"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            borderRadius: '50%',
            backgroundColor: 'var(--color-signal)',
            zIndex: 9997,
            pointerEvents: 'none',
            willChange: 'transform',
          }}
        />
      ))}
    </>
  );
}
