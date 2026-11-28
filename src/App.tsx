import React, { useState, useEffect } from 'react';
import { Header, ActiveTab } from './components/Header';
import { LeftSidebarNav } from './components/LeftSidebarNav';
import { RightInspectorPanel } from './components/RightInspectorPanel';
import { TelemetryFooter } from './components/TelemetryFooter';
import { CommandPalette } from './components/CommandPalette';
import { CosmicParticles } from './components/CosmicParticles';
import { ObservatoryDashboard } from './components/ObservatoryDashboard';
import { FITSModal } from './components/FITSModal';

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

import { SKY_FIELDS, SkyField } from './data/sampleObservations';
import { CandidateSource, CandidateStatus } from './types/astronomy';

export const App: React.FC = () => {
  const [showDashboard, setShowDashboard] = useState(true);
  const [activeTab, setActiveTab] = useState<ActiveTab>('explorer');
  const [nightVision, setNightVision] = useState(false);
  const [selectedField, setSelectedField] = useState<SkyField>(SKY_FIELDS[0]);
  const [trackedCandidates, setTrackedCandidates] = useState<CandidateSource[]>(SKY_FIELDS[0].candidates);
  const [activeCandidateId, setActiveCandidateId] = useState<string>(SKY_FIELDS[0].candidates[0]?.id || '');
  const [activeBandId, setActiveBandId] = useState<number>(44);
  const [isFITSModalOpen, setIsFITSModalOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isLeftCollapsed, setIsLeftCollapsed] = useState(false);
  const [isRightCollapsed, setIsRightCollapsed] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Keyboard shortcut listener: Cmd/Ctrl+K, Esc, Fullscreen F11/Shift+F
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        if (isCommandPaletteOpen) setIsCommandPaletteOpen(false);
        if (isFITSModalOpen) setIsFITSModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, isFITSModalOpen]);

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

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullScreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullScreen(false);
      }
    }
  };

  const activeCandidate = trackedCandidates.find(c => c.id === activeCandidateId) || trackedCandidates[0];

  if (showDashboard) {
    return (
      <ObservatoryDashboard
        nightVision={nightVision}
        onEnterWorkstation={(initialTab) => {
          if (initialTab) setActiveTab(initialTab);
          setShowDashboard(false);
        }}
      />
    );
  }

  return (
    <div className={`relative min-h-screen flex flex-col overflow-x-hidden transition-colors duration-200 ${
      nightVision ? 'bg-red-950/40 text-red-100' : 'bg-astro-950 text-astro-text'
    }`}>
      {/* Animated Cosmic Background Particles & Shooting Stars */}
      <CosmicParticles nightVision={nightVision} />

      {/* Top Global Observatory Mission Bar & Tabs */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        nightVision={nightVision}
        setNightVision={setNightVision}
        onOpenFITSModal={() => setIsFITSModalOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onReturnToDashboard={() => setShowDashboard(true)}
        activeCoordinates={{
          raString: selectedField.centerCoordinates.raString,
          decString: selectedField.centerCoordinates.decString
        }}
        isFullScreen={isFullScreen}
        onToggleFullScreen={toggleFullScreen}
      />

      {/* Main 3-Region Research Workspace: Left Nav | Center Canvas | Right Inspector */}
      <div className="relative z-10 flex-1 flex overflow-hidden">
        {/* Region 1: Left Collapsible Mission & Session Navigation */}
        <LeftSidebarNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          fields={SKY_FIELDS}
          selectedField={selectedField}
          onSelectField={handleSelectField}
          trackedCandidates={trackedCandidates}
          activeCandidateId={activeCandidateId}
          onSelectCandidate={(c) => setActiveCandidateId(c.id)}
          isCollapsed={isLeftCollapsed}
          onToggleCollapse={() => setIsLeftCollapsed(!isLeftCollapsed)}
        />

        {/* Region 2: Center Scientific Visualization Canvas & Modules */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
          {activeTab === 'explorer' && (
            <SkyExplorer
              fields={SKY_FIELDS}
              selectedField={selectedField}
              onSelectField={handleSelectField}
              onOpenBlinkWithEpoch={(epochIdx) => {
                setActiveTab('blink');
              }}
              onOpenFITS={() => setIsFITSModalOpen(true)}
              onSelectBandId={setActiveBandId}
              onSelectCandidateId={(id) => setActiveCandidateId(id)}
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

        {/* Region 3: Right Contextual Inspector & Telemetry Panel */}
        <RightInspectorPanel
          selectedField={selectedField}
          activeCandidate={activeCandidate}
          activeBandId={activeBandId}
          onNavigateToReports={handleGenerateReportForCandidate}
          isCollapsed={isRightCollapsed}
          onToggleCollapse={() => setIsRightCollapsed(!isRightCollapsed)}
        />
      </div>

      {/* Bottom Telemetry Status & Hardware Bar */}
      <TelemetryFooter
        selectedField={selectedField}
        activeCandidate={activeCandidate}
        activeTab={activeTab}
        activeBandId={activeBandId}
      />

      {/* Global Command Palette (Cmd/Ctrl + K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectTab={setActiveTab}
        fields={SKY_FIELDS}
        onSelectField={handleSelectField}
        candidates={trackedCandidates}
        onSelectCandidate={(c) => setActiveCandidateId(c.id)}
        onOpenFITS={() => setIsFITSModalOpen(true)}
        onToggleNightVision={() => setNightVision(!nightVision)}
        nightVision={nightVision}
      />

      {/* FITS Header Inspector Modal */}
      <FITSModal
        isOpen={isFITSModalOpen}
        onClose={() => setIsFITSModalOpen(false)}
        selectedField={selectedField}
      />
    </div>
  );
};
