import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Telescope, 
  Eye, 
  Sparkles, 
  Compass, 
  Layers, 
  Orbit, 
  Database, 
  FileText, 
  BookOpen, 
  UploadCloud, 
  Moon, 
  Sun,
  X,
  Sliders,
  ChevronRight
} from 'lucide-react';
import { ActiveTab } from './Header';
import { SkyField } from '../data/sampleObservations';
import { CandidateSource } from '../types/astronomy';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tab: ActiveTab) => void;
  fields: SkyField[];
  onSelectField: (field: SkyField) => void;
  candidates: CandidateSource[];
  onSelectCandidate: (candidate: CandidateSource) => void;
  onOpenFITS: () => void;
  onToggleNightVision: () => void;
  nightVision: boolean;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectTab,
  fields,
  onSelectField,
  candidates,
  onSelectCandidate,
  onOpenFITS,
  onToggleNightVision,
  nightVision
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const actions = [
    { id: 'tab-explorer', title: 'Open Sky Explorer', category: 'Navigation', icon: Telescope, action: () => { onSelectTab('explorer'); onClose(); } },
    { id: 'tab-blink', title: 'Open Cosmic Blink Comparator', category: 'Navigation', icon: Eye, action: () => { onSelectTab('blink'); onClose(); } },
    { id: 'tab-ai', title: 'Open AI Discovery Pipeline', category: 'Navigation', icon: Sparkles, action: () => { onSelectTab('ai'); onClose(); } },
    { id: 'tab-tracker', title: 'Open Object Tracker', category: 'Navigation', icon: Compass, action: () => { onSelectTab('tracker'); onClose(); } },
    { id: 'tab-spectral', title: 'Open Spectral Intelligence (102 NIR Channels)', category: 'Navigation', icon: Layers, action: () => { onSelectTab('spectral'); onClose(); } },
    { id: 'tab-planetx', title: 'Open Planet X & ETNO Workbench', category: 'Navigation', icon: Orbit, action: () => { onSelectTab('planetx'); onClose(); } },
    { id: 'tab-multimission', title: 'Open Multi-Mission Data Lab', category: 'Navigation', icon: Database, action: () => { onSelectTab('multimission'); onClose(); } },
    { id: 'tab-search', title: 'Open Unified Astronomical Search', category: 'Navigation', icon: Search, action: () => { onSelectTab('search'); onClose(); } },
    { id: 'tab-reports', title: 'Open Discovery Reports', category: 'Navigation', icon: FileText, action: () => { onSelectTab('reports'); onClose(); } },
    { id: 'tab-learn', title: 'Open Learn & Explore Courseware', category: 'Navigation', icon: BookOpen, action: () => { onSelectTab('learn'); onClose(); } },
    { id: 'action-fits', title: 'Inspect FITS Header / Upload Astronomical File', category: 'Tool', icon: UploadCloud, action: () => { onOpenFITS(); onClose(); } },
    { id: 'action-nv', title: nightVision ? 'Switch to Standard Dark Mode' : 'Toggle Red Light Observatory Mode', category: 'Setting', icon: nightVision ? Sun : Moon, action: () => { onToggleNightVision(); onClose(); } },
  ];

  const fieldActions = fields.map(f => ({
    id: `field-${f.id}`,
    title: `Load Target Field: ${f.name}`,
    category: 'Sky Field',
    icon: Telescope,
    action: () => { onSelectField(f); onSelectTab('explorer'); onClose(); }
  }));

  const candidateActions = candidates.map(c => ({
    id: `cand-${c.id}`,
    title: `Inspect Candidate: ${c.id} (${c.type})`,
    category: 'Candidate',
    icon: Compass,
    action: () => { onSelectCandidate(c); onSelectTab('tracker'); onClose(); }
  }));

  const allItems = [...actions, ...fieldActions, ...candidateActions];
  const filteredItems = allItems.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) || 
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % (filteredItems.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/75 backdrop-blur-md">
      <div 
        className="w-full max-w-2xl bg-astro-900 border border-astro-700 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-astro-700 gap-3">
          <Search className="w-5 h-5 text-cyan-glow shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelectedIndex(0); }}
            placeholder="Type a command, target field (PX-09, TRAPPIST-1), or candidate..."
            className="w-full bg-transparent text-sm text-astro-text placeholder-astro-dim focus:outline-none font-sans"
          />
          <kbd className="px-2 py-0.5 text-[10px] font-mono text-astro-muted bg-astro-850 border border-astro-700 rounded">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {filteredItems.length === 0 ? (
            <div className="py-8 text-center text-xs text-astro-muted">
              No astronomical commands or targets found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer text-xs transition-colors ${
                    isSelected 
                      ? 'bg-cyan-950 text-cyan-glow border border-cyan-800' 
                      : 'text-astro-text hover:bg-astro-850 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-cyan-glow' : 'text-astro-muted'}`} />
                    <span className="font-medium">{item.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-astro-800 text-astro-muted border border-astro-700">
                      {item.category}
                    </span>
                    <ChevronRight className={`w-3.5 h-3.5 ${isSelected ? 'opacity-100 text-cyan-glow' : 'opacity-0'}`} />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer shortcuts hint */}
        <div className="flex items-center justify-between px-4 py-2 border-t border-astro-700 bg-astro-950 text-[11px] font-mono text-astro-dim">
          <div className="flex items-center gap-3">
            <span><kbd className="text-astro-muted font-bold">↑↓</kbd> navigate</span>
            <span><kbd className="text-astro-muted font-bold">↵</kbd> select</span>
            <span><kbd className="text-astro-muted font-bold">esc</kbd> close</span>
          </div>
          <span className="text-cyan-glow">SKYENT 2.0 MISSION RUNNER</span>
        </div>
      </div>
    </div>
  );
};
