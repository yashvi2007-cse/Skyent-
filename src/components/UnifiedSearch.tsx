import React, { useState } from 'react';
import { 
  Search, 
  Compass, 
  Database, 
  ExternalLink, 
  Filter, 
  Sparkles, 
  Eye, 
  Layers, 
  Telescope,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';
import { SkyField } from '../data/sampleObservations';

interface UnifiedSearchProps {
  fields: SkyField[];
  onSelectFieldAndTab: (field: SkyField, tab: 'explorer' | 'blink' | 'ai' | 'spectral' | 'planetx') => void;
}

export const UnifiedSearch: React.FC<UnifiedSearchProps> = ({
  fields,
  onSelectFieldAndTab
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const catalogTargets = [
    {
      name: 'Sector PX-09 — Outer Kuiper Belt Perturbation Zone',
      designation: 'SKYENT-SURVEY-PX09',
      category: 'Outer Solar System & Planet X',
      raString: "05h 12m 44.2s",
      decString: "+16° 30' 12.0\"",
      raDeg: 78.1842,
      decDeg: 16.5033,
      spectralType: 'Infrared Survey Field',
      distance: '~470 AU (Candidate)',
      epochsCount: 3,
      associatedFieldId: 'field-px-09',
      description: 'Contains anomalous slow-moving candidate SKYENT-CAND-2026-PX9 aligned with perihelion argument cluster.'
    },
    {
      name: 'TRAPPIST-1 Ultracool M-Dwarf Planetary System',
      designation: '2MASS J23062928-0502285',
      category: 'Exoplanet & Ultracool Star',
      raString: "23h 06m 29.3s",
      decString: "-05° 02' 28.5\"",
      raDeg: 346.6221,
      decDeg: -5.0414,
      spectralType: 'M8V Ultracool Dwarf',
      distance: '12.47 pc (40.7 ly)',
      epochsCount: 2,
      associatedFieldId: 'field-trappist-1',
      description: 'Host of seven transiting terrestrial Earth-sized exoplanets in resonant chain.'
    },
    {
      name: 'Orion Nebula Star-Forming Cluster M42',
      designation: 'NGC 1976 / Trapezium Cluster',
      category: 'Star Formation & Nebulae',
      raString: "05h 35m 17.3s",
      decString: "-05° 23' 28.0\"",
      raDeg: 83.8221,
      decDeg: -5.3911,
      spectralType: 'Protostellar Cloud',
      distance: '412 pc (1,344 ly)',
      epochsCount: 2,
      associatedFieldId: 'field-orion-m42',
      description: 'Dense protostellar nursery with episodic Class I young stellar object outbursts.'
    },
    {
      name: 'Sedna (90377 Sedna) Extreme TNO',
      designation: '2003 VB12 / MPC 90377',
      category: 'Outer Solar System & Planet X',
      raString: "03h 49m 11.2s",
      decString: "+07° 54' 38.0\"",
      raDeg: 57.2967,
      decDeg: 7.9106,
      spectralType: 'Detached Sednoid',
      distance: '84.2 AU (Perihelion: 76.2 AU)',
      epochsCount: 3,
      associatedFieldId: 'field-px-09',
      description: 'Archetypal extreme trans-Neptunian object demonstrating perihelion argument clustering.'
    }
  ];

  const filteredTargets = catalogTargets.filter(item => {
    if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesig = item.designation.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      if (!matchName && !matchDesig && !matchDesc) return false;
    }
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Search Header */}
      <div className="bg-astro-900/90 p-4 rounded-2xl border border-astro-700 shadow-md space-y-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-glow">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-astro-text flex items-center gap-2">
              <span>Unified Astronomical Object Resolver</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-astro-950 text-cyan-glow border border-astro-700">
                GLOBAL RESOLVER
              </span>
            </h2>
            <p className="text-xs text-astro-muted">
              Query objects by astronomical designation, equatorial J2000 coordinates, or survey field, with deep links to scientific tools.
            </p>
          </div>
        </div>

        {/* Input Bar */}
        <div className="flex flex-col sm:flex-row gap-2 pt-1">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-cyan-glow absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by catalog designation (2MASS, NGC, PX-09), target name, or coordinates..."
              className="w-full bg-astro-950 text-astro-text text-xs rounded-xl pl-10 pr-4 py-2.5 border border-astro-700 focus:border-cyan-glow"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-astro-850 text-astro-text text-xs rounded-xl px-3 py-2 border border-astro-700 focus:border-cyan-glow"
          >
            <option value="all">All Astronomical Categories</option>
            <option value="Outer Solar System & Planet X">Outer Solar System & Planet X</option>
            <option value="Exoplanet & Ultracool Star">Exoplanet & Ultracool Star</option>
            <option value="Star Formation & Nebulae">Star Formation & Nebulae</option>
          </select>
        </div>
      </div>

      {/* Results List */}
      <div className="space-y-3">
        {filteredTargets.map((target, idx) => {
          const associatedField = fields.find(f => f.id === target.associatedFieldId) || fields[0];
          return (
            <div key={idx} className="bg-astro-900/90 rounded-2xl border border-astro-700 p-4 shadow-md space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-astro-text">{target.name}</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] font-mono text-cyan-glow">{target.designation}</span>
                    <span className="text-astro-dim">•</span>
                    <span className="text-[10px] font-mono text-astro-muted">{target.category}</span>
                  </div>
                </div>

                <div className="text-right font-telemetry text-xs">
                  <div className="text-cyan-glow font-semibold">RA {target.raString}</div>
                  <div className="text-blue-accent font-semibold">DEC {target.decString}</div>
                </div>
              </div>

              <p className="text-xs text-astro-muted leading-relaxed">
                {target.description}
              </p>

              {/* Action Links into Tools */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-astro-700/60 text-xs">
                <span className="font-telemetry text-[11px] text-astro-dim">
                  Distance: <strong className="text-astro-text">{target.distance}</strong>
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onSelectFieldAndTab(associatedField, 'explorer')}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-astro-850 hover:bg-astro-800 text-cyan-glow border border-astro-700 text-[11px] font-medium transition-colors"
                  >
                    <Telescope className="w-3 h-3" />
                    <span>View in Explorer</span>
                  </button>

                  <button
                    onClick={() => onSelectFieldAndTab(associatedField, 'blink')}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-astro-850 hover:bg-astro-800 text-astro-text border border-astro-700 text-[11px] font-medium transition-colors"
                  >
                    <Eye className="w-3 h-3" />
                    <span>Blink</span>
                  </button>

                  {target.category.includes('Planet X') && (
                    <button
                      onClick={() => onSelectFieldAndTab(associatedField, 'planetx')}
                      className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-cyan-950 text-cyan-glow border border-cyan-800 text-[11px] font-medium"
                    >
                      <Compass className="w-3 h-3" />
                      <span>Planet X Lab</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
