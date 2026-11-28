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
  Tag,
  ArrowRight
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
      <div className="flex flex-wrap items-center justify-between gap-3 bg-astro-900/90 p-4 rounded-2xl border border-astro-700 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-glow">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-astro-text flex items-center gap-2">
              <span>Astronomical Object Tracker & Ephemeris Ledger</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-astro-950 text-cyan-glow border border-astro-700">
                ACTIVE MONITORING
              </span>
            </h2>
            <p className="text-xs text-astro-muted">
              Long-term multi-epoch trajectory, astrometric displacement logging, status verification, and researcher notes.
            </p>
          </div>
        </div>

        {activeCandidate && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => exportCandidateToCSV(activeCandidate, selectedField)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-astro-850 hover:bg-astro-800 text-astro-text text-xs font-semibold border border-astro-700 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-cyan-glow" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={() => onNavigateToReports(activeCandidate)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-glow to-blue-accent text-astro-950 font-bold text-xs shadow-glow-cyan-sm hover:opacity-90 transition-all"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Generate Full Report</span>
            </button>
          </div>
        )}
      </div>

      {/* Grid: Candidate Selector Sidebar + Main Tracking Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Monitored Candidates List (4 cols) */}
        <div className="lg:col-span-4 bg-astro-900/90 rounded-2xl border border-astro-700 p-4 space-y-3 shadow-md">
          <div className="flex items-center justify-between pb-2 border-b border-astro-700">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-astro-dim font-mono">
              Monitored Objects ({trackedCandidates.length})
            </h3>
            <span className="text-[10px] font-mono text-cyan-glow">{selectedField.id}</span>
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
                      <span>Status: </span>
                      <span className="text-amber-400 font-semibold">{c.status}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Tracking Details & Notes (8 cols) */}
        {activeCandidate && (
          <div className="lg:col-span-8 space-y-4">
            {/* Candidate Header & Status Management */}
            <div className="bg-astro-900/90 rounded-2xl border border-astro-700 p-4 space-y-3 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-astro-700">
                <div>
                  <h3 className="text-base font-bold text-astro-text">{activeCandidate.name}</h3>
                  <p className="text-xs font-mono text-cyan-glow">{activeCandidate.id} • {activeCandidate.type}</p>
                </div>

                {/* Status Switcher */}
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-astro-dim font-mono">STATUS:</span>
                  <select
                    value={activeCandidate.status}
                    onChange={(e) => onUpdateCandidateStatus(activeCandidate.id, e.target.value as CandidateStatus)}
                    className="bg-astro-850 text-astro-text text-xs rounded-xl px-3 py-1.5 border border-astro-700 focus:border-cyan-glow font-medium"
                  >
                    <option value="Unverified">Unverified</option>
                    <option value="Under Investigation">Under Investigation</option>
                    <option value="Follow-up Scheduled">Follow-up Scheduled</option>
                    <option value="Catalog Matched">Catalog Matched</option>
                    <option value="Rejected (Artifact)">Rejected (Artifact)</option>
                  </select>
                </div>
              </div>

              {/* Trajectory & Astrometric Measurements Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                <div className="p-2.5 rounded-xl bg-astro-950 border border-astro-700/80">
                  <div className="text-[10px] font-mono text-astro-dim uppercase">Right Ascension</div>
                  <div className="text-xs font-telemetry font-bold text-cyan-glow mt-0.5">{activeCandidate.coordinates.raString}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-astro-950 border border-astro-700/80">
                  <div className="text-[10px] font-mono text-astro-dim uppercase">Declination</div>
                  <div className="text-xs font-telemetry font-bold text-blue-accent mt-0.5">{activeCandidate.coordinates.decString}</div>
                </div>
                <div className="p-2.5 rounded-xl bg-astro-950 border border-astro-700/80">
                  <div className="text-[10px] font-mono text-astro-dim uppercase">Motion Rate</div>
                  <div className="text-xs font-telemetry font-bold text-astro-text mt-0.5">{activeCandidate.displacementRateArcsecPerDay.toFixed(4)}&quot; / d</div>
                </div>
                <div className="p-2.5 rounded-xl bg-astro-950 border border-astro-700/80">
                  <div className="text-[10px] font-mono text-astro-dim uppercase">Signal-to-Noise</div>
                  <div className="text-xs font-telemetry font-bold text-emerald-400 mt-0.5">{activeCandidate.snr.toFixed(1)} σ</div>
                </div>
              </div>
            </div>

            {/* Researcher Investigation Notes */}
            <div className="bg-astro-900/90 rounded-2xl border border-astro-700 p-4 space-y-3 shadow-md">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-astro-dim font-mono">
                Investigator Log & Research Notes
              </h3>

              <form onSubmit={handleAddNoteSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder="Record an observation note, follow-up proposal, or astrometric check..."
                  className="flex-1 bg-astro-950 text-astro-text text-xs rounded-xl px-3 py-2 border border-astro-700 focus:border-cyan-glow"
                />
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-astro-850 hover:bg-astro-800 text-cyan-glow border border-astro-700 text-xs font-semibold transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Note</span>
                </button>
              </form>

              <div className="space-y-2 max-h-48 overflow-y-auto pt-2">
                {activeCandidate.investigationNotes.map((note, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-astro-950 border border-astro-700/70 text-xs leading-relaxed text-astro-muted">
                    {note}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
