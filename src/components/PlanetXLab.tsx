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
  // Candidate parameters
  const [motionArcsecDay, setMotionArcsecDay] = useState(0.037);
  const [apparentMag, setApparentMag] = useState(22.4);
  const [estimatedAlbedo, setEstimatedAlbedo] = useState(0.4);

  // Alternative explanations verification checklist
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

  // Dynamical approximations
  const calculatedDistanceAU = estimateDistanceFromProperMotion(motionArcsecDay);
  const keplerianPeriodYears = Math.round(Math.pow(calculatedDistanceAU, 1.5));

  // Extreme Trans-Neptunian Objects (ETNOs) displaying clustering
  const knownETNOs = [
    { name: 'Sedna (2003 VB12)', perihelion: 76.2, semiMajorAxis: 506.0, argPerihelion: 311.3, inclination: 11.9 },
    { name: '2012 VP113 (Biden)', perihelion: 80.5, semiMajorAxis: 261.0, argPerihelion: 293.8, inclination: 24.1 },
    { name: 'Leleākūhonua (2015 TG387)', perihelion: 65.0, semiMajorAxis: 1094.0, argPerihelion: 318.0, inclination: 11.7 },
    { name: '2004 VN112', perihelion: 47.3, semiMajorAxis: 316.0, argPerihelion: 327.2, inclination: 25.5 },
    { name: '2010 GB174', perihelion: 48.5, semiMajorAxis: 351.0, argPerihelion: 347.8, inclination: 21.6 }
  ];

  return (
    <div className="space-y-4">
      {/* STRICT SCIENTIFIC RESPONSIBILITY DISCLAIMER BANNER */}
      <div className="bg-gradient-to-r from-amber-950/40 via-red-950/30 to-slate-900 border-2 border-amber-500/50 rounded-2xl p-4 shadow-xl shadow-amber-950/20">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 shrink-0">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-bold text-amber-300 text-sm tracking-wide uppercase">
                SCIENTIFIC RESPONSIBILITY AND RIGOROUS EXPLORATION PRINCIPLE
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-amber-950 text-amber-200 border border-amber-800 font-mono">
                NON-DISCOVERY DIRECTIVE
              </span>
            </div>
            <p className="text-xs text-amber-100/90 leading-relaxed font-sans">
              <strong>SKYENT does not claim that Planet X has been discovered.</strong> The hypothetical ninth planet remains an active scientific question motivated by orbital clustering among Extreme Trans-Neptunian Objects (ETNOs). Any anomalous candidate source detected by this platform is treated strictly as an <strong>unverified candidate hypothesis</strong> requiring multi-epoch astrometric recovery, parallax verification, and independent confirmation by accredited astronomical observatories.
            </p>
          </div>
        </div>
      </div>

      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Orbit className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span>Planet X & Outer Solar System Investigation Lab</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                EVIDENCE WORKBENCH
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Astrometric orbital solving, ETNO perihelion clustering analysis, and rigorous alternative hypothesis falsification.
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigateToSkyExplorer(78.1842, 16.5033)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold border border-slate-700 transition-all"
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Load Sector PX-09 Field</span>
        </button>
      </div>

      {/* Main Grid: Orbital Calculator & ETNO Clustering Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Interactive Proper Motion / Distance Solver (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-800">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Astrometric Heliocentric Distance Solver
            </h3>
          </div>

          <div className="space-y-3.5 text-xs">
            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Apparent Daily Proper Motion (μ):</span>
                <span className="font-mono text-cyan-400 font-bold">{motionArcsecDay.toFixed(4)} "/day</span>
              </div>
              <input
                type="range"
                min="0.010"
                max="0.250"
                step="0.005"
                value={motionArcsecDay}
                onChange={(e) => setMotionArcsecDay(parseFloat(e.target.value))}
                className="w-full accent-cyan-500"
              />
              <span className="text-[10px] text-slate-500 font-mono">
                Annual Motion: {(motionArcsecDay * 365.25).toFixed(2)} arcseconds / year
              </span>
            </div>

            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Apparent Infrared Magnitude (m_IR):</span>
                <span className="font-mono text-slate-200 font-bold">{apparentMag.toFixed(1)} mag</span>
              </div>
              <input
                type="range"
                min="18.0"
                max="26.0"
                step="0.2"
                value={apparentMag}
                onChange={(e) => setApparentMag(parseFloat(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Assumed Surface Geometric Albedo:</span>
                <span className="font-mono text-slate-200 font-bold">{estimatedAlbedo.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.80"
                step="0.05"
                value={estimatedAlbedo}
                onChange={(e) => setEstimatedAlbedo(parseFloat(e.target.value))}
                className="w-full accent-cyan-500"
              />
              <span className="text-[10px] text-slate-500">
                (0.04 = Dark carbonaceous C-type; 0.40 = Icy Eris-like volatile surface)
              </span>
            </div>
          </div>

          {/* Solved Dynamical Output Box */}
          <div className="p-3.5 rounded-xl bg-slate-950/80 border border-cyan-500/30 space-y-2 text-xs font-mono">
            <span className="text-cyan-400 font-bold text-[11px] block uppercase tracking-wider">
              Keplerian & Parallactic Inversion Result:
            </span>
            <div className="grid grid-cols-2 gap-2 text-slate-300">
              <div>
                <span className="text-slate-500 text-[10px] block">Heliocentric Distance:</span>
                <span className="text-cyan-300 font-bold text-sm">~{calculatedDistanceAU} AU</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Orbital Period (P):</span>
                <span className="text-teal-300 font-bold text-sm">~{keplerianPeriodYears} yrs</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Parallax Amplitude (π):</span>
                <span className="text-slate-200">{(206265 / (calculatedDistanceAU * 206265)).toFixed(3)}"</span>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] block">Dynamical Classification:</span>
                <span className="text-amber-400 font-semibold">
                  {calculatedDistanceAU > 200 ? 'Extreme Trans-Neptunian' : calculatedDistanceAU > 50 ? 'Kuiper Belt / SDO' : 'Centaur / Outer Belt'}
                </span>
              </div>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/60 leading-relaxed">
            <span className="text-slate-300 font-semibold block mb-0.5">Physical Interpretation:</span>
            At ~{calculatedDistanceAU} AU, solar illumination drops by (1/r⁴) = {(1 / Math.pow(calculatedDistanceAU, 4)).toExponential(2)}. Reflected sunlight is faint; high-sensitivity near-infrared thermal emission at 3–5 μm is required for physical diameter constraints.
          </div>
        </div>

        {/* Right Column: ETNO Perihelion Clustering & Alternative Explanations (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* ETNO Clustering Table */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-cyan-400" />
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Extreme Trans-Neptunian Objects (ETNOs) Clustering Evidence
                </h4>
              </div>
              <span className="text-[10px] font-mono text-cyan-400">Argument of Perihelion (ω ≈ 318°)</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 text-[11px]">
                    <th className="pb-2">Object Designation</th>
                    <th className="pb-2">q (Perihelion)</th>
                    <th className="pb-2">a (Semi-Major)</th>
                    <th className="pb-2">ω (Arg. Perihelion)</th>
                    <th className="pb-2">i (Inclination)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {knownETNOs.map((obj, i) => (
                    <tr key={i} className="hover:bg-slate-800/40">
                      <td className="py-2 text-white font-medium">{obj.name}</td>
                      <td className="py-2 text-cyan-400">{obj.perihelion} AU</td>
                      <td className="py-2 text-slate-300">{obj.semiMajorAxis} AU</td>
                      <td className="py-2 text-amber-300 font-bold">{obj.argPerihelion}°</td>
                      <td className="py-2 text-slate-400">{obj.inclination}°</td>
                    </tr>
                  ))}
                  <tr className="bg-cyan-950/20 text-cyan-300 font-bold border-t border-cyan-800">
                    <td className="py-2">SKYENT-CAND-2026-PX9</td>
                    <td className="py-2">~210 AU (est.)</td>
                    <td className="py-2">~520 AU</td>
                    <td className="py-2 text-amber-400">~314° (aligned)</td>
                    <td className="py-2">21.4°</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              The clustering of orbits with arguments of perihelion around ~318° suggests a distant shepherd perturber of ~5–10 Earth masses.
            </p>
          </div>

          {/* Alternative Explanations Checklist */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-emerald-400" />
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Alternative Hypotheses & Verification Checklist
                </h4>
              </div>
              <span className="text-[10px] text-slate-400">Scientific Falsification Protocol</span>
            </div>

            <div className="space-y-2 text-xs">
              <div 
                onClick={() => toggleCheck('gaiaMatch')}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 cursor-pointer border border-slate-700/60"
              >
                {checklist.gaiaMatch ? <CheckSquare className="w-4 h-4 text-emerald-400" /> : <Square className="w-4 h-4 text-slate-500" />}
                <span className="text-slate-200">Gaia DR3 Astrometric Match: Checked (Unmatched background stellar source)</span>
              </div>

              <div 
                onClick={() => toggleCheck('mpcAsteroidCheck')}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 cursor-pointer border border-slate-700/60"
              >
                {checklist.mpcAsteroidCheck ? <CheckSquare className="w-4 h-4 text-emerald-400" /> : <Square className="w-4 h-4 text-slate-500" />}
                <span className="text-slate-200">Minor Planet Center (MPC) Known Ephemeris: Checked (No matching asteroid/centaur)</span>
              </div>

              <div 
                onClick={() => toggleCheck('psfConsistency')}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 cursor-pointer border border-slate-700/60"
              >
                {checklist.psfConsistency ? <CheckSquare className="w-4 h-4 text-emerald-400" /> : <Square className="w-4 h-4 text-slate-500" />}
                <span className="text-slate-200">Point-Spread Function (PSF) FWHM: 96.2% stellar match (Rules out readout bleed)</span>
              </div>

              <div 
                onClick={() => toggleCheck('multiEpochTriangulation')}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 cursor-pointer border border-slate-700/60"
              >
                {checklist.multiEpochTriangulation ? <CheckSquare className="w-4 h-4 text-emerald-400" /> : <Square className="w-4 h-4 text-slate-500" />}
                <span className="text-slate-200">Multi-Epoch Temporal Baseline: 3 separate years (2022, 2024, 2026)</span>
              </div>

              <div 
                onClick={() => toggleCheck('spectroscopicConfirmation')}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 cursor-pointer border border-slate-700/60"
              >
                {checklist.spectroscopicConfirmation ? <CheckSquare className="w-4 h-4 text-emerald-400" /> : <Square className="w-4 h-4 text-amber-400" />}
                <span className={checklist.spectroscopicConfirmation ? 'text-slate-200' : 'text-amber-300 font-semibold'}>
                  High-Resolution Spectroscopic Follow-Up: Pending 8m+ ground telescope observation
                </span>
              </div>

              <div 
                onClick={() => toggleCheck('independentObservatoryFollowup')}
                className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-800/60 hover:bg-slate-800 cursor-pointer border border-slate-700/60"
              >
                {checklist.independentObservatoryFollowup ? <CheckSquare className="w-4 h-4 text-emerald-400" /> : <Square className="w-4 h-4 text-amber-400" />}
                <span className={checklist.independentObservatoryFollowup ? 'text-slate-200' : 'text-amber-300 font-semibold'}>
                  Independent Observatory Confirmation: Unverified (Must be peer-reviewed)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

