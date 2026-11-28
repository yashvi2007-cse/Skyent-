import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  SkipBack, 
  SkipForward, 
  Layers, 
  Columns, 
  Eye, 
  Sliders, 
  Sparkles, 
  AlertCircle,
  Clock,
  Compass,
  ArrowRight,
  SplitSquareVertical,
  Activity
} from 'lucide-react';
import { SkyField } from '../data/sampleObservations';
import { 
  generateAstronomicalImage, 
  generateDifferenceImage, 
  ColormapName 
} from '../utils/astronomyMath';

interface CosmicBlinkProps {
  fields: SkyField[];
  selectedField: SkyField;
  onSelectField: (field: SkyField) => void;
  onNavigateToDiscovery: () => void;
}

export type BlinkMode = 'auto-blink' | 'side-by-side' | 'opacity-overlay' | 'difference-image';

export const CosmicBlink: React.FC<CosmicBlinkProps> = ({
  fields,
  selectedField,
  onSelectField,
  onNavigateToDiscovery
}) => {
  const [blinkMode, setBlinkMode] = useState<BlinkMode>('auto-blink');
  const [currentEpochIdx, setCurrentEpochIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [blinkSpeedMs, setBlinkSpeedMs] = useState(400); // 400ms default blink period
  const [overlayOpacity, setOverlayOpacity] = useState(0.5); // For opacity overlay
  const [wipePosition, setWipePosition] = useState(50); // For curtain wipe slider
  const [colormap, setColormap] = useState<ColormapName>('inferno');
  const [highlightCandidates, setHighlightCandidates] = useState(true);

  const canvasRefBlink = useRef<HTMLCanvasElement | null>(null);
  const canvasRefLeft = useRef<HTMLCanvasElement | null>(null);
  const canvasRefRight = useRef<HTMLCanvasElement | null>(null);
  const canvasRefDiff = useRef<HTMLCanvasElement | null>(null);

  const totalEpochs = selectedField.epochs.length;

  // Auto-Blink timer loop
  useEffect(() => {
    if (!isPlaying || blinkMode !== 'auto-blink' || totalEpochs <= 1) return;

    const interval = setInterval(() => {
      setCurrentEpochIdx((prev) => (prev + 1) % totalEpochs);
    }, blinkSpeedMs);

    return () => clearInterval(interval);
  }, [isPlaying, blinkMode, totalEpochs, blinkSpeedMs]);

  // Render main blink canvas
  useEffect(() => {
    if (blinkMode === 'auto-blink' && canvasRefBlink.current) {
      generateAstronomicalImage(selectedField.id, currentEpochIdx, canvasRefBlink.current, {
        colormap,
        stretch: 'asinh'
      });
    }
  }, [selectedField.id, currentEpochIdx, blinkMode, colormap]);

  // Render side-by-side canvases
  useEffect(() => {
    if (blinkMode === 'side-by-side' || blinkMode === 'opacity-overlay') {
      if (canvasRefLeft.current) {
        generateAstronomicalImage(selectedField.id, 0, canvasRefLeft.current, { colormap, stretch: 'asinh' });
      }
      if (canvasRefRight.current) {
        generateAstronomicalImage(selectedField.id, totalEpochs - 1, canvasRefRight.current, { colormap, stretch: 'asinh' });
      }
    }
  }, [selectedField.id, blinkMode, colormap, totalEpochs]);

  // Render difference image
  useEffect(() => {
    if (blinkMode === 'difference-image' && canvasRefDiff.current) {
      generateDifferenceImage(canvasRefDiff.current, selectedField.id, {
        colormap: 'coolwarm'
      });
    }
  }, [selectedField.id, blinkMode]);

  const activeEpoch = selectedField.epochs[currentEpochIdx] || selectedField.epochs[0];

  return (
    <div className="space-y-4">
      {/* Top Banner: Mode Selector & Field Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-astro-900/90 p-3.5 rounded-2xl border border-astro-700 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-glow">
            <Eye className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-astro-text flex items-center gap-2">
              <span>Cosmic Blink Comparator</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-astro-950 text-cyan-glow border border-astro-700">
                TEMPORAL ASTROMETRY
              </span>
            </h2>
            <p className="text-xs text-astro-muted">
              Rapid alternating multi-epoch comparison to spot subtle celestial motion and brightness transients.
            </p>
          </div>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex items-center bg-astro-950 p-1 rounded-xl border border-astro-700">
          <button
            onClick={() => { setBlinkMode('auto-blink'); setIsPlaying(true); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              blinkMode === 'auto-blink'
                ? 'bg-cyan-glow text-astro-950 font-semibold shadow-glow-cyan-sm'
                : 'text-astro-muted hover:text-astro-text'
            }`}
          >
            Auto-Blink
          </button>
          <button
            onClick={() => { setBlinkMode('side-by-side'); setIsPlaying(false); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              blinkMode === 'side-by-side'
                ? 'bg-cyan-glow text-astro-950 font-semibold shadow-glow-cyan-sm'
                : 'text-astro-muted hover:text-astro-text'
            }`}
          >
            Side-by-Side
          </button>
          <button
            onClick={() => { setBlinkMode('opacity-overlay'); setIsPlaying(false); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              blinkMode === 'opacity-overlay'
                ? 'bg-cyan-glow text-astro-950 font-semibold shadow-glow-cyan-sm'
                : 'text-astro-muted hover:text-astro-text'
            }`}
          >
            Curtain / Wipe
          </button>
          <button
            onClick={() => { setBlinkMode('difference-image'); setIsPlaying(false); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              blinkMode === 'difference-image'
                ? 'bg-cyan-glow text-astro-950 font-semibold shadow-glow-cyan-sm'
                : 'text-astro-muted hover:text-astro-text'
            }`}
          >
            Difference Image (ΔI)
          </button>
        </div>
      </div>

      {/* Main Blink Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Visual Stage (8 cols) */}
        <div className="lg:col-span-8 bg-astro-900/90 rounded-2xl border border-astro-700 p-4 space-y-3 shadow-xl">
          {/* Blink Transport Toolbar (for Auto-Blink) */}
          {blinkMode === 'auto-blink' && (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-astro-950 p-2.5 rounded-xl border border-astro-700 text-xs">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                    isPlaying 
                      ? 'bg-amber-950 text-amber-300 border border-amber-800' 
                      : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                  }`}
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'Pause Blink' : 'Resume Blink'}</span>
                </button>

                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setCurrentEpochIdx((prev) => (prev - 1 + totalEpochs) % totalEpochs);
                  }}
                  className="p-1.5 rounded-lg bg-astro-850 text-astro-muted hover:text-astro-text border border-astro-700"
                  title="Previous Epoch"
                >
                  <SkipBack className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setCurrentEpochIdx((prev) => (prev + 1) % totalEpochs);
                  }}
                  className="p-1.5 rounded-lg bg-astro-850 text-astro-muted hover:text-astro-text border border-astro-700"
                  title="Next Epoch"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Blink Speed Control */}
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-cyan-glow" />
                <span className="text-astro-muted">Blink Period:</span>
                <input
                  type="range"
                  min="100"
                  max="1200"
                  step="50"
                  value={blinkSpeedMs}
                  onChange={(e) => setBlinkSpeedMs(Number(e.target.value))}
                  className="w-28 accent-cyan-glow"
                />
                <span className="font-telemetry text-cyan-glow w-12 text-right">{blinkSpeedMs}ms</span>
              </div>

              {/* Candidate Reticle Toggle */}
              <label className="flex items-center gap-2 cursor-pointer text-astro-text">
                <input
                  type="checkbox"
                  checked={highlightCandidates}
                  onChange={(e) => setHighlightCandidates(e.target.checked)}
                  className="rounded accent-cyan-glow"
                />
                <span className="text-[11px]">Highlight Candidates</span>
              </label>
            </div>
          )}

          {/* Curtain / Wipe Toolbar */}
          {blinkMode === 'opacity-overlay' && (
            <div className="bg-astro-950 p-2.5 rounded-xl border border-astro-700 space-y-2 text-xs">
              <div className="flex items-center gap-4">
                <span className="text-astro-muted w-28">Epoch 1 / 2 Wipe:</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={wipePosition}
                  onChange={(e) => setWipePosition(Number(e.target.value))}
                  className="flex-1 accent-cyan-glow"
                />
                <span className="font-telemetry text-cyan-glow w-12 text-right">{wipePosition}%</span>
              </div>
            </div>
          )}

          {/* Visual Canvas Display Area */}
          <div className="relative w-full h-[500px] bg-[#020408] rounded-xl overflow-hidden border border-astro-700 flex items-center justify-center">
            {/* Auto-Blink Canvas */}
            {blinkMode === 'auto-blink' && (
              <div className="relative w-full h-full flex items-center justify-center">
                <canvas
                  ref={canvasRefBlink}
                  width={512}
                  height={512}
                  className="rounded shadow-2xl block max-w-full max-h-full object-contain"
                />

                {/* Candidate Markers */}
                {highlightCandidates && selectedField.candidates.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      left: `${(c.pixelPosition.x / 512) * 100}%`,
                      top: `${(c.pixelPosition.y / 512) * 100}%`
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                  >
                    <div className="w-8 h-8 border-2 border-dashed border-cyan-glow rounded-full animate-spin-slow" />
                    <div className="absolute left-9 bg-astro-950/90 text-[10px] font-mono px-2 py-0.5 rounded border border-astro-700 text-cyan-glow whitespace-nowrap shadow-md">
                      {c.id}
                    </div>
                  </div>
                ))}

                {/* Epoch Indicator HUD */}
                <div className="absolute top-3 left-3 bg-astro-950/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-astro-700 font-telemetry text-xs shadow-lg flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-glow animate-ping" />
                  <span className="text-cyan-glow font-bold">EPOCH {currentEpochIdx + 1} OF {totalEpochs}</span>
                  <span className="text-astro-dim">|</span>
                  <span className="text-astro-text">{activeEpoch.epochDate}</span>
                </div>
              </div>
            )}

            {/* Side-by-Side Dual Synchronized View */}
            {blinkMode === 'side-by-side' && (
              <div className="grid grid-cols-2 gap-2 w-full h-full p-2">
                <div className="relative flex flex-col items-center justify-center bg-astro-950 rounded-lg overflow-hidden border border-astro-700/60">
                  <canvas ref={canvasRefLeft} width={512} height={512} className="w-full h-full object-contain" />
                  <div className="absolute top-2 left-2 bg-astro-950/90 px-2 py-1 rounded text-[10px] font-telemetry text-astro-text border border-astro-700">
                    T1: {selectedField.epochs[0]?.epochDate}
                  </div>
                </div>
                <div className="relative flex flex-col items-center justify-center bg-astro-950 rounded-lg overflow-hidden border border-astro-700/60">
                  <canvas ref={canvasRefRight} width={512} height={512} className="w-full h-full object-contain" />
                  <div className="absolute top-2 left-2 bg-astro-950/90 px-2 py-1 rounded text-[10px] font-telemetry text-cyan-glow border border-astro-700">
                    T{totalEpochs}: {selectedField.epochs[totalEpochs - 1]?.epochDate}
                  </div>
                </div>
              </div>
            )}

            {/* Curtain Wipe Split Screen */}
            {blinkMode === 'opacity-overlay' && (
              <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <canvas ref={canvasRefLeft} width={512} height={512} className="w-full h-full object-contain" />
                </div>
                <div 
                  className="absolute inset-y-0 right-0 overflow-hidden flex items-center justify-end"
                  style={{ width: `${100 - wipePosition}%` }}
                >
                  <div className="w-[500px] h-full flex items-center justify-center">
                    <canvas ref={canvasRefRight} width={512} height={512} className="w-full h-full object-contain" />
                  </div>
                </div>
                {/* Curtain Divider Line */}
                <div 
                  className="absolute inset-y-0 w-0.5 bg-cyan-glow shadow-glow-cyan"
                  style={{ left: `${wipePosition}%` }}
                />
              </div>
            )}

            {/* Difference Image View */}
            {blinkMode === 'difference-image' && (
              <div className="relative w-full h-full flex items-center justify-center">
                <canvas ref={canvasRefDiff} width={512} height={512} className="rounded shadow-2xl max-w-full max-h-full object-contain" />
                <div className="absolute top-3 left-3 bg-astro-950/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-astro-700 font-telemetry text-xs shadow-lg flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 text-blue-accent" />
                  <span className="text-astro-text font-bold">OPTIMAL DIFFERENCE MATRIX (ΔI = T₂ − T₁)</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Epoch Timeline & Astrometric Motion Telemetry (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Epoch Timeline Card */}
          <div className="bg-astro-900/90 rounded-2xl border border-astro-700 p-4 space-y-3 shadow-md">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-astro-dim font-mono">
              Temporal Observation Baseline
            </h3>
            <div className="space-y-2">
              {selectedField.epochs.map((ep, idx) => {
                const isActive = currentEpochIdx === idx && blinkMode === 'auto-blink';
                return (
                  <div
                    key={ep.id}
                    onClick={() => {
                      setIsPlaying(false);
                      setCurrentEpochIdx(idx);
                    }}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      isActive 
                        ? 'bg-astro-850 border-cyan-glow text-cyan-glow shadow-glow-cyan-sm' 
                        : 'bg-astro-950/60 border-astro-700 text-astro-muted hover:bg-astro-850 hover:text-astro-text'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>Epoch {idx + 1} — {ep.epochDate}</span>
                      <span className="font-telemetry text-[10px] text-astro-dim">JD {ep.epochJD.toFixed(1)}</span>
                    </div>
                    <div className="text-[11px] font-mono text-astro-dim mt-1">
                      {ep.telescope} • {ep.instrument}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detected Displacements */}
          <div className="bg-astro-900/90 rounded-2xl border border-astro-700 p-4 space-y-3 shadow-md">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-astro-dim font-mono">
                Detected Motion Signatures
              </h3>
              <span className="text-[10px] font-mono text-cyan-glow">{selectedField.candidates.length} Detected</span>
            </div>

            <div className="space-y-2">
              {selectedField.candidates.map((c) => (
                <div key={c.id} className="p-2.5 rounded-xl bg-astro-950/60 border border-astro-700/80 text-xs">
                  <div className="flex items-center justify-between font-bold">
                    <span className="text-astro-text">{c.id}</span>
                    <span className="font-telemetry text-cyan-glow">{c.displacementArcsec.toFixed(2)}&quot;</span>
                  </div>
                  <div className="text-[10px] text-astro-muted mt-0.5">{c.type}</div>
                  <div className="flex items-center justify-between text-[10px] font-telemetry text-astro-dim mt-1 pt-1 border-t border-astro-700/50">
                    <span>Rate: {c.displacementRateArcsecPerDay.toFixed(4)}&quot;/day</span>
                    <span className="text-emerald-400 font-semibold">{c.status}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={onNavigateToDiscovery}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-gradient-to-r from-cyan-glow to-blue-accent text-astro-950 font-bold text-xs shadow-glow-cyan-sm hover:opacity-90 transition-all"
            >
              <span>Transfer to AI Pipeline</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
