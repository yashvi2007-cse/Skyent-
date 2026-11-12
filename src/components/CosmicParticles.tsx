import React, { useEffect, useRef } from 'react';

interface CosmicParticlesProps {
  nightVision?: boolean;
}

interface Particle {
  x: number;
  y: number;
  radius: number;
  baseRadius: number;
  vx: number;
  vy: number;
  alpha: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  colorType: 'cyan' | 'teal' | 'violet' | 'white' | 'red';
}

interface ShootingStar {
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
      initParticles();
    };

    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Create particles based on screen size
    const particleCount = Math.min(140, Math.floor((width * height) / 9000));
    let particles: Particle[] = [];

    const initParticles = () => {
      particles = [];
      const types: Particle['colorType'][] = ['cyan', 'teal', 'violet', 'white'];
      for (let i = 0; i < particleCount; i++) {
        const baseRadius = Math.random() * 1.8 + 0.6;
        const baseAlpha = Math.random() * 0.6 + 0.2;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: baseRadius,
          baseRadius,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          alpha: baseAlpha,
          baseAlpha,
          twinkleSpeed: 0.015 + Math.random() * 0.03,
          twinklePhase: Math.random() * Math.PI * 2,
          colorType: nightVision ? 'red' : types[Math.floor(Math.random() * types.length)]
        });
      }
    };

    initParticles();

    // Occasional shooting stars
    let shootingStar: ShootingStar = {
      x: 0,
      y: 0,
      len: 0,
      speed: 0,
      angle: 0,
      opacity: 0,
      active: false
    };

    const triggerShootingStar = () => {
      if (!shootingStar.active && Math.random() < 0.007) {
        shootingStar = {
          x: Math.random() * width * 0.8 + width * 0.1,
          y: Math.random() * height * 0.4,
          len: 80 + Math.random() * 120,
          speed: 12 + Math.random() * 14,
          angle: (Math.PI / 4) + (Math.random() - 0.5) * 0.25,
          opacity: 1,
          active: true
        };
      }
    };

    let time = 0;

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Render cosmic particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Natural drifting motion with gentle sine modulation
        p.x += p.vx + Math.sin(time + p.twinklePhase) * 0.1;
        p.y += p.vy + Math.cos(time + p.twinklePhase) * 0.1;

        // Interactive mouse gravity / avoidance
        if (mouseRef.current.active) {
          const dx = mouseRef.current.x - p.x;
          const dy = mouseRef.current.y - p.y;
          const dist = Math.hypot(dx, dy);
          const maxDist = 140;

          if (dist < maxDist && dist > 0) {
            const force = (1 - dist / maxDist) * 0.8;
            p.x -= (dx / dist) * force;
            p.y -= (dy / dist) * force;
          }
        }

        // Screen wrap-around
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        // Twinkle effect
        p.twinklePhase += p.twinkleSpeed;
        const twinkle = Math.sin(p.twinklePhase);
        p.alpha = Math.max(0.08, Math.min(0.95, p.baseAlpha + twinkle * 0.25));

        // Color palette based on theme & particle type
        let fillStyle = '';
        if (nightVision) {
          fillStyle = `rgba(239, 68, 68, ${p.alpha})`;
        } else {
          switch (p.colorType) {
            case 'cyan':
              fillStyle = `rgba(0, 242, 254, ${p.alpha})`;
              break;
            case 'teal':
              fillStyle = `rgba(79, 172, 254, ${p.alpha})`;
              break;
            case 'violet':
              fillStyle = `rgba(168, 85, 247, ${p.alpha * 0.8})`;
              break;
            case 'white':
            default:
              fillStyle = `rgba(255, 255, 255, ${p.alpha * 0.9})`;
              break;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = fillStyle;
        ctx.fill();

        // Subtle soft glow for slightly larger particles
        if (p.radius > 1.4) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = nightVision 
            ? `rgba(239, 68, 68, ${p.alpha * 0.15})`
            : `rgba(0, 242, 254, ${p.alpha * 0.15})`;
          ctx.fill();
        }

        // Connect nearby particles with subtle constellation lines
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 85) {
            const lineAlpha = (1 - dist / 85) * 0.12 * Math.min(p.alpha, p2.alpha);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = nightVision
              ? `rgba(239, 68, 68, ${lineAlpha})`
              : `rgba(56, 189, 248, ${lineAlpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      // Handle occasional shooting star
      triggerShootingStar();
      if (shootingStar.active) {
        shootingStar.x += Math.cos(shootingStar.angle) * shootingStar.speed;
        shootingStar.y += Math.sin(shootingStar.angle) * shootingStar.speed;
        shootingStar.opacity -= 0.02;

        if (shootingStar.opacity <= 0 || shootingStar.x > width || shootingStar.y > height) {
          shootingStar.active = false;
        } else {
          const tailX = shootingStar.x - Math.cos(shootingStar.angle) * shootingStar.len;
          const tailY = shootingStar.y - Math.sin(shootingStar.angle) * shootingStar.len;

          const gradient = ctx.createLinearGradient(shootingStar.x, shootingStar.y, tailX, tailY);
          if (nightVision) {
            gradient.addColorStop(0, `rgba(255, 200, 200, ${shootingStar.opacity})`);
            gradient.addColorStop(0.3, `rgba(239, 68, 68, ${shootingStar.opacity * 0.7})`);
            gradient.addColorStop(1, 'rgba(239, 68, 68, 0)');
          } else {
            gradient.addColorStop(0, `rgba(255, 255, 255, ${shootingStar.opacity})`);
            gradient.addColorStop(0.3, `rgba(0, 242, 254, ${shootingStar.opacity * 0.8})`);
            gradient.addColorStop(1, 'rgba(121, 40, 202, 0)');
          }

          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(tailX, tailY);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [nightVision]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-500"
      style={{ opacity: 0.85 }}
    />
  );
};

