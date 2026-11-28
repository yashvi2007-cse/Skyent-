import React, { useState, useRef, useEffect } from 'react';
import { 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  RotateCcw, 
  Layers, 
  Sliders, 
  Info, 
  Compass, 
  Calendar, 
  Eye, 
  FileCode, 
  Crosshair,
  Sparkles,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  Filter,
  Activity,
  Download
} from 'lucide-react';
import { SkyField } from '../data/sampleObservations';
import { SPECTRAL_BANDS, REGIME_COLORS } from '../data/spectralBands';
import { 
  generateAstronomicalImage, 
  ColormapName, 
  degToSexagesimalRA, 
  degToSexagesimalDec,
  sexagesimalToDeg
} from '../utils/astronomyMath';

interface SkyExplorerProps {
  fields: SkyField[];
  selectedField: SkyField;
  onSelectField: (field: SkyField) => void;
  onOpenBlinkWithEpoch: (epochIndex: number) => void;
  onOpenFITS: () => void;
  onSelectBandId?: (bandId: number) => void;
  onSelectCandidateId?: (candidateId: string) => void;
}

export const SkyExplorer: React.FC<SkyExplorerProps> = ({
  fields,
  selectedField,
  onSelectField,
  onOpenBlinkWithEpoch,
  onOpenFITS,
  onSelectBandId,
  onSelectCandidateId
}) => {
  const [selectedEpochIdx, setSelectedEpochIdx] = useState(selectedField.epochs.length - 1);
  const [selectedBandId, setSelectedBandId] = useState(selectedField.epochs[0]?.filterId || 44);
  const [colormap, setColormap] = useState<ColormapName>('inferno');
  const [stretch, setStretch] = useState<'asinh' | 'log' | 'sqrt' | 'linear'>('asinh');
  const [contrast, setContrast] = useState(1.1);
  const [brightness, setBrightness] = useState(0.0);
  const [zoom, setZoom] = useState(1.0);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [startPan, setStartPan] = useState({ x: 0, y: 0 });
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number; ra: number; dec: number; adu: number } | null>(null);
  const [showReticle, setShowReticle] = useState(true);
  const [showMetadata, setShowMetadata] = useState(true);
  const [showBandsDrawer, setShowBandsDrawer] = useState(false);

  // Custom coordinate input states
  const [inputRA, setInputRA] = useState(selectedField.centerCoordinates.raString);
  const [inputDec, setInputDec] = useState(selectedField.centerCoordinates.decString);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const currentEpoch = selectedField.epochs[selectedEpochIdx] || selectedField.epochs[0];
  const currentBand = SPECTRAL_BANDS.find(b => b.id === selectedBandId) || SPECTRAL_BANDS[43];

  // Notify parent of band selection
  useEffect(() => {
    if (onSelectBandId) onSelectBandId(selectedBandId);
  }, [selectedBandId, onSelectBandId]);

  // Update canvas on parameter change
  useEffect(() => {
    if (!canvasRef.current) return;
    generateAstronomicalImage(selectedField.id, selectedEpochIdx, canvasRef.current, {
      colormap,
      stretch,
      contrast,
      brightness
    });
  }, [selectedField.id, selectedEpochIdx, colormap, stretch, contrast, brightness]);

  // Sync inputs when field changes
  useEffect(() => {
    setInputRA(selectedField.centerCoordinates.raString);
    setInputDec(selectedField.centerCoordinates.decString);
    setSelectedEpochIdx(selectedField.epochs.length - 1);
  }, [selectedField]);

  const handleCoordinatesSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = sexagesimalToDeg(inputRA, inputDec);
    if (parsed) {
      const matched = fields.find(f => Math.abs(f.centerCoordinates.ra - parsed.ra) < 0.5 && Math.abs(f.centerCoordinates.dec - parsed.dec) < 0.5);
      if (matched) {
        onSelectField(matched);
      }
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const rawX = e.clientX - rect.left;
    const rawY = e.clientY - rect.top;

    const canvasX = Math.floor((rawX / rect.width) * 512);
    const canvasY = Math.floor((rawY / rect.height) * 512);

    const pixelScale = currentEpoch.pixelScaleArcsec / 3600;
    const deltaX = (canvasX - 256) * pixelScale;
    const deltaY = (256 - canvasY) * pixelScale;
    const curRA = selectedField.centerCoordinates.ra - deltaX / Math.cos((selectedField.centerCoordinates.dec * Math.PI) / 180);
    const curDec = selectedField.centerCoordinates.dec + deltaY;
    const pseudoADU = Math.round(40 + Math.sin(canvasX * 0.1) * 20 + Math.cos(canvasY * 0.1) * 20);

    setCursorPos({
      x: canvasX,
      y: canvasY,
      ra: curRA,
      dec: curDec,
      adu: pseudoADU
    });

    if (isPanning) {
      setPan({
        x: pan.x + (e.clientX - startPan.x) * 0.6,
        y: pan.y + (e.clientY - startPan.y) * 0.6
      });
      setStartPan({ x: e.clientX, y: e.clientY });
    }
  };

  const resetView = () => {
    setZoom(1.0);
    setPan({ x: 0, y: 0 });
    setContrast(1.1);
    setBrightness(0.0);
  };

  return (
    <div className="space-y-4">
      {/* Top Controls: Target Selection, Coordinates & Observation Epochs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Preset Sky Field Selector */}
        <div className="lg:col-span-4 bg-astro-900/90 p-3.5 rounded-2xl border border-astro-700 shadow-md">
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[10px] font-mono font-semibold uppercase tracking-wider text-astro-dim">
              Target Astronomical Field
            </label>
            <span className="text-[10px] font-mono text-cyan-glow">{selectedField.category}</span>
          </div>
          <select
            value={selectedField.id}
            onChange={(e) => {
              const f = fields.find(item => item.id === e.target.value);
              if (f) onSelectField(f);
            }}
            className="w-full bg-astro-850 text-astro-text text-xs rounded-xl px-3 py-2 border border-astro-700 focus:outline-none focus:border-cyan-glow font-medium"
          >
            {fields.map(f => (
              <option key={f.id} value={f.id}>
                {f.name} ({f.id})
              </option>
            ))}
          </select>
          <p className="text-[11px] text-astro-muted mt-2 line-clamp-2 leading-relaxed">
            {selectedField.description}
          </p>
        </div>

        {/* J2000 Coordinates Input Form */}
        <div className="lg:col-span-4 bg-astro-900/90 p-3.5 rounded-2xl border border-astro-700 shadow-md">
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[10px] font-mono font-semibold uppercase tracking-wider text-astro-dim">
              J2000 Pointing Coordinates
            </label>
            <span className="text-[10px] font-mono text-emerald-400">WCS RESOLVED</span>
          </div>
          <form onSubmit={handleCoordinatesSubmit} className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-[10px] text-cyan-glow font-mono block">Right Ascension</span>
              <input
                type="text"
                value={inputRA}
                onChange={(e) => setInputRA(e.target.value)}
                placeholder="05h 12m 44.2s"
                className="w-full bg-astro-850 text-astro-text text-xs font-telemetry rounded-lg px-2.5 py-1.5 border border-astro-700 focus:border-cyan-glow"
              />
            </div>
            <div>
              <span className="text-[10px] text-blue-accent font-mono block">Declination</span>
              <input
                type="text"
                value={inputDec}
                onChange={(e) => setInputDec(e.target.value)}
                placeholder="+16° 30' 12.0&quot;"
                className="w-full bg-astro-850 text-astro-text text-xs font-telemetry rounded-lg px-2.5 py-1.5 border border-astro-700 focus:border-blue-accent"
              />
            </div>
          </form>
          <div className="mt-2 flex justify-between items-center text-[10px] text-astro-dim font-telemetry">
            <span>DECIMAL: {selectedField.centerCoordinates.ra.toFixed(4)}°, {selectedField.centerCoordinates.dec.toFixed(4)}°</span>
            <button 
              type="button" 
              onClick={() => {
                setInputRA(selectedField.centerCoordinates.raString);
                setInputDec(selectedField.centerCoordinates.decString);
              }}
              className="text-cyan-glow hover:underline cursor-pointer"
            >
              Reset to Center
            </button>
          </div>
        </div>

        {/* Observation Epochs & Rapid Blink Compare */}
        <div className="lg:col-span-4 bg-astro-900/90 p-3.5 rounded-2xl border border-astro-700 shadow-md">
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[10px] font-mono font-semibold uppercase tracking-wider text-astro-dim">
              Observation Epoch ({selectedField.epochs.length} Available)
            </label>
            <span className="text-[10px] font-mono text-cyan-glow">
              {currentEpoch.epochDate}
            </span>
          </div>
          <div className="flex gap-1.5">
            {selectedField.epochs.map((ep, idx) => (
              <button
                key={ep.id}
                onClick={() => setSelectedEpochIdx(idx)}
                className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-mono font-medium border transition-all ${
                  selectedEpochIdx === idx
                    ? 'bg-astro-850 text-cyan-glow border-cyan-glow/50 shadow-glow-cyan-sm'
                    : 'bg-astro-850/60 text-astro-muted border-astro-700 hover:text-astro-text hover:bg-astro-850'
                }`}
              >
                T{idx + 1}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-astro-700/60 text-[11px] text-astro-muted">
            <span className="truncate max-w-[150px] font-mono text-[10px]">{currentEpoch.telescope}</span>
            <button
              onClick={() => onOpenBlinkWithEpoch(selectedEpochIdx)}
              className="text-cyan-glow hover:text-cyan-300 flex items-center gap-1 font-medium"
            >
              <Eye className="w-3.5 h-3.5" /> <span>Compare in Blink</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Scientific Visualization Canvas & Imaging Toolkit */}
      <div className="bg-astro-900/90 rounded-2xl border border-astro-700 shadow-xl p-4 space-y-3">
        {/* Imaging Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-astro-700 text-xs">
          {/* Zoom and Pan Controls */}
          <div className="flex items-center gap-1 bg-astro-950 p-1 rounded-xl border border-astro-700">
            <button
              onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}
              className="p-1.5 rounded-lg text-astro-muted hover:text-cyan-glow hover:bg-astro-900 transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-[11px] px-2 text-astro-text font-semibold">
              {(zoom * 100).toFixed(0)}%
            </span>
            <button
              onClick={() => setZoom(Math.min(3.5, zoom + 0.25))}
              className="p-1.5 rounded-lg text-astro-muted hover:text-cyan-glow hover:bg-astro-900 transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <div className="h-3 w-px bg-astro-700 mx-0.5" />
            <button
              onClick={resetView}
              className="p-1.5 rounded-lg text-astro-muted hover:text-cyan-glow hover:bg-astro-900 transition-colors"
              title="Reset View"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Colormap & Scientific Stretch Selectors */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 bg-astro-950 px-2 py-1 rounded-xl border border-astro-700">
              <span className="text-[10px] font-mono text-astro-dim">LUT:</span>
              <select
                value={colormap}
                onChange={(e) => setColormap(e.target.value as ColormapName)}
                className="bg-transparent text-xs text-cyan-glow font-mono font-medium focus:outline-none"
              >
                <option value="inferno" className="bg-astro-900 text-astro-text">Inferno (Thermal)</option>
                <option value="plasma" className="bg-astro-900 text-astro-text">Plasma (High-Z)</option>
                <option value="magma" className="bg-astro-900 text-astro-text">Magma</option>
                <option value="viridis" className="bg-astro-900 text-astro-text">Viridis</option>
                <option value="grayscale" className="bg-astro-900 text-astro-text">Grayscale (Linear)</option>
                <option value="coolwarm" className="bg-astro-900 text-astro-text">CoolWarm (Difference)</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 bg-astro-950 px-2 py-1 rounded-xl border border-astro-700">
              <span className="text-[10px] font-mono text-astro-dim">STRETCH:</span>
              <select
                value={stretch}
                onChange={(e) => setStretch(e.target.value as any)}
                className="bg-transparent text-xs text-blue-accent font-mono font-medium focus:outline-none"
              >
                <option value="asinh" className="bg-astro-900 text-astro-text">Asinh (Lupton)</option>
                <option value="log" className="bg-astro-900 text-astro-text">Logarithmic</option>
                <option value="sqrt" className="bg-astro-900 text-astro-text">Square Root</option>
                <option value="linear" className="bg-astro-900 text-astro-text">Linear ADU</option>
              </select>
            </div>

            {/* Reticle & Overlay Toggles */}
            <button
              onClick={() => setShowReticle(!showReticle)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-xl border text-[11px] font-medium transition-colors ${
                showReticle ? 'bg-astro-850 text-cyan-glow border-cyan-glow/40' : 'bg-astro-950 text-astro-muted border-astro-700'
              }`}
            >
              <Crosshair className="w-3.5 h-3.5" />
              <span>WCS Reticle</span>
            </button>

            <button
              onClick={() => setShowBandsDrawer(!showBandsDrawer)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-xl border text-[11px] font-medium transition-colors ${
                showBandsDrawer ? 'bg-astro-850 text-purple-400 border-purple-500/40' : 'bg-astro-950 text-astro-muted border-astro-700'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>102 NIR Channels</span>
            </button>
          </div>
        </div>

        {/* 102 Spectral Channels Drawer Selector (Expandable) */}
        {showBandsDrawer && (
          <div className="p-3 bg-astro-950 rounded-xl border border-astro-700 space-y-2 animate-in fade-in duration-150">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-cyan-glow font-semibold flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                Select Observation Band (0.75 μm – 5.00 μm):
              </span>
              <span className="text-[10px] font-mono text-astro-muted">
                Active: Band #{currentBand.id} — {currentBand.name} ({currentBand.centerWavelength} μm)
              </span>
            </div>
            <div className="flex gap-1 overflow-x-auto py-1 scrollbar-none">
              {SPECTRAL_BANDS.map((b) => {
                const isSelected = b.id === selectedBandId;
                return (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBandId(b.id)}
                    className={`shrink-0 px-2 py-1 rounded text-[10px] font-mono border transition-all ${
                      isSelected
                        ? 'bg-cyan-950 text-cyan-glow border-cyan-glow shadow-glow-cyan-sm'
                        : 'bg-astro-900 text-astro-muted border-astro-700 hover:text-astro-text'
                    }`}
                  >
                    #{b.id} ({b.centerWavelength}μ)
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Interactive Astronomical Image Canvas Container */}
        <div 
          ref={containerRef}
          className="relative w-full h-[520px] bg-[#020408] rounded-xl overflow-hidden border border-astro-700 astro-grid flex items-center justify-center cursor-crosshair group select-none"
          onMouseDown={(e) => {
            setIsPanning(true);
            setStartPan({ x: e.clientX, y: e.clientY });
          }}
          onMouseUp={() => setIsPanning(false)}
          onMouseLeave={() => setIsPanning(false)}
        >
          {/* Main Astronomical Canvas with CSS Transform for Pan & Zoom */}
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transition: isPanning ? 'none' : 'transform 0.1s ease-out'
            }}
            className="origin-center"
          >
            <canvas
              ref={canvasRef}
              width={512}
              height={512}
              onMouseMove={handleCanvasMouseMove}
              className="rounded shadow-2xl block"
            />
          </div>

          {/* WCS Coordinate Reticle Overlay */}
          {showReticle && (
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="relative w-24 h-24 border border-cyan-glow/30 rounded-full flex items-center justify-center animate-spin-slow">
                <div className="absolute inset-0 border-t border-b border-cyan-glow/40" />
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-glow shadow-glow-cyan" />
              </div>
              {/* Compass Cardinal Points */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 text-[10px] font-mono text-cyan-glow/70 font-bold">N</div>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] font-mono text-cyan-glow/70 font-bold">S</div>
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-cyan-glow/70 font-bold">E</div>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-cyan-glow/70 font-bold">W</div>
            </div>
          )}

          {/* Known Candidate Reticle Markers */}
          {selectedField.candidates.map((c) => {
            const screenX = c.pixelPosition.x;
            const screenY = c.pixelPosition.y;
            return (
              <div
                key={c.id}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onSelectCandidateId) onSelectCandidateId(c.id);
                }}
                style={{
                  left: `${(screenX / 512) * 100}%`,
                  top: `${(screenY / 512) * 100}%`
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer pointer-events-auto group/marker"
              >
                <div className="relative flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-dashed border-amber-400 rounded-full animate-spin-slow" />
                  <div className="absolute w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                  <div className="absolute left-7 bg-astro-950/90 text-[10px] font-mono px-2 py-0.5 rounded border border-astro-700 text-amber-300 whitespace-nowrap shadow-lg group-hover/marker:scale-105 transition-transform">
                    {c.id} ({c.displacementArcsec.toFixed(2)}&quot;)
                  </div>
                </div>
              </div>
            );
          })}

          {/* Cursor Telemetry HUD Overlay (Bottom Left) */}
          {cursorPos && (
            <div className="absolute bottom-3 left-3 bg-astro-950/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-astro-700 font-telemetry text-[11px] text-astro-text shadow-xl flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-cyan-glow">
                <span className="text-astro-dim">RA:</span>
                <span>{degToSexagesimalRA(cursorPos.ra)}</span>
              </div>
              <div className="h-3 w-px bg-astro-700" />
              <div className="flex items-center gap-1.5 text-blue-accent">
                <span className="text-astro-dim">DEC:</span>
                <span>{degToSexagesimalDec(cursorPos.dec)}</span>
              </div>
              <div className="h-3 w-px bg-astro-700" />
              <div className="flex items-center gap-1 text-emerald-400">
                <span className="text-astro-dim">FLUX:</span>
                <span>{cursorPos.adu} ADU</span>
              </div>
              <div className="h-3 w-px bg-astro-700" />
              <span className="text-astro-dim">({cursorPos.x}, {cursorPos.y}) px</span>
            </div>
          )}

          {/* Optical Properties HUD Overlay (Top Right) */}
          <div className="absolute top-3 right-3 bg-astro-950/85 backdrop-blur-md px-3 py-1.5 rounded-xl border border-astro-700 font-telemetry text-[10px] text-astro-muted shadow-lg space-y-0.5 pointer-events-none">
            <div>FOV: <span className="text-astro-text font-bold">{currentEpoch.fovArcmin}&apos;</span></div>
            <div>RES: <span className="text-astro-text">{currentEpoch.imageResolution.join(' × ')} px</span></div>
            <div>FILTER: <span className="text-cyan-glow">{currentBand.name}</span></div>
          </div>
        </div>

        {/* Sliders for Dynamic Contrast and Brightness */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-astro-700/60 text-xs">
          <div className="flex items-center gap-3">
            <span className="text-astro-muted font-medium w-20">Contrast:</span>
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.05"
              value={contrast}
              onChange={(e) => setContrast(parseFloat(e.target.value))}
              className="flex-1 accent-cyan-glow"
            />
            <span className="font-telemetry text-cyan-glow w-10 text-right">{contrast.toFixed(2)}x</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-astro-muted font-medium w-20">Brightness:</span>
            <input
              type="range"
              min="-0.5"
              max="0.5"
              step="0.02"
              value={brightness}
              onChange={(e) => setBrightness(parseFloat(e.target.value))}
              className="flex-1 accent-cyan-glow"
            />
            <span className="font-telemetry text-cyan-glow w-10 text-right">{brightness > 0 ? `+${brightness.toFixed(2)}` : brightness.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
