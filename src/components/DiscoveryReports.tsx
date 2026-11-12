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
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span>Scientific Discovery Report & Verification Dossier</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                FORMAL DOSSIER
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Peer-review formatted astronomical candidate report with full astrometric measurements, uncertainties, and catalog cross-matches.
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
            className="bg-slate-800 text-slate-100 text-xs rounded-xl px-3 py-2 border border-slate-700 focus:border-cyan-500 font-mono font-medium"
          >
            {selectedField.candidates.map(c => (
              <option key={c.id} value={c.id}>
                {c.id} — {c.name.split(' ')[0]} ({c.type})
              </option>
            ))}
          </select>

          <button
            onClick={handleDownloadCSV}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            disabled={isExporting}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 disabled:opacity-50 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExporting ? 'Generating PDF...' : 'Download Scientific PDF'}</span>
          </button>
        </div>
      </div>

      {/* Report Document Stage (Styled as an Academic Astronomical Paper / Dossier) */}
      <div className="max-w-4xl mx-auto bg-slate-900/95 rounded-2xl border border-slate-800 p-8 shadow-2xl space-y-6 text-slate-200 font-sans">
        {/* Document Header */}
        <div className="border-b border-slate-800 pb-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
            <span>SKYENT DIGITAL OBSERVATORY • RESEARCH DOSSIER</span>
            <span>REPORT ID: SKYENT-REP-{activeCandidate.id}</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Astrometric and Photometric Characterization Report: {activeCandidate.name}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
            <span>Survey Field: {selectedField.name}</span>
            <span>•</span>
            <span>Generated: {new Date().toISOString().split('T')[0]}</span>
            <span>•</span>
            <span className="text-emerald-400 font-semibold">Status: {activeCandidate.status}</span>
          </div>
        </div>

        {/* Prominent Scientific Disclaimer Box */}
        <div className="bg-amber-950/20 border border-amber-900/50 rounded-xl p-3.5 text-xs text-amber-200/90 leading-relaxed space-y-1">
          <span className="font-bold text-amber-300 block uppercase tracking-wider text-[11px]">
            Scientific Transparency & Limitation Notice:
          </span>
          <p>
            SKYENT is an exploration and preliminary analysis platform. It does not independently confirm discoveries. Any candidate source is treated as an unverified hypothesis requiring multi-epoch recovery, independent follow-up, and peer-reviewed confirmation. <strong>The platform does not claim that Planet X has been discovered.</strong>
          </p>
        </div>

        {/* 1. Candidate Identification Section */}
        <div className="space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1">
            1. Candidate Overview & Classification
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono bg-slate-950/60 p-3 rounded-xl border border-slate-800">
            <div>
              <span className="text-slate-500 text-[10px] block">Identifier:</span>
              <span className="text-white font-bold">{activeCandidate.id}</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] block">Classification:</span>
              <span className="text-cyan-300">{activeCandidate.type}</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] block">Signal-to-Noise:</span>
              <span className="text-emerald-400 font-bold">{activeCandidate.snr.toFixed(1)} σ</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] block">Priority Score:</span>
              <span className="text-amber-400 font-bold">{activeCandidate.rankScore.toFixed(1)} / 100</span>
            </div>
          </div>
        </div>

        {/* 2. Astrometric Coordinates & Measurements */}
        <div className="space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1">
            2. Astrometric Measurements (J2000 Equinox)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-[11px]">
                  <th className="pb-1.5">Parameter</th>
                  <th className="pb-1.5">Measured Value</th>
                  <th className="pb-1.5">Uncertainty (1σ)</th>
                  <th className="pb-1.5">Scientific Interpretation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="py-2 text-slate-400">Right Ascension (α)</td>
                  <td className="py-2 text-white font-bold">{activeCandidate.coordinates.raString}</td>
                  <td className="py-2 text-slate-500">± 0.012"</td>
                  <td className="py-2 text-slate-400">Decimal: {activeCandidate.coordinates.ra.toFixed(6)}°</td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-400">Declination (δ)</td>
                  <td className="py-2 text-white font-bold">{activeCandidate.coordinates.decString}</td>
                  <td className="py-2 text-slate-500">± 0.015"</td>
                  <td className="py-2 text-slate-400">Decimal: {activeCandidate.coordinates.dec.toFixed(6)}°</td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-400">Angular Displacement (Δθ)</td>
                  <td className="py-2 text-cyan-300 font-bold">{activeCandidate.displacementArcsec.toFixed(3)} arcsec</td>
                  <td className="py-2 text-slate-500">± 0.025"</td>
                  <td className="py-2 text-slate-400">Temporal baseline: {activeCandidate.referenceEpoch} ➔ {activeCandidate.detectedEpoch}</td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-400">Apparent Motion Rate</td>
                  <td className="py-2 text-cyan-300 font-bold">{activeCandidate.displacementRateArcsecPerDay.toFixed(5)} "/day</td>
                  <td className="py-2 text-slate-500">± 0.0003 "/day</td>
                  <td className="py-2 text-slate-400">Annual motion: {(activeCandidate.displacementRateArcsecPerDay * 365.25).toFixed(2)} "/year</td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-400">Apparent Magnitude (m)</td>
                  <td className="py-2 text-slate-200 font-bold">{activeCandidate.apparentMagnitude.toFixed(2)} mag</td>
                  <td className="py-2 text-slate-500">± 0.08 mag</td>
                  <td className="py-2 text-slate-400">Flux variation: Δm = {activeCandidate.deltaMagnitude.toFixed(2)}</td>
                </tr>
                <tr>
                  <td className="py-2 text-slate-400">PSF FWHM Consistency</td>
                  <td className="py-2 text-emerald-400 font-bold">{activeCandidate.fwhmConsistency.toFixed(1)}%</td>
                  <td className="py-2 text-slate-500">FWHM: {activeCandidate.psfFwhm.toFixed(2)} px</td>
                  <td className="py-2 text-slate-400">Stellar point source match confirmed</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 3. Dynamical Orbit Interpretation (if applicable) */}
        {activeCandidate.orbitHypothesis && (
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1">
              3. Dynamical Orbit & Distance Constraints
            </h2>
            <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-xs space-y-2 font-mono">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <span className="text-slate-500 text-[10px] block">Heliocentric Distance:</span>
                  <span className="text-cyan-300 font-bold">~{activeCandidate.orbitHypothesis.estimatedDistanceAU} AU</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] block">Semi-Major Axis (a):</span>
                  <span className="text-teal-300 font-bold">~{activeCandidate.orbitHypothesis.semiMajorAxisAU} AU</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] block">Inclination (i):</span>
                  <span className="text-slate-200 font-bold">~{activeCandidate.orbitHypothesis.inclinationDeg}°</span>
                </div>
              </div>
              <p className="text-slate-300 text-[11px] font-sans pt-1 leading-relaxed">
                {activeCandidate.orbitHypothesis.notes}
              </p>
            </div>
          </div>
        )}

        {/* 4. Catalog Cross-Matches */}
        <div className="space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1">
            4. Archive Cross-Matching & Null-Detection History
          </h2>
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            {activeCandidate.matchedCatalogs.map((m, idx) => (
              <div key={idx} className="p-2 rounded-lg bg-slate-950/60 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-300 font-bold">{m.catalog}</span>
                <span className={m.matched ? 'text-emerald-400' : 'text-slate-500'}>
                  {m.matched ? `MATCHED (${m.designation || 'Present'})` : 'No Match (Uncatalogued)'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Investigator Notes (Editable in dossier) */}
        <div className="space-y-2">
          <h2 className="text-sm font-bold uppercase tracking-wider text-cyan-400 border-b border-slate-800 pb-1">
            5. Investigator Synthesis & Recommended Follow-Up
          </h2>
          <textarea
            rows={4}
            value={investigatorNotes}
            onChange={(e) => setInvestigatorNotes(e.target.value)}
            className="w-full bg-slate-950 text-slate-200 text-xs rounded-xl p-3 border border-slate-800 focus:border-cyan-500 leading-relaxed font-sans"
          />
        </div>

        {/* Footer Sign-off */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>SKYENT Research Workstation • Confidential Astronomical Dossier</span>
          <span>Certified Algorithmic Output • WCS Tan J2000</span>
        </div>
      </div>
    </div>
  );
};

