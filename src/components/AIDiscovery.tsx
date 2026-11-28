import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  Sliders, 
  Layers, 
  Cpu, 
  ChevronRight, 
  AlertTriangle, 
  ExternalLink, 
  Download,
  Filter,
  BarChart2,
  FileCheck,
  RefreshCw,
  Activity,
  Compass,
  ArrowRight
} from 'lucide-react';
import { SkyField } from '../data/sampleObservations';
import { CandidateSource, ProcessingPipelineConfig, CandidateType } from '../types/astronomy';
import { degToSexagesimalRA, degToSexagesimalDec } from '../utils/astronomyMath';

interface AIDiscoveryProps {
  fields: SkyField[];
  selectedField: SkyField;
  onSelectField: (field: SkyField) => void;
  onSelectCandidateForTracker: (candidate: CandidateSource) => void;
  onGenerateReportForCandidate: (candidate: CandidateSource) => void;
}

export const AIDiscovery: React.FC<AIDiscoveryProps> = ({
  fields,
  selectedField,
  onSelectField,
  onSelectCandidateForTracker,
  onGenerateReportForCandidate
}) => {
  const [pipelineStep, setPipelineStep] = useState<number>(6); // Default completed
  const [isProcessing, setIsProcessing] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [minSnrThreshold, setMinSnrThreshold] = useState(5.0);
  const [detectionSigma, setDetectionSigma] = useState(3.5);
  const [selectedCandidateId, setSelectedCandidateId] = useState<string>(selectedField.candidates[0]?.id || '');

  const pipelineStages = [
    { id: 1, title: 'Preprocessing', desc: 'Flat-field correction, cosmic-ray mask, bad pixel interpolation' },
    { id: 2, title: 'Background Estimation', desc: '2D iterative 3-sigma clipped mesh & noise RMS surface' },
    { id: 3, title: 'Source Detection', desc: 'DAOPHOT Gaussian PSF peak extraction (FWHM: 2.4px)' },
    { id: 4, title: 'Astrometric Alignment', desc: 'Triangle asterism matching against Gaia DR3 frame' },
    { id: 5, title: 'Difference Imaging', desc: 'ZOGY PSF-matched optimal image subtraction matrix' },
    { id: 6, title: 'Candidate Classification', desc: 'Displacement vectors, light variation, ML feature scoring' }
  ];

  const runPipelineSimulation = () => {
    setIsProcessing(true);
    setPipelineStep(1);
    let step = 1;
    const interval = setInterval(() => {
      step++;
      setPipelineStep(step);
      if (step >= 6) {
        clearInterval(interval);
        setIsProcessing(false);
      }
    }, 700);
  };

  const filteredCandidates = selectedField.candidates.filter(c => {
    if (categoryFilter !== 'all' && c.type !== categoryFilter) return false;
    if (c.snr < minSnrThreshold) return false;
    return true;
  });

  const activeCandidate = selectedField.candidates.find(c => c.id === selectedCandidateId) || selectedField.candidates[0];

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-astro-900/90 p-4 rounded-2xl border border-astro-700 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-cyan-glow to-blue-accent text-astro-950 font-bold">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-astro-text flex items-center gap-2">
              <span>AI Discovery & Image Processing Pipeline</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-astro-950 text-cyan-glow border border-astro-700">
                SCIENTIFIC ENGINE
              </span>
            </h2>
            <p className="text-xs text-astro-muted">
              Six-stage astronomical source extraction, Gaia astrometric alignment, ZOGY difference imaging, and candidate scoring.
            </p>
          </div>
        </div>

        <button
          onClick={runPipelineSimulation}
          disabled={isProcessing}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-glow to-blue-accent hover:opacity-90 text-astro-950 font-bold text-xs shadow-glow-cyan-sm disabled:opacity-50 transition-all"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isProcessing ? 'animate-spin' : ''}`} />
          <span>{isProcessing ? `Executing Stage ${pipelineStep}/6...` : 'Run Pipeline Scan'}</span>
        </button>
      </div>

      {/* Six-Stage Pipeline Interactive Ribbon */}
      <div className="bg-astro-900/80 p-3 rounded-2xl border border-astro-700 shadow-sm">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
          {pipelineStages.map((stage) => {
            const isCompleted = pipelineStep >= stage.id;
            const isCurrent = pipelineStep === stage.id && isProcessing;
            return (
              <div
                key={stage.id}
                onClick={() => !isProcessing && setPipelineStep(stage.id)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  isCurrent
                    ? 'bg-cyan-950 border-cyan-glow text-cyan-glow shadow-glow-cyan-sm ring-1 ring-cyan-glow'
                    : isCompleted
                    ? 'bg-astro-850 border-astro-700 text-astro-text hover:border-astro-600'
                    : 'bg-astro-950/40 border-astro-700/40 text-astro-dim'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono font-bold text-cyan-glow">STAGE 0{stage.id}</span>
                  {isCompleted && !isCurrent && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <div className="font-semibold text-xs truncate">{stage.title}</div>
                <div className="text-[10px] text-astro-muted line-clamp-1 mt-0.5">{stage.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Parameters, Ranked Candidates & Candidate Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Extraction Parameters & Verification (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-astro-900/90 rounded-2xl border border-astro-700 p-4 space-y-3 shadow-md">
            <div className="flex items-center gap-2 pb-2 border-b border-astro-700">
              <Sliders className="w-4 h-4 text-cyan-glow" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-astro-dim font-mono">
                Extraction Parameters
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-astro-muted mb-1">
                  <span>Detection Threshold:</span>
                  <span className="font-telemetry text-cyan-glow font-semibold">{detectionSigma.toFixed(1)} σ</span>
                </div>
                <input
                  type="range"
                  min="2.0"
                  max="6.0"
                  step="0.5"
                  value={detectionSigma}
                  onChange={(e) => setDetectionSigma(parseFloat(e.target.value))}
                  className="w-full accent-cyan-glow"
                />
              </div>

              <div>
                <div className="flex justify-between text-astro-muted mb-1">
                  <span>Minimum SNR Cutoff:</span>
                  <span className="font-telemetry text-cyan-glow font-semibold">{minSnrThreshold.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="3.0"
                  max="15.0"
                  step="0.5"
                  value={minSnrThreshold}
                  onChange={(e) => setMinSnrThreshold(parseFloat(e.target.value))}
                  className="w-full accent-cyan-glow"
                />
              </div>

              <div className="pt-2 border-t border-astro-700">
                <label className="text-[11px] text-astro-muted block mb-1">Candidate Classification:</label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full bg-astro-850 text-astro-text text-xs rounded-xl px-2.5 py-1.5 border border-astro-700 focus:border-cyan-glow"
                >
                  <option value="all">All Classifications ({selectedField.candidates.length})</option>
                  <option value="Possible Moving Object">Possible Moving Object</option>
                  <option value="Possible Variable Source">Possible Variable Source</option>
                  <option value="Possible Image Artifact">Possible Image Artifact</option>
                  <option value="Likely Stationary Source">Likely Stationary Source</option>
                  <option value="Requires Further Investigation">Requires Further Investigation</option>
                </select>
              </div>
            </div>
          </div>

          {/* Astrometric Quality Specs */}
          <div className="bg-astro-900/90 rounded-2xl border border-astro-700 p-4 space-y-2 text-xs shadow-md">
            <h4 className="font-semibold text-astro-dim uppercase tracking-wider text-[10px] font-mono">
              Scientific Quality Metrics
            </h4>
            <div className="space-y-1.5 font-telemetry text-astro-muted text-[11px]">
              <div className="flex justify-between">
                <span>Gaia References:</span>
                <span className="text-astro-text">142 stars</span>
              </div>
              <div className="flex justify-between">
                <span>Astrometric RMS:</span>
                <span className="text-emerald-400">0.018&quot;</span>
              </div>
              <div className="flex justify-between">
                <span>Flux Scaling Accuracy:</span>
                <span className="text-astro-text">99.4%</span>
              </div>
              <div className="flex justify-between">
                <span>Artifact Rejection:</span>
                <span className="text-cyan-glow">98.1%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Center Column: Ranked Candidates List (4 cols) */}
        <div className="lg:col-span-4 bg-astro-900/90 rounded-2xl border border-astro-700 p-4 space-y-3 shadow-md">
          <div className="flex items-center justify-between pb-2 border-b border-astro-700">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-cyan-glow" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-astro-dim font-mono">
                Ranked Candidates ({filteredCandidates.length})
              </h3>
            </div>
            <span className="text-[10px] font-mono text-cyan-glow">PRIORITY ORDER</span>
          </div>

          <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
            {filteredCandidates.map((c) => {
              const isSelected = selectedCandidateId === c.id;
              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedCandidateId(c.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-astro-850 border-cyan-glow text-cyan-glow shadow-glow-cyan-sm'
                      : 'bg-astro-950/60 border-astro-700/80 text-astro-muted hover:bg-astro-850 hover:text-astro-text'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-xs font-bold text-astro-text block">{c.name.split('(')[0]}</span>
                      <span className="text-[10px] font-mono text-astro-dim mt-0.5 block">{c.type}</span>
                    </div>
                    <span className="text-xs font-telemetry font-bold text-cyan-glow">{c.rankScore.toFixed(0)}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-2 pt-1.5 border-t border-astro-700/50 text-[10px] font-telemetry text-astro-dim">
                    <div>
                      <span>Shift: </span>
                      <span className="text-astro-text">{c.displacementArcsec.toFixed(2)}&quot;</span>
                    </div>
                    <div>
                      <span>SNR: </span>
                      <span className="text-emerald-400">{c.snr.toFixed(1)}σ</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Detailed Candidate Verification Dossier (5 cols) */}
        {activeCandidate && (
          <div className="lg:col-span-5 bg-astro-900/90 rounded-2xl border border-astro-700 p-4 space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-2 border-b border-astro-700">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-astro-dim font-mono">
                Candidate Dossier: {activeCandidate.id}
              </h3>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                activeCandidate.status === 'Unverified' ? 'bg-amber-950 text-amber-300 border-amber-800' :
                'bg-cyan-950 text-cyan-300 border-cyan-800'
              }`}>
                {activeCandidate.status}
              </span>
            </div>

            <div className="space-y-3 font-telemetry text-xs">
              <div className="bg-astro-950 p-3 rounded-xl border border-astro-700/80 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-astro-muted">Target Name:</span>
                  <span className="text-astro-text font-bold">{activeCandidate.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-astro-muted">RA (J2000):</span>
                  <span className="text-cyan-glow">{activeCandidate.coordinates.raString}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-astro-muted">Dec (J2000):</span>
                  <span className="text-blue-accent">{activeCandidate.coordinates.decString}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-astro-muted">Displacement Rate:</span>
                  <span className="text-astro-text">{activeCandidate.displacementRateArcsecPerDay.toFixed(4)}&quot; / day</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-astro-muted">Apparent Mag:</span>
                  <span className="text-astro-text">{activeCandidate.apparentMagnitude.toFixed(2)}</span>
                </div>
              </div>

              {/* Dynamical Notes */}
              {activeCandidate.orbitHypothesis && (
                <div className="p-3 bg-astro-950 rounded-xl border border-astro-700 space-y-1 font-sans">
                  <div className="text-[10px] font-mono text-cyan-glow font-bold uppercase">
                    Dynamical Hypothesis (ETNO / Outer Planet Candidate)
                  </div>
                  <p className="text-[11px] text-astro-muted leading-relaxed">
                    {activeCandidate.orbitHypothesis.notes}
                  </p>
                </div>
              )}

              {/* Catalog Matches */}
              <div className="p-3 bg-astro-950 rounded-xl border border-astro-700 space-y-1.5 font-sans">
                <div className="text-[10px] font-mono text-astro-dim font-bold uppercase">
                  Catalog Cross-Matches
                </div>
                {activeCandidate.matchedCatalogs.map((m, i) => (
                  <div key={i} className="flex justify-between text-[11px] font-mono">
                    <span className="text-astro-muted">{m.catalog}:</span>
                    <span className={m.matched ? "text-emerald-400" : "text-amber-400"}>
                      {m.matched ? `${m.designation} (${m.separationArcsec?.toFixed(2)}&quot;)` : "No Match (Anomalous)"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions: Transfer to Tracker or Reports */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-astro-700">
              <button
                onClick={() => onSelectCandidateForTracker(activeCandidate)}
                className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-astro-850 hover:bg-astro-800 text-astro-text text-xs font-semibold border border-astro-700 transition-colors"
              >
                <Compass className="w-3.5 h-3.5 text-cyan-glow" />
                <span>Track Ephemeris</span>
              </button>

              <button
                onClick={() => onGenerateReportForCandidate(activeCandidate)}
                className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-gradient-to-r from-cyan-glow to-blue-accent text-astro-950 font-bold text-xs shadow-glow-cyan-sm hover:opacity-90 transition-all"
              >
                <span>Export Report</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
