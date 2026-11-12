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
  ArrowRight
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
    if (blinkMode === 'side-by-side') {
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
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 p-3.5 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Eye className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span>Cosmic Blink Comparator</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                SIGNATURE ENGINE
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Alternating multi-epoch temporal comparison to spot subtle celestial motion and brightness transients.
            </p>
          </div>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex items-center bg-slate-950/70 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => { setBlinkMode('auto-blink'); setIsPlaying(true); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              blinkMode === 'auto-blink'
                ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Auto-Blink
          </button>
          <button
            onClick={() => { setBlinkMode('side-by-side'); setIsPlaying(false); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              blinkMode === 'side-by-side'
                ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Side-by-Side
          </button>
          <button
            onClick={() => { setBlinkMode('opacity-overlay'); setIsPlaying(false); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              blinkMode === 'opacity-overlay'
                ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Opacity / Wipe
          </button>
          <button
            onClick={() => { setBlinkMode('difference-image'); setIsPlaying(false); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              blinkMode === 'difference-image'
                ? 'bg-cyan-500 text-slate-950 font-semibold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Difference Image (ΔI)
          </button>
        </div>
      </div>

      {/* Main Blink Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left 8 Cols: Viewer Stage */}
        <div className="lg:col-span-8 bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3">
          {/* Blink Transport Toolbar (for Auto-Blink) */}
          {blinkMode === 'auto-blink' && (
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 text-xs">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all ${
                    isPlaying 
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30' 
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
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
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700"
                  title="Previous Epoch"
                >
                  <SkipBack className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setCurrentEpochIdx((prev) => (prev + 1) % totalEpochs);
                  }}
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700"
                  title="Next Epoch"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Blink Speed Control */}
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-slate-400">Rate:</span>
                <input
                  type="range"
                  min="100"
                  max="1200"
                  step="50"
                  value={blinkSpeedMs}
                  onChange={(e) => setBlinkSpeedMs(Number(e.target.value))}
                  className="w-28 accent-cyan-500"
                />
                <span className="font-mono text-cyan-300 w-12 text-right">{blinkSpeedMs}ms</span>
              </div>

              {/* Candidate Reticle Toggle */}
              <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                <input
                  type="checkbox"
                  checked={highlightCandidates}
                  onChange={(e) => setHighlightCandidates(e.target.checked)}
                  className="rounded accent-cyan-500"
                />
                <span className="text-[11px]">Highlight Candidates</span>
              </label>
            </div>
          )}

          {/* Opacity & Wipe Toolbar (for Opacity Mode) */}
          {blinkMode === 'opacity-overlay' && (
            <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80 space-y-2 text-xs">
              <div className="flex items-center gap-4">
                <span className="text-slate-400 w-24">Epoch 1 / 2 Wipe:</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={wipePosition}
                  onChange={(e) => setWipePosition(Number(e.target.value))}
                  className="flex-1 accent-cyan-500"
                />
                <span className="font-mono text-cyan-300 w-12 text-right">{wipePosition}%</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-slate-400 w-24">Alpha Blend:</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={overlayOpacity}
                  onChange={(e) => setOverlayOpacity(Number(e.target.value))}
                  className="flex-1 accent-cyan-500"
                />
                <span className="font-mono text-cyan-300 w-12 text-right">{(overlayOpacity * 100).toFixed(0)}%</span>
              </div>
            </div>
          )}

          {/* Interactive Screen Viewport */}
          <div className="relative w-full aspect-square max-h-[512px] bg-black rounded-xl overflow-hidden border border-slate-800 flex items-center justify-center">
            {/* 1. AUTO-BLINK VIEW */}
            {blinkMode === 'auto-blink' && (
              <div className="relative w-full h-full">
                <canvas
                  ref={canvasRefBlink}
                  width={512}
                  height={512}
                  className="w-full h-full block"
                />

                {/* Candidate Bounding Reticles */}
                {highlightCandidates && selectedField.candidates.map((cand) => (
                  <div
                    key={cand.id}
                    style={{
                      left: `${(cand.pixelPosition.x / 512) * 100}%`,
                      top: `${(cand.pixelPosition.y / 512) * 100}%`
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none group"
                  >
                    <div className={`w-8 h-8 rounded-full border-2 animate-ping opacity-75 ${
                      cand.type === 'Possible Moving Object' ? 'border-cyan-400' :
                      cand.type === 'Possible Variable Source' ? 'border-amber-400' : 'border-rose-400'
                    }`} />
                    <div className={`w-8 h-8 rounded-full border-2 absolute top-0 left-0 ${
                      cand.type === 'Possible Moving Object' ? 'border-cyan-400' :
                      cand.type === 'Possible Variable Source' ? 'border-amber-400' : 'border-rose-400'
                    }`} />
                    <div className="absolute top-9 left-1/2 -translate-x-1/2 bg-slate-950/90 text-cyan-300 text-[10px] font-mono px-2 py-0.5 rounded whitespace-nowrap border border-slate-700">
                      {cand.name.split(' ')[0]} ({cand.type === 'Possible Moving Object' ? 'Moving' : 'Variable'})
                    </div>
                  </div>
                ))}

                {/* Epoch HUD Badge */}
                <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-mono">
                  <div className="text-cyan-300 font-bold">
                    DISPLAYING: {activeEpoch.name}
                  </div>
                  <div className="text-slate-400 text-[11px]">
                    Date: {activeEpoch.epochDate} (JD {activeEpoch.epochJD})
                  </div>
                </div>

                <div className="absolute top-3 right-3 flex items-center gap-2 bg-slate-950/80 px-2.5 py-1 rounded text-[11px] font-mono text-emerald-400 border border-slate-800">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>BLINK CADENCE: {(1000 / blinkSpeedMs).toFixed(1)} Hz</span>
                </div>
              </div>
            )}

            {/* 2. SIDE-BY-SIDE VIEW */}
            {blinkMode === 'side-by-side' && (
              <div className="w-full h-full grid grid-cols-2 gap-1 bg-slate-950">
                <div className="relative h-full border-r border-slate-800">
                  <canvas ref={canvasRefLeft} width={512} height={512} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 bg-slate-950/80 px-2 py-1 rounded text-[10px] font-mono text-cyan-300 border border-slate-800">
                    Epoch 1: {selectedField.epochs[0]?.epochDate}
                  </div>
                </div>
                <div className="relative h-full">
                  <canvas ref={canvasRefRight} width={512} height={512} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 bg-slate-950/80 px-2 py-1 rounded text-[10px] font-mono text-teal-300 border border-slate-800">
                    Epoch {totalEpochs}: {selectedField.epochs[totalEpochs - 1]?.epochDate}
                  </div>
                </div>
              </div>
            )}

            {/* 3. OPACITY / CURTAIN WIPE VIEW */}
            {blinkMode === 'opacity-overlay' && (
              <div className="relative w-full h-full">
                {/* Under layer (Epoch 1) */}
                <canvas ref={canvasRefLeft} width={512} height={512} className="absolute inset-0 w-full h-full" />
                {/* Over layer (Epoch 3) with clip-path wipe */}
                <div 
                  className="absolute inset-0 overflow-hidden" 
                  style={{ 
                    clipPath: `polygon(${wipePosition}% 0, 100% 0, 100% 100%, ${wipePosition}% 100%)`,
                    opacity: overlayOpacity
                  }}
                >
                  <canvas ref={canvasRefRight} width={512} height={512} className="w-full h-full" />
                </div>
                {/* Wipe Divider Line */}
                <div 
                  className="absolute top-0 bottom-0 w-0.5 bg-cyan-400 shadow-[0_0_10px_#00f2fe]"
                  style={{ left: `${wipePosition}%` }}
                />
                <div className="absolute top-3 left-3 bg-slate-950/80 px-2 py-1 rounded text-[10px] font-mono text-cyan-300 border border-slate-800">
                  Slide or blend to inspect changes across epochs
                </div>
              </div>
            )}

            {/* 4. DIFFERENCE IMAGE VIEW */}
            {blinkMode === 'difference-image' && (
              <div className="relative w-full h-full">
                <canvas ref={canvasRefDiff} width={512} height={512} className="w-full h-full" />
                <div className="absolute top-3 left-3 bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-mono">
                  <div className="text-cyan-300 font-bold">MATHEMATICAL DIFFERENCE: I(t₂) - I(t₁)</div>
                  <div className="text-slate-400 text-[11px]">Red = Brightened / Positive Flux • Blue = Vanished / Negative Flux</div>
                </div>
              </div>
            )}
          </div>

          {/* Observation Timeline Bar */}
          <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400" /> Observation Timeline
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                Temporal Baseline: {selectedField.epochs[0]?.epochDate} ➔ {selectedField.epochs[totalEpochs - 1]?.epochDate}
              </span>
            </div>

            <div className="flex items-center gap-2 pt-1">
              {selectedField.epochs.map((ep, idx) => (
                <button
                  key={ep.id}
                  onClick={() => setCurrentEpochIdx(idx)}
                  className={`flex-1 p-2 rounded-lg border text-left transition-all ${
                    currentEpochIdx === idx
                      ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300 shadow-sm'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-850 hover:text-slate-200'
                  }`}
                >
                  <div className="text-[10px] uppercase font-mono text-cyan-500">Epoch {idx + 1}</div>
                  <div className="font-mono text-xs font-semibold">{ep.epochDate}</div>
                  <div className="text-[10px] text-slate-500 truncate">{ep.telescope}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Candidate Comparison & Scientific Analysis */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Detected Transients in Blink
                </h3>
              </div>
              <span className="text-[10px] font-mono text-cyan-400">
                {selectedField.candidates.length} Targets
              </span>
            </div>

            <div className="space-y-2.5">
              {selectedField.candidates.map((cand) => (
                <div
                  key={cand.id}
                  className="p-3 rounded-xl bg-slate-800/70 border border-slate-700/80 hover:border-cyan-500/50 transition-all space-y-1.5"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-xs font-bold text-white block">{cand.name}</span>
                      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border inline-block mt-0.5 ${
                        cand.type === 'Possible Moving Object' ? 'bg-cyan-950 text-cyan-300 border-cyan-800' :
                        cand.type === 'Possible Variable Source' ? 'bg-amber-950 text-amber-300 border-amber-800' :
                        'bg-rose-950 text-rose-300 border-rose-800'
                      }`}>
                        {cand.type}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-emerald-400 font-semibold">
                      {cand.snr.toFixed(1)} σ
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-400 bg-slate-900/60 p-2 rounded">
                    <div>
                      <span className="text-slate-500 block">Angular Shift:</span>
                      <span className="text-slate-200">{cand.displacementArcsec.toFixed(2)}"</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Motion Rate:</span>
                      <span className="text-cyan-400">{cand.displacementRateArcsecPerDay.toFixed(4)} "/day</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Magnitude:</span>
                      <span className="text-slate-200">{cand.apparentMagnitude.toFixed(1)} mag</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">Δ Mag:</span>
                      <span className="text-amber-400">{cand.deltaMagnitude.toFixed(2)} mag</span>
                    </div>
                  </div>

                  {cand.orbitHypothesis && (
                    <div className="text-[11px] text-slate-300 bg-cyan-950/30 p-2 rounded border border-cyan-900/50">
                      <span className="text-cyan-400 font-semibold block">Heliocentric Orbital Fit:</span>
                      Distance ~{cand.orbitHypothesis.estimatedDistanceAU} AU (Trans-Neptunian Candidate)
                    </div>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={onNavigateToDiscovery}
              className="w-full mt-2 py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition-all"
            >
              <span>Launch Full AI Discovery Pipeline</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Scientific Disclaimer Note */}
          <div className="bg-amber-950/20 border border-amber-900/40 p-3 rounded-xl flex items-start gap-2.5 text-xs text-amber-200/90">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold block text-amber-300">Astrometric Alignment Note:</span>
              Blinking compares registered pixel coordinates against astrometric references. Visual shifts must be validated for parallax, refraction, and detector distortion before confirming dynamic motion.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

