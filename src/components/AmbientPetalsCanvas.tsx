import React, { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  rotation: number;
  rotSpeed: number;
  opacity: number;
  hue: 'crimson' | 'blush';
}

interface DustMote {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  twinklePhase: number;
  twinkleSpeed: number;
  opacity: number;
}

export const AmbientPetalsCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const isMobile = width < 640;
    const petalCount = isMobile ? 12 : 18;
    const dustCount = isMobile ? 20 : 34;

    const petals: Petal[] = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 6 + Math.random() * 6,
      speedY: 0.35 + Math.random() * 0.55,
      swayAmp: 14 + Math.random() * 24,
      swayFreq: 0.008 + Math.random() * 0.01,
      phase: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.018,
      opacity: 0.22 + Math.random() * 0.24,
      hue: Math.random() > 0.35 ? 'crimson' : 'blush',
    }));

    const dust: DustMote[] = Array.from({ length: dustCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.9 + Math.random() * 1.7,
      speedY: 0.18 + Math.random() * 0.36,
      driftX: (Math.random() - 0.5) * 0.18,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.02 + Math.random() * 0.03,
      opacity: 0.22 + Math.random() * 0.4,
    }));

    let tick = 0;

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // Draw glittering antique-gold dust particles
      for (const mote of dust) {
        mote.y += mote.speedY;
        mote.x += mote.driftX;
        mote.twinklePhase += mote.twinkleSpeed;

        if (mote.y > height + 10) {
          mote.y = -10;
          mote.x = Math.random() * width;
        }
        if (mote.x < -10) mote.x = width + 10;
        if (mote.x > width + 10) mote.x = -10;

        const alpha = mote.opacity * (0.45 + 0.55 * Math.sin(mote.twinklePhase));
        ctx.beginPath();
        ctx.arc(mote.x, mote.y, mote.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(242, 212, 128, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // Draw translucent drifting rose petals
      for (const petal of petals) {
        petal.y += petal.speedY;
        petal.rotation += petal.rotSpeed;
        const swayX =
          petal.x + Math.sin(tick * petal.swayFreq + petal.phase) * petal.swayAmp;

        if (petal.y > height + 24) {
          petal.y = -24;
          petal.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(swayX, petal.y);
        ctx.rotate(petal.rotation);
        const tumbleScale = 0.55 + 0.45 * Math.abs(Math.cos(tick * 0.015 + petal.phase));
        ctx.scale(1, tumbleScale);

        const s = petal.size;
        const grad = ctx.createRadialGradient(-s * 0.2, -s * 0.2, s * 0.1, 0, 0, s);
        if (petal.hue === 'crimson') {
          grad.addColorStop(0, `rgba(218, 84, 108, ${petal.opacity})`);
          grad.addColorStop(1, `rgba(138, 28, 52, ${(petal.opacity * 0.85).toFixed(3)})`);
        } else {
          grad.addColorStop(0, `rgba(244, 168, 178, ${(petal.opacity * 0.95).toFixed(3)})`);
          grad.addColorStop(1, `rgba(182, 74, 96, ${(petal.opacity * 0.78).toFixed(3)})`);
        }

        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.95, -s * 0.65, s * 0.85, s * 0.55, 0, s);
        ctx.bezierCurveTo(-s * 0.85, s * 0.55, -s * 0.95, -s * 0.65, 0, -s);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
};
