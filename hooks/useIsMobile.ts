'use client';

import { useEffect, useState } from 'react';

export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      const widthMobile = window.innerWidth < 768;
      const lowConcurrency = navigator.hardwareConcurrency !== undefined
        ? navigator.hardwareConcurrency < 4
        : false;
      setIsMobile(widthMobile || lowConcurrency);
    };

    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return isMobile;
}
