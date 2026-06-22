'use client';

import { useState } from 'react';

const SECTIONS = [
  { id: 'section-hero', label: '01 — Signal' },
  { id: 'section-about', label: '02 — Origin' },
  { id: 'section-services', label: '03 — Method' },
  { id: 'section-insights', label: '04 — Evidence' },
  { id: 'section-contact', label: '05 — Connect' },
];

interface NavDotsProps {
  activeSection: number;
}

export default function NavDots({ activeSection }: NavDotsProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-5"
      style={{ zIndex: 30 }}
      aria-label="Section navigation"
    >
      {SECTIONS.map((section, i) => {
        const isActive = activeSection === i;
        const isHovered = hoveredIndex === i;

        return (
          <div key={section.id} className="relative flex items-center justify-end">
            {isHovered && (
              <span
                className="absolute right-8 whitespace-nowrap pr-2"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--font-size-caption)',
                  letterSpacing: '0.06em',
                  color: 'var(--color-text-muted)',
                }}
                aria-hidden="true"
              >
                {section.label}
              </span>
            )}
            <button
              onClick={() => scrollToSection(section.id)}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative flex items-center justify-center cursor-pointer transition-all duration-250 focus:outline-none focus-visible:ring-1"
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: isActive
                  ? 'var(--color-signal)'
                  : isHovered
                  ? 'rgba(100, 254, 215, 0.35)'
                  : 'transparent',
                border: isActive
                  ? '2px solid var(--color-signal)'
                  : isHovered
                  ? '1.5px solid rgba(100, 254, 215, 0.7)'
                  : '1.5px solid var(--color-teal-deep)',
                boxShadow: isActive ? '0 0 8px rgba(100, 254, 215, 0.5)' : 'none',
                transform: isActive ? 'scale(1.3)' : isHovered ? 'scale(1.15)' : 'scale(1)',
                outlineColor: 'var(--color-signal)',
                transition: 'all 0.2s ease',
              }}
              aria-label={`Navigate to ${section.label}`}
              aria-current={isActive ? 'true' : undefined}
            />
          </div>
        );
      })}
    </nav>
  );
}
