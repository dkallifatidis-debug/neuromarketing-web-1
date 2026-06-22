'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ContactProps {
  isMobile?: boolean;
}

export default function Contact({ isMobile = false }: ContactProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
      });
      tl.fromTo(leftRef.current, { opacity: 0, x: -40 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' })
        .fromTo(rightRef.current, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6');
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-contact"
      className="relative z-10 flex flex-col justify-center min-h-screen px-8 md:px-16 lg:px-24 py-24"
      aria-label="Contact"
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(13,13,13,0.88) 0%, rgba(13,13,13,0.6) 50%, rgba(13,13,13,0.85) 100%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <p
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
        05 — Connect
      </p>

      <div className="flex flex-col lg:flex-row lg:gap-24 gap-16" style={{ position: 'relative', zIndex: 1 }}>
        <div ref={leftRef} className="lg:w-1/2 flex flex-col justify-between">
          <div>
            <h2
              className="mb-6"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 5.5vw, 5rem)',
                lineHeight: '1.0',
                letterSpacing: '-0.02em',
                color: 'var(--color-text-primary)',
              }}
            >
              Let&apos;s open
              <br />
              <span style={{ color: 'var(--color-impulse)' }}>the loop.</span>
            </h2>
            <p
              className="mb-12"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(1rem, 1.4vw, 1.1rem)',
                lineHeight: '1.75',
                color: 'var(--color-text-muted)',
                maxWidth: '420px',
              }}
            >
              Tell us about your audience. We&apos;ll tell you what they&apos;re thinking — and how to reach them where it counts.
            </p>
          </div>
          <div aria-hidden="true">
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'var(--font-size-caption)',
                letterSpacing: '0.06em',
                color: 'var(--color-text-muted)',
                marginBottom: '0.5rem',
                opacity: 0.5,
                textTransform: 'uppercase',
              }}
            >
              Or reach us directly
            </p>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                letterSpacing: '0.04em',
                color: 'var(--color-signal)',
              }}
            >
              hello@neuromarketing.agency
            </p>
          </div>
        </div>

        <div ref={rightRef} className="lg:w-1/2">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="space-y-8"
            noValidate
            aria-label="Contact form"
          >
            {[
              { id: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
              { id: 'company', label: 'Company', type: 'text', autoComplete: 'organization' },
              { id: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
            ].map(({ id, label, type, autoComplete }) => (
              <div key={id} className="relative">
                <label
                  htmlFor={id}
                  className="block mb-2"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--font-size-caption)',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  {label}
                </label>
                <input
                  id={id}
                  name={id}
                  type={type}
                  autoComplete={autoComplete}
                  required
                  className="w-full bg-transparent pb-3 outline-none"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'var(--font-size-body)',
                    color: 'var(--color-text-primary)',
                    borderBottom: '1px solid rgba(112, 135, 127, 0.4)',
                    borderRadius: 0,
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderBottomColor = 'var(--color-signal)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderBottomColor = 'rgba(112, 135, 127, 0.4)';
                  }}
                />
              </div>
            ))}

            <div className="relative">
              <label
                htmlFor="message"
                className="block mb-2"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--font-size-caption)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--color-text-muted)',
                }}
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="w-full bg-transparent pb-3 outline-none resize-none"
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'var(--font-size-body)',
                  color: 'var(--color-text-primary)',
                  borderBottom: '1px solid rgba(112, 135, 127, 0.4)',
                  borderRadius: 0,
                  transition: 'border-color 0.2s',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderBottomColor = 'var(--color-signal)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderBottomColor = 'rgba(112, 135, 127, 0.4)';
                }}
              />
            </div>

            <button
              type="submit"
              className="group inline-flex items-center gap-3 px-10 py-4 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                color: 'var(--color-void)',
                backgroundColor: 'var(--color-impulse)',
                borderRadius: '4px',
                outlineOffset: '3px',
                outlineColor: 'var(--color-signal)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.88'; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
              aria-label="Send Signal — submit contact form"
            >
              <span>Send Signal</span>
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
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
