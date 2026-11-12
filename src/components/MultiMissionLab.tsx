import React, { useState } from 'react';
import { 
  Database, 
  Search, 
  Layers, 
  Activity, 
  Globe, 
  ExternalLink, 
  Filter, 
  Download,
  Info,
  Calendar,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { TRAPPIST_EXOPLANETS, SAMPLE_LIGHT_CURVE } from '../data/sampleObservations';
import { LightCurvePoint, ExoplanetRecord } from '../types/astronomy';

export type ArchiveTab = 'infrared' | 'spacetelescope' | 'lightcurve' | 'exoplanet';

export const MultiMissionLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ArchiveTab>('infrared');
  const [searchQuery, setSearchQuery] = useState('TRAPPIST-1');
  const [selectedExoplanet, setSelectedExoplanet] = useState<ExoplanetRecord>(TRAPPIST_EXOPLANETS[3]); // TRAPPIST-1 e (habitable zone)

  // Primary IR Archive records
  const irArchiveRecords = [
    { mission: 'WISE / NEOWISE', band: 'W1 (3.4 μm)', date: '2010-06-18', instrument: 'Cryogenic Imager', target: 'Sector PX-09', fov: '47 arcmin', status: 'Available' },
    { mission: '2MASS Survey', band: 'Ks (2.17 μm)', date: '1998-11-04', instrument: '2MASS NICMOS3 Array', target: 'Sector PX-09', fov: '8.5 arcmin', status: 'Available' },
    { mission: 'Spitzer Space Telescope', band: 'IRAC Channel 2 (4.5 μm)', date: '2008-04-12', instrument: 'IRAC Camera', target: 'Trappist-1 Field', fov: '5.2 arcmin', status: 'Available' },
    { mission: 'JWST NIRCam', band: 'F200W (2.0 μm)', date: '2023-01-22', instrument: 'NIRCam SW Channel', target: 'Orion M42 Core', fov: '2.2 arcmin', status: 'Calibrated Science Product' },
    { mission: 'Space Infrared Obs (WFIC)', band: 'NIR-044 (2.05 μm)', date: '2026-11-02', instrument: 'WFIC High Sensitivity', target: 'Sector PX-09', fov: '6.2 arcmin', status: 'High Priority Product' }
  ];

  // Space Telescope Archive records
  const spaceTelescopeRecords = [
    { telescope: 'Hubble Space Telescope', instrument: 'WFC3/IR', dataset: 'HST_WFC3_F160W_IB6910', date: '2016-09-12', exposure: '2400s', target: 'TRAPPIST-1' },
    { telescope: 'Hubble Space Telescope', instrument: 'ACS/WFC', dataset: 'HST_ACS_F814W_JC3102', date: '2014-03-05', exposure: '1800s', target: 'Orion Trapezium' },
    { telescope: 'Roman Space Telescope (Sim)', instrument: 'WFI (F158)', dataset: 'RST_HLWAS_F158_00291', date: '2027-04-15', exposure: '3600s', target: 'Outer Solar System PX-09' },
    { telescope: 'Chandra X-Ray Observatory', instrument: 'ACIS-I', dataset: 'CXO_ACIS_08192', date: '2019-10-21', exposure: '45000s', target: 'TRAPPIST-1 Corona' }
  ];

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span>Multi-Mission Astronomical Data Lab</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                FEDERATED ARCHIVES
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Cross-mission data fusion combining primary infrared surveys, space telescope catalogs, time-series light curves, and exoplanet archives.
            </p>
          </div>
        </div>

        {/* Sub-tab navigation */}
        <div className="flex items-center bg-slate-950/70 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('infrared')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'infrared' ? 'bg-cyan-500 text-slate-950 font-semibold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            A. Infrared Archive
          </button>
          <button
            onClick={() => setActiveTab('spacetelescope')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'spacetelescope' ? 'bg-cyan-500 text-slate-950 font-semibold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            B. Space Telescopes
          </button>
          <button
            onClick={() => setActiveTab('lightcurve')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'lightcurve' ? 'bg-cyan-500 text-slate-950 font-semibold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            C. Light Curves
          </button>
          <button
            onClick={() => setActiveTab('exoplanet')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'exoplanet' ? 'bg-cyan-500 text-slate-950 font-semibold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            D. Exoplanet Archive
          </button>
        </div>
      </div>

      {/* 1. PRIMARY INFRARED ARCHIVE VIEW */}
      {activeTab === 'infrared' && (
        <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-white">Primary Infrared Astronomical Observation Archive</h3>
              <p className="text-xs text-slate-400">FITS images, multi-epoch sky cutouts, and calibrated flux metadata from premier space & ground IR facilities.</p>
            </div>
            <span className="text-[10px] font-mono text-cyan-400">5 Available Query Matches</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-[11px]">
                  <th className="pb-2">Mission / Survey</th>
                  <th className="pb-2">Spectral Filter</th>
                  <th className="pb-2">Observation Date</th>
                  <th className="pb-2">Target Sky Sector</th>
                  <th className="pb-2">Instrument</th>
                  <th className="pb-2">Field of View</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {irArchiveRecords.map((rec, i) => (
                  <tr key={i} className="hover:bg-slate-800/40">
                    <td className="py-2.5 text-white font-bold">{rec.mission}</td>
                    <td className="py-2.5 text-cyan-400 font-semibold">{rec.band}</td>
                    <td className="py-2.5 text-slate-400">{rec.date}</td>
                    <td className="py-2.5">{rec.target}</td>
                    <td className="py-2.5 text-slate-400">{rec.instrument}</td>
                    <td className="py-2.5 text-slate-400">{rec.fov}</td>
                    <td className="py-2.5">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                        {rec.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. SPACE TELESCOPE OBSERVATION ARCHIVE VIEW */}
      {activeTab === 'spacetelescope' && (
        <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-white">Space Telescope Observation Archive</h3>
              <p className="text-xs text-slate-400">Public astronomical observation products, mission telemetry, and multi-wavelength calibrations.</p>
            </div>
            <span className="text-[10px] font-mono text-cyan-400">MAST / ESA Archive Compatible</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {spaceTelescopeRecords.map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/80 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">{item.telescope}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                    {item.instrument}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1 font-mono text-slate-400 text-[11px] bg-slate-900/60 p-2 rounded">
                  <div>
                    <span className="text-slate-500 block">Dataset ID:</span>
                    <span className="text-slate-200">{item.dataset}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Target:</span>
                    <span className="text-cyan-400">{item.target}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Date Obs:</span>
                    <span className="text-slate-300">{item.date}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Exposure:</span>
                    <span className="text-slate-300">{item.exposure}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. LIGHT-CURVE ANALYSIS VIEW */}
      {activeTab === 'lightcurve' && (
        <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span>Astronomical Time-Series & Light Curve Analysis</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                  LIGHTKURVE ENGINE
                </span>
              </h3>
              <p className="text-xs text-slate-400">Target: TRAPPIST-1 • Normalized relative flux vs Barycentric Julian Date (BJD).</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="text-cyan-400 font-semibold">Transit Depth: 0.82% (8200 ppm)</span>
              <span className="text-slate-400">Cadence: 29.4 min</span>
            </div>
          </div>

          {/* Interactive Light Curve Canvas / Visual Chart */}
          <div className="relative w-full h-56 bg-slate-950 rounded-xl border border-slate-800 p-4 flex flex-col justify-end">
            {/* Target Transit Ingress/Egress Zone indicator */}
            <div className="absolute inset-y-4 left-1/3 right-1/3 bg-cyan-500/5 border-x border-cyan-500/20 pointer-events-none flex items-center justify-center">
              <span className="text-[10px] font-mono text-cyan-500/70 -rotate-90">PRIMARY TRANSIT WINDOW</span>
            </div>

            {/* Baseline 1.0 flux reference line */}
            <div className="absolute top-12 left-4 right-4 h-px border-t border-dashed border-slate-700" />
            <span className="absolute top-9 right-6 text-[10px] font-mono text-slate-500">Flux = 1.000</span>

            {/* Scatter points */}
            <div className="relative z-10 w-full h-40 flex items-center justify-between px-2">
              {SAMPLE_LIGHT_CURVE.map((pt, i) => {
                // Map flux from 0.985 to 1.005 to height 0 to 100%
                const yNorm = ((pt.fluxNormalized - 0.985) / (1.005 - 0.985)) * 100;
                const isTransit = pt.fluxNormalized < 0.995;
                return (
                  <div
                    key={i}
                    title={`BJD ${pt.timeBJD}: Flux ${pt.fluxNormalized}`}
                    style={{ bottom: `${yNorm}%` }}
                    className={`absolute w-1.5 h-1.5 rounded-full transition-all ${
                      isTransit 
                        ? 'bg-cyan-400 shadow-[0_0_6px_#00f2fe]' 
                        : 'bg-indigo-400/80 hover:bg-white'
                    }`}
                    // Horizontal positioning across 60 points
                    {...{ style: { left: `${(i / (SAMPLE_LIGHT_CURVE.length - 1)) * 96 + 2}%`, bottom: `${yNorm}%` } }}
                  />
                );
              })}
            </div>

            <div className="flex justify-between text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-800">
              <span>BJD 2460167.50</span>
              <span className="text-cyan-400">Mid-Transit Phase (t₀ = 2460168.10)</span>
              <span>BJD 2460168.70</span>
            </div>
          </div>
        </div>
      )}

      {/* 4. EXOPLANET & PLANETARY SYSTEM ARCHIVE VIEW */}
      {activeTab === 'exoplanet' && (
        <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <div>
              <h3 className="text-sm font-bold text-white">Exoplanet & Planetary System Archive</h3>
              <p className="text-xs text-slate-400">Orbital dynamics, habitable zone constraints, and physical radii from the NASA Exoplanet Archive.</p>
            </div>
            <span className="text-[10px] font-mono text-cyan-400">Host: TRAPPIST-1 (M8V)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-7 gap-2">
            {TRAPPIST_EXOPLANETS.map((planet) => {
              const isSelected = selectedExoplanet.planetName === planet.planetName;
              const isHabitable = ['TRAPPIST-1 e', 'TRAPPIST-1 f', 'TRAPPIST-1 g'].includes(planet.planetName);
              return (
                <div
                  key={planet.planetName}
                  onClick={() => setSelectedExoplanet(planet)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-cyan-500/20 border-cyan-400 shadow-md ring-1 ring-cyan-500/50'
                      : 'bg-slate-800/60 border-slate-700/80 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-xs text-white truncate">{planet.planetName.replace('TRAPPIST-1 ', '')}</span>
                    {isHabitable && (
                      <span className="w-2 h-2 rounded-full bg-emerald-400" title="In Habitable Zone" />
                    )}
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 space-y-0.5">
                    <div>P: {planet.orbitalPeriodDays.toFixed(1)}d</div>
                    <div>a: {planet.semiMajorAxisAU.toFixed(3)} AU</div>
                    <div>R: {planet.radiusEarthRadii.toFixed(2)} R⊕</div>
                    <div className="text-cyan-300 font-semibold">{planet.equilibriumTempK} K</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed Selected Planet Dossier */}
          {selectedExoplanet && (
            <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-sm">{selectedExoplanet.planetName} Detailed Physical Properties</span>
                <span className="text-xs font-mono text-emerald-400">
                  {['TRAPPIST-1 e', 'TRAPPIST-1 f', 'TRAPPIST-1 g'].includes(selectedExoplanet.planetName)
                    ? 'POTENTIALLY HABITABLE TERRESTRIAL PLANET'
                    : 'OUTSIDE CONSERVATIVE HABITABLE ZONE'}
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs font-mono text-slate-300 pt-2">
                <div className="bg-slate-900/60 p-2.5 rounded border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">Orbital Period:</span>
                  <span className="text-cyan-300 font-bold">{selectedExoplanet.orbitalPeriodDays} days</span>
                </div>
                <div className="bg-slate-900/60 p-2.5 rounded border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">Semi-Major Axis:</span>
                  <span className="text-teal-300 font-bold">{selectedExoplanet.semiMajorAxisAU} AU</span>
                </div>
                <div className="bg-slate-900/60 p-2.5 rounded border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">Planetary Radius:</span>
                  <span className="text-slate-200 font-bold">{selectedExoplanet.radiusEarthRadii} R_Earth</span>
                </div>
                <div className="bg-slate-900/60 p-2.5 rounded border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">Equilibrium Temp:</span>
                  <span className="text-amber-400 font-bold">{selectedExoplanet.equilibriumTempK} K</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

