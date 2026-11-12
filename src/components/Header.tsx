import React from 'react';
import { 
  Telescope, 
  Eye, 
  Sparkles, 
  Compass, 
  Activity, 
  Orbit, 
  Database, 
  Search, 
  FileText, 
  BookOpen, 
  Moon, 
  Sun,
  UploadCloud,
  Layers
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
  activeCoordinates?: { raString: string; decString: string };
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  nightVision,
  setNightVision,
  onOpenFITSModal,
  activeCoordinates
}) => {
  const navItems: { id: ActiveTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'explorer', label: 'Sky Explorer', icon: Telescope },
    { id: 'blink', label: 'Cosmic Blink', icon: Eye },
    { id: 'ai', label: 'AI Discovery', icon: Sparkles },
    { id: 'tracker', label: 'Object Tracker', icon: Compass },
    { id: 'spectral', label: 'Spectral (102 Bands)', icon: Layers },
    { id: 'planetx', label: 'Planet X Lab', icon: Orbit },
    { id: 'multimission', label: 'Multi-Mission', icon: Database },
    { id: 'search', label: 'Unified Search', icon: Search },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'learn', label: 'Learn & Explore', icon: BookOpen },
  ];

  return (
    <header className={`border-b transition-colors duration-300 ${
      nightVision 
        ? 'bg-red-950/90 border-red-900/50 text-red-200' 
        : 'bg-space-900/90 border-slate-800 text-slate-100'
    } backdrop-blur-md sticky top-0 z-50`}>
      {/* Top Banner with Logo, Coordinates & Observatory Settings */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-fuchsia-600 shadow-lg shadow-cyan-500/20">
            <Telescope className="w-5 h-5 text-white" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-space-950" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-300">
                SKYENT
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono tracking-tight bg-cyan-950 text-cyan-400 border border-cyan-800">
                102-NIR ENGINE v2.6
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Explore the Invisible. Discover the Unexpected.
            </p>
          </div>
        </div>

        {/* Center: Live Coordinates & Survey Field */}
        {activeCoordinates && (
          <div className="hidden md:flex items-center gap-4 bg-slate-900/80 px-3 py-1 rounded-lg border border-slate-800 font-mono text-xs">
            <div className="flex items-center gap-1.5 text-cyan-400">
              <Compass className="w-3.5 h-3.5" />
              <span className="text-slate-400">RA:</span>
              <span className="font-semibold">{activeCoordinates.raString}</span>
            </div>
            <div className="h-3 w-px bg-slate-700" />
            <div className="flex items-center gap-1.5 text-teal-400">
              <span className="text-slate-400">Dec:</span>
              <span className="font-semibold">{activeCoordinates.decString}</span>
            </div>
            <div className="h-3 w-px bg-slate-700" />
            <div className="flex items-center gap-1 text-[11px] text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>J2000 WCS</span>
            </div>
          </div>
        )}

        {/* Right Actions: FITS File Upload & Dark Adaptation Mode */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenFITSModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-cyan-500/50 transition-all shadow-sm"
            title="Inspect FITS Header or Upload Astronomical File"
          >
            <UploadCloud className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">FITS Header / File</span>
          </button>

          <button
            onClick={() => setNightVision(!nightVision)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
              nightVision
                ? 'bg-red-900/60 text-red-100 border-red-700 shadow-red-900/50'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
            }`}
            title="Toggle Red Light Observatory Dark Adaptation Mode"
          >
            {nightVision ? <Moon className="w-3.5 h-3.5 text-red-400" /> : <Sun className="w-3.5 h-3.5 text-amber-400" />}
            <span className="hidden sm:inline">{nightVision ? 'Observatory Red' : 'Standard'}</span>
          </button>
        </div>
      </div>

      {/* Primary Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 overflow-x-auto scrollbar-none">
        <nav className="flex space-x-1 border-t border-slate-800/60 py-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? nightVision
                      ? 'bg-red-800/80 text-red-100 shadow-md border border-red-600'
                      : 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? (nightVision ? 'text-red-300' : 'text-cyan-400') : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

