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
  const [selectedExoplanet, setSelectedExoplanet] = useState<ExoplanetRecord>(TRAPPIST_EXOPLANETS[3]);

  const irArchiveRecords = [
    { mission: 'WISE / NEOWISE', band: 'W1 (3.4 μm)', date: '2010-06-18', instrument: 'Cryogenic Imager', target: 'Sector PX-09', fov: '47 arcmin', status: 'Available' },
    { mission: '2MASS Survey', band: 'Ks (2.17 μm)', date: '1998-11-04', instrument: 'NICMOS3 Array', target: 'Sector PX-09', fov: '8.5 arcmin', status: 'Available' },
    { mission: 'Spitzer Space Telescope', band: 'IRAC Ch2 (4.5 μm)', date: '2008-04-12', instrument: 'IRAC Camera', target: 'Trappist-1 Field', fov: '5.2 arcmin', status: 'Available' },
    { mission: 'JWST NIRCam', band: 'F200W (2.0 μm)', date: '2023-01-22', instrument: 'NIRCam SW', target: 'Orion M42 Core', fov: '2.2 arcmin', status: 'Calibrated Product' },
    { mission: 'Space Infrared Obs', band: 'NIR-044 (2.05 μm)', date: '2026-11-02', instrument: 'WFIC Survey', target: 'Sector PX-09', fov: '6.2 arcmin', status: 'High Priority' }
  ];

  const spaceTelescopeRecords = [
    { telescope: 'Hubble Space Telescope', instrument: 'WFC3/IR', dataset: 'HST_WFC3_F160W_IB6910', date: '2016-09-12', exposure: '2400s', target: 'TRAPPIST-1' },
    { telescope: 'Hubble Space Telescope', instrument: 'ACS/WFC', dataset: 'HST_ACS_F814W_JC3102', date: '2014-03-05', exposure: '1800s', target: 'Orion Trapezium' },
    { telescope: 'Roman Space Telescope (Sim)', instrument: 'WFI (F158)', dataset: 'RST_HLWAS_F158_00291', date: '2027-04-15', exposure: '3600s', target: 'Outer Solar System PX-09' },
    { telescope: 'Chandra X-Ray Observatory', instrument: 'ACIS-I', dataset: 'CXO_ACIS_08192', date: '2019-10-21', exposure: '45000s', target: 'TRAPPIST-1 Corona' }
  ];

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-astro-900/90 p-4 rounded-2xl border border-astro-700 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-glow">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-astro-text flex items-center gap-2">
              <span>Multi-Mission Astronomical Data Lab</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-astro-950 text-cyan-glow border border-astro-700">
                FEDERATED ARCHIVES
              </span>
            </h2>
            <p className="text-xs text-astro-muted">
              Cross-mission data fusion combining primary infrared surveys, space telescope catalogs, time-series light curves, and exoplanet databases.
            </p>
          </div>
        </div>

        {/* Sub-tab navigation */}
        <div className="flex items-center bg-astro-950 p-1 rounded-xl border border-astro-700">
          <button
            onClick={() => setActiveTab('infrared')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'infrared' ? 'bg-cyan-glow text-astro-950 font-semibold shadow-glow-cyan-sm' : 'text-astro-muted hover:text-astro-text'
            }`}
          >
            Infrared Archives
          </button>
          <button
            onClick={() => setActiveTab('spacetelescope')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'spacetelescope' ? 'bg-cyan-glow text-astro-950 font-semibold shadow-glow-cyan-sm' : 'text-astro-muted hover:text-astro-text'
            }`}
          >
            Space Telescopes
          </button>
          <button
            onClick={() => setActiveTab('lightcurve')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'lightcurve' ? 'bg-cyan-glow text-astro-950 font-semibold shadow-glow-cyan-sm' : 'text-astro-muted hover:text-astro-text'
            }`}
          >
            Light Curves
          </button>
          <button
            onClick={() => setActiveTab('exoplanet')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'exoplanet' ? 'bg-cyan-glow text-astro-950 font-semibold shadow-glow-cyan-sm' : 'text-astro-muted hover:text-astro-text'
            }`}
          >
            Exoplanet Archive
          </button>
        </div>
      </div>

      {/* 1. Infrared Archive */}
      {activeTab === 'infrared' && (
        <div className="bg-astro-900/90 rounded-2xl border border-astro-700 p-4 space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-2 border-b border-astro-700">
            <div>
              <h3 className="text-xs font-bold text-astro-text uppercase font-mono">Infrared Astronomical Observation Archive</h3>
              <p className="text-[11px] text-astro-muted">FITS images, multi-epoch cutouts, and calibrated flux metadata from premier space & ground facilities.</p>
            </div>
            <span className="text-[10px] font-mono text-cyan-glow">5 Available Products</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-telemetry">
              <thead>
                <tr className="border-b border-astro-700 text-astro-dim text-[10px]">
                  <th className="pb-2">Mission / Survey</th>
                  <th className="pb-2">Spectral Filter</th>
                  <th className="pb-2">Observation Date</th>
                  <th className="pb-2">Target Sky Sector</th>
                  <th className="pb-2">Instrument</th>
                  <th className="pb-2">Field of View</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-astro-700/50 text-astro-text">
                {irArchiveRecords.map((rec, i) => (
                  <tr key={i} className="hover:bg-astro-850/40">
                    <td className="py-2.5 text-white font-bold">{rec.mission}</td>
                    <td className="py-2.5 text-cyan-glow font-semibold">{rec.band}</td>
                    <td className="py-2.5 text-astro-muted">{rec.date}</td>
                    <td className="py-2.5">{rec.target}</td>
                    <td className="py-2.5 text-astro-muted">{rec.instrument}</td>
                    <td className="py-2.5 text-astro-muted">{rec.fov}</td>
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

      {/* 2. Space Telescopes */}
      {activeTab === 'spacetelescope' && (
        <div className="bg-astro-900/90 rounded-2xl border border-astro-700 p-4 space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-2 border-b border-astro-700">
            <div>
              <h3 className="text-xs font-bold text-astro-text uppercase font-mono">Space Telescope Federated Archive</h3>
              <p className="text-[11px] text-astro-muted">High-precision archival datasets from Hubble, Roman, and Chandra observatories.</p>
            </div>
            <span className="text-[10px] font-mono text-cyan-glow">4 Mission Datasets</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-telemetry">
              <thead>
                <tr className="border-b border-astro-700 text-astro-dim text-[10px]">
                  <th className="pb-2">Observatory</th>
                  <th className="pb-2">Instrument</th>
                  <th className="pb-2">Dataset ID</th>
                  <th className="pb-2">Date</th>
                  <th className="pb-2">Exposure</th>
                  <th className="pb-2">Target</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-astro-700/50 text-astro-text">
                {spaceTelescopeRecords.map((rec, i) => (
                  <tr key={i} className="hover:bg-astro-850/40">
                    <td className="py-2.5 text-white font-bold">{rec.telescope}</td>
                    <td className="py-2.5 text-cyan-glow">{rec.instrument}</td>
                    <td className="py-2.5 text-blue-accent font-semibold">{rec.dataset}</td>
                    <td className="py-2.5 text-astro-muted">{rec.date}</td>
                    <td className="py-2.5 text-astro-muted">{rec.exposure}</td>
                    <td className="py-2.5 text-astro-text">{rec.target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. Light Curves (Transit Photometry) */}
      {activeTab === 'lightcurve' && (
        <div className="bg-astro-900/90 rounded-2xl border border-astro-700 p-4 space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-2 border-b border-astro-700">
            <div>
              <h3 className="text-xs font-bold text-astro-text uppercase font-mono">Time-Series Photometric Light Curve</h3>
              <p className="text-[11px] text-astro-muted">Exoplanetary transit dips and stellar variability curves processed via Lightkurve algorithms.</p>
            </div>
            <span className="text-[10px] font-mono text-cyan-glow">TRAPPIST-1 Transit Event</span>
          </div>

          <div className="relative w-full h-56 bg-astro-950 rounded-xl border border-astro-700 p-4 flex items-end justify-between gap-1">
            {SAMPLE_LIGHT_CURVE.map((pt, i) => {
              const dip = (1.002 - pt.fluxNormalized) * 2000;
              const heightPercent = Math.max(10, 100 - dip);
              return (
                <div key={i} className="flex-1 h-full flex items-end">
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className="w-full bg-cyan-glow/80 hover:bg-cyan-glow transition-all rounded-t-xs"
                    title={`Time: ${pt.timeBJD.toFixed(3)} BJD, Flux: ${pt.fluxNormalized.toFixed(4)}`}
                  />
                </div>
              );
            })}
          </div>
          <div className="flex justify-between text-[10px] font-telemetry text-astro-dim">
            <span>BJD 2458000.0 (Pre-Transit Baseline)</span>
            <span className="text-cyan-glow font-bold">Transit Midpoint: ΔF/F = 0.72%</span>
            <span>BJD 2458000.5 (Post-Transit Ingress)</span>
          </div>
        </div>
      )}

      {/* 4. Exoplanet Archive */}
      {activeTab === 'exoplanet' && (
        <div className="bg-astro-900/90 rounded-2xl border border-astro-700 p-4 space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-2 border-b border-astro-700">
            <div>
              <h3 className="text-xs font-bold text-astro-text uppercase font-mono">Confirmed Exoplanet Archive</h3>
              <p className="text-[11px] text-astro-muted">Physical and orbital parameters of verified planetary systems.</p>
            </div>
            <span className="text-[10px] font-mono text-cyan-glow">{TRAPPIST_EXOPLANETS.length} Confirmed Worlds</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {TRAPPIST_EXOPLANETS.map((planet) => {
              const isSelected = selectedExoplanet.planetName === planet.planetName;
              return (
                <div
                  key={planet.planetName}
                  onClick={() => setSelectedExoplanet(planet)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    isSelected 
                      ? 'bg-astro-850 border-cyan-glow text-cyan-glow shadow-glow-cyan-sm' 
                      : 'bg-astro-950/60 border-astro-700 text-astro-muted hover:bg-astro-850 hover:text-astro-text'
                  }`}
                >
                  <div className="font-bold text-sm text-astro-text">{planet.planetName}</div>
                  <div className="text-[10px] font-telemetry text-astro-dim mt-0.5">{planet.discoveryMethod}</div>
                  <div className="mt-2 space-y-1 text-[11px] font-telemetry border-t border-astro-700/60 pt-1.5">
                    <div className="flex justify-between">
                      <span className="text-astro-dim">Period:</span>
                      <span className="text-astro-text">{planet.orbitalPeriodDays.toFixed(2)} d</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-astro-dim">Radius:</span>
                      <span className="text-astro-text">{planet.radiusEarthRadii.toFixed(2)} R⊕</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-astro-dim">T_eq:</span>
                      <span className="text-amber-400">{planet.equilibriumTempK} K</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
