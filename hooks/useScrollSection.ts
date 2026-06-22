'use client';

import { useEffect, useState } from 'react';

const SECTION_COUNT = 5;

export function useScrollSection(scrollOffset: number): number {
  const sectionF = scrollOffset * (SECTION_COUNT - 1);
  return Math.round(sectionF);
}

export function useScrollSectionFromDOM(): number {
  const [section, setSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const offset = docHeight > 0 ? scrollY / docHeight : 0;
      const sectionF = offset * (SECTION_COUNT - 1);
      setSection(Math.round(sectionF));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return section;
}
