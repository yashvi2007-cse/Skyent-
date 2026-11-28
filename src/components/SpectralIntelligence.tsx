import React, { useState } from 'react';
import { 
  Layers, 
  Search, 
  Activity, 
  Info, 
  Sparkles,
  Tag
} from 'lucide-react';
import { SPECTRAL_BANDS, REGIME_COLORS } from '../data/spectralBands';

export const SpectralIntelligence: React.FC = () => {
  const [selectedBandId, setSelectedBandId] = useState<number>(44); // NIR-044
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
      const matchWave = b.centerWavelength.toString().includes(q);
      if (!matchName && !matchDesc && !matchFeat && !matchWave) return false;
    }
    return true;
  });

  // Calculate synthetic SED points for the 102 bands based on selected model
  const spectrumPoints = SPECTRAL_BANDS.map(b => {
    const lambda = b.centerWavelength;
    let flux = 1.0;

    if (spectrumModel === 'kbo') {
      flux = (1 / Math.pow(lambda, 1.2)) * 15;
      if (Math.abs(lambda - 1.5) < 0.15) flux *= 0.55; // 1.5μm ice absorption
      if (Math.abs(lambda - 2.02) < 0.2) flux *= 0.42; // 2.0μm ice absorption
      if (lambda > 3.5) flux += (lambda - 3.5) * 4; // thermal tail rise
    } else if (spectrumModel === 'browndwarf') {
      flux = 20 * Math.exp(-Math.pow(lambda - 1.25, 2) / 0.3) + 18 * Math.exp(-Math.pow(lambda - 1.6, 2) / 0.2);
      if (Math.abs(lambda - 1.66) < 0.1) flux *= 0.3;
      if (Math.abs(lambda - 2.2) < 0.15) flux *= 0.25;
      if (Math.abs(lambda - 3.3) < 0.25) flux *= 0.15;
      if (lambda > 4.2) flux += 12;
    } else if (spectrumModel === 'mdwarf') {
      flux = (35 / Math.pow(lambda, 2.5)) * Math.exp(-0.8 / lambda);
      if (Math.abs(lambda - 2.3) < 0.1) flux *= 0.8;
    } else {
      flux = 1200 + 400 * Math.exp(-Math.pow(lambda - 1.4, 2) / 0.1) + 600 * Math.exp(-Math.pow(lambda - 2.7, 2) / 0.2);
    }

    return {
      band: b,
      wavelength: lambda,
      flux: Math.max(0.2, flux)
    };
  });

  const maxFlux = Math.max(...spectrumPoints.map(p => p.flux));

  const regimeBadgeClass = (regime: string) => {
    switch (regime) {
      case 'Short-NIR':
        return 'bg-cyan-950/90 text-cyan-300 border-cyan-800/80';
      case 'Medium-NIR':
        return 'bg-blue-950/90 text-blue-300 border-blue-800/80';
      case 'Long-NIR':
        return 'bg-purple-950/90 text-purple-300 border-purple-800/80';
      case 'Thermal-NIR':
        return 'bg-rose-950/90 text-rose-300 border-rose-800/80';
      default:
        return 'bg-astro-850 text-astro-muted border-astro-700';
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-astro-900/75 backdrop-blur-md p-4 rounded-2xl border border-astro-700 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-950/80 border border-purple-800 text-purple-400">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-astro-text flex items-center gap-2">
              <span>Spectral Intelligence &amp; 102 NIR Band Library</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950/80 text-purple-300 border border-purple-800/80">
                0.75 – 5.00 μm
              </span>
            </h2>
            <p className="text-xs text-astro-muted">
              High-resolution multi-band near-infrared characterization, molecular absorption diagnostics, and SED modeling.
            </p>
          </div>
        </div>

        {/* Model Selector */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-astro-muted font-medium">Astrophysical Model:</span>
          <select
            value={spectrumModel}
            onChange={(e) => setSpectrumModel(e.target.value as any)}
            className="bg-astro-850 text-astro-text rounded-xl px-3 py-1.5 border border-astro-700 focus:border-cyan-glow font-medium"
          >
            <option value="kbo">Trans-Neptunian Icy Surface (Water-Ice Dips)</option>
            <option value="browndwarf">T/Y Sub-Stellar Brown Dwarf (Methane CH4)</option>
            <option value="mdwarf">Ultracool M-Dwarf Photosphere</option>
            <option value="exoplanet">Exoplanet Atmosphere Transmission (ppm)</option>
          </select>
        </div>
      </div>

      {/* Main Interactive SED Plot Canvas */}
      <div className="bg-astro-900/75 backdrop-blur-md rounded-2xl border border-astro-700 p-4 space-y-3 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-astro-700">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-glow" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-astro-text font-mono">
              Spectral Energy Distribution (SED) Across 102 Spectral Channels
            </h3>
          </div>
          <div className="flex items-center gap-3 text-xs font-telemetry">
            <span className="text-cyan-glow font-semibold">
              Active Band: {selectedBand.name} ({selectedBand.centerWavelength.toFixed(3)} μm)
            </span>
            <span className="text-astro-dim">Flux Units: {selectedBand.fluxUnit}</span>
          </div>
        </div>

        {/* Visual Spectral Graph */}
        <div className="relative w-full h-60 bg-astro-950/90 rounded-xl border border-astro-700 p-4 pt-7 pb-7 flex flex-col justify-end">
          {/* Grid lines */}
          <div className="absolute inset-x-4 inset-y-6 pointer-events-none flex flex-col justify-between">
            <div className="border-b border-astro-700/40 w-full" />
            <div className="border-b border-astro-700/40 w-full" />
            <div className="border-b border-astro-700/40 w-full" />
            <div className="border-b border-astro-700/40 w-full" />
          </div>

          {/* Molecular Absorption Indicators (Top) */}
          <div className="absolute top-2 left-5 right-5 flex justify-between text-[10px] font-mono text-astro-dim pointer-events-none">
            <span>0.75 μm (Z-Band)</span>
            <span className="text-cyan-glow">1.5 μm (H₂O Ice)</span>
            <span className="text-blue-accent">2.0 μm (H₂O Ice)</span>
            <span className="text-amber-400">3.3 μm (CH₄ Methane)</span>
            <span className="text-rose-400">4.67 μm (CO Band)</span>
            <span>5.0 μm (Thermal M)</span>
          </div>

          {/* 102 Interactive Gradient Bars */}
          <div className="relative z-10 flex items-end justify-between h-40 gap-[2px]">
            {spectrumPoints.map(({ band, wavelength, flux }) => {
              const heightPercent = Math.max(6, (flux / maxFlux) * 100);
              const isSelected = band.id === selectedBandId;
              return (
                <div
                  key={band.id}
                  onClick={() => setSelectedBandId(band.id)}
                  title={`${band.name}: ${wavelength.toFixed(3)} μm (Flux: ${flux.toFixed(2)})`}
                  className="flex-1 h-full flex items-end cursor-pointer group"
                >
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className={`w-full transition-all duration-150 rounded-t-sm ${
                      isSelected
                        ? 'bg-gradient-to-t from-blue-accent via-cyan-glow to-white shadow-[0_0_14px_rgba(85,221,245,0.9)]'
                        : 'bg-gradient-to-t from-[#13294B] via-[#1E568F] to-[#3B9EC4] opacity-85 group-hover:opacity-100 group-hover:from-blue-accent group-hover:to-cyan-glow'
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* Spectral Regime Axis Labels (Bottom) */}
          <div className="absolute bottom-2 left-5 right-5 flex justify-between text-[10px] font-mono text-astro-dim pointer-events-none">
            <span>Short-NIR (0.75 – 1.40 μm)</span>
            <span>Medium-NIR (1.40 – 2.50 μm)</span>
            <span>Long-NIR (2.50 – 4.00 μm)</span>
            <span>Thermal-NIR (4.00 – 5.00 μm)</span>
          </div>
        </div>
      </div>

      {/* Bottom 2-Column Section: 102 NIR Spectral Bands Directory + Active Band Detail Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: 102 Spectral Bands Directory (6 cols) */}
        <div className="lg:col-span-6 bg-astro-900/75 backdrop-blur-md rounded-2xl border border-astro-700 p-4 space-y-3 shadow-md">
          <div className="flex items-center justify-between pb-2 border-b border-astro-700">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-astro-text font-mono">
              102 Near-Infrared Spectral Bands Directory
            </h3>
            <span className="text-[11px] font-mono text-cyan-glow">
              {filteredBands.length} Channels Listed
            </span>
          </div>

          {/* Search & Regime Filter Row */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <div className="sm:col-span-7 relative">
              <Search className="w-3.5 h-3.5 text-astro-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search wavelength, feature (e.g. Methane)..."
                className="w-full bg-astro-950 text-astro-text text-xs rounded-xl pl-8 pr-3 py-2 border border-astro-700 focus:outline-none focus:border-cyan-glow"
              />
            </div>

            <div className="sm:col-span-5">
              <select
                value={regimeFilter}
                onChange={(e) => setRegimeFilter(e.target.value)}
                className="w-full bg-astro-950 text-astro-text text-xs rounded-xl px-3 py-2 border border-astro-700 focus:outline-none focus:border-cyan-glow"
              >
                <option value="all">All Regimes (0.75 - 5.00 μm)</option>
                <option value="Short-NIR">Short-NIR (0.75 - 1.40 μm)</option>
                <option value="Medium-NIR">Medium-NIR (1.40 - 2.50 μm)</option>
                <option value="Long-NIR">Long-NIR (2.50 - 4.00 μm)</option>
                <option value="Thermal-NIR">Thermal-NIR (4.00 - 5.00 μm)</option>
              </select>
            </div>
          </div>

          {/* Scrollable Directory List */}
          <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
            {filteredBands.map((b) => {
              const isSelected = b.id === selectedBandId;
              return (
                <div
                  key={b.id}
                  onClick={() => setSelectedBandId(b.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-astro-850 border-cyan-glow shadow-glow-cyan-sm'
                      : 'bg-astro-950/70 border-astro-700/80 hover:bg-astro-850/70 hover:border-astro-600'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold font-mono ${isSelected ? 'text-cyan-glow' : 'text-astro-text'}`}>
                        {b.name}
                      </span>
                      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${regimeBadgeClass(b.regime)}`}>
                        {b.regime}
                      </span>
                    </div>
                    <div className="text-[11px] text-astro-muted truncate mt-1">
                      {b.primaryFeatures.join(' • ')}
                    </div>
                  </div>

                  <div className="text-right shrink-0 font-telemetry">
                    <div className="text-xs font-bold text-cyan-glow">{b.centerWavelength.toFixed(3)} μm</div>
                    <div className="text-[10px] text-astro-dim">Δλ: {b.bandwidth.toFixed(3)}μm</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Selected Band Detail Inspector Card (6 cols) */}
        <div className="lg:col-span-6 bg-astro-900/75 backdrop-blur-md rounded-2xl border border-astro-700 p-5 space-y-4 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            {/* Header */}
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-astro-700">
              <div>
                <div className="text-[10px] font-mono text-cyan-glow uppercase tracking-wider font-bold">
                  BAND #{selectedBand.id} OF 102
                </div>
                <h3 className="text-xl font-bold text-white mt-0.5 font-mono">
                  {selectedBand.name}
                </h3>
              </div>

              <span className={`text-xs font-mono px-2.5 py-1 rounded-lg border ${regimeBadgeClass(selectedBand.regime)}`}>
                {selectedBand.regime}
              </span>
            </div>

            {/* 4-Metric Spec Grid */}
            <div className="grid grid-cols-2 gap-3 font-telemetry">
              <div className="p-3.5 rounded-xl bg-astro-950/80 border border-astro-700/80">
                <div className="text-[11px] text-astro-muted font-sans">Central Wavelength (λ₀):</div>
                <div className="text-sm font-bold text-cyan-glow mt-1">
                  {selectedBand.centerWavelength.toFixed(3)} μm
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-astro-950/80 border border-astro-700/80">
                <div className="text-[11px] text-astro-muted font-sans">Bandwidth (FWHM):</div>
                <div className="text-sm font-bold text-astro-text mt-1">
                  {selectedBand.bandwidth.toFixed(3)} μm
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-astro-950/80 border border-astro-700/80">
                <div className="text-[11px] text-astro-muted font-sans">Effective Range:</div>
                <div className="text-sm font-bold text-astro-text mt-1">
                  {selectedBand.range}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-astro-950/80 border border-astro-700/80">
                <div className="text-[11px] text-astro-muted font-sans">Calibration Unit:</div>
                <div className="text-sm font-bold text-amber-400 mt-1">
                  {selectedBand.fluxUnit}
                </div>
              </div>
            </div>

            {/* Astronomical Science Context */}
            <div className="p-4 rounded-xl bg-astro-950/75 border border-astro-700/80 space-y-2.5">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-astro-dim uppercase tracking-wider font-bold">
                <Info className="w-3.5 h-3.5 text-cyan-glow" />
                <span>Astronomical Science Context:</span>
              </div>
              <p className="text-xs text-astro-muted leading-relaxed">
                {selectedBand.description}
              </p>

              <div className="pt-2 border-t border-astro-700/50 flex flex-wrap gap-1.5">
                {selectedBand.primaryFeatures.map((feat, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded bg-astro-900 text-cyan-glow border border-astro-700"
                  >
                    <Tag className="w-2.5 h-2.5" />
                    {feat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-astro-dim pt-2 border-t border-astro-700/60">
            <span>REGIME COLOR CODING: <span style={{ color: REGIME_COLORS[selectedBand.regime] }}>●</span> {selectedBand.regime.toUpperCase()}</span>
            <span>0.75 – 5.00 μm COVERAGE</span>
          </div>
        </div>
      </div>
    </div>
  );
};
