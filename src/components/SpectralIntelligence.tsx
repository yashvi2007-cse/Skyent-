import React, { useState } from 'react';
import { 
  Layers, 
  Search, 
  Sliders, 
  Activity, 
  Info, 
  ExternalLink, 
  Filter,
  BarChart,
  Zap,
  Bookmark
} from 'lucide-react';
import { SPECTRAL_BANDS, REGIME_COLORS } from '../data/spectralBands';
import { SpectralBand } from '../types/astronomy';

export const SpectralIntelligence: React.FC = () => {
  const [selectedBandId, setSelectedBandId] = useState<number>(44); // NIR-044 (2.05 μm)
  const [regimeFilter, setRegimeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [spectrumModel, setSpectrumModel] = useState<'kbo' | 'browndwarf' | 'mdwarf' | 'exoplanet'>('kbo');

  const selectedBand = SPECTRAL_BANDS.find(b => b.id === selectedBandId) || SPECTRAL_BANDS[43];

  const filteredBands = SPECTRAL_BANDS.filter(b => {
    if (regimeFilter !== 'all' && b.regime !== regimeFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = b.name.toLowerCase().includes(q);
      const matchDesc = b.description.toLowerCase().includes(q);
      const matchFeat = b.primaryFeatures.some(f => f.toLowerCase().includes(q));
      if (!matchName && !matchDesc && !matchFeat) return false;
    }
    return true;
  });

  // Calculate synthetic SED points for the 102 bands based on selected model
  const spectrumPoints = SPECTRAL_BANDS.map(b => {
    const lambda = b.centerWavelength;
    let flux = 1.0;

    if (spectrumModel === 'kbo') {
      // Cold Trans-Neptunian Body (Solar reflection + water ice absorption at 1.5 & 2.0 μm)
      flux = (1 / Math.pow(lambda, 1.2)) * 15;
      if (Math.abs(lambda - 1.5) < 0.15) flux *= 0.55; // 1.5μm ice absorption
      if (Math.abs(lambda - 2.02) < 0.2) flux *= 0.42; // 2.0μm ice absorption
      if (lambda > 3.5) flux += (lambda - 3.5) * 4; // thermal tail rise
    } else if (spectrumModel === 'browndwarf') {
      // T-type Brown Dwarf with methane & water vapor bands
      flux = 20 * Math.exp(-Math.pow(lambda - 1.25, 2) / 0.3) + 18 * Math.exp(-Math.pow(lambda - 1.6, 2) / 0.2);
      if (Math.abs(lambda - 1.66) < 0.1) flux *= 0.3; // CH4 absorption
      if (Math.abs(lambda - 2.2) < 0.15) flux *= 0.25; // CH4 absorption
      if (Math.abs(lambda - 3.3) < 0.25) flux *= 0.15; // 3.3μm deep methane
      if (lambda > 4.2) flux += 12; // 4.5μm window flux peak
    } else if (spectrumModel === 'mdwarf') {
      // M-dwarf blackbody peak around 1.0-1.2 μm
      flux = (35 / Math.pow(lambda, 2.5)) * Math.exp(-0.8 / lambda);
      if (Math.abs(lambda - 2.3) < 0.1) flux *= 0.8; // CO bandhead
    } else {
      // Exoplanet Transit Depth Transmission Spectrum (ppm)
      flux = 1200 + 400 * Math.exp(-Math.pow(lambda - 1.4, 2) / 0.1) + 600 * Math.exp(-Math.pow(lambda - 2.7, 2) / 0.2);
    }

    return {
      band: b,
      wavelength: lambda,
      flux: Math.max(0.2, flux)
    };
  });

  const maxFlux = Math.max(...spectrumPoints.map(p => p.flux));

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span>Spectral Intelligence & 102 NIR Band Library</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                0.75 – 5.00 μm
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              High-resolution multi-band near-infrared characterization, molecular absorption diagnostics, and SED modeling.
            </p>
          </div>
        </div>

        {/* Model Selector for SED comparison */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400 font-medium">Astrophysical Model:</span>
          <select
            value={spectrumModel}
            onChange={(e) => setSpectrumModel(e.target.value as any)}
            className="bg-slate-800 text-slate-100 rounded-lg px-3 py-1.5 border border-slate-700 focus:border-cyan-500 font-medium"
          >
            <option value="kbo">Trans-Neptunian Icy Surface (Water-Ice Dips)</option>
            <option value="browndwarf">T/Y Sub-Stellar Brown Dwarf (Methane CH4)</option>
            <option value="mdwarf">Ultracool M-Dwarf Photosphere</option>
            <option value="exoplanet">Exoplanet Atmosphere Transmission (ppm)</option>
          </select>
        </div>
      </div>

      {/* Main Interactive SED Plot Canvas */}
      <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Spectral Energy Distribution (SED) Across 102 Spectral Channels
            </h3>
          </div>
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-cyan-400 font-semibold">Active Band: {selectedBand.name} ({selectedBand.centerWavelength} μm)</span>
            <span className="text-slate-500">Flux Units: {selectedBand.fluxUnit}</span>
          </div>
        </div>

        {/* Visual Spectral Graph */}
        <div className="relative w-full h-56 bg-slate-950 rounded-xl border border-slate-800 p-4 flex flex-col justify-end">
          {/* Grid lines */}
          <div className="absolute inset-x-4 inset-y-4 pointer-events-none flex flex-col justify-between">
            <div className="border-b border-slate-800/80 w-full" />
            <div className="border-b border-slate-800/80 w-full" />
            <div className="border-b border-slate-800/80 w-full" />
            <div className="border-b border-slate-800/80 w-full" />
          </div>

          {/* Key Molecular Labels Overlay */}
          <div className="absolute top-2 left-6 right-6 flex justify-between text-[10px] font-mono text-slate-500 pointer-events-none">
            <span>0.75 μm (Z-Band)</span>
            <span className="text-cyan-400">1.5 μm (H₂O Ice)</span>
            <span className="text-purple-400">2.0 μm (H₂O Ice)</span>
            <span className="text-amber-400">3.3 μm (CH₄ Methane)</span>
            <span className="text-rose-400">4.67 μm (CO Band)</span>
            <span>5.0 μm (Thermal M)</span>
          </div>

          {/* Interactive Spectral Bars across 102 bands */}
          <div className="relative z-10 flex items-end justify-between h-40 gap-px pt-4">
            {spectrumPoints.map(({ band, wavelength, flux }) => {
              const heightPercent = Math.max(4, (flux / maxFlux) * 100);
              const isSelected = band.id === selectedBandId;
              return (
                <div
                  key={band.id}
                  onClick={() => setSelectedBandId(band.id)}
                  title={`${band.name} (${wavelength} μm): Flux = ${flux.toFixed(2)}`}
                  className={`flex-1 transition-all cursor-pointer rounded-t hover:opacity-100 ${
                    isSelected 
                      ? 'bg-cyan-400 shadow-[0_0_12px_#00f2fe] z-20 scale-y-105' 
                      : 'bg-gradient-to-t from-indigo-700/60 to-cyan-500/70 opacity-70 hover:bg-cyan-300'
                  }`}
                  style={{ height: `${heightPercent}%` }}
                />
              );
            })}
          </div>

          {/* Selected marker indicator */}
          <div className="flex justify-between text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-800">
            <span>Short-NIR (0.75 - 1.40 μm)</span>
            <span>Medium-NIR (1.40 - 2.50 μm)</span>
            <span>Long-NIR (2.50 - 4.00 μm)</span>
            <span>Thermal-NIR (4.00 - 5.00 μm)</span>
          </div>
        </div>
      </div>

      {/* Grid: 102 Bands Search & Filter + Detailed Band Science Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: 102 Bands Catalog (6 cols) */}
        <div className="lg:col-span-6 bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              102 Near-Infrared Spectral Bands Directory
            </h3>
            <span className="text-[10px] font-mono text-cyan-400">{filteredBands.length} Channels Listed</span>
          </div>

          {/* Search & Regime Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="Search wavelength, feature (e.g. Methane)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-800 text-slate-100 text-xs rounded-xl pl-8 pr-2.5 py-1.5 border border-slate-700 focus:border-cyan-500"
              />
            </div>

            <select
              value={regimeFilter}
              onChange={(e) => setRegimeFilter(e.target.value)}
              className="bg-slate-800 text-slate-100 text-xs rounded-xl px-2.5 py-1.5 border border-slate-700 focus:border-cyan-500"
            >
              <option value="all">All Regimes (0.75 - 5.00 μm)</option>
              <option value="Short-NIR">Short-NIR (0.75 - 1.40 μm)</option>
              <option value="Medium-NIR">Medium-NIR (1.40 - 2.50 μm)</option>
              <option value="Long-NIR">Long-NIR (2.50 - 4.00 μm)</option>
              <option value="Thermal-NIR">Thermal-NIR (4.00 - 5.00 μm)</option>
            </select>
          </div>

          {/* Scrollable Bands List */}
          <div className="space-y-1.5 max-h-[440px] overflow-y-auto pr-1">
            {filteredBands.map((band) => {
              const isSelected = band.id === selectedBandId;
              return (
                <div
                  key={band.id}
                  onClick={() => setSelectedBandId(band.id)}
                  className={`p-2.5 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-cyan-500/20 border-cyan-400 shadow-md ring-1 ring-cyan-500/50'
                      : 'bg-slate-800/60 border-slate-700/80 hover:bg-slate-800 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-white">{band.name}</span>
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${REGIME_COLORS[band.regime]}`}>
                        {band.regime}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-cyan-400 font-semibold">
                      {band.centerWavelength.toFixed(3)} μm
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1">
                    <span className="truncate max-w-[280px]">
                      {band.primaryFeatures.slice(0, 2).join(' • ')}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">Δλ: {band.bandwidth}μm</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Selected Band Deep Science Profile (6 cols) */}
        <div className="lg:col-span-6 bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <span className="text-[10px] font-mono text-cyan-400 font-semibold">BAND #{selectedBand.id} OF 102</span>
              <h3 className="text-base font-bold text-white">{selectedBand.name}</h3>
            </div>
            <span className={`text-xs px-2.5 py-1 rounded-lg font-mono border font-semibold ${REGIME_COLORS[selectedBand.regime]}`}>
              {selectedBand.regime}
            </span>
          </div>

          {/* Technical Specs */}
          <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-950/70 p-3 rounded-xl border border-slate-800">
            <div>
              <span className="text-slate-500 block text-[10px]">Central Wavelength (λ₀):</span>
              <span className="text-cyan-300 font-semibold">{selectedBand.centerWavelength.toFixed(3)} μm</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Bandwidth (FWHM):</span>
              <span className="text-teal-300 font-semibold">{selectedBand.bandwidth} μm</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Effective Range:</span>
              <span className="text-slate-200">{selectedBand.range}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Calibration Unit:</span>
              <span className="text-amber-400">{selectedBand.fluxUnit}</span>
            </div>
          </div>

          {/* Scientific Importance Description */}
          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Astronomical Science Context:
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
              {selectedBand.description}
            </p>
          </div>

          {/* Molecular & Elemental Signatures */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Diagnostic Molecular & Atomic Transitions:
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {selectedBand.primaryFeatures.map((f, idx) => (
                <div key={idx} className="px-2.5 py-1 rounded-lg bg-cyan-950/60 text-cyan-300 text-xs font-mono border border-cyan-800/80 flex items-center gap-1.5">
                  <Zap className="w-3 h-3 text-cyan-400" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Scientific Comparison Guidance */}
          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs space-y-1.5">
            <span className="font-semibold text-slate-300 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-cyan-400" /> Multi-Band Diagnostic Tip:
            </span>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Comparing observations between Band 44 (2.05 μm) and Band 65 (2.75 μm) enables direct discrimination between volatile water-ice mantles on Trans-Neptunian objects and carbon-rich silicates on main-belt asteroids.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

