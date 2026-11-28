import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Share2, 
  Printer, 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  Layers, 
  Compass, 
  Calendar, 
  FileCheck 
} from 'lucide-react';
import { SkyField } from '../data/sampleObservations';
import { CandidateSource } from '../types/astronomy';
import { generateScientificPDF, exportCandidateToCSV } from '../utils/reportGenerator';

interface DiscoveryReportsProps {
  fields: SkyField[];
  selectedField: SkyField;
  activeCandidate: CandidateSource;
  onSelectCandidate: (candidate: CandidateSource) => void;
}

export const DiscoveryReports: React.FC<DiscoveryReportsProps> = ({
  fields,
  selectedField,
  activeCandidate,
  onSelectCandidate
}) => {
  const [investigatorNotes, setInvestigatorNotes] = useState(
    'Candidate identified via 3-sigma difference imaging across 4-year baseline (2022-2026). Astrometric proper motion of 0.037 "/day is consistent with slow retrograde opposition reflex for a bound trans-Neptunian body at r ~ 470 AU. No matching records found in Gaia DR3 or Minor Planet Center ephemeris. Verification priority: HIGH for scheduled 8m telescope spectroscopic recovery.'
  );
  const [isExporting, setIsExporting] = useState(false);

  const handleDownloadPDF = () => {
    setIsExporting(true);
    setTimeout(() => {
      generateScientificPDF(activeCandidate, selectedField, investigatorNotes);
      setIsExporting(false);
    }, 400);
  };

  const handleDownloadCSV = () => {
    exportCandidateToCSV(activeCandidate, selectedField);
  };

  return (
    <div className="space-y-4">
      {/* Top Banner with Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-astro-900/90 p-4 rounded-2xl border border-astro-700 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-glow">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-astro-text flex items-center gap-2">
              <span>Scientific Discovery Report & Verification Dossier</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-astro-950 text-cyan-glow border border-astro-700">
                FORMAL DOSSIER
              </span>
            </h2>
            <p className="text-xs text-astro-muted">
              Peer-review formatted astronomical candidate dossier with full astrometric measurements, uncertainties, and catalog cross-matches.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Candidate selector */}
          <select
            value={activeCandidate.id}
            onChange={(e) => {
              const c = selectedField.candidates.find(item => item.id === e.target.value);
              if (c) onSelectCandidate(c);
            }}
            className="bg-astro-850 text-astro-text text-xs rounded-xl px-3 py-2 border border-astro-700 focus:border-cyan-glow font-mono font-medium"
          >
            {selectedField.candidates.map(c => (
              <option key={c.id} value={c.id}>
                {c.id} — {c.name.split(' ')[0]} ({c.type})
              </option>
            ))}
          </select>

          <button
            onClick={handleDownloadCSV}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-astro-850 hover:bg-astro-800 text-astro-text text-xs font-semibold border border-astro-700 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-cyan-glow" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-glow to-blue-accent text-astro-950 font-bold text-xs shadow-glow-cyan-sm hover:opacity-90 disabled:opacity-50 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExporting ? 'Generating PDF...' : 'Download Scientific PDF'}</span>
          </button>
        </div>
      </div>

      {/* Main Report Preview Canvas */}
      <div className="bg-astro-900/90 rounded-2xl border border-astro-700 p-6 space-y-6 shadow-xl max-w-4xl mx-auto font-sans">
        {/* Document Header */}
        <div className="border-b border-astro-700 pb-4 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-cyan-glow font-bold text-lg font-mono">SKYENT ASTRONOMICAL OBSERVATORY</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-astro-950 text-emerald-400 border border-astro-700">VERIFIED DOSSIER</span>
            </div>
            <div className="text-xs text-astro-muted font-mono mt-1">
              RECORD ID: {activeCandidate.id} • EPOCH J2000 ASTROMETRY • IAU COMPLIANT
            </div>
          </div>
          <div className="text-right font-telemetry text-xs text-astro-dim">
            <div>DATE: {new Date().toISOString().split('T')[0]}</div>
            <div className="text-cyan-glow">STATUS: {activeCandidate.status}</div>
          </div>
        </div>

        {/* Candidate Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-telemetry text-xs">
          <div className="p-3 rounded-xl bg-astro-950 border border-astro-700/80">
            <span className="text-[10px] text-astro-dim block uppercase">Target Designation</span>
            <span className="font-bold text-astro-text text-sm">{activeCandidate.id}</span>
          </div>
          <div className="p-3 rounded-xl bg-astro-950 border border-astro-700/80">
            <span className="text-[10px] text-astro-dim block uppercase">Classification</span>
            <span className="font-bold text-cyan-glow">{activeCandidate.type}</span>
          </div>
          <div className="p-3 rounded-xl bg-astro-950 border border-astro-700/80">
            <span className="text-[10px] text-astro-dim block uppercase">Angular Displacement</span>
            <span className="font-bold text-astro-text">{activeCandidate.displacementArcsec.toFixed(3)}&quot;</span>
          </div>
          <div className="p-3 rounded-xl bg-astro-950 border border-astro-700/80">
            <span className="text-[10px] text-astro-dim block uppercase">Detection SNR</span>
            <span className="font-bold text-emerald-400">{activeCandidate.snr.toFixed(1)} σ</span>
          </div>
        </div>

        {/* Astrometric Table */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono uppercase text-astro-dim font-bold">1. Astrometric Solution (Gaia DR3 Reference Frame)</h4>
          <div className="p-3 rounded-xl bg-astro-950 border border-astro-700/80 space-y-1.5 font-telemetry text-xs">
            <div className="flex justify-between">
              <span className="text-astro-muted">Equatorial RA (J2000):</span>
              <span className="text-astro-text">{activeCandidate.coordinates.raString} (±0.015&quot;)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-astro-muted">Equatorial Dec (J2000):</span>
              <span className="text-astro-text">{activeCandidate.coordinates.decString} (±0.018&quot;)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-astro-muted">Displacement Rate:</span>
              <span className="text-astro-text">{activeCandidate.displacementRateArcsecPerDay.toFixed(4)} &quot;/day</span>
            </div>
            <div className="flex justify-between">
              <span className="text-astro-muted">Position Angle:</span>
              <span className="text-astro-text">{activeCandidate.positionAngleDeg.toFixed(1)}°</span>
            </div>
          </div>
        </div>

        {/* Investigator Remarks */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono uppercase text-astro-dim font-bold">2. Investigator Remarks & Verification Notes</h4>
          <textarea
            rows={4}
            value={investigatorNotes}
            onChange={(e) => setInvestigatorNotes(e.target.value)}
            className="w-full bg-astro-950 text-astro-text text-xs rounded-xl p-3 border border-astro-700 focus:border-cyan-glow leading-relaxed font-sans"
          />
        </div>
      </div>
    </div>
  );
};
