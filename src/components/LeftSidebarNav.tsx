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
  ChevronLeft, 
  ChevronRight,
  FolderOpen,
  Bookmark,
  CheckCircle2,
  HardDrive
} from 'lucide-react';
import { ActiveTab } from './Header';
import { SkyField } from '../data/sampleObservations';
import { CandidateSource } from '../types/astronomy';

interface LeftSidebarNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  fields: SkyField[];
  selectedField: SkyField;
  onSelectField: (field: SkyField) => void;
  trackedCandidates: CandidateSource[];
  activeCandidateId: string;
  onSelectCandidate: (candidate: CandidateSource) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export const LeftSidebarNav: React.FC<LeftSidebarNavProps> = ({
  activeTab,
  setActiveTab,
  fields,
  selectedField,
  onSelectField,
  trackedCandidates,
  activeCandidateId,
  onSelectCandidate,
  isCollapsed,
  onToggleCollapse
}) => {
  const [activeSection, setActiveSection] = useState<'modules' | 'missions' | 'sessions'>('modules');

  const modules = [
    { id: 'explorer' as ActiveTab, label: 'Sky Explorer', icon: Telescope, desc: '102-Band Visualizer & WCS' },
    { id: 'blink' as ActiveTab, label: 'Cosmic Blink', icon: Eye, desc: 'Temporal Motion Comparator' },
    { id: 'ai' as ActiveTab, label: 'AI Discovery', icon: Sparkles, desc: '6-Stage Extraction Pipeline' },
    { id: 'tracker' as ActiveTab, label: 'Object Tracker', icon: Compass, desc: 'Candidate Astrometry Ledger' },
    { id: 'spectral' as ActiveTab, label: 'Spectral Intelligence', icon: Layers, desc: '102 Channels (0.75-5.0μm)' },
    { id: 'planetx' as ActiveTab, label: 'Planet X Lab', icon: Orbit, desc: 'ETNO Clustering & Dynamics' },
    { id: 'multimission' as ActiveTab, label: 'Multi-Mission Lab', icon: Database, desc: 'JWST, HST, WISE, 2MASS' },
    { id: 'search' as ActiveTab, label: 'Unified Search', icon: Search, desc: 'Global Astronomical Resolver' },
    { id: 'reports' as ActiveTab, label: 'Discovery Reports', icon: FileText, desc: 'Formal PDF & CSV Export' },
    { id: 'learn' as ActiveTab, label: 'Learn & Explore', icon: BookOpen, desc: '10 Interactive Modules' },
  ];

  return (
    <aside 
      className={`relative z-20 flex flex-col border-r border-astro-700 bg-astro-950/90 backdrop-blur-xl transition-all duration-300 ease-in-out select-none ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Collapse / Expand Toggle Button */}
      <button
        onClick={onToggleCollapse}
        className="absolute -right-3 top-4 z-30 flex items-center justify-center w-6 h-6 rounded-full bg-astro-900 border border-astro-700 text-astro-muted hover:text-cyan-glow hover:border-cyan-glow shadow-md transition-all"
        title={isCollapsed ? "Expand Mission Navigation" : "Collapse Sidebar"}
      >
        {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>

      {/* Sidebar Header Sections Switcher */}
      {!isCollapsed ? (
        <div className="p-3 border-b border-astro-700/80">
          <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-astro-dim mb-2">
            RESEARCH WORKSPACE
          </div>
          <div className="grid grid-cols-3 gap-1 bg-astro-900/80 p-1 rounded-lg border border-astro-700/60 text-[10px] font-medium text-astro-muted">
            <button
              onClick={() => setActiveSection('modules')}
              className={`py-1 rounded transition-colors ${activeSection === 'modules' ? 'bg-astro-850 text-cyan-glow font-semibold shadow-xs' : 'hover:text-astro-text'}`}
            >
              Modules
            </button>
            <button
              onClick={() => setActiveSection('missions')}
              className={`py-1 rounded transition-colors ${activeSection === 'missions' ? 'bg-astro-850 text-cyan-glow font-semibold shadow-xs' : 'hover:text-astro-text'}`}
            >
              Fields
            </button>
            <button
              onClick={() => setActiveSection('sessions')}
              className={`py-1 rounded transition-colors ${activeSection === 'sessions' ? 'bg-astro-850 text-cyan-glow font-semibold shadow-xs' : 'hover:text-astro-text'}`}
            >
              Objects
            </button>
          </div>
        </div>
      ) : (
        <div className="p-3 border-b border-astro-700/80 flex justify-center">
          <HardDrive className="w-4 h-4 text-cyan-glow" />
        </div>
      )}

      {/* Navigation Content */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {activeSection === 'modules' || isCollapsed ? (
          modules.map((m) => {
            const Icon = m.icon;
            const isActive = activeTab === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setActiveTab(m.id)}
                title={isCollapsed ? m.label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                  isActive
                    ? 'bg-astro-850 text-cyan-glow border border-cyan-glow/40 shadow-glow-cyan-sm'
                    : 'text-astro-muted hover:text-astro-text hover:bg-astro-900/70 border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-glow' : 'text-astro-dim'}`} />
                {!isCollapsed && (
                  <div className="truncate flex-1">
                    <div className="text-xs font-semibold leading-tight">{m.label}</div>
                    <div className="text-[10px] text-astro-dim truncate">{m.desc}</div>
                  </div>
                )}
              </button>
            );
          })
        ) : activeSection === 'missions' ? (
          <div className="space-y-1.5 py-1">
            <div className="px-2 text-[10px] font-mono text-astro-dim uppercase">Active Sky Surveys</div>
            {fields.map((f) => {
              const isSelected = f.id === selectedField.id;
              return (
                <div
                  key={f.id}
                  onClick={() => onSelectField(f)}
                  className={`p-2.5 rounded-xl cursor-pointer border transition-all text-xs ${
                    isSelected 
                      ? 'bg-astro-850 border-cyan-glow/40 text-cyan-glow shadow-glow-cyan-sm' 
                      : 'bg-astro-900/60 border-astro-700/60 text-astro-text hover:bg-astro-850'
                  }`}
                >
                  <div className="font-semibold truncate">{f.name}</div>
                  <div className="text-[10px] font-mono text-astro-dim mt-0.5 truncate">{f.centerCoordinates.raString} | {f.centerCoordinates.decString}</div>
                  <div className="flex items-center justify-between text-[10px] text-astro-muted mt-1.5 pt-1 border-t border-astro-700/50">
                    <span>{f.category}</span>
                    <span className="font-mono text-cyan-glow">{f.epochs.length} Epochs</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-1.5 py-1">
            <div className="px-2 text-[10px] font-mono text-astro-dim uppercase">Observed Candidates</div>
            {trackedCandidates.map((c) => {
              const isSelected = c.id === activeCandidateId;
              return (
                <div
                  key={c.id}
                  onClick={() => onSelectCandidate(c)}
                  className={`p-2.5 rounded-xl cursor-pointer border transition-all text-xs ${
                    isSelected 
                      ? 'bg-astro-850 border-cyan-glow/40 text-cyan-glow shadow-glow-cyan-sm' 
                      : 'bg-astro-900/60 border-astro-700/60 text-astro-text hover:bg-astro-850'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold truncate">{c.name.split('(')[0]}</span>
                    <span className="text-[10px] font-mono text-amber-400">{c.snr.toFixed(1)}σ</span>
                  </div>
                  <div className="text-[10px] font-mono text-astro-dim mt-0.5">{c.type}</div>
                  <div className="flex items-center justify-between text-[10px] text-astro-muted mt-1.5 pt-1 border-t border-astro-700/50">
                    <span className="text-cyan-glow">{c.status}</span>
                    <span className="font-mono">{c.displacementArcsec.toFixed(2)}&quot;</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Sidebar Footer telemetry */}
      {!isCollapsed && (
        <div className="p-3 border-t border-astro-700/80 bg-astro-900/40 text-[10px] font-mono text-astro-dim">
          <div className="flex items-center justify-between mb-1">
            <span>SURVEY ENGINE</span>
            <span className="text-cyan-glow font-bold">102-CH NIR</span>
          </div>
          <div className="flex items-center justify-between">
            <span>ASTROMETRY</span>
            <span className="text-emerald-400">J2000 WCS</span>
          </div>
        </div>
      )}
    </aside>
  );
};
