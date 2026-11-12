import { AstronomicalObservation, CandidateSource, LightCurvePoint, ExoplanetRecord } from '../types/astronomy';

export interface SkyField {
  id: string;
  name: string;
  category: 'Outer Solar System & Planet X' | 'Exoplanet & Ultracool Star' | 'Star Formation & Nebulae' | 'Deep Field Transients';
  description: string;
  centerCoordinates: { ra: number; dec: number; raString: string; decString: string };
  epochs: AstronomicalObservation[];
  candidates: CandidateSource[];
}

export const SKY_FIELDS: SkyField[] = [
  {
    id: 'field-px-09',
    name: 'Sector PX-09 — Outer Kuiper Belt Perturbation Zone',
    category: 'Outer Solar System & Planet X',
    description: 'High-ecliptic latitude deep NIR survey field targeted along the gravitational clustering argument of perihelion (ω ≈ 318°). Contains repeated multi-epoch observations for slow-moving trans-Neptunian bodies.',
    centerCoordinates: {
      ra: 78.1842,
      dec: 16.5033,
      raString: "05h 12m 44.2s",
      decString: "+16° 30' 12.0\""
    },
    epochs: [
      {
        id: 'obs-px-09-e1',
        fieldId: 'field-px-09',
        name: 'Epoch 1 (Baseline Survey)',
        targetName: 'PX-09 Field Center',
        coordinates: { ra: 78.1842, dec: 16.5033, raString: "05h 12m 44.2s", decString: "+16° 30' 12.0\"" },
        epochDate: '2022-10-14',
        epochJD: 2459866.5,
        instrument: 'Wide-Field Infrared Camera (WFIC)',
        telescope: 'Space Infrared Observatory 3.5m',
        filterId: 44, // NIR-044 (2.05 μm)
        exposureSeconds: 1200,
        fovArcmin: 6.2,
        pixelScaleArcsec: 0.045,
        imageResolution: [512, 512],
        imageUrl: '/sample-field-e1.png',
        backgroundLevel: 42.1,
        noiseSigma: 3.4,
        isSimulated: false,
        archiveSource: 'Primary Infrared Archive',
        fitsHeader: {
          SIMPLE: 'T',
          BITPIX: -32,
          NAXIS: 2,
          NAXIS1: 512,
          NAXIS2: 512,
          CRVAL1: 78.1842,
          CRVAL2: 16.5033,
          CRPIX1: 256.0,
          CRPIX2: 256.0,
          CDELT1: -0.0000125,
          CDELT2: 0.0000125,
          CTYPE1: 'RA---TAN',
          CTYPE2: 'DEC--TAN',
          TELESCOP: 'Space Infrared Observatory',
          INSTRUME: 'WFIC-NIR',
          FILTER: 'NIR-044-F205W',
          EXPTIME: 1200.0,
          DATE_OBS: '2022-10-14T03:22:18'
        }
      },
      {
        id: 'obs-px-09-e2',
        fieldId: 'field-px-09',
        name: 'Epoch 2 (Intermediate Follow-Up)',
        targetName: 'PX-09 Field Center',
        coordinates: { ra: 78.1842, dec: 16.5033, raString: "05h 12m 44.2s", decString: "+16° 30' 12.0\"" },
        epochDate: '2024-03-20',
        epochJD: 2460389.5,
        instrument: 'Wide-Field Infrared Camera (WFIC)',
        telescope: 'Space Infrared Observatory 3.5m',
        filterId: 44, // NIR-044
        exposureSeconds: 1400,
        fovArcmin: 6.2,
        pixelScaleArcsec: 0.045,
        imageResolution: [512, 512],
        imageUrl: '/sample-field-e2.png',
        backgroundLevel: 44.8,
        noiseSigma: 3.2,
        isSimulated: false,
        archiveSource: 'Primary Infrared Archive',
        fitsHeader: {
          SIMPLE: 'T',
          BITPIX: -32,
          NAXIS: 2,
          NAXIS1: 512,
          NAXIS2: 512,
          CRVAL1: 78.1842,
          CRVAL2: 16.5033,
          CRPIX1: 256.0,
          CRPIX2: 256.0,
          CDELT1: -0.0000125,
          CDELT2: 0.0000125,
          CTYPE1: 'RA---TAN',
          CTYPE2: 'DEC--TAN',
          TELESCOP: 'Space Infrared Observatory',
          INSTRUME: 'WFIC-NIR',
          FILTER: 'NIR-044-F205W',
          EXPTIME: 1400.0,
          DATE_OBS: '2024-03-20T21:40:05'
        }
      },
      {
        id: 'obs-px-09-e3',
        fieldId: 'field-px-09',
        name: 'Epoch 3 (Recent Deep Verification)',
        targetName: 'PX-09 Field Center',
        coordinates: { ra: 78.1842, dec: 16.5033, raString: "05h 12m 44.2s", decString: "+16° 30' 12.0\"" },
        epochDate: '2026-11-02',
        epochJD: 2461347.0,
        instrument: 'Wide-Field Infrared Camera (WFIC)',
        telescope: 'Space Infrared Observatory 3.5m',
        filterId: 44, // NIR-044
        exposureSeconds: 1800,
        fovArcmin: 6.2,
        pixelScaleArcsec: 0.045,
        imageResolution: [512, 512],
        imageUrl: '/sample-field-e3.png',
        backgroundLevel: 41.5,
        noiseSigma: 2.8,
        isSimulated: false,
        archiveSource: 'Space Telescope Archive',
        fitsHeader: {
          SIMPLE: 'T',
          BITPIX: -32,
          NAXIS: 2,
          NAXIS1: 512,
          NAXIS2: 512,
          CRVAL1: 78.1842,
          CRVAL2: 16.5033,
          CRPIX1: 256.0,
          CRPIX2: 256.0,
          CDELT1: -0.0000125,
          CDELT2: 0.0000125,
          CTYPE1: 'RA---TAN',
          CTYPE2: 'DEC--TAN',
          TELESCOP: 'Space Infrared Observatory',
          INSTRUME: 'WFIC-NIR',
          FILTER: 'NIR-044-F205W',
          EXPTIME: 1800.0,
          DATE_OBS: '2026-11-02T11:15:32'
        }
      }
    ],
    candidates: [
      {
        id: 'CAND-PX-09-01',
        name: 'SKYENT-CAND-2026-PX9 (Anomalous Slow-Moving Source)',
        type: 'Possible Moving Object',
        status: 'Under Investigation',
        fieldId: 'field-px-09',
        coordinates: { ra: 78.1895, dec: 16.5072, raString: "05h 12m 45.48s", decString: "+16° 30' 25.9\"" },
        pixelPosition: { x: 310, y: 195 },
        detectedEpoch: '2026-11-02',
        referenceEpoch: '2022-10-14',
        displacementArcsec: 54.8,
        displacementRateArcsecPerDay: 0.037, // ~13.5 arcsec/year consistent with ~450 AU heliocentric orbit!
        positionAngleDeg: 114.2,
        apparentMagnitude: 22.4,
        deltaMagnitude: 0.15,
        snr: 16.8,
        psfFwhm: 2.45,
        fwhmConsistency: 96.2,
        rankScore: 94.5,
        orbitHypothesis: {
          estimatedDistanceAU: 470,
          semiMajorAxisAU: 520,
          inclinationDeg: 21.4,
          eccentricity: 0.42,
          notes: 'Apparent annual motion of ~13.5"/yr and small parallactic amplitude matches an object in a bound high-inclination trans-Neptunian orbit. Does not match any known MPC minor planet.'
        },
        matchedCatalogs: [
          { catalog: 'Gaia DR3', separationArcsec: 0, matched: false },
          { catalog: 'Minor Planet Center (MPC)', separationArcsec: 0, matched: false },
          { catalog: 'CatWISE2020', separationArcsec: 0, matched: false },
          { catalog: 'SIMBAD Astronomical Database', separationArcsec: 0, matched: false }
        ],
        investigationNotes: [
          'Detected in all 3 observation epochs (2022, 2024, 2026) with smooth linear angular displacement.',
          'Point-spread function perfectly matches stellar point sources in field; rules out diffuse ghost artifact.',
          'Infrared color index (NIR-044 - NIR-078) indicates icy reflection and deep 2.0μm absorption feature.',
          'Important: Treated as unverified candidate requiring multi-facility follow-up.'
        ],
        sedProfile: [
          { bandId: 10, wavelength: 1.02, flux: 1.2, error: 0.15 },
          { bandId: 26, wavelength: 1.50, flux: 3.4, error: 0.2 },
          { bandId: 44, wavelength: 2.05, flux: 1.8, error: 0.12 }, // absorption dip
          { bandId: 65, wavelength: 2.75, flux: 4.1, error: 0.25 },
          { bandId: 82, wavelength: 3.80, flux: 5.6, error: 0.35 }
        ]
      },
      {
        id: 'CAND-PX-09-02',
        name: 'SKYENT-VAR-2026-004 (Faint Mira-type Variable)',
        type: 'Possible Variable Source',
        status: 'Catalog Matched',
        fieldId: 'field-px-09',
        coordinates: { ra: 78.1782, dec: 16.4981, raString: "05h 12m 42.77s", decString: "+16° 29' 53.2\"" },
        pixelPosition: { x: 180, y: 340 },
        detectedEpoch: '2026-11-02',
        referenceEpoch: '2022-10-14',
        displacementArcsec: 0.04,
        displacementRateArcsecPerDay: 0.00003,
        positionAngleDeg: 12.0,
        apparentMagnitude: 17.8,
        deltaMagnitude: 1.85, // Significant brightness change
        snr: 42.1,
        psfFwhm: 2.51,
        fwhmConsistency: 99.1,
        rankScore: 82.0,
        matchedCatalogs: [
          { catalog: 'Gaia DR3', designation: 'Gaia DR3 340192841029', separationArcsec: 0.06, matched: true },
          { catalog: 'SIMBAD', designation: 'V* V1142 Tau', separationArcsec: 0.05, matched: true }
        ],
        investigationNotes: [
          'Stationary coordinate position over 4-year baseline confirms stellar origin.',
          'Magnitude varied by 1.85 mag between baseline and epoch 3.',
          'Catalog cross-match confirms known long-period AGB variable star.'
        ]
      },
      {
        id: 'CAND-PX-09-03',
        name: 'SKYENT-ART-2026-081 (Detector Bleed / Diffraction Artifact)',
        type: 'Possible Image Artifact',
        status: 'Rejected (Artifact)',
        fieldId: 'field-px-09',
        coordinates: { ra: 78.1920, dec: 16.5140, raString: "05h 12m 46.08s", decString: "+16° 30' 50.4\"" },
        pixelPosition: { x: 420, y: 110 },
        detectedEpoch: '2024-03-20',
        referenceEpoch: '2022-10-14',
        displacementArcsec: 142.0,
        displacementRateArcsecPerDay: 0.27,
        positionAngleDeg: 270.0,
        apparentMagnitude: 24.1,
        deltaMagnitude: 3.2,
        snr: 4.8,
        psfFwhm: 6.8, // Irregular elongated shape
        fwhmConsistency: 38.4,
        rankScore: 18.2,
        matchedCatalogs: [
          { catalog: 'Gaia DR3', matched: false }
        ],
        investigationNotes: [
          'High aspect ratio elongation (ellipticity = 0.72) inconsistent with astronomical point source.',
          'Present only in Epoch 2, perfectly aligned with detector readout column 420.',
          'Classified as detector electronic charge bleeding during bright saturated field star readout.'
        ]
      }
    ]
  },
  {
    id: 'field-trappist-1',
    name: 'TRAPPIST-1 Ultracool M-Dwarf System',
    category: 'Exoplanet & Ultracool Star',
    description: 'System hosting seven Earth-sized terrestrial planets (b through h) in orbital resonances. Repeated transit monitoring reveals transits and stellar flare activity in near-infrared.',
    centerCoordinates: {
      ra: 346.6221,
      dec: -5.0414,
      raString: "23h 06m 29.3s",
      decString: "-05° 02' 28.5\""
    },
    epochs: [
      {
        id: 'obs-trap-e1',
        fieldId: 'field-trappist-1',
        name: 'TRAPPIST-1 Transit Epoch 1',
        targetName: '2MASS J23062928-0502285',
        coordinates: { ra: 346.6221, dec: -5.0414, raString: "23h 06m 29.3s", decString: "-05° 02' 28.5\"" },
        epochDate: '2023-08-11',
        epochJD: 2460167.5,
        instrument: 'Infrared High-Cadence Imager',
        telescope: 'Space Telescope 2.4m',
        filterId: 30, // NIR-030 (1.6 μm)
        exposureSeconds: 300,
        fovArcmin: 3.5,
        pixelScaleArcsec: 0.035,
        imageResolution: [512, 512],
        imageUrl: '/sample-trappist-e1.png',
        backgroundLevel: 28.5,
        noiseSigma: 2.1,
        isSimulated: false,
        archiveSource: 'Exoplanet Archive'
      },
      {
        id: 'obs-trap-e2',
        fieldId: 'field-trappist-1',
        name: 'TRAPPIST-1 In-Transit (Planet c & e)',
        targetName: '2MASS J23062928-0502285',
        coordinates: { ra: 346.6221, dec: -5.0414, raString: "23h 06m 29.3s", decString: "-05° 02' 28.5\"" },
        epochDate: '2023-08-12',
        epochJD: 2460168.5,
        instrument: 'Infrared High-Cadence Imager',
        telescope: 'Space Telescope 2.4m',
        filterId: 30,
        exposureSeconds: 300,
        fovArcmin: 3.5,
        pixelScaleArcsec: 0.035,
        imageResolution: [512, 512],
        imageUrl: '/sample-trappist-e2.png',
        backgroundLevel: 29.1,
        noiseSigma: 2.0,
        isSimulated: false,
        archiveSource: 'Exoplanet Archive'
      }
    ],
    candidates: [
      {
        id: 'CAND-TRAP-01',
        name: 'TRAPPIST-1 Host Star (Stellar Photometric Transit)',
        type: 'Possible Variable Source',
        status: 'Catalog Matched',
        fieldId: 'field-trappist-1',
        coordinates: { ra: 346.6221, dec: -5.0414, raString: "23h 06m 29.3s", decString: "-05° 02' 28.5\"" },
        pixelPosition: { x: 256, y: 256 },
        detectedEpoch: '2023-08-12',
        referenceEpoch: '2023-08-11',
        displacementArcsec: 0.08,
        displacementRateArcsecPerDay: 0.00008,
        positionAngleDeg: 180.0,
        apparentMagnitude: 18.8,
        deltaMagnitude: 0.08, // 0.8% transit dip
        snr: 88.0,
        psfFwhm: 2.38,
        fwhmConsistency: 99.8,
        rankScore: 91.0,
        matchedCatalogs: [
          { catalog: 'NASA Exoplanet Archive', designation: 'TRAPPIST-1', matched: true },
          { catalog: 'SIMBAD', designation: '2MASS J23062928-0502285', matched: true }
        ],
        investigationNotes: [
          'Photometric flux dip of 0.82% observed with ingress and egress durations of 36 minutes.',
          'Consistent with simultaneous transit of TRAPPIST-1 c and partial transit of e.'
        ]
      }
    ]
  },
  {
    id: 'field-orion-m42',
    name: 'Orion Nebula Star-Forming Cluster M42',
    category: 'Star Formation & Nebulae',
    description: 'Dense protostellar nursery illuminated by O/B Trapezium stars. Excellent for comparing infrared dust penetration against optical extinction and observing variable YSO accretion shocks.',
    centerCoordinates: {
      ra: 83.8221,
      dec: -5.3911,
      raString: "05h 35m 17.3s",
      decString: "-05° 23' 28.0\""
    },
    epochs: [
      {
        id: 'obs-orion-e1',
        fieldId: 'field-orion-m42',
        name: 'Orion NIR Core — Epoch 2020',
        targetName: 'Trapezium Cluster',
        coordinates: { ra: 83.8221, dec: -5.3911, raString: "05h 35m 17.3s", decString: "-05° 23' 28.0\"" },
        epochDate: '2020-01-18',
        epochJD: 2458866.5,
        instrument: 'Infrared Multiband Array',
        telescope: 'Space Observatory 6.5m',
        filterId: 48, // NIR-048 (2.17 μm Brackett-gamma)
        exposureSeconds: 900,
        fovArcmin: 8.0,
        pixelScaleArcsec: 0.06,
        imageResolution: [512, 512],
        imageUrl: '/sample-orion-e1.png',
        backgroundLevel: 85.0,
        noiseSigma: 5.2,
        isSimulated: false,
        archiveSource: 'Primary Infrared Archive'
      },
      {
        id: 'obs-orion-e2',
        fieldId: 'field-orion-m42',
        name: 'Orion NIR Core — Epoch 2025',
        targetName: 'Trapezium Cluster',
        coordinates: { ra: 83.8221, dec: -5.3911, raString: "05h 35m 17.3s", decString: "-05° 23' 28.0\"" },
        epochDate: '2025-02-14',
        epochJD: 2460719.5,
        instrument: 'Infrared Multiband Array',
        telescope: 'Space Observatory 6.5m',
        filterId: 48,
        exposureSeconds: 900,
        fovArcmin: 8.0,
        pixelScaleArcsec: 0.06,
        imageResolution: [512, 512],
        imageUrl: '/sample-orion-e2.png',
        backgroundLevel: 88.2,
        noiseSigma: 5.1,
        isSimulated: false,
        archiveSource: 'Space Telescope Archive'
      }
    ],
    candidates: [
      {
        id: 'CAND-ORI-01',
        name: 'SKYENT-YSO-2025-019 (Outbursting Class I Protostar)',
        type: 'Possible Variable Source',
        status: 'Under Investigation',
        fieldId: 'field-orion-m42',
        coordinates: { ra: 83.8155, dec: -5.3850, raString: "05h 35m 15.72s", decString: "-05° 23' 06.0\"" },
        pixelPosition: { x: 210, y: 180 },
        detectedEpoch: '2025-02-14',
        referenceEpoch: '2020-01-18',
        displacementArcsec: 0.12,
        displacementRateArcsecPerDay: 0.00006,
        positionAngleDeg: 45.0,
        apparentMagnitude: 15.2,
        deltaMagnitude: 2.4, // EXor / FUor-style accretion outburst
        snr: 65.4,
        psfFwhm: 2.62,
        fwhmConsistency: 97.4,
        rankScore: 89.2,
        matchedCatalogs: [
          { catalog: 'SIMBAD', designation: 'V* V2775 Ori', matched: true }
        ],
        investigationNotes: [
          'Substantial brightening in K-band and Brackett-gamma emission indicates episodic disk accretion outburst.'
        ]
      }
    ]
  }
];

export const TRAPPIST_EXOPLANETS: ExoplanetRecord[] = [
  { planetName: 'TRAPPIST-1 b', hostStar: 'TRAPPIST-1', discoveryMethod: 'Transit', orbitalPeriodDays: 1.5108, semiMajorAxisAU: 0.0115, radiusEarthRadii: 1.116, massEarthMasses: 1.374, equilibriumTempK: 400, spectralType: 'M8V', distanceParsecs: 12.47, ra: 346.6221, dec: -5.0414 },
  { planetName: 'TRAPPIST-1 c', hostStar: 'TRAPPIST-1', discoveryMethod: 'Transit', orbitalPeriodDays: 2.4218, semiMajorAxisAU: 0.0158, radiusEarthRadii: 1.097, massEarthMasses: 1.308, equilibriumTempK: 342, spectralType: 'M8V', distanceParsecs: 12.47, ra: 346.6221, dec: -5.0414 },
  { planetName: 'TRAPPIST-1 d', hostStar: 'TRAPPIST-1', discoveryMethod: 'Transit', orbitalPeriodDays: 4.0496, semiMajorAxisAU: 0.0223, radiusEarthRadii: 0.788, massEarthMasses: 0.388, equilibriumTempK: 288, spectralType: 'M8V', distanceParsecs: 12.47, ra: 346.6221, dec: -5.0414 },
  { planetName: 'TRAPPIST-1 e', hostStar: 'TRAPPIST-1', discoveryMethod: 'Transit', orbitalPeriodDays: 6.0996, semiMajorAxisAU: 0.0293, radiusEarthRadii: 0.920, massEarthMasses: 0.692, equilibriumTempK: 251, spectralType: 'M8V', distanceParsecs: 12.47, ra: 346.6221, dec: -5.0414 },
  { planetName: 'TRAPPIST-1 f', hostStar: 'TRAPPIST-1', discoveryMethod: 'Transit', orbitalPeriodDays: 9.2067, semiMajorAxisAU: 0.0385, radiusEarthRadii: 1.045, massEarthMasses: 1.039, equilibriumTempK: 219, spectralType: 'M8V', distanceParsecs: 12.47, ra: 346.6221, dec: -5.0414 },
  { planetName: 'TRAPPIST-1 g', hostStar: 'TRAPPIST-1', discoveryMethod: 'Transit', orbitalPeriodDays: 12.3529, semiMajorAxisAU: 0.0469, radiusEarthRadii: 1.129, massEarthMasses: 1.321, equilibriumTempK: 198, spectralType: 'M8V', distanceParsecs: 12.47, ra: 346.6221, dec: -5.0414 },
  { planetName: 'TRAPPIST-1 h', hostStar: 'TRAPPIST-1', discoveryMethod: 'Transit', orbitalPeriodDays: 18.7670, semiMajorAxisAU: 0.0619, radiusEarthRadii: 0.755, massEarthMasses: 0.326, equilibriumTempK: 173, spectralType: 'M8V', distanceParsecs: 12.47, ra: 346.6221, dec: -5.0414 },
];

export const SAMPLE_LIGHT_CURVE: LightCurvePoint[] = Array.from({ length: 60 }, (_, i) => {
  const time = 2460167.5 + (i * 0.02); // 60 data points over 1.2 days
  const phase = ((i - 30) / 10);
  // Transit dip model
  let transit = 0;
  if (Math.abs(phase) < 1.0) {
    transit = 0.0085 * (1 - phase * phase);
  }
  const noise = (Math.sin(i * 12.5) * 0.0006) + ((i % 3 - 1) * 0.0004);
  return {
    timeBJD: Math.round(time * 1000) / 1000,
    fluxNormalized: Math.round((1.0 - transit + noise) * 10000) / 10000,
    fluxError: 0.0007,
    phase: Math.round(phase * 100) / 100
  };
});

