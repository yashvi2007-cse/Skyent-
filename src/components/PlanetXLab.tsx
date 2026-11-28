import React, { useState } from 'react';
import { 
  Orbit, 
  AlertTriangle, 
  CheckSquare, 
  Square, 
  Compass, 
  Sliders, 
  HelpCircle, 
  FileText, 
  Share2, 
  ChevronRight, 
  TrendingUp, 
  ShieldAlert, 
  Globe, 
  Info 
} from 'lucide-react';
import { CandidateSource } from '../types/astronomy';
import { estimateDistanceFromProperMotion } from '../utils/astronomyMath';

interface PlanetXLabProps {
  onNavigateToReport: (candidateId: string) => void;
  onNavigateToSkyExplorer: (ra: number, dec: number) => void;
}

export const PlanetXLab: React.FC<PlanetXLabProps> = ({
  onNavigateToReport,
  onNavigateToSkyExplorer
}) => {
  const [motionArcsecDay, setMotionArcsecDay] = useState(0.037);
  const [apparentMag, setApparentMag] = useState(22.4);
  const [estimatedAlbedo, setEstimatedAlbedo] = useState(0.4);

  const [checklist, setChecklist] = useState({
    gaiaMatch: true,
    mpcAsteroidCheck: true,
    psfConsistency: true,
    multiEpochTriangulation: true,
    parallaxReflexMatch: true,
    spectroscopicConfirmation: false,
    independentObservatoryFollowup: false
  });

  const toggleCheck = (key: keyof typeof checklist) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const calculatedDistanceAU = estimateDistanceFromProperMotion(motionArcsecDay);
  const keplerianPeriodYears = Math.round(Math.pow(calculatedDistanceAU, 1.5));

  const knownETNOs = [
    { name: 'Sedna (2003 VB12)', perihelion: 76.2, semiMajorAxis: 506.0, argPerihelion: 311.3, inclination: 11.9 },
    { name: '2012 VP113 (Biden)', perihelion: 80.5, semiMajorAxis: 261.0, argPerihelion: 293.8, inclination: 24.1 },
    { name: 'Leleākūhonua (2015 TG387)', perihelion: 65.0, semiMajorAxis: 1094.0, argPerihelion: 318.0, inclination: 11.7 },
    { name: '2004 VN112', perihelion: 47.3, semiMajorAxis: 316.0, argPerihelion: 327.2, inclination: 25.5 },
    { name: '2010 GB174', perihelion: 48.5, semiMajorAxis: 351.0, argPerihelion: 347.8, inclination: 21.6 }
  ];

  return (
    <div className="space-y-4">
      {/* Strict Scientific Disclaimer Banner */}
      <div className="bg-astro-900/90 border border-amber-500/40 rounded-2xl p-4 shadow-xl">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-amber-950 border border-amber-800 text-amber-300 shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-bold text-amber-300 text-xs uppercase tracking-wider font-mono">
                Scientific Integrity & Rigorous Verification Principle
              </span>
              <span className="text-[9px] px-2 py-0.5 rounded bg-amber-950 text-amber-200 border border-amber-800 font-mono">
                NON-DISCOVERY PROTOCOL
              </span>
            </div>
            <p className="text-xs text-astro-muted leading-relaxed">
              <strong className="text-astro-text">SKYENT does not claim Planet X has been discovered.</strong> The hypothetical ninth planet is an active celestial dynamical model motivated by orbital perihelion clustering among Extreme Trans-Neptunian Objects (ETNOs). Anomalous candidate detections are strictly unverified hypotheses requiring multi-facility astrometric recovery, parallax reflex validation, and independent confirmation.
            </p>
          </div>
        </div>
      </div>

      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-astro-900/90 p-4 rounded-2xl border border-astro-700 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-glow">
            <Orbit className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-astro-text flex items-center gap-2">
              <span>Planet X & Outer Solar System Investigation Lab</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-astro-950 text-cyan-glow border border-astro-700">
                ETNO WORKBENCH
              </span>
            </h2>
            <p className="text-xs text-astro-muted">
              Astrometric heliocentric distance calculations, ETNO orbital clustering analysis, and hypothesis falsification.
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigateToSkyExplorer(78.1842, 16.5033)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-astro-850 hover:bg-astro-800 text-cyan-glow text-xs font-semibold border border-astro-700 transition-colors"
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Inspect Sector PX-09 Field</span>
        </button>
      </div>

      {/* Main Grid: Distance Solver & ETNO Clustering Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Proper Motion / Distance Solver (5 cols) */}
        <div className="lg:col-span-5 bg-astro-900/90 rounded-2xl border border-astro-700 p-4 space-y-4 shadow-md">
          <div className="flex items-center gap-2 pb-2 border-b border-astro-700">
            <Sliders className="w-4 h-4 text-cyan-glow" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-astro-dim font-mono">
              Heliocentric Distance Solver
            </h3>
          </div>

          <div className="space-y-3.5 text-xs">
            <div>
              <div className="flex justify-between text-astro-muted mb-1">
                <span>Apparent Daily Motion (μ):</span>
                <span className="font-telemetry text-cyan-glow font-bold">{motionArcsecDay.toFixed(4)} &quot;/day</span>
              </div>
              <input
                type="range"
                min="0.010"
                max="0.250"
                step="0.005"
                value={motionArcsecDay}
                onChange={(e) => setMotionArcsecDay(parseFloat(e.target.value))}
                className="w-full accent-cyan-glow"
              />
              <span className="text-[10px] text-astro-dim font-telemetry">
                Annual Motion: {(motionArcsecDay * 365.25).toFixed(2)} arcsec / year
              </span>
            </div>

            <div>
              <div className="flex justify-between text-astro-muted mb-1">
                <span>Apparent Infrared Mag (m_IR):</span>
                <span className="font-telemetry text-astro-text font-bold">{apparentMag.toFixed(1)} mag</span>
              </div>
              <input
                type="range"
                min="18.0"
                max="26.0"
                step="0.2"
                value={apparentMag}
                onChange={(e) => setApparentMag(parseFloat(e.target.value))}
                className="w-full accent-cyan-glow"
              />
            </div>

            {/* Derived Mathematical Results */}
            <div className="p-3 bg-astro-950 rounded-xl border border-astro-700 space-y-2 font-telemetry">
              <div className="text-[10px] font-mono text-cyan-glow uppercase font-bold">
                Keplerian & Parallactic Output
              </div>
              <div className="flex justify-between">
                <span className="text-astro-muted">Estimated Distance:</span>
                <span className="text-cyan-glow font-bold text-sm">~{calculatedDistanceAU} AU</span>
              </div>
              <div className="flex justify-between">
                <span className="text-astro-muted">Orbital Period:</span>
                <span className="text-astro-text font-bold">~{keplerianPeriodYears.toLocaleString()} yr</span>
              </div>
              <div className="flex justify-between">
                <span className="text-astro-muted">Solar Reflex Amplitude:</span>
                <span className="text-emerald-400 font-bold">{(180 / calculatedDistanceAU).toFixed(2)} &quot;</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Known ETNOs Clustering Matrix (7 cols) */}
        <div className="lg:col-span-7 bg-astro-900/90 rounded-2xl border border-astro-700 p-4 space-y-3 shadow-md">
          <div className="flex items-center justify-between pb-2 border-b border-astro-700">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-astro-dim font-mono">
              Extreme Trans-Neptunian Objects (ETNO) Clustering
            </h3>
            <span className="text-[10px] font-mono text-cyan-glow">5 Physical References</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-telemetry">
              <thead>
                <tr className="border-b border-astro-700 text-astro-dim text-[10px]">
                  <th className="pb-2">ETNO Identifier</th>
                  <th className="pb-2">q (Perihelion)</th>
                  <th className="pb-2">a (Semi-Major)</th>
                  <th className="pb-2">ω (Arg Perihelion)</th>
                  <th className="pb-2">i (Inclination)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-astro-700/50 text-astro-text">
                {knownETNOs.map((e, idx) => (
                  <tr key={idx} className="hover:bg-astro-850/40">
                    <td className="py-2.5 font-bold text-white">{e.name}</td>
                    <td className="py-2.5 text-cyan-glow">{e.perihelion} AU</td>
                    <td className="py-2.5">{e.semiMajorAxis} AU</td>
                    <td className="py-2.5 text-amber-400">{e.argPerihelion}°</td>
                    <td className="py-2.5 text-astro-muted">{e.inclination}°</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Alternative Explanations Checklist */}
          <div className="p-3 bg-astro-950 rounded-xl border border-astro-700 space-y-2 mt-2">
            <div className="text-[10px] font-mono text-astro-dim uppercase font-bold">
              Alternative Hypothesis Falsification Protocol
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              <div 
                onClick={() => toggleCheck('gaiaMatch')} 
                className="flex items-center gap-2 cursor-pointer text-astro-muted hover:text-astro-text"
              >
                {checklist.gaiaMatch ? <CheckSquare className="w-3.5 h-3.5 text-emerald-400" /> : <Square className="w-3.5 h-3.5 text-astro-dim" />}
                <span>Gaia DR3 Proper Motion Falsified</span>
              </div>
              <div 
                onClick={() => toggleCheck('mpcAsteroidCheck')} 
                className="flex items-center gap-2 cursor-pointer text-astro-muted hover:text-astro-text"
              >
                {checklist.mpcAsteroidCheck ? <CheckSquare className="w-3.5 h-3.5 text-emerald-400" /> : <Square className="w-3.5 h-3.5 text-astro-dim" />}
                <span>MPC Known Asteroids Checked</span>
              </div>
              <div 
                onClick={() => toggleCheck('psfConsistency')} 
                className="flex items-center gap-2 cursor-pointer text-astro-muted hover:text-astro-text"
              >
                {checklist.psfConsistency ? <CheckSquare className="w-3.5 h-3.5 text-emerald-400" /> : <Square className="w-3.5 h-3.5 text-astro-dim" />}
                <span>Point-Spread Function Validated</span>
              </div>
              <div 
                onClick={() => toggleCheck('spectroscopicConfirmation')} 
                className="flex items-center gap-2 cursor-pointer text-astro-muted hover:text-astro-text"
              >
                {checklist.spectroscopicConfirmation ? <CheckSquare className="w-3.5 h-3.5 text-emerald-400" /> : <Square className="w-3.5 h-3.5 text-astro-dim" />}
                <span>Spectroscopy Confirmed (8m Facility)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
