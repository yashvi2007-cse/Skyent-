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
  RefreshCw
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
    { id: 6, title: 'Candidate Extraction & AI Ranking', desc: 'Displacement vectors, light variation, ML feature scoring' }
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
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-slate-950">
            <Cpu className="w-5 h-5 font-bold" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span>AI Discovery & Image Processing Engine</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                SCIENTIFIC PIPELINE
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Rigorous astronomical source extraction, image alignment, difference imaging, and candidate classification.
            </p>
          </div>
        </div>

        <button
          onClick={runPipelineSimulation}
          disabled={isProcessing}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 disabled:opacity-50 transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${isProcessing ? 'animate-spin' : ''}`} />
          <span>{isProcessing ? `Processing Stage ${pipelineStep}/6...` : 'Execute AI Pipeline Scan'}</span>
        </button>
      </div>

      {/* Pipeline Stages Progress Ribbon */}
      <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2">
          {pipelineStages.map((stage) => {
            const isCompleted = pipelineStep >= stage.id;
            const isCurrent = pipelineStep === stage.id && isProcessing;
            return (
              <div
                key={stage.id}
                onClick={() => !isProcessing && setPipelineStep(stage.id)}
                className={`p-2.5 rounded-xl border cursor-pointer transition-all ${
                  isCurrent
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 ring-1 ring-cyan-400'
                    : isCompleted
                    ? 'bg-slate-800/80 border-slate-700 text-slate-200 hover:border-slate-600'
                    : 'bg-slate-950/40 border-slate-850 text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono font-bold text-cyan-500">STAGE 0{stage.id}</span>
                  {isCompleted && !isCurrent && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <div className="font-semibold text-xs truncate">{stage.title}</div>
                <div className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{stage.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Parameters, Candidate List & Detailed Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Filter Controls & Pipeline Stats (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Extraction Parameters
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Detection Threshold:</span>
                  <span className="font-mono text-cyan-400 font-semibold">{detectionSigma.toFixed(1)} σ</span>
                </div>
                <input
                  type="range"
                  min="2.0"
                  max="6.0"
                  step="0.5"
                  value={detectionSigma}
                  onChange={(e) => setDetectionSigma(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-slate-400 mb-1">
                  <span>Minimum SNR Cutoff:</span>
                  <span className="font-mono text-cyan-400 font-semibold">{minSnrThreshold.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="3.0"
                  max="15.0"
                  step="0.5"
                  value={minSnrThreshold}
                  onChange={(e) => setMinSnrThreshold(parseFloat(e.target.value))}
                  className="w-full accent-cyan-500"
                />
              </div>

              <div className="pt-2 border-t border-slate-800">
                <label className="text-[11px] text-slate-400 block mb-1">Candidate Category:</label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full bg-slate-800 text-slate-200 text-xs rounded-lg px-2.5 py-1.5 border border-slate-700 focus:border-cyan-500"
                >
                  <option value="all">All Categories ({selectedField.candidates.length})</option>
                  <option value="Possible Moving Object">Possible Moving Object</option>
                  <option value="Possible Variable Source">Possible Variable Source</option>
                  <option value="Possible Image Artifact">Possible Image Artifact</option>
                  <option value="Likely Stationary Source">Likely Stationary Source</option>
                  <option value="Requires Further Investigation">Requires Further Investigation</option>
                </select>
              </div>
            </div>
          </div>

          {/* Pipeline Technical Metrics */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-2 text-xs">
            <h4 className="font-semibold text-slate-300 uppercase tracking-wider text-[11px]">
              Scientific Verification Metrics
            </h4>
            <div className="space-y-1.5 text-slate-400">
              <div className="flex justify-between">
                <span>Field Stars Matched:</span>
                <span className="font-mono text-slate-200">142 references</span>
              </div>
              <div className="flex justify-between">
                <span>Astrometric RMS Error:</span>
                <span className="font-mono text-emerald-400">0.018 arcsec</span>
              </div>
              <div className="flex justify-between">
                <span>Flux Scaling Accuracy:</span>
                <span className="font-mono text-slate-200">99.4%</span>
              </div>
              <div className="flex justify-between">
                <span>False-Positive Rejection:</span>
                <span className="font-mono text-cyan-400">98.1%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Center Column: Detected Candidates Ranking List (4 cols) */}
        <div className="lg:col-span-4 bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-cyan-400" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Ranked Candidates ({filteredCandidates.length})
              </h3>
            </div>
            <span className="text-[10px] text-slate-400">Sorted by Rank Score</span>
          </div>

          <div className="space-y-2 max-h-[560px] overflow-y-auto pr-1">
            {filteredCandidates.map((c) => (
              <div
                key={c.id}
                onClick={() => setSelectedCandidateId(c.id)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  selectedCandidateId === c.id
                    ? 'bg-cyan-500/15 border-cyan-400 shadow-md ring-1 ring-cyan-500/40'
                    : 'bg-slate-800/60 border-slate-700/80 hover:bg-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-white block">{c.name.split('(')[0]}</span>
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border inline-block ${
                      c.type === 'Possible Moving Object' ? 'bg-cyan-950 text-cyan-300 border-cyan-800' :
                      c.type === 'Possible Variable Source' ? 'bg-amber-950 text-amber-300 border-amber-800' :
                      c.type === 'Possible Image Artifact' ? 'bg-rose-950 text-rose-300 border-rose-800' :
                      'bg-slate-800 text-slate-300 border-slate-700'
                    }`}>
                      {c.type}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold font-mono text-cyan-400 block">{c.rankScore.toFixed(0)}</span>
                    <span className="text-[9px] text-slate-500 font-mono uppercase">Score / 100</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1 mt-2 pt-2 border-t border-slate-700/50 text-[10px] font-mono text-slate-400">
                  <div>
                    <span className="text-slate-500 block">SNR</span>
                    <span className="text-slate-200">{c.snr.toFixed(1)} σ</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Shift</span>
                    <span className="text-cyan-400">{c.displacementArcsec.toFixed(2)}"</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">PSF Fit</span>
                    <span className="text-emerald-400">{c.fwhmConsistency.toFixed(0)}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Active Candidate Evidence Dossier (5 cols) */}
        {activeCandidate && (
          <div className="lg:col-span-5 bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3.5">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div>
                <span className="text-[10px] font-mono text-cyan-400">{activeCandidate.id}</span>
                <h3 className="text-sm font-bold text-white leading-tight">{activeCandidate.name}</h3>
              </div>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold ${
                activeCandidate.status === 'Under Investigation' ? 'bg-amber-950 text-amber-300 border-amber-800' :
                activeCandidate.status === 'Catalog Matched' ? 'bg-emerald-950 text-emerald-300 border-emerald-800' :
                'bg-slate-800 text-slate-400 border-slate-700'
              }`}>
                {activeCandidate.status}
              </span>
            </div>

            {/* Coordinates & Measurement Summary */}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono bg-slate-950/70 p-3 rounded-xl border border-slate-800">
              <div>
                <span className="text-slate-500 block text-[10px]">RA (J2000):</span>
                <span className="text-cyan-300 font-semibold">{activeCandidate.coordinates.raString}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Dec (J2000):</span>
                <span className="text-teal-300 font-semibold">{activeCandidate.coordinates.decString}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Angular Shift (Δθ):</span>
                <span className="text-slate-200">{activeCandidate.displacementArcsec.toFixed(3)} arcsec</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Apparent Motion:</span>
                <span className="text-cyan-400 font-bold">{activeCandidate.displacementRateArcsecPerDay.toFixed(5)} "/day</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Apparent Mag:</span>
                <span className="text-slate-200">{activeCandidate.apparentMagnitude.toFixed(2)} mag</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Brightness Variation:</span>
                <span className="text-amber-400">Δm = {activeCandidate.deltaMagnitude.toFixed(2)}</span>
              </div>
            </div>

            {/* Dynamical Hypothesis */}
            {activeCandidate.orbitHypothesis && (
              <div className="bg-cyan-950/25 p-3 rounded-xl border border-cyan-800/40 text-xs space-y-1">
                <span className="text-cyan-400 font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Dynamical Orbital Projection:
                </span>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  {activeCandidate.orbitHypothesis.notes}
                </p>
                <div className="pt-1 flex gap-4 text-[11px] font-mono text-cyan-300">
                  <span>r ≈ {activeCandidate.orbitHypothesis.estimatedDistanceAU} AU</span>
                  {activeCandidate.orbitHypothesis.inclinationDeg && <span>i ≈ {activeCandidate.orbitHypothesis.inclinationDeg}°</span>}
                </div>
              </div>
            )}

            {/* Catalog Cross-Matches */}
            <div>
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Astronomical Archives Cross-Match:
              </span>
              <div className="space-y-1">
                {activeCandidate.matchedCatalogs.map((m, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs p-1.5 bg-slate-800/50 rounded border border-slate-700/60 font-mono">
                    <span className="text-slate-300">{m.catalog}</span>
                    <span className={m.matched ? 'text-emerald-400 font-semibold' : 'text-slate-500'}>
                      {m.matched ? `MATCHED (${m.designation || 'Recorded'})` : 'No Match (Uncatalogued)'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Scientific Investigation Log */}
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-400 block">
                Evidence & Investigation Notes:
              </span>
              <ul className="space-y-1 text-xs text-slate-300 bg-slate-950/50 p-2.5 rounded-lg border border-slate-800">
                {activeCandidate.investigationNotes.map((note, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-cyan-400 shrink-0">•</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => onSelectCandidateForTracker(activeCandidate)}
                className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-semibold text-xs border border-cyan-500/30 flex items-center justify-center gap-1.5 transition-all"
              >
                <span>Track in Object Tracker</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => onGenerateReportForCandidate(activeCandidate)}
                className="py-2 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Report</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

