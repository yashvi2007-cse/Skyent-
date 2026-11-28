import React, { useEffect, useRef } from 'react';
import {
  Telescope,
  Eye,
  Sparkles,
  Compass,
  Layers,
  Orbit,
  Database,
  Search,
  FileText,
  BookOpen,
  ArrowRight,
  Radio,
  Crosshair
} from 'lucide-react';
import { ActiveTab } from './Header';

interface ObservatoryDashboardProps {
  onEnterWorkstation: (initialTab?: ActiveTab) => void;
  nightVision?: boolean;
}

interface MovingStar {
  x: number;
  y: number;
  z: number; // depth for parallax & speed
  radius: number;
  alpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  color: string;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  opacity: number;
  active: boolean;
}

export const ObservatoryDashboard: React.FC<ObservatoryDashboardProps> = ({
  onEnterWorkstation,
  nightVision = false
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starColors = nightVision
      ? ['239, 68, 68', '248, 113, 113', '220, 38, 38']
      : [
          '85, 221, 245',   // Cyan glow
          '57, 136, 255',   // Blue accent
          '237, 244, 255',  // White-blue
          '255, 232, 175',  // Solar G
          '255, 190, 130',  // K-type
        ];

    const starCount = Math.min(340, Math.floor((width * height) / 4200));
    let stars: MovingStar[] = [];

    const initStars = () => {
      stars = [];
      for (let i = 0; i < starCount; i++) {
        const z = Math.random() * 2.5 + 0.3;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          radius: Math.random() * 1.4 * (z / 2) + 0.35,
          alpha: Math.random() * 0.65 + 0.25,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.01 + Math.random() * 0.025,
          color: starColors[Math.floor(Math.random() * starColors.length)],
        });
      }
    };

    initStars();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / width - 0.5) * 2,
        y: (e.clientY / height - 0.5) * 2,
      };
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    let meteor: Meteor = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      len: 0,
      opacity: 0,
      active: false,
    };

    const meteorInterval = setInterval(() => {
      if (!meteor.active && Math.random() < 0.45) {
        const angle = Math.PI / 4 + (Math.random() - 0.5) * 0.25;
        const speed = 10 + Math.random() * 8;
        meteor = {
          x: Math.random() * width * 0.85,
          y: Math.random() * height * 0.35,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          len: 70 + Math.random() * 70,
          opacity: 0.95,
          active: true,
        };
      }
    }, 3500);

    const render = () => {
      // Deep space background with subtle trail clear
      ctx.fillStyle = nightVision ? 'rgba(18, 4, 6, 0.92)' : 'rgba(6, 9, 16, 0.92)';
      ctx.fillRect(0, 0, width, height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Subtle radial nebula glow
      const cx = width / 2 + mx * 20;
      const cy = height / 2 + my * 20;
      const nebula = ctx.createRadialGradient(cx, cy, 40, cx, cy, Math.max(width, height) * 0.65);
      nebula.addColorStop(0, nightVision ? 'rgba(239, 68, 68, 0.06)' : 'rgba(85, 221, 245, 0.06)');
      nebula.addColorStop(0.5, nightVision ? 'rgba(127, 29, 29, 0.03)' : 'rgba(57, 136, 255, 0.04)');
      nebula.addColorStop(1, 'rgba(6, 9, 16, 0)');
      ctx.fillStyle = nebula;
      ctx.fillRect(0, 0, width, height);

      // Update and draw moving stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.twinklePhase += s.twinkleSpeed;

        // Drift across space + gentle mouse parallax
        s.x -= 0.14 * s.z + mx * 0.25 * s.z;
        s.y += 0.05 * s.z - my * 0.2 * s.z;

        if (s.x < -10) s.x = width + 10;
        if (s.x > width + 10) s.x = -10;
        if (s.y < -10) s.y = height + 10;
        if (s.y > height + 10) s.y = -10;

        const currentAlpha = Math.max(0.1, Math.min(1, s.alpha + Math.sin(s.twinklePhase) * 0.25));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${currentAlpha})`;
        ctx.fill();

        if (s.radius > 1.35) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.color}, ${currentAlpha * 0.16})`;
          ctx.fill();
        }
      }

      // Draw meteor streak
      if (meteor.active) {
        const norm = Math.hypot(meteor.vx, meteor.vy) || 1;
        const tailX = meteor.x - (meteor.vx / norm) * meteor.len;
        const tailY = meteor.y - (meteor.vy / norm) * meteor.len;

        const grad = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
        grad.addColorStop(0, nightVision ? `rgba(239, 68, 68, ${meteor.opacity})` : `rgba(85, 221, 245, ${meteor.opacity})`);
        grad.addColorStop(1, 'rgba(6, 9, 16, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        meteor.x += meteor.vx;
        meteor.y += meteor.vy;
        meteor.opacity -= 0.015;

        if (meteor.opacity <= 0 || meteor.x > width + 120 || meteor.y > height + 120) {
          meteor.active = false;
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(meteorInterval);
      cancelAnimationFrame(animationFrameId);
    };
  }, [nightVision]);

  const quickModules: { id: ActiveTab; label: string; icon: React.FC<{ className?: string }>; tag: string }[] = [
    { id: 'explorer', label: 'Sky Explorer', icon: Telescope, tag: '102-CH WCS' },
    { id: 'blink', label: 'Cosmic Blink', icon: Eye, tag: 'TEMPORAL' },
    { id: 'ai', label: 'AI Discovery', icon: Sparkles, tag: '6-STAGE' },
    { id: 'tracker', label: 'Object Tracker', icon: Compass, tag: 'EPHEMERIS' },
    { id: 'spectral', label: 'Spectral Intel', icon: Layers, tag: '0.75–5μm' },
    { id: 'planetx', label: 'Planet X Lab', icon: Orbit, tag: 'ETNO' },
    { id: 'multimission', label: 'Multi-Mission', icon: Database, tag: 'JWST/HST' },
    { id: 'search', label: 'Unified Search', icon: Search, tag: 'RESOLVER' },
    { id: 'reports', label: 'Reports', icon: FileText, tag: 'PDF/CSV' },
    { id: 'learn', label: 'Learn & Explore', icon: BookOpen, tag: '10 UNITS' },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-astro-950 text-astro-text flex flex-col justify-between select-none">
      {/* Live Moving Starfield Canvas */}
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full z-0" />

      {/* Subtle Orbital Reticle Rings */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden">
        <div className="w-[540px] h-[540px] rounded-full border border-cyan-glow/10 animate-orbit-slow" />
        <div className="absolute w-[780px] h-[780px] rounded-full border border-blue-accent/10 border-dashed animate-orbit-slow" style={{ animationDirection: 'reverse' }} />
      </div>

      {/* Top Telemetry Strip */}
      <header className="relative z-10 w-full px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-accent to-purple-600 shadow-glow-cyan-sm">
            <Telescope className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-extrabold text-base tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-glow via-sky-200 to-blue-accent">
              SKYENT 2.0
            </span>
            <span className="block text-[10px] font-mono text-astro-muted">
              ASTRONOMICAL DISCOVERY WORKSTATION
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] bg-astro-900/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-astro-700">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-astro-text">OBSERVATORY ONLINE</span>
          <span className="text-astro-dim hidden sm:inline">•</span>
          <span className="text-cyan-glow hidden sm:inline">102 NIR BANDS</span>
        </div>
      </header>

      {/* Center Hero & Primary Launch Button Icon */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-astro-900/80 backdrop-blur-md border border-astro-700 text-[11px] font-mono text-cyan-glow mb-6">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>DEEP SPACE INFRARED SURVEY • J2000 WCS</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-astro-text to-astro-muted max-w-3xl leading-tight">
          Explore the Invisible.
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-glow via-sky-300 to-blue-accent mt-1">
            Discover the Unexpected.
          </span>
        </h1>

        <p className="mt-4 max-w-xl text-sm sm:text-base text-astro-muted leading-relaxed">
          Interactive FITS imaging, multi-epoch blink comparison, 6-stage AI source extraction, and 102-channel near-infrared spectroscopy.
        </p>

        {/* Primary Launch Button Icon */}
        <div className="mt-8 flex flex-col items-center gap-3">
          <button
            onClick={() => onEnterWorkstation('explorer')}
            className="group relative inline-flex items-center gap-3.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-cyan-glow to-blue-accent text-astro-950 font-bold text-sm sm:text-base shadow-glow-cyan hover:scale-[1.03] active:scale-[0.99] transition-all duration-200 cursor-pointer"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-astro-950/20 border border-astro-950/20">
              <Telescope className="w-5 h-5 text-astro-950 group-hover:rotate-12 transition-transform" />
            </span>
            <span>Open Observatory Workstation</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <span className="text-[11px] font-mono text-astro-dim flex items-center gap-1.5">
            <Crosshair className="w-3 h-3 text-cyan-glow" />
            Click the icon above or select any scientific module below to launch
          </span>
        </div>

        {/* Direct Module Icon Grid */}
        <div className="mt-10 w-full max-w-4xl grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {quickModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                onClick={() => onEnterWorkstation(mod.id)}
                className="group flex flex-col items-center p-3 rounded-xl bg-astro-900/65 hover:bg-astro-850/90 backdrop-blur-md border border-astro-700/80 hover:border-cyan-glow/50 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-glow-cyan-sm cursor-pointer"
              >
                <div className="p-2 rounded-lg bg-astro-950/80 border border-astro-700 group-hover:border-cyan-glow/40 text-cyan-glow mb-2 transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-astro-text group-hover:text-cyan-glow transition-colors">
                  {mod.label}
                </span>
                <span className="text-[9px] font-mono text-astro-dim mt-0.5">
                  {mod.tag}
                </span>
              </button>
            );
          })}
        </div>
      </main>

      {/* Bottom Coordinate Telemetry */}
      <footer className="relative z-10 w-full px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-astro-dim border-t border-astro-700/40 bg-astro-950/60 backdrop-blur-md">
        <span>SKYENT 2.0 • SECTOR PX-09 / TRAPPIST-1 / ORION M42</span>
        <span>WCS J2000 • IAU FITS COMPLIANT</span>
      </footer>
    </div>
  );
};
