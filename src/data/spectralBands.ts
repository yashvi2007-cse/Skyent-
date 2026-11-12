import { SpectralBand } from '../types/astronomy';

// Generate 102 precisely characterized Near-Infrared Spectral Bands spanning 0.75 to 5.00 microns
export const SPECTRAL_BANDS: SpectralBand[] = Array.from({ length: 102 }, (_, i) => {
  const id = i + 1;
  // Non-linear or finely stepped spacing from 0.75 μm to 5.00 μm
  // 0.75 to 2.5 μm (Bands 1 - 60): 0.029 μm steps (rich in molecular transitions)
  // 2.5 to 5.0 μm (Bands 61 - 102): 0.059 μm steps (thermal/vibrational transitions)
  let centerWavelength: number;
  let bandwidth: number;

  if (id <= 60) {
    centerWavelength = 0.75 + (id - 1) * 0.02966;
    bandwidth = 0.025 + (centerWavelength * 0.015);
  } else {
    centerWavelength = 2.50 + (id - 61) * 0.06097;
    bandwidth = 0.05 + (centerWavelength * 0.02);
  }
  
  centerWavelength = Math.round(centerWavelength * 1000) / 1000;
  bandwidth = Math.round(bandwidth * 1000) / 1000;

  let regime: SpectralBand['regime'] = 'Short-NIR';
  if (centerWavelength >= 1.4 && centerWavelength < 2.5) regime = 'Medium-NIR';
  else if (centerWavelength >= 2.5 && centerWavelength < 4.0) regime = 'Long-NIR';
  else if (centerWavelength >= 4.0) regime = 'Thermal-NIR';

  const features: string[] = [];
  let desc = '';

  // Scientific features according to wavelength
  if (centerWavelength < 0.85) {
    features.push('Paschen-ε/ζ', 'TiO Bands', 'Deep Red Wing');
    desc = 'Near-infrared transition zone; sensitive to low-mass M-dwarf stellar photospheres and reddened starlight.';
  } else if (centerWavelength >= 0.85 && centerWavelength < 1.05) {
    features.push('FeH Wing', 'VO Bands', 'Paschen-γ (1.09μm)');
    desc = 'Z-band continuum window; probes ultracool sub-stellar brown dwarf atmospheres and high-redshift Lyman break.';
  } else if (centerWavelength >= 1.05 && centerWavelength < 1.35) {
    features.push('J-Band Peak', 'Fe II (1.26μm)', 'Pa-β (1.28μm)', 'He I (1.08μm)');
    desc = 'Standard astronomical J-window; minimal telluric absorption, essential for stellar kinematics and faint planetary transits.';
  } else if (centerWavelength >= 1.35 && centerWavelength < 1.48) {
    features.push('H2O Ice 1.4μm', 'Telluric H2O Absorption', 'Silicate overtone');
    desc = 'Primary water vapor absorption band; critical for identifying water-ice crusts on Kuiper Belt Objects and Trans-Neptunian bodies.';
  } else if (centerWavelength >= 1.48 && centerWavelength < 1.80) {
    features.push('H-Band Peak', 'CH4 Methane (1.66μm)', 'CO Overtones', 'Fe I lines');
    desc = 'Astronomical H-band window; maximum photometric depth for cool T-dwarfs and ancient unreddened stellar populations.';
  } else if (centerWavelength >= 1.80 && centerWavelength < 2.05) {
    features.push('H2O Ice 2.0μm band', 'CH4 band wing', 'CO2 overtone');
    desc = 'Major 2.0 μm water-ice feature; fundamental indicator for distant icy dwarf planets and planetary rings.';
  } else if (centerWavelength >= 2.05 && centerWavelength < 2.45) {
    features.push('K-Band Peak', 'H2 1-0 S(1) (2.12μm)', 'CO First Overtone (2.29μm)', 'Brackett-γ (2.16μm)');
    desc = 'Standard astronomical K-band; penetrates deep interstellar dust clouds to reveal protostellar discs and galactic center sources.';
  } else if (centerWavelength >= 2.45 && centerWavelength < 3.20) {
    features.push('Water Ice Overtone (3.05μm)', 'NH3 Ammonia Ice', 'C-H stretch (2.9μm)');
    desc = '3.0 μm absorption complex; signature of hydrated minerals, organic compounds, and outer solar system surface ices.';
  } else if (centerWavelength >= 3.20 && centerWavelength < 3.80) {
    features.push('CH4 Fundamental (3.3μm)', 'PAH Feature (3.3μm)', 'Polycyclic Aromatics');
    desc = 'Potent methane absorption zone; diagnostic of cool sub-stellar atmospheres (T/Y brown dwarfs) and gas-giant atmospheres.';
  } else if (centerWavelength >= 3.80 && centerWavelength < 4.40) {
    features.push('Brackett-α (4.05μm)', 'CO2 Fundamental (4.26μm)', 'Warm Dust Continuum');
    desc = 'L-band transition; sensitive to warm circumplanetary accretion disks and atmospheric carbon dioxide in planetary bodies.';
  } else {
    features.push('CO Fundamental (4.67μm)', 'Thermal Infrared Continuum', 'M-Band Window');
    desc = 'Astronomical M-band; captures intrinsic thermal radiation emitted by self-luminous giant planets and sub-stellar companions.';
  }

  const bandCode = `NIR-${String(id).padStart(3, '0')}`;
  const filterName = `F${Math.round(centerWavelength * 100)}W`;

  return {
    id,
    name: `${bandCode} (${filterName})`,
    centerWavelength,
    bandwidth,
    range: `${(centerWavelength - bandwidth / 2).toFixed(3)} - ${(centerWavelength + bandwidth / 2).toFixed(3)} μm`,
    regime,
    primaryFeatures: features,
    description: desc,
    fluxUnit: 'μJy (microjansky)'
  };
});

export const REGIME_COLORS = {
  'Short-NIR': 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
  'Medium-NIR': 'text-blue-400 border-blue-500/30 bg-blue-500/10',
  'Long-NIR': 'text-purple-400 border-purple-500/30 bg-purple-500/10',
  'Thermal-NIR': 'text-red-400 border-red-500/30 bg-red-500/10',
};

