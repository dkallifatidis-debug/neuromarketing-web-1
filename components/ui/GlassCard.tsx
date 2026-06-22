'use client';

import { HTMLAttributes } from 'react';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  isMobile?: boolean;
  children: React.ReactNode;
  className?: string;
}

export default function GlassCard({
  isMobile = false,
  children,
  className = '',
  style,
  ...props
}: GlassCardProps) {
  const mobileStyle: React.CSSProperties = {
    background: 'rgba(34, 34, 34, 0.96)',
    borderRadius: '20px',
    border: '1px solid rgba(100, 254, 215, 0.12)',
    boxShadow: '0 4px 32px rgba(0,0,0,0.4)',
  };

  const desktopStyle: React.CSSProperties = {
    background: `linear-gradient(135deg, rgba(34, 34, 34, 0.6) 0%, rgba(13, 13, 13, 0.5) 100%)`,
    backdropFilter: 'blur(24px)',
    WebkitBackdropFilter: 'blur(24px)',
    borderRadius: '20px',
    border: '1px solid rgba(100, 254, 215, 0.14)',
    boxShadow: '0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(100, 254, 215, 0.06)',
  };

  return (
    <div
      className={`p-8 md:p-10 ${className}`}
      style={{
        ...(isMobile ? mobileStyle : desktopStyle),
        transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
