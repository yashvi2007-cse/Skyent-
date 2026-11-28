import React, { useEffect, useRef } from 'react';

interface CosmicParticlesProps {
  nightVision?: boolean;
}

interface Star {
  x: number;
  y: number;
  z: number;
  radius: number;
  vx: number;
  vy: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  spectralType: 'O' | 'B' | 'A' | 'F' | 'G' | 'K' | 'M' | 'red';
}

interface Transient {
  x: number;
  y: number;
  len: number;
  speed: number;
  angle: number;
  opacity: number;
  active: boolean;
}

export const CosmicParticles: React.FC<CosmicParticlesProps> = ({ nightVision = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    const spectralColors: Record<Star['spectralType'], string> = {
      O: 'rgba(85, 221, 245,',
      B: 'rgba(94, 158, 255,',
      A: 'rgba(237, 244, 255,',
      F: 'rgba(255, 255, 240,',
      G: 'rgba(255, 230, 160,',
      K: 'rgba(255, 180, 100,',
      M: 'rgba(255, 120, 100,',
      red: 'rgba(239, 68, 68,'
    };

    const count = Math.min(220, Math.floor((width * height) / 6500));
    let stars: Star[] = [];

    const initStars = () => {
      stars = [];
      const types: Star['spectralType'][] = ['O', 'B', 'A', 'A', 'F', 'G', 'K', 'M'];
      for (let i = 0; i < count; i++) {
        const z = Math.random() * 1.8 + 0.4;
        const radius = Math.random() < 0.8 ? Math.random() * 1.3 + 0.5 : Math.random() * 2.1 + 1.2;
        const baseAlpha = Math.random() * 0.55 + 0.25;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          radius,
          vx: (Math.random() - 0.5) * 0.28 * z,
          vy: (Math.random() - 0.5) * 0.22 * z,
          baseAlpha,
          twinkleSpeed: 0.012 + Math.random() * 0.025,
          twinklePhase: Math.random() * Math.PI * 2,
          spectralType: nightVision ? 'red' : types[Math.floor(Math.random() * types.length)]
        });
      }
    };

    initStars();

    let transient: Transient = {
      x: 0,
      y: 0,
      len: 0,
      speed: 0,
      angle: 0,
      opacity: 0,
      active: false
    };

    const triggerTransient = () => {
      if (transient.active) return;
      transient = {
        x: Math.random() * width * 0.8,
        y: Math.random() * height * 0.4,
        len: Math.random() * 85 + 55,
        speed: Math.random() * 9 + 7,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2,
        opacity: 0.95,
        active: true
      };
    };

    const transientTimer = setInterval(() => {
      if (Math.random() < 0.35) triggerTransient();
    }, 5500);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const mActive = mouseRef.current.active;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.twinklePhase += s.twinkleSpeed;
        const currentAlpha = Math.max(0.12, Math.min(0.95, s.baseAlpha + Math.sin(s.twinklePhase) * 0.25));

        s.x += s.vx;
        s.y += s.vy;

        // Interactive cursor drift / gentle repulsion
        if (mActive) {
          const dx = s.x - mx;
          const dy = s.y - my;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 1) {
            const force = ((130 - dist) / 130) * 0.65;
            s.x += (dx / dist) * force;
            s.y += (dy / dist) * force;
          }
        }

        if (s.x < -5) s.x = width + 5;
        if (s.x > width + 5) s.x = -5;
        if (s.y < -5) s.y = height + 5;
        if (s.y > height + 5) s.y = -5;

        const colorPrefix = spectralColors[s.spectralType] || 'rgba(237, 244, 255,';

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${colorPrefix} ${currentAlpha})`;
        ctx.fill();

        if (s.radius > 1.3) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 2.8, 0, Math.PI * 2);
          ctx.fillStyle = `${colorPrefix} ${currentAlpha * 0.2})`;
          ctx.fill();
        }
      }

      if (transient.active) {
        const endX = transient.x - Math.cos(transient.angle) * transient.len;
        const endY = transient.y - Math.sin(transient.angle) * transient.len;

        const gradient = ctx.createLinearGradient(transient.x, transient.y, endX, endY);
        gradient.addColorStop(0, nightVision ? `rgba(239, 68, 68, ${transient.opacity})` : `rgba(85, 221, 245, ${transient.opacity})`);
        gradient.addColorStop(0.35, nightVision ? `rgba(239, 68, 68, ${transient.opacity * 0.5})` : `rgba(57, 136, 255, ${transient.opacity * 0.5})`);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(transient.x, transient.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        transient.x += Math.cos(transient.angle) * transient.speed;
        transient.y += Math.sin(transient.angle) * transient.speed;
        transient.opacity -= 0.012;

        if (transient.opacity <= 0 || transient.x > width + 100 || transient.y > height + 100) {
          transient.active = false;
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      clearInterval(transientTimer);
      cancelAnimationFrame(animationFrameId);
    };
  }, [nightVision]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: nightVision ? 0.7 : 0.92 }}
    />
  );
};
