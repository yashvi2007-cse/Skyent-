import React, { useState } from 'react';
import { 
  Info, 
  ChevronRight, 
  ChevronLeft, 
  Compass, 
  Layers, 
  Activity, 
  Tag, 
  FileText, 
  Download,
  AlertTriangle,
  Sliders,
  ExternalLink,
  HelpCircle,
  Eye
} from 'lucide-react';
import { SkyField } from '../data/sampleObservations';
import { CandidateSource } from '../types/astronomy';
import { SPECTRAL_BANDS } from '../data/spectralBands';

interface RightInspectorPanelProps {
  selectedField: SkyField;
  activeCandidate?: CandidateSource;
  activeBandId?: number;
  onNavigateToCandidate?: (candidate: CandidateSource) => void;
  onNavigateToReports?: (candidate: CandidateSource) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export const RightInspectorPanel: React.FC<RightInspectorPanelProps> = ({
  selectedField,
  activeCandidate,
  activeBandId = 44,
  onNavigateToCandidate,
  onNavigateToReports,
  isCollapsed,
  onToggleCollapse
}) => {
  const [activeTab, setActiveTab] = useState<'object' | 'observation' | 'spectral'>('object');
  const currentEpoch = selectedField.epochs[selectedField.epochs.length - 1] || selectedField.epochs[0];
  const activeBand = SPECTRAL_BANDS.find(b => b.id === activeBandId) || SPECTRAL_BANDS[43];

  return (
    <aside 
      className={`relative z-20 flex flex-col border-l border-astro-700 bg-astro-950/90 backdrop-blur-xl transition-all duration-300 ease-in-out select-none ${
        isCollapsed ? 'w-12' : 'w-80'
      }`}
    >
      {/* Collapse / Expand Toggle Button */}
      <button
        onClick={onToggleCollapse}
        className="absolute -left-3 top-4 z-30 flex items-center justify-center w-6 h-6 rounded-full bg-astro-900 border border-astro-700 text-astro-muted hover:text-cyan-glow hover:border-cyan-glow shadow-md transition-all"
        title={isCollapsed ? "Expand Inspector Panel" : "Collapse Panel"}
      >
        {isCollapsed ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
      </button>

      {/* Collapsed State Bar */}
      {isCollapsed ? (
        <div className="flex flex-col items-center py-6 space-y-8 text-astro-dim">
          <Info className="w-4 h-4 text-cyan-glow" />
          <div className="rotate-90 origin-center text-[10px] font-mono whitespace-nowrap tracking-widest text-astro-muted uppercase">
            OBSERVATION INSPECTOR
          </div>
        </div>
      ) : (
        <div className="flex flex-col h-full overflow-hidden">
          {/* Inspector Header */}
          <div className="p-3 border-b border-astro-700/80">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-astro-dim">
                CONTEXTUAL INSPECTOR
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-astro-900 text-cyan-glow border border-astro-700">
                LIVE TELEMETRY
              </span>
            </div>

            {/* Inspector Tabs */}
            <div className="grid grid-cols-3 gap-1 bg-astro-900/80 p-1 rounded-lg border border-astro-700/60 text-[10px] font-medium text-astro-muted">
              <button
                onClick={() => setActiveTab('object')}
                className={`py-1 rounded transition-colors ${activeTab === 'object' ? 'bg-astro-850 text-cyan-glow font-semibold shadow-xs' : 'hover:text-astro-text'}`}
              >
                Target
              </button>
              <button
                onClick={() => setActiveTab('observation')}
                className={`py-1 rounded transition-colors ${activeTab === 'observation' ? 'bg-astro-850 text-cyan-glow font-semibold shadow-xs' : 'hover:text-astro-text'}`}
              >
                Metadata
              </button>
              <button
                onClick={() => setActiveTab('spectral')}
                className={`py-1 rounded transition-colors ${activeTab === 'spectral' ? 'bg-astro-850 text-cyan-glow font-semibold shadow-xs' : 'hover:text-astro-text'}`}
              >
                Spectral
              </button>
            </div>
          </div>

          {/* Inspector Content Body */}
          <div className="flex-1 overflow-y-auto p-3 space-y-4 text-xs font-sans">
            {activeTab === 'object' && (
              activeCandidate ? (
                <div className="space-y-3.5">
                  {/* Object Header Card */}
                  <div className="p-3 rounded-xl bg-astro-900/90 border border-astro-700/80 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-bold text-sm text-astro-text">{activeCandidate.id}</div>
                        <div className="text-[11px] text-astro-muted font-medium">{activeCandidate.name}</div>
                      </div>
                      <span className="text-xs font-mono font-bold text-cyan-glow">
                        {activeCandidate.rankScore.toFixed(0)} <span className="text-[9px] text-astro-dim font-normal">SCORE</span>
                      </span>
                    </div>

                    <div className="pt-2 border-t border-astro-700/60 flex items-center justify-between">
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                        activeCandidate.status === 'Unverified' ? 'bg-amber-950 text-amber-300 border-amber-800' :
                        activeCandidate.status === 'Under Investigation' ? 'bg-cyan-950 text-cyan-300 border-cyan-800' :
                        'bg-slate-800 text-slate-300 border-slate-700'
                      }`}>
                        {activeCandidate.status}
                      </span>
                      <span className="text-[11px] font-mono text-emerald-400">SNR: {activeCandidate.snr.toFixed(1)}σ</span>
                    </div>
                  </div>

                  {/* Astrometric Measurements Table */}
                  <div className="p-3 rounded-xl bg-astro-900/70 border border-astro-700/80 space-y-2">
                    <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-astro-dim">
                      Astrometric & Photometric Solution
                    </div>
                    <div className="space-y-1.5 font-telemetry text-[11px]">
                      <div className="flex justify-between">
                        <span className="text-astro-muted">RA (J2000):</span>
                        <span className="text-astro-text">{activeCandidate.coordinates.raString || activeCandidate.coordinates.ra.toFixed(4)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-astro-muted">Dec (J2000):</span>
                        <span className="text-astro-text">{activeCandidate.coordinates.decString || activeCandidate.coordinates.dec.toFixed(4)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-astro-muted">Angular Shift:</span>
                        <span className="text-cyan-glow">{activeCandidate.displacementArcsec.toFixed(3)}&quot;</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-astro-muted">Motion Rate:</span>
                        <span className="text-astro-text">{activeCandidate.displacementRateArcsecPerDay.toFixed(4)}&quot; / day</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-astro-muted">Position Angle:</span>
                        <span className="text-astro-text">{activeCandidate.positionAngleDeg.toFixed(1)}°</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-astro-muted">Apparent Mag:</span>
                        <span className="text-astro-text">{activeCandidate.apparentMagnitude.toFixed(2)} mag</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-astro-muted">PSF Consistency:</span>
                        <span className="text-emerald-400">{activeCandidate.fwhmConsistency.toFixed(0)}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Dynamical Hypothesis */}
                  {activeCandidate.orbitHypothesis && (
                    <div className="p-3 rounded-xl bg-astro-900/70 border border-astro-700/80 space-y-1.5">
                      <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-cyan-glow">
                        Dynamical Hypothesis
                      </div>
                      <div className="text-[11px] text-astro-muted leading-relaxed">
                        {activeCandidate.orbitHypothesis.notes}
                      </div>
                      <div className="font-telemetry text-[10px] text-astro-dim pt-1 border-t border-astro-700/60">
                        Distance Estimate: <span className="text-astro-text font-bold">~{activeCandidate.orbitHypothesis.estimatedDistanceAU} AU</span>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  {onNavigateToReports && (
                    <button
                      onClick={() => onNavigateToReports(activeCandidate)}
                      className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-cyan-glow/15 hover:bg-cyan-glow/25 text-cyan-glow border border-cyan-glow/40 text-xs font-semibold transition-all shadow-sm"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Compile Discovery Report</span>
                    </button>
                  )}
                </div>
              ) : (
                <div className="p-4 text-center text-xs text-astro-muted">
                  No candidate source selected. Click a source in Sky Explorer or Object Tracker.
                </div>
              )
            )}

            {activeTab === 'observation' && (
              <div className="space-y-3.5">
                {/* Field Metadata */}
                <div className="p-3 rounded-xl bg-astro-900/90 border border-astro-700/80 space-y-2">
                  <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-astro-dim">
                    Survey Field Information
                  </div>
                  <div className="space-y-1.5 font-telemetry text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-astro-muted">Field ID:</span>
                      <span className="text-cyan-glow font-bold">{selectedField.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-astro-muted">Category:</span>
                      <span className="text-astro-text">{selectedField.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-astro-muted">Center RA:</span>
                      <span className="text-astro-text">{selectedField.centerCoordinates.raString}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-astro-muted">Center Dec:</span>
                      <span className="text-astro-text">{selectedField.centerCoordinates.decString}</span>
                    </div>
                  </div>
                </div>

                {/* Active Epoch Hardware Card */}
                <div className="p-3 rounded-xl bg-astro-900/70 border border-astro-700/80 space-y-2">
                  <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-astro-dim">
                    Telescope & Detector Parameters
                  </div>
                  <div className="space-y-1.5 font-telemetry text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-astro-muted">Observatory:</span>
                      <span className="text-astro-text truncate max-w-[150px]">{currentEpoch.telescope}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-astro-muted">Instrument:</span>
                      <span className="text-astro-text truncate max-w-[150px]">{currentEpoch.instrument}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-astro-muted">Exposure:</span>
                      <span className="text-astro-text">{currentEpoch.exposureSeconds}s</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-astro-muted">FOV:</span>
                      <span className="text-astro-text">{currentEpoch.fovArcmin}&apos;</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-astro-muted">Pixel Scale:</span>
                      <span className="text-astro-text">{currentEpoch.pixelScaleArcsec}&quot;/px</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-astro-muted">Archive Source:</span>
                      <span className="text-cyan-glow">{currentEpoch.archiveSource}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'spectral' && (
              <div className="space-y-3.5">
                {/* Active Filter Band Details */}
                <div className="p-3 rounded-xl bg-astro-900/90 border border-astro-700/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-cyan-glow">
                      Active Spectral Channel
                    </div>
                    <span className="text-[10px] font-mono text-astro-dim">BAND #{activeBand.id}</span>
                  </div>

                  <div className="font-bold text-sm text-astro-text">{activeBand.name}</div>
                  <div className="text-[11px] text-astro-muted leading-relaxed">{activeBand.description}</div>

                  <div className="pt-2 border-t border-astro-700/60 space-y-1.5 font-telemetry text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-astro-muted">Center Wavelength:</span>
                      <span className="text-cyan-glow font-bold">{activeBand.centerWavelength} μm</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-astro-muted">Bandwidth:</span>
                      <span className="text-astro-text">{activeBand.bandwidth} μm</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-astro-muted">Regime:</span>
                      <span className="text-purple-400">{activeBand.regime}</span>
                    </div>
                  </div>
                </div>

                {/* Primary Chemical Signatures in Band */}
                <div className="p-3 rounded-xl bg-astro-900/70 border border-astro-700/80 space-y-2">
                  <div className="text-[10px] font-mono font-semibold uppercase tracking-wider text-astro-dim">
                    Diagnostic Chemical Signatures
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeBand.primaryFeatures.map((f, i) => (
                      <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-astro-850 text-cyan-glow border border-astro-700">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </aside>
  );
};
