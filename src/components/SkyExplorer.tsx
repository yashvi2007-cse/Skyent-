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
  ExternalLink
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
}

export const SkyExplorer: React.FC<SkyExplorerProps> = ({
  fields,
  selectedField,
  onSelectField,
  onOpenBlinkWithEpoch,
  onOpenFITS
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

  // Custom coordinate input states
  const [inputRA, setInputRA] = useState(selectedField.centerCoordinates.raString);
  const [inputDec, setInputDec] = useState(selectedField.centerCoordinates.decString);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const currentEpoch = selectedField.epochs[selectedEpochIdx] || selectedField.epochs[0];
  const currentBand = SPECTRAL_BANDS.find(b => b.id === selectedBandId) || SPECTRAL_BANDS[43];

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
      // Find matching preset or update coordinates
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

    // Convert screen coordinates to canvas pixels considering zoom and pan
    const canvasX = Math.floor((rawX / rect.width) * 512);
    const canvasY = Math.floor((rawY / rect.height) * 512);

    // Approximate WCS RA and Dec calculation
    const pixelScale = currentEpoch.pixelScaleArcsec / 3600; // in degrees
    const deltaX = (canvasX - 256) * pixelScale;
    const deltaY = (256 - canvasY) * pixelScale;
    const curRA = selectedField.centerCoordinates.ra - deltaX / Math.cos((selectedField.centerCoordinates.dec * Math.PI) / 180);
    const curDec = selectedField.centerCoordinates.dec + deltaY;

    // Sample approximate ADU flux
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
        x: pan.x + (e.clientX - startPan.x) * 0.5,
        y: pan.y + (e.clientY - startPan.y) * 0.5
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
      {/* Top Controls: Region Selector, Coordinates, Spectral Band */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Preset Sky Fields */}
        <div className="lg:col-span-4 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">
            Astronomical Target / Field
          </label>
          <select
            value={selectedField.id}
            onChange={(e) => {
              const f = fields.find(item => item.id === e.target.value);
              if (f) onSelectField(f);
            }}
            className="w-full bg-slate-800 text-slate-100 text-xs rounded-lg px-2.5 py-2 border border-slate-700 focus:outline-none focus:border-cyan-500"
          >
            {fields.map(f => (
              <option key={f.id} value={f.id}>
                {f.name} ({f.category})
              </option>
            ))}
          </select>
          <p className="text-[11px] text-slate-400 mt-1.5 line-clamp-2">
            {selectedField.description}
          </p>
        </div>

        {/* Equatorial Coordinates J2000 */}
        <div className="lg:col-span-4 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">
            Target Coordinates (J2000 RA / Dec)
          </label>
          <form onSubmit={handleCoordinatesSubmit} className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-[10px] text-cyan-400 font-mono block">Right Ascension</span>
              <input
                type="text"
                value={inputRA}
                onChange={(e) => setInputRA(e.target.value)}
                placeholder="05h 12m 44.2s"
                className="w-full bg-slate-800 text-slate-100 text-xs font-mono rounded px-2 py-1.5 border border-slate-700 focus:border-cyan-500"
              />
            </div>
            <div>
              <span className="text-[10px] text-teal-400 font-mono block">Declination</span>
              <input
                type="text"
                value={inputDec}
                onChange={(e) => setInputDec(e.target.value)}
                placeholder="+16° 30' 12.0&quot;"
                className="w-full bg-slate-800 text-slate-100 text-xs font-mono rounded px-2 py-1.5 border border-slate-700 focus:border-teal-500"
              />
            </div>
          </form>
          <div className="mt-1 flex justify-between items-center text-[10px] text-slate-400">
            <span>Decimal: {selectedField.centerCoordinates.ra.toFixed(4)}°, {selectedField.centerCoordinates.dec.toFixed(4)}°</span>
            <span className="text-cyan-400 cursor-pointer hover:underline" onClick={() => {
              setInputRA(selectedField.centerCoordinates.raString);
              setInputDec(selectedField.centerCoordinates.decString);
            }}>Reset to field</span>
          </div>
        </div>

        {/* Observation Epoch Selector */}
        <div className="lg:col-span-4 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Observation Epoch ({selectedField.epochs.length} Available)
            </label>
            <span className="text-[10px] font-mono text-cyan-400">
              {currentEpoch.epochDate}
            </span>
          </div>
          <div className="flex gap-1.5">
            {selectedField.epochs.map((ep, idx) => (
              <button
                key={ep.id}
                onClick={() => setSelectedEpochIdx(idx)}
                className={`flex-1 py-1.5 px-2 rounded text-xs font-medium border transition-all ${
                  selectedEpochIdx === idx
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500 shadow-sm'
                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700 hover:text-slate-200'
                }`}
              >
                Epoch {idx + 1}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-slate-800 text-[11px] text-slate-400">
            <span>{currentEpoch.telescope}</span>
            <button
              onClick={() => onOpenBlinkWithEpoch(selectedEpochIdx)}
              className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              <Eye className="w-3 h-3" /> Compare in Blink
            </button>
          </div>
        </div>
      </div>

      {/* Main Observatory Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Image Canvas & Visual Controls (8 cols) */}
        <div className="lg:col-span-8 bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3">
          {/* Canvas Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800 text-xs">
            {/* Zoom & Pan tools */}
            <div className="flex items-center gap-1 bg-slate-800/80 p-1 rounded-lg border border-slate-700">
              <button
                onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}
                className="p-1 rounded hover:bg-slate-700 text-slate-300"
                title="Zoom Out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 font-mono text-[11px] text-cyan-400">{(zoom * 100).toFixed(0)}%</span>
              <button
                onClick={() => setZoom(Math.min(4.0, zoom + 0.25))}
                className="p-1 rounded hover:bg-slate-700 text-slate-300"
                title="Zoom In"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <div className="h-3 w-px bg-slate-700 mx-0.5" />
              <button
                onClick={resetView}
                className="p-1 rounded hover:bg-slate-700 text-slate-300"
                title="Reset View"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setShowReticle(!showReticle)}
                className={`p-1 rounded transition-colors ${showReticle ? 'bg-cyan-500/30 text-cyan-300' : 'text-slate-400 hover:bg-slate-700'}`}
                title="Toggle Reticle & Grid"
              >
                <Crosshair className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Colormap & Stretch Controls */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-slate-400">Colormap:</span>
                <select
                  value={colormap}
                  onChange={(e) => setColormap(e.target.value as ColormapName)}
                  className="bg-slate-800 text-slate-200 text-xs rounded px-2 py-1 border border-slate-700 focus:border-cyan-500"
                >
                  <option value="inferno">Inferno (Infrared)</option>
                  <option value="viridis">Viridis (Scientific)</option>
                  <option value="plasma">Plasma (High Energy)</option>
                  <option value="coolwarm">Cool-Warm (Divergent)</option>
                  <option value="greyscale">Greyscale (Standard)</option>
                  <option value="inverted">Inverted (Black Stars)</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-slate-400">Stretch:</span>
                <select
                  value={stretch}
                  onChange={(e) => setStretch(e.target.value as any)}
                  className="bg-slate-800 text-slate-200 text-xs rounded px-2 py-1 border border-slate-700 focus:border-cyan-500"
                >
                  <option value="asinh">Asinh (Deep Dynamic)</option>
                  <option value="log">Logarithmic</option>
                  <option value="sqrt">Square Root</option>
                  <option value="linear">Linear</option>
                </select>
              </div>
            </div>
          </div>

          {/* Canvas Display Viewport */}
          <div 
            className="relative w-full aspect-square max-h-[512px] bg-black rounded-xl overflow-hidden border border-slate-800 cursor-crosshair flex items-center justify-center select-none"
            onMouseDown={(e) => {
              if (e.button === 0) {
                setIsPanning(true);
                setStartPan({ x: e.clientX, y: e.clientY });
              }
            }}
            onMouseUp={() => setIsPanning(false)}
            onMouseLeave={() => {
              setIsPanning(false);
              setCursorPos(null);
            }}
          >
            <div 
              style={{
                transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)`,
                transition: isPanning ? 'none' : 'transform 0.1s ease-out'
              }}
              className="relative"
            >
              <canvas
                ref={canvasRef}
                width={512}
                height={512}
                onMouseMove={handleCanvasMouseMove}
                className="w-full h-full block rounded"
              />

              {/* Reticle Overlay */}
              {showReticle && (
                <div className="absolute inset-0 pointer-events-none astro-grid border border-cyan-500/20">
                  <div className="absolute top-1/2 left-0 right-0 h-px bg-cyan-500/25" />
                  <div className="absolute top-0 bottom-0 left-1/2 w-px bg-cyan-500/25" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-cyan-400/30" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-cyan-400/20" />
                </div>
              )}
            </div>

            {/* Live Cursor Readout HUD */}
            {cursorPos && (
              <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700/60 font-mono text-[11px] text-slate-300 flex items-center gap-3 pointer-events-none">
                <div>
                  <span className="text-slate-500">PIX: </span>
                  <span className="text-cyan-400">{cursorPos.x}, {cursorPos.y}</span>
                </div>
                <div>
                  <span className="text-slate-500">RA: </span>
                  <span className="text-teal-400">{degToSexagesimalRA(cursorPos.ra)}</span>
                </div>
                <div>
                  <span className="text-slate-500">Dec: </span>
                  <span className="text-teal-400">{degToSexagesimalDec(cursorPos.dec)}</span>
                </div>
                <div>
                  <span className="text-slate-500">ADU: </span>
                  <span className="text-amber-400">{cursorPos.adu}</span>
                </div>
              </div>
            )}

            {/* Field Label Badge */}
            <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded border border-slate-700/60 text-xs font-mono text-cyan-300">
              {currentEpoch.name} • {currentBand.name}
            </div>
          </div>

          {/* Quick Sliders: Contrast & Brightness */}
          <div className="grid grid-cols-2 gap-4 text-xs pt-1">
            <div className="flex items-center gap-2">
              <span className="text-slate-400 w-16">Contrast:</span>
              <input
                type="range"
                min="0.5"
                max="2.5"
                step="0.1"
                value={contrast}
                onChange={(e) => setContrast(parseFloat(e.target.value))}
                className="flex-1 accent-cyan-500"
              />
              <span className="font-mono text-[11px] text-cyan-400 w-8">{contrast.toFixed(1)}x</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-400 w-16">Offset:</span>
              <input
                type="range"
                min="-0.3"
                max="0.3"
                step="0.02"
                value={brightness}
                onChange={(e) => setBrightness(parseFloat(e.target.value))}
                className="flex-1 accent-cyan-500"
              />
              <span className="font-mono text-[11px] text-cyan-400 w-8">{brightness > 0 ? `+${brightness.toFixed(2)}` : brightness.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Right Column: 102 NIR Spectral Band Selector & Metadata (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Active Spectral Band Card */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-cyan-400" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Near-Infrared Spectral Band
                </h3>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono border ${REGIME_COLORS[currentBand.regime]}`}>
                {currentBand.regime}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="font-bold text-lg text-white font-mono">{currentBand.name}</span>
                <span className="text-xs font-mono text-cyan-400 font-semibold">{currentBand.centerWavelength.toFixed(3)} μm</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {currentBand.description}
              </p>
              
              <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/60 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">Bandwidth (FWHM):</span>
                  <span className="font-mono">{currentBand.bandwidth} μm</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">Wavelength Range:</span>
                  <span className="font-mono">{currentBand.range}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">Flux Measurement:</span>
                  <span className="font-mono text-amber-400">{currentBand.fluxUnit}</span>
                </div>
                <div className="pt-1 border-t border-slate-700/50">
                  <span className="text-[11px] text-slate-400 block mb-1">Key Molecular Signatures:</span>
                  <div className="flex flex-wrap gap-1">
                    {currentBand.primaryFeatures.map((feat, i) => (
                      <span key={i} className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 102 Spectral Band Quick Picker */}
            <div>
              <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                Select from 102 NIR Spectral Channels (0.75 - 5.00 μm):
              </label>
              <div className="max-h-36 overflow-y-auto rounded-lg border border-slate-800 bg-slate-950/60 p-1 space-y-0.5">
                {SPECTRAL_BANDS.map(b => (
                  <button
                    key={b.id}
                    onClick={() => setSelectedBandId(b.id)}
                    className={`w-full flex items-center justify-between px-2 py-1 rounded text-left text-[11px] font-mono transition-colors ${
                      selectedBandId === b.id 
                        ? 'bg-cyan-500/25 text-cyan-200 font-semibold' 
                        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                    }`}
                  >
                    <span>{b.name}</span>
                    <span>{b.centerWavelength.toFixed(2)} μm</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Observation Metadata & FITS Inspector */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-2.5">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-teal-400" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Observation Metadata
                </h3>
              </div>
              <button
                onClick={onOpenFITS}
                className="flex items-center gap-1 text-[11px] text-cyan-400 hover:underline"
              >
                <FileCode className="w-3 h-3" /> FITS Header
              </button>
            </div>

            <div className="space-y-1.5 text-xs text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-500">Telescope:</span>
                <span className="font-medium">{currentEpoch.telescope}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Instrument:</span>
                <span className="font-medium">{currentEpoch.instrument}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Exposure Time:</span>
                <span className="font-mono">{currentEpoch.exposureSeconds}s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Field of View:</span>
                <span className="font-mono">{currentEpoch.fovArcmin}' × {currentEpoch.fovArcmin}'</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Pixel Scale:</span>
                <span className="font-mono">{currentEpoch.pixelScaleArcsec}" / pixel</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Data Archive:</span>
                <span className="text-emerald-400 font-medium">{currentEpoch.archiveSource}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

