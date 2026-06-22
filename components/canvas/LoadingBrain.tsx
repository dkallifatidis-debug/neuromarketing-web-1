'use client';

import { useEffect, useRef } from 'react';

interface LoadingBrainProps {
  onComplete: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  radius: number;
  targetRadius: number;
  life: number;
  alpha: number;
  size: number;
  color: string;
}

const START_TIME = performance.now();
const BUDGET_MS = 2500;

export default function LoadingBrain({ onComplete }: LoadingBrainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (performance.now() - START_TIME > BUDGET_MS) {
      onComplete();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const cx = W / 2;
    const cy = H / 2;

    const SIGNAL = '#64FED7';
    const IMPULSE = '#DE369D';

    const particles: Particle[] = [];
    let phase = 0;
    let phaseTime = 0;
    const startTime = performance.now();

    const spawnParticle = (count: number, radius: number) => {
      for (let i = 0; i < count; i++) {
        const randPart = Math.random();
        let px = 0;
        let py = 0;

        if (randPart < 0.75) {
          // Cerebrum (Main brain body, top)
          const angle = Math.random() * Math.PI * 2;
          const ripple = 1.0 + 0.08 * Math.sin(angle * 7.5);
          const r = radius * Math.cbrt(Math.random()) * ripple;
          px = Math.cos(angle) * r * 1.25;
          py = Math.sin(angle) * r * 0.95 - radius * 0.15;
        } else if (randPart < 0.93) {
          // Cerebellum (Small brain, bottom-left back)
          const angle = Math.random() * Math.PI * 2;
          const ripple = 1.0 + 0.05 * Math.sin(angle * 6.0);
          const r = (radius * 0.4) * Math.cbrt(Math.random()) * ripple;
          px = Math.cos(angle) * r - radius * 0.55;
          py = Math.sin(angle) * r + radius * 0.45;
        } else {
          // Brainstem (connecting stem, going downwards)
          const t = Math.random();
          const r = radius * 0.22 * (1.0 - t * 0.3);
          px = (Math.random() - 0.5) * r - radius * 0.15;
          py = radius * (0.35 + t * 0.65);
        }

        particles.push({
          x: cx + px,
          y: cy + py,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          angle: Math.atan2(py, px),
          radius: 0,
          targetRadius: Math.sqrt(px * px + py * py),
          life: 1,
          alpha: Math.random() * 0.6 + 0.4,
          size: Math.random() * 2 + 1,
          color: Math.random() > 0.4 ? SIGNAL : IMPULSE,
        });
      }
    };

    const scatter = () => {
      particles.forEach((p) => {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        p.vx = (dx / dist) * (4 + Math.random() * 8);
        p.vy = (dy / dist) * (4 + Math.random() * 8);
      });
    };

    const tick = () => {
      const elapsed = performance.now() - startTime;

      if (elapsed > 1700) {
        onComplete();
        return;
      }

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#0D0D0D';
      ctx.fillRect(0, 0, W, H);

      if (elapsed < 200) {
        phase = 0;
        const r = (elapsed / 200) * 6;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = IMPULSE;
        ctx.fill();
      } else if (elapsed < 400) {
        if (phase < 1) {
          phase = 1;
          spawnParticle(8, 20);
        }
        const t = (elapsed - 200) / 200;
        ctx.beginPath();
        ctx.arc(cx, cy, 6 + t * 4, 0, Math.PI * 2);
        ctx.fillStyle = IMPULSE;
        ctx.fill();
      } else if (elapsed < 800) {
        if (phase < 2) {
          phase = 2;
          spawnParticle(80, 60);
        }
      } else if (elapsed < 1200) {
        if (phase < 3) {
          phase = 3;
          spawnParticle(120, 90);
        }
        const pulse = Math.sin((elapsed - 800) / 400 * Math.PI * 2) * 0.15 + 1;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(pulse, pulse);
        ctx.translate(-cx, -cy);
        ctx.restore();
      } else if (elapsed < 1400) {
        if (phase < 4) {
          phase = 4;
          scatter();
        }
      }

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.98;
        p.vy *= 0.98;

        if (phase >= 4) {
          p.alpha *= 0.96;
        }

        const fadeInAlpha = Math.min(1, (elapsed - 200) / 300);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * fadeInAlpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, [onComplete]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: '#0D0D0D',
      }}
      aria-hidden="true"
    />
  );
}
