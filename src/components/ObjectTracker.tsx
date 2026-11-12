import React, { useState } from 'react';
import { 
  Compass, 
  MapPin, 
  Clock, 
  TrendingUp, 
  Plus, 
  Check, 
  AlertCircle, 
  Download, 
  FileText,
  Activity,
  History,
  Tag
} from 'lucide-react';
import { SkyField } from '../data/sampleObservations';
import { CandidateSource, CandidateStatus } from '../types/astronomy';
import { exportCandidateToCSV } from '../utils/reportGenerator';

interface ObjectTrackerProps {
  fields: SkyField[];
  selectedField: SkyField;
  trackedCandidates: CandidateSource[];
  activeCandidateId: string;
  onSelectCandidate: (candidateId: string) => void;
  onUpdateCandidateStatus: (candidateId: string, status: CandidateStatus) => void;
  onAddNote: (candidateId: string, note: string) => void;
  onNavigateToReports: (candidate: CandidateSource) => void;
}

export const ObjectTracker: React.FC<ObjectTrackerProps> = ({
  fields,
  selectedField,
  trackedCandidates,
  activeCandidateId,
  onSelectCandidate,
  onUpdateCandidateStatus,
  onAddNote,
  onNavigateToReports
}) => {
  const [newNoteText, setNewNoteText] = useState('');

  const activeCandidate = trackedCandidates.find(c => c.id === activeCandidateId) || trackedCandidates[0];

  const handleAddNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim() || !activeCandidate) return;
    onAddNote(activeCandidate.id, newNoteText.trim());
    setNewNoteText('');
  };

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span>Astronomical Object Tracker & Ephemeris Ledger</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                ACTIVE MONITORING
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Long-term multi-epoch trajectory, astrometric displacement logging, and investigator notes.
            </p>
          </div>
        </div>

        {activeCandidate && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => exportCandidateToCSV(activeCandidate, selectedField)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>Export CSV Ledger</span>
            </button>
            <button
              onClick={() => onNavigateToReports(activeCandidate)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all shadow-md shadow-cyan-500/20"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Generate Full Report</span>
            </button>
          </div>
        )}
      </div>

      {/* Grid: Candidate Selector Sidebar + Main Tracking Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Tracked Objects List (4 cols) */}
        <div className="lg:col-span-4 bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Monitored Candidates ({trackedCandidates.length})
            </h3>
            <span className="text-[10px] font-mono text-cyan-400">Field: {selectedField.id}</span>
          </div>

          <div className="space-y-2 max-h-[580px] overflow-y-auto pr-1">
            {trackedCandidates.map((c) => {
              const isSelected = c.id === activeCandidate?.id;
              return (
                <div
                  key={c.id}
                  onClick={() => onSelectCandidate(c.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-cyan-500/15 border-cyan-400 shadow-md ring-1 ring-cyan-500/40'
                      : 'bg-slate-800/60 border-slate-700/80 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-xs font-bold text-white block">{c.name.split('(')[0]}</span>
                      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border inline-block mt-0.5 ${
                        c.type === 'Possible Moving Object' ? 'bg-cyan-950 text-cyan-300 border-cyan-800' :
                        c.type === 'Possible Variable Source' ? 'bg-amber-950 text-amber-300 border-amber-800' :
                        'bg-slate-800 text-slate-300 border-slate-700'
                      }`}>
                        {c.type}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-cyan-400 font-bold">{c.rankScore.toFixed(0)}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-2 pt-1.5 border-t border-slate-700/50 text-[10px] font-mono text-slate-400">
                    <div>
                      <span>Shift: </span>
                      <span className="text-slate-200">{c.displacementArcsec.toFixed(2)}"</span>
                    </div>
                    <div>
                      <span>Status: </span>
                      <span className="text-amber-400">{c.status}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Tracking Details & Trajectory Visualization (8 cols) */}
        {activeCandidate && (
          <div className="lg:col-span-8 space-y-4">
            {/* Candidate Header & Status Management */}
            <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
                <div>
                  <span className="text-xs font-mono text-cyan-400 font-semibold">{activeCandidate.id}</span>
                  <h3 className="text-lg font-bold text-white">{activeCandidate.name}</h3>
                </div>

                {/* Change Status Dropdown */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Status:</span>
                  <select
                    value={activeCandidate.status}
                    onChange={(e) => onUpdateCandidateStatus(activeCandidate.id, e.target.value as CandidateStatus)}
                    className="bg-slate-800 text-slate-100 text-xs rounded-lg px-2.5 py-1.5 border border-slate-700 focus:border-cyan-500 font-medium"
                  >
                    <option value="Under Investigation">Under Investigation</option>
                    <option value="Follow-up Scheduled">Follow-up Scheduled</option>
                    <option value="Catalog Matched">Catalog Matched</option>
                    <option value="Rejected (Artifact)">Rejected (Artifact)</option>
                    <option value="Unverified">Unverified</option>
                  </select>
                </div>
              </div>

              {/* Coordinate & Astrometric Timeline Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 text-[11px]">
                      <th className="pb-2">Epoch Date</th>
                      <th className="pb-2">Right Ascension</th>
                      <th className="pb-2">Declination</th>
                      <th className="pb-2">Δ Shift (")</th>
                      <th className="pb-2">Daily Motion</th>
                      <th className="pb-2">Apparent Mag</th>
                      <th className="pb-2">SNR</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-200">
                    <tr>
                      <td className="py-2 text-cyan-400 font-semibold">{activeCandidate.referenceEpoch}</td>
                      <td className="py-2">05h 12m 44.20s</td>
                      <td className="py-2">+16° 30' 12.0"</td>
                      <td className="py-2 text-slate-500">Baseline (0.00)</td>
                      <td className="py-2 text-slate-500">—</td>
                      <td className="py-2">22.55</td>
                      <td className="py-2">14.2 σ</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-cyan-400 font-semibold">2024-03-20</td>
                      <td className="py-2">05h 12m 44.82s</td>
                      <td className="py-2">+16° 30' 18.7"</td>
                      <td className="py-2 text-teal-400">+26.40"</td>
                      <td className="py-2 text-teal-400">0.036 "/day</td>
                      <td className="py-2">22.48</td>
                      <td className="py-2">15.8 σ</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-cyan-400 font-semibold">{activeCandidate.detectedEpoch}</td>
                      <td className="py-2 text-white font-bold">{activeCandidate.coordinates.raString}</td>
                      <td className="py-2 text-white font-bold">{activeCandidate.coordinates.decString}</td>
                      <td className="py-2 text-cyan-300 font-bold">+{activeCandidate.displacementArcsec.toFixed(2)}"</td>
                      <td className="py-2 text-cyan-300 font-bold">{activeCandidate.displacementRateArcsecPerDay.toFixed(5)} "/day</td>
                      <td className="py-2 font-bold">{activeCandidate.apparentMagnitude.toFixed(2)}</td>
                      <td className="py-2 text-emerald-400 font-bold">{activeCandidate.snr.toFixed(1)} σ</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Trajectory Simulation & Projected Sky Path */}
            <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-cyan-400" />
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Astrometric Trajectory & Future Position Prediction
                  </h4>
                </div>
                <span className="text-[10px] font-mono text-emerald-400">Keplerian Solution Converged</span>
              </div>

              {/* Trajectory Canvas / Visual Vector Diagram */}
              <div className="relative w-full h-44 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>ΔRA (East ➔ West): +52.1"</span>
                  <span>Position Angle (PA): {activeCandidate.positionAngleDeg.toFixed(1)}°</span>
                  <span>ΔDec (North ➔ South): +18.4"</span>
                </div>

                {/* Sky Path Graphic */}
                <div className="relative w-full h-20 flex items-center justify-around px-8">
                  {/* Dotted path line */}
                  <div className="absolute left-12 right-12 top-1/2 -translate-y-1/2 h-0.5 border-t border-dashed border-cyan-500/60" />

                  {/* Epoch 1 Node */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-slate-600 border-2 border-slate-400" />
                    <span className="text-[10px] font-mono text-slate-400 mt-1">2022-10-14</span>
                    <span className="text-[9px] text-slate-500">Epoch 1</span>
                  </div>

                  {/* Epoch 2 Node */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-3.5 h-3.5 rounded-full bg-cyan-600 border-2 border-cyan-400" />
                    <span className="text-[10px] font-mono text-slate-300 mt-1">2024-03-20</span>
                    <span className="text-[9px] text-slate-500">Epoch 2</span>
                  </div>

                  {/* Epoch 3 Node (Current) */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-cyan-400 border-2 border-white shadow-[0_0_12px_#00f2fe]" />
                    <span className="text-[10px] font-mono text-cyan-300 font-bold mt-1">2026-11-02</span>
                    <span className="text-[9px] text-cyan-500 font-bold">Epoch 3 (Current)</span>
                  </div>

                  {/* Projected Future Recovery Node */}
                  <div className="relative z-10 flex flex-col items-center opacity-70">
                    <div className="w-3.5 h-3.5 rounded-full border-2 border-dashed border-amber-400" />
                    <span className="text-[10px] font-mono text-amber-300 mt-1">2027-10-20</span>
                    <span className="text-[9px] text-amber-500 font-semibold">Projected Recovery</span>
                  </div>
                </div>

                <div className="text-[10px] text-slate-400 flex justify-between items-center bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-800">
                  <span>Projected 2027 Coordinates: RA 05h 12m 46.1s, Dec +16° 30' 32.4"</span>
                  <span className="text-cyan-400">Uncertainty Ellipse: 0.12" × 0.08"</span>
                </div>
              </div>
            </div>

            {/* Investigator Research Notes & Log */}
            <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
                <History className="w-4 h-4 text-cyan-400" />
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Investigator Scientific Notes & Log
                </h4>
              </div>

              <div className="space-y-2">
                {activeCandidate.investigationNotes.map((note, index) => (
                  <div key={index} className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-300 flex items-start gap-2">
                    <span className="text-cyan-400 font-mono text-[11px] shrink-0 mt-0.5">#{index + 1}</span>
                    <span className="leading-relaxed">{note}</span>
                  </div>
                ))}
              </div>

              {/* Add New Research Log Note */}
              <form onSubmit={handleAddNoteSubmit} className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder="Record new observation note, instrument calibration check, or follow-up note..."
                  className="flex-1 bg-slate-800 text-slate-100 text-xs rounded-xl px-3 py-2 border border-slate-700 focus:outline-none focus:border-cyan-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Log Note</span>
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

