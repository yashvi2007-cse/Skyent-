import React from 'react';
import { 
  Telescope, 
  Layers, 
  Compass, 
  Activity, 
  Cpu, 
  Database, 
  Sparkles, 
  Clock, 
  Info,
  Maximize2,
  Minimize2,
  ChevronDown
} from 'lucide-react';
import { SkyField } from '../data/sampleObservations';
import { CandidateSource } from '../types/astronomy';

interface TelemetryFooterProps {
  selectedField: SkyField;
  activeCandidate?: CandidateSource;
  activeTab: string;
  activeBandId?: number;
  zoomLevel?: number;
  isProcessing?: boolean;
}

export const TelemetryFooter: React.FC<TelemetryFooterProps> = ({
  selectedField,
  activeCandidate,
  activeTab,
  activeBandId = 44,
  zoomLevel = 1.0,
  isProcessing = false
}) => {
  const currentEpoch = selectedField.epochs[selectedField.epochs.length - 1] || selectedField.epochs[0];

  return (
    <footer className="relative z-30 border-t border-astro-700 bg-astro-950/95 backdrop-blur-md px-4 py-2 text-[11px] font-mono text-astro-muted select-none">
      <div className="w-full flex flex-wrap items-center justify-between gap-3">
        {/* Left: Core Observatory Mission & Pipeline Telemetry */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-astro-text font-bold tracking-wider">SKYENT 2.0 CONTROL</span>
          </div>

          <div className="h-3 w-px bg-astro-700 hidden sm:block" />

          <div className="hidden sm:flex items-center gap-1.5 text-astro-text">
            <span className="text-astro-dim">MISSION:</span>
            <span className="text-cyan-glow font-medium">{selectedField.id.toUpperCase()}</span>
          </div>

          <div className="h-3 w-px bg-astro-700 hidden md:block" />

          <div className="hidden md:flex items-center gap-1.5">
            <span className="text-astro-dim">TARGET:</span>
            <span className="text-astro-text truncate max-w-[140px]">{selectedField.name}</span>
          </div>

          <div className="h-3 w-px bg-astro-700 hidden lg:block" />

          <div className="hidden lg:flex items-center gap-1.5">
            <span className="text-astro-dim">EPOCH:</span>
            <span className="text-astro-text">{currentEpoch.epochDate} (JD {currentEpoch.epochJD.toFixed(1)})</span>
          </div>
        </div>

        {/* Center: Live Processing Status / Candidate Telemetry */}
        <div className="flex items-center gap-4">
          {isProcessing ? (
            <div className="flex items-center gap-2 text-cyan-glow animate-pulse">
              <Cpu className="w-3.5 h-3.5" />
              <span>PIPELINE CALCULATING PSF & RESIDUALS...</span>
            </div>
          ) : activeCandidate ? (
            <div className="flex items-center gap-2">
              <span className="text-astro-dim">ACTIVE TARGET:</span>
              <span className="text-cyan-glow font-semibold">{activeCandidate.id}</span>
              <span className="text-astro-dim">•</span>
              <span className="text-amber-400">{activeCandidate.status}</span>
              <span className="text-astro-dim">•</span>
              <span className="text-astro-text">SNR {activeCandidate.snr.toFixed(1)}</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-emerald-400">
              <Activity className="w-3.5 h-3.5" />
              <span>SUBSYSTEMS NOMINAL</span>
            </div>
          )}
        </div>

        {/* Right: Technical Optical Matrix Specs */}
        <div className="flex items-center gap-3 text-astro-dim">
          <div className="hidden xl:flex items-center gap-1">
            <span>PIXEL SCALE:</span>
            <span className="text-astro-text">{currentEpoch.pixelScaleArcsec}&quot;/px</span>
          </div>

          <div className="h-3 w-px bg-astro-700 hidden xl:block" />

          <div className="hidden sm:flex items-center gap-1">
            <span>ZOOM:</span>
            <span className="text-astro-text">{(zoomLevel * 100).toFixed(0)}%</span>
          </div>

          <div className="h-3 w-px bg-astro-700 hidden sm:block" />

          <div className="flex items-center gap-1.5">
            <span className="px-1.5 py-0.5 rounded bg-astro-900 border border-astro-700 text-cyan-glow text-[10px]">
              IAU FITS COMPLIANT
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
