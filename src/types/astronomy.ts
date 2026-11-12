export interface EquatorialCoordinates {
  ra: number; // decimal degrees [0, 360)
  dec: number; // decimal degrees [-90, +90]
  raString?: string; // e.g. "05h 12m 44.2s"
  decString?: string; // e.g. "+16° 30' 12.0\""
}

export interface SpectralBand {
  id: number; // 1 to 102
  name: string; // e.g. "NIR-014 (F140M)"
  centerWavelength: number; // in microns, e.g. 1.40
  bandwidth: number; // in microns, e.g. 0.08
  range: string; // "1.36 - 1.44 μm"
  regime: 'Short-NIR' | 'Medium-NIR' | 'Long-NIR' | 'Thermal-NIR';
  primaryFeatures: string[]; // e.g. ["H2O Ice 1.4μm", "Fe II", "Continuum"]
  description: string;
  fluxUnit: string;
}

export interface AstronomicalObservation {
  id: string;
  fieldId: string;
  name: string;
  targetName: string;
  coordinates: EquatorialCoordinates;
  epochDate: string; // YYYY-MM-DD
  epochJD: number; // Julian Date
  instrument: string; // e.g. "NIRCam Wide Field Camera"
  telescope: string; // e.g. "Space Infrared Observatory 3.5m"
  filterId: number; // references SpectralBand.id
  exposureSeconds: number;
  fovArcmin: number; // e.g. 4.5 arcminutes
  pixelScaleArcsec: number; // e.g. 0.031 arcsec/pixel
  imageResolution: [number, number]; // [width, height] in pixels
  imageUrl: string;
  fitsHeader?: Record<string, string | number>;
  backgroundLevel: number;
  noiseSigma: number;
  isSimulated: boolean;
  archiveSource: 'Primary Infrared Archive' | 'Space Telescope Archive' | 'Lightkurve' | 'Exoplanet Archive';
}

export type CandidateType = 
  | 'Possible Moving Object' 
  | 'Possible Variable Source' 
  | 'Likely Stationary Source' 
  | 'Possible Image Artifact' 
  | 'Requires Further Investigation';

export type CandidateStatus = 'Unverified' | 'Under Investigation' | 'Follow-up Scheduled' | 'Rejected (Artifact)' | 'Catalog Matched';

export interface CandidateSource {
  id: string;
  name: string;
  type: CandidateType;
  status: CandidateStatus;
  fieldId: string;
  coordinates: EquatorialCoordinates;
  pixelPosition: { x: number; y: number };
  detectedEpoch: string;
  referenceEpoch: string;
  displacementArcsec: number; // total angular shift
  displacementRateArcsecPerDay: number;
  positionAngleDeg: number; // direction of motion
  apparentMagnitude: number;
  deltaMagnitude: number;
  snr: number; // Signal-to-noise ratio
  psfFwhm: number; // Full width at half max in pixels
  fwhmConsistency: number; // 0-100%
  rankScore: number; // 0-100 priority score
  orbitHypothesis?: {
    estimatedDistanceAU: number;
    semiMajorAxisAU?: number;
    inclinationDeg?: number;
    eccentricity?: number;
    notes: string;
  };
  matchedCatalogs: {
    catalog: string;
    designation?: string;
    separationArcsec?: number;
    matched: boolean;
  }[];
  investigationNotes: string[];
  sedProfile?: { bandId: number; wavelength: number; flux: number; error: number }[];
}

export interface LightCurvePoint {
  timeBJD: number; // Barycentric Julian Date
  fluxNormalized: number;
  fluxError: number;
  phase?: number;
}

export interface ExoplanetRecord {
  planetName: string;
  hostStar: string;
  discoveryMethod: string;
  orbitalPeriodDays: number;
  semiMajorAxisAU: number;
  radiusEarthRadii: number;
  massEarthMasses: number;
  equilibriumTempK: number;
  spectralType: string;
  distanceParsecs: number;
  ra: number;
  dec: number;
}

export interface ProcessingPipelineConfig {
  detectionSigma: number;
  minSnr: number;
  psfThreshold: number;
  maxDisplacementArcsec: number;
  alignMethod: 'Triangle Asterisms' | 'Cross-Correlation' | 'WCS Standard';
  subtractionMethod: 'ZOGY / Optimal PSF' | 'Direct Difference' | 'Scaled Normalized';
  enableArtifactFilter: boolean;
}

export interface DiscoveryReport {
  id: string;
  createdDate: string;
  candidateId: string;
  candidateName: string;
  classification: CandidateType;
  coordinates: EquatorialCoordinates;
  observations: string[];
  displacementArcsec: number;
  motionRateArcsecDay: number;
  magnitude: number;
  snr: number;
  primaryHypothesis: string;
  alternativeExplanations: string[];
  scientificUncertainties: string[];
  recommendedFollowUp: string[];
  disclaimerAccepted: boolean;
  investigatorNotes: string;
}

