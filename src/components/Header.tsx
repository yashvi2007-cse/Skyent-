import React, { useState } from 'react';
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
  Moon, 
  Sun,
  UploadCloud,
  Command,
  Maximize,
  Minimize,
  Sliders,
  Bell,
  Activity,
  CheckCircle2
} from 'lucide-react';

export type ActiveTab = 
  | 'explorer' 
  | 'blink' 
  | 'ai' 
  | 'tracker' 
  | 'spectral' 
  | 'planetx' 
  | 'multimission' 
  | 'search' 
  | 'reports' 
  | 'learn';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  nightVision: boolean;
  setNightVision: (val: boolean) => void;
  onOpenFITSModal: () => void;
  onOpenCommandPalette: () => void;
  onReturnToDashboard?: () => void;
  activeCoordinates?: { raString: string; decString: string };
  isFullScreen?: boolean;
  onToggleFullScreen?: () => void;
  datasetStatus?: string;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  nightVision,
  setNightVision,
  onOpenFITSModal,
  onOpenCommandPalette,
  onReturnToDashboard,
  activeCoordinates,
  isFullScreen = false,
  onToggleFullScreen,
  datasetStatus = "FUSED ARCHIVE ONLINE"
}) => {
  const [showNotifications, setShowNotifications] = useState(false);

  const navItems: { id: ActiveTab; label: string; icon: React.FC<{ className?: string }>; badge?: string }[] = [
    { id: 'explorer', label: 'Sky Explorer', icon: Telescope },
    { id: 'blink', label: 'Cosmic Blink', icon: Eye },
    { id: 'ai', label: 'AI Discovery', icon: Sparkles, badge: '6-STAGE' },
    { id: 'tracker', label: 'Object Tracker', icon: Compass },
    { id: 'spectral', label: 'Spectral (102 NIR)', icon: Layers, badge: '102' },
    { id: 'planetx', label: 'Planet X Lab', icon: Orbit, badge: 'ETNO' },
    { id: 'multimission', label: 'Multi-Mission', icon: Database },
    { id: 'search', label: 'Unified Search', icon: Search },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'learn', label: 'Learn & Explore', icon: BookOpen },
  ];

  return (
    <header className={`border-b transition-colors duration-200 select-none ${
      nightVision 
        ? 'bg-red-950/95 border-red-900/60 text-red-100' 
        : 'bg-astro-950/95 border-astro-700 text-astro-text'
    } backdrop-blur-xl sticky top-0 z-40`}>
      {/* Top Mission Control Bar */}
      <div className="w-full px-4 py-2 flex items-center justify-between gap-4">
        {/* Left: Brand Identity & Tagline */}
        <button
          type="button"
          onClick={onReturnToDashboard}
          title="Return to Moving Starfield Dashboard"
          className="flex items-center gap-3 shrink-0 text-left hover:opacity-90 transition-opacity cursor-pointer"
        >
          <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-accent to-purple-600 shadow-glow-cyan-sm">
            <Telescope className="w-5 h-5 text-white" />
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-glow via-sky-200 to-blue-accent">
                SKYENT 2.0
              </span>
              <span className="px-1.5 py-0.5 rounded text-[9px] font-mono tracking-wider bg-astro-900 text-cyan-glow border border-astro-700">
                OBSERVATORY WORKSTATION
              </span>
            </div>
            <p className="text-[10px] text-astro-muted hidden sm:block font-medium tracking-tight">
              Explore the Invisible. Discover the Unexpected.
            </p>
          </div>
        </button>

        {/* Center: Live Command Search Trigger & Active Telescope Pointing */}
        <div className="flex items-center gap-3 flex-1 max-w-xl justify-center">
          {/* Quick Command Launcher */}
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center justify-between w-full max-w-xs md:max-w-md px-3 py-1.5 rounded-lg bg-astro-900/90 hover:bg-astro-850 border border-astro-700 hover:border-cyan-glow/50 text-astro-muted text-xs transition-all shadow-inner group"
          >
            <div className="flex items-center gap-2 truncate">
              <Search className="w-3.5 h-3.5 text-cyan-glow group-hover:scale-110 transition-transform" />
              <span className="truncate">Search celestial objects, coords, tools...</span>
            </div>
            <div className="flex items-center gap-1 font-mono text-[10px] text-astro-dim bg-astro-950 px-1.5 py-0.5 rounded border border-astro-700">
              <Command className="w-3 h-3" />
              <span>K</span>
            </div>
          </button>

          {/* Coordinate Telemetry Pill */}
          {activeCoordinates && (
            <div className="hidden xl:flex items-center gap-3 bg-astro-900/90 px-3 py-1 rounded-lg border border-astro-700 font-telemetry text-xs">
              <div className="flex items-center gap-1.5 text-cyan-glow">
                <span className="text-astro-muted text-[10px]">RA</span>
                <span className="font-semibold">{activeCoordinates.raString}</span>
              </div>
              <div className="h-3 w-px bg-astro-700" />
              <div className="flex items-center gap-1.5 text-blue-accent">
                <span className="text-astro-muted text-[10px]">DEC</span>
                <span className="font-semibold">{activeCoordinates.decString}</span>
              </div>
              <div className="h-3 w-px bg-astro-700" />
              <div className="flex items-center gap-1 text-[10px] text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>WCS J2000</span>
              </div>
            </div>
          )}
        </div>

        {/* Right: Actions, FITS, Night Vision & Telemetry status */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Dataset Status Indicator */}
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-astro-900 border border-astro-700 text-[10px] font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-astro-muted">{datasetStatus}</span>
          </div>

          {/* FITS Upload / Header inspector */}
          <button
            onClick={onOpenFITSModal}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-astro-900 hover:bg-astro-850 text-astro-text border border-astro-700 hover:border-cyan-glow/50 transition-all"
            title="Inspect FITS Header or Upload Astronomical File"
          >
            <UploadCloud className="w-3.5 h-3.5 text-cyan-glow" />
            <span className="hidden md:inline font-mono text-[11px]">FITS CARD</span>
          </button>

          {/* Red Light Observatory Toggle */}
          <button
            onClick={() => setNightVision(!nightVision)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all border ${
              nightVision
                ? 'bg-red-900/60 text-red-100 border-red-700 shadow-glow-red'
                : 'bg-astro-900 hover:bg-astro-850 text-astro-muted hover:text-astro-text border-astro-700'
            }`}
            title="Toggle Red Light Observatory Dark Adaptation Mode"
          >
            {nightVision ? <Moon className="w-3.5 h-3.5 text-red-400" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
            <span className="hidden md:inline text-[11px] font-mono">{nightVision ? 'RED LIGHT' : 'STANDARD'}</span>
          </button>

          {/* Full-screen observation toggle */}
          {onToggleFullScreen && (
            <button
              onClick={onToggleFullScreen}
              className="p-1.5 rounded-lg bg-astro-900 hover:bg-astro-850 text-astro-muted hover:text-astro-text border border-astro-700"
              title={isFullScreen ? "Exit Full-Screen Workstation" : "Full-Screen Observation Mode"}
            >
              {isFullScreen ? <Minimize className="w-3.5 h-3.5 text-cyan-glow" /> : <Maximize className="w-3.5 h-3.5" />}
            </button>
          )}
        </div>
      </div>

      {/* Primary Module Navigation Tabs */}
      <div className="w-full px-4 overflow-x-auto scrollbar-none border-t border-astro-700/70 bg-astro-950/70">
        <nav className="flex space-x-1 py-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? nightVision
                      ? 'bg-red-900/80 text-red-100 shadow-sm border border-red-600'
                      : 'bg-astro-850 text-cyan-glow border border-cyan-glow/40 shadow-glow-cyan-sm'
                    : 'text-astro-muted hover:text-astro-text hover:bg-astro-900/60 border border-transparent'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? (nightVision ? 'text-red-300' : 'text-cyan-glow') : 'text-astro-muted'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`text-[9px] font-mono px-1 py-0.2 rounded ${
                    isActive 
                      ? 'bg-cyan-950 text-cyan-glow border border-cyan-800' 
                      : 'bg-astro-900 text-astro-dim'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
