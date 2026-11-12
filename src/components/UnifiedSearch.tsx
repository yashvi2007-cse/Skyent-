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
  Clock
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
  const [archiveFilter, setArchiveFilter] = useState('all');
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
      spectralType: 'Infrared Multi-Band Survey Field',
      distance: '~470 AU (Candidate Heliocentric Orbit)',
      archiveSource: 'Primary Infrared Archive / Space Telescope Archive',
      epochsCount: 3,
      associatedFieldId: 'field-px-09',
      description: 'Contains anomalous slow-moving trans-Neptunian candidate SKYENT-CAND-2026-PX9 aligned with perihelion argument cluster.'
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
      distance: '12.47 parsecs (40.7 light-years)',
      archiveSource: 'Exoplanet Archive / Spitzer / HST',
      epochsCount: 2,
      associatedFieldId: 'field-trappist-1',
      description: 'Host of seven transiting terrestrial Earth-sized exoplanets in orbital resonant chain.'
    },
    {
      name: 'Orion Nebula Star-Forming Cluster M42',
      designation: 'NGC 1976 / Trapezium Cluster',
      category: 'Star Formation & Nebulae',
      raString: "05h 35m 17.3s",
      decString: "-05° 23' 28.0\"",
      raDeg: 83.8221,
      decDeg: -5.3911,
      spectralType: 'O6p / B0.5V Complex Protostellar Cloud',
      distance: '412 parsecs (1,344 light-years)',
      archiveSource: 'Primary Infrared Archive / JWST',
      epochsCount: 2,
      associatedFieldId: 'field-orion-m42',
      description: 'Dense protostellar nursery with episodic Class I young stellar object outbursts.'
    },
    {
      name: 'Proxima Centauri Flare Star & Planetary Host',
      designation: 'Alpha Centauri C / Gaia DR3 5853498713190525696',
      category: 'Exoplanet & Ultracool Star',
      raString: "14h 29m 42.9s",
      decString: "-62° 40' 46.1\"",
      raDeg: 217.4287,
      decDeg: -62.6795,
      spectralType: 'M5.5Ve Flare Star',
      distance: '1.301 parsecs (4.24 light-years)',
      archiveSource: 'Space Telescope Archive / TESS',
      epochsCount: 4,
      associatedFieldId: 'field-trappist-1',
      description: 'Nearest stellar neighbor to the Solar System, high proper motion (3.85"/yr).'
    },
    {
      name: 'Sedna (90377 Sedna) Extreme TNO',
      designation: '2003 VB12 / Minor Planet Center 90377',
      category: 'Outer Solar System & Planet X',
      raString: "03h 49m 11.2s",
      decString: "+07° 54' 38.0\"",
      raDeg: 57.2967,
      decDeg: 7.9106,
      spectralType: 'Detached Sednoid / Water-Methane Ice Surface',
      distance: '84.2 AU (Perihelion: 76.2 AU, Aphelion: 937 AU)',
      archiveSource: 'Primary Infrared Archive / WISE',
      epochsCount: 2,
      associatedFieldId: 'field-px-09',
      description: 'Archetypal extreme trans-Neptunian object whose orbital alignment motivates Planet X hypothesis.'
    }
  ];

  const filtered = catalogTargets.filter(item => {
    if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesig = item.designation.toLowerCase().includes(q);
      const matchRA = item.raString.toLowerCase().includes(q);
      const matchDec = item.decString.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      if (!matchName && !matchDesig && !matchRA && !matchDec && !matchDesc) return false;
    }
    return true;
  });

  const handleSelectTarget = (target: typeof catalogTargets[0], tab: 'explorer' | 'blink' | 'ai' | 'spectral' | 'planetx') => {
    const f = fields.find(field => field.id === target.associatedFieldId) || fields[0];
    onSelectFieldAndTab(f, tab);
  };

  return (
    <div className="space-y-4">
      {/* Search Header */}
      <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span>Unified Astronomical Catalog & Coordinate Search</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                UNIVERSAL RESOLVER
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Query objects by astronomical designation, equatorial J2000 coordinates, or survey fields across federated archives.
            </p>
          </div>
        </div>

        {/* Search Input Bar with Quick Presets */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search celestial target by name (e.g. TRAPPIST-1, Sedna) or coordinates (e.g. 05h 12m 44s +16° 30')..."
            className="w-full bg-slate-950/80 text-slate-100 text-sm rounded-xl pl-11 pr-24 py-3 border border-slate-700/80 focus:outline-none focus:border-cyan-500 shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-3 text-xs text-slate-400 hover:text-slate-200"
            >
              Clear
            </button>
          )}
        </div>

        {/* Quick Suggestion Pills */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-slate-400 text-[11px]">Quick Queries:</span>
          {['Sector PX-09', 'TRAPPIST-1', 'Orion M42', 'Sedna', '05h 12m 44.2s'].map((chip) => (
            <button
              key={chip}
              onClick={() => setSearchQuery(chip)}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[11px] font-mono border border-slate-700 transition-colors"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800 text-xs">
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-400">Category Filter:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-slate-800 text-slate-200 rounded-lg px-2.5 py-1 border border-slate-700 focus:border-cyan-500"
            >
              <option value="all">All Astronomical Categories</option>
              <option value="Outer Solar System & Planet X">Outer Solar System & Planet X</option>
              <option value="Exoplanet & Ultracool Star">Exoplanet & Ultracool Star</option>
              <option value="Star Formation & Nebulae">Star Formation & Nebulae</option>
            </select>
          </div>

          <span className="text-slate-400 font-mono text-[11px]">
            Displaying {filtered.length} Resolved Astronomical Records
          </span>
        </div>
      </div>

      {/* Search Results List */}
      <div className="space-y-3">
        {filtered.map((item, index) => (
          <div
            key={index}
            className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-white text-sm">{item.name}</h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                    {item.category}
                  </span>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  {item.designation} • {item.spectralType}
                </div>
              </div>

              {/* Scientific Transparency Badge */}
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-950/40 px-2.5 py-1 rounded-lg border border-emerald-800/60">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Source: {item.archiveSource}</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {item.description}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs font-mono bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 text-slate-300">
              <div>
                <span className="text-slate-500 text-[10px] block">RA (J2000):</span>
                <span className="text-cyan-300">{item.raString}</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Dec (J2000):</span>
                <span className="text-teal-300">{item.decString}</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Distance / Heliocentric:</span>
                <span className="text-slate-200">{item.distance}</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Available Epochs:</span>
                <span className="text-amber-400 font-bold">{item.epochsCount} Epochs</span>
              </div>
            </div>

            {/* Quick Action Navigation Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                onClick={() => handleSelectTarget(item, 'explorer')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-medium border border-cyan-500/30 transition-all"
              >
                <Telescope className="w-3.5 h-3.5" />
                <span>Open in Sky Explorer</span>
              </button>

              <button
                onClick={() => handleSelectTarget(item, 'blink')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-300 text-xs font-medium border border-teal-500/30 transition-all"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Compare Epochs in Cosmic Blink</span>
              </button>

              <button
                onClick={() => handleSelectTarget(item, 'ai')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-300 text-xs font-medium border border-indigo-500/30 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Run AI Discovery Scan</span>
              </button>

              {item.category === 'Outer Solar System & Planet X' && (
                <button
                  onClick={() => handleSelectTarget(item, 'planetx')}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-semibold border border-amber-500/40 transition-all"
                >
                  <span>Investigate in Planet X Lab</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

