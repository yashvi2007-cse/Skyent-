import React, { useState } from 'react';
import { Header, ActiveTab } from './components/Header';
import { SkyExplorer } from './components/SkyExplorer';
import { CosmicBlink } from './components/CosmicBlink';
import { AIDiscovery } from './components/AIDiscovery';
import { ObjectTracker } from './components/ObjectTracker';
import { SpectralIntelligence } from './components/SpectralIntelligence';
import { PlanetXLab } from './components/PlanetXLab';
import { MultiMissionLab } from './components/MultiMissionLab';
import { UnifiedSearch } from './components/UnifiedSearch';
import { DiscoveryReports } from './components/DiscoveryReports';
import { LearnExplore } from './components/LearnExplore';
import { FITSModal } from './components/FITSModal';
import { CosmicParticles } from './components/CosmicParticles';

import { SKY_FIELDS, SkyField } from './data/sampleObservations';
import { CandidateSource, CandidateStatus } from './types/astronomy';
import { Telescope, Sparkles, Orbit, Layers, Database } from 'lucide-react';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('explorer');
  const [nightVision, setNightVision] = useState(false);
  const [selectedField, setSelectedField] = useState<SkyField>(SKY_FIELDS[0]);
  const [trackedCandidates, setTrackedCandidates] = useState<CandidateSource[]>(SKY_FIELDS[0].candidates);
  const [activeCandidateId, setActiveCandidateId] = useState<string>(SKY_FIELDS[0].candidates[0].id);
  const [isFITSModalOpen, setIsFITSModalOpen] = useState(false);

  // Update tracked candidates when field changes
  const handleSelectField = (field: SkyField) => {
    setSelectedField(field);
    setTrackedCandidates(field.candidates);
    if (field.candidates.length > 0) {
      setActiveCandidateId(field.candidates[0].id);
    }
  };

  const handleUpdateCandidateStatus = (candidateId: string, status: CandidateStatus) => {
    setTrackedCandidates(prev =>
      prev.map(c => (c.id === candidateId ? { ...c, status } : c))
    );
  };

  const handleAddNote = (candidateId: string, note: string) => {
    setTrackedCandidates(prev =>
      prev.map(c =>
        c.id === candidateId
          ? { ...c, investigationNotes: [note, ...c.investigationNotes] }
          : c
      )
    );
  };

  const handleSelectCandidateForTracker = (candidate: CandidateSource) => {
    setActiveCandidateId(candidate.id);
    setActiveTab('tracker');
  };

  const handleGenerateReportForCandidate = (candidate: CandidateSource) => {
    setActiveCandidateId(candidate.id);
    setActiveTab('reports');
  };

  const handleSelectFieldAndTab = (field: SkyField, tab: ActiveTab) => {
    handleSelectField(field);
    setActiveTab(tab);
  };

  const activeCandidate = trackedCandidates.find(c => c.id === activeCandidateId) || trackedCandidates[0];

  return (
    <div className={`relative min-h-screen flex flex-col overflow-x-hidden transition-colors duration-300 ${
      nightVision ? 'bg-red-950/40 text-red-100' : 'bg-space-950 text-slate-100'
    }`}>
      {/* Animated Cosmic Background Particles & Shooting Stars */}
      <CosmicParticles nightVision={nightVision} />

      {/* Top Header & Navigation */}
      <div className="relative z-20">
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          nightVision={nightVision}
          setNightVision={setNightVision}
          onOpenFITSModal={() => setIsFITSModalOpen(true)}
          activeCoordinates={{
            raString: selectedField.centerCoordinates.raString,
            decString: selectedField.centerCoordinates.decString
          }}
        />
      </div>

      {/* Main Container */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 py-5 space-y-6">
        {activeTab === 'explorer' && (
          <SkyExplorer
            fields={SKY_FIELDS}
            selectedField={selectedField}
            onSelectField={handleSelectField}
            onOpenBlinkWithEpoch={(epochIdx) => {
              setActiveTab('blink');
            }}
            onOpenFITS={() => setIsFITSModalOpen(true)}
          />
        )}

        {activeTab === 'blink' && (
          <CosmicBlink
            fields={SKY_FIELDS}
            selectedField={selectedField}
            onSelectField={handleSelectField}
            onNavigateToDiscovery={() => setActiveTab('ai')}
          />
        )}

        {activeTab === 'ai' && (
          <AIDiscovery
            fields={SKY_FIELDS}
            selectedField={selectedField}
            onSelectField={handleSelectField}
            onSelectCandidateForTracker={handleSelectCandidateForTracker}
            onGenerateReportForCandidate={handleGenerateReportForCandidate}
          />
        )}

        {activeTab === 'tracker' && (
          <ObjectTracker
            fields={SKY_FIELDS}
            selectedField={selectedField}
            trackedCandidates={trackedCandidates}
            activeCandidateId={activeCandidateId}
            onSelectCandidate={(id) => setActiveCandidateId(id)}
            onUpdateCandidateStatus={handleUpdateCandidateStatus}
            onAddNote={handleAddNote}
            onNavigateToReports={(candidate) => {
              setActiveCandidateId(candidate.id);
              setActiveTab('reports');
            }}
          />
        )}

        {activeTab === 'spectral' && (
          <SpectralIntelligence />
        )}

        {activeTab === 'planetx' && (
          <PlanetXLab
            onNavigateToReport={(candidateId) => {
              setActiveCandidateId(candidateId);
              setActiveTab('reports');
            }}
            onNavigateToSkyExplorer={(ra, dec) => {
              setActiveTab('explorer');
            }}
          />
        )}

        {activeTab === 'multimission' && (
          <MultiMissionLab />
        )}

        {activeTab === 'search' && (
          <UnifiedSearch
            fields={SKY_FIELDS}
            onSelectFieldAndTab={handleSelectFieldAndTab}
          />
        )}

        {activeTab === 'reports' && activeCandidate && (
          <DiscoveryReports
            fields={SKY_FIELDS}
            selectedField={selectedField}
            activeCandidate={activeCandidate}
            onSelectCandidate={(c) => setActiveCandidateId(c.id)}
          />
        )}

        {activeTab === 'learn' && (
          <LearnExplore />
        )}
      </main>

      {/* Scientific Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 bg-space-900/60 backdrop-blur-md py-4 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-300">
              SKYENT
            </span>
            <span>•</span>
            <span className="text-slate-400">Explore the Invisible. Discover the Unexpected.</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-slate-500">
            <span>102 NIR BANDS (0.75–5 μm)</span>
            <span>•</span>
            <span>WCS J2000 ASTROMETRY</span>
            <span>•</span>
            <span>IAU FITS COMPLIANT</span>
            <span>•</span>
            <span className="text-emerald-400">STATUS: OBSERVATORY NOMINAL</span>
          </div>
        </div>
      </footer>

      {/* FITS Header Inspector Modal */}
      <FITSModal
        isOpen={isFITSModalOpen}
        onClose={() => setIsFITSModalOpen(false)}
        selectedField={selectedField}
      />
    </div>
  );
};

