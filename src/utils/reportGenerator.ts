import { CandidateSource } from '../types/astronomy';
import { SkyField } from '../data/sampleObservations';
import { jsPDF } from 'jspdf';

export function exportCandidateToCSV(candidate: CandidateSource, field: SkyField): void {
  const headers = [
    'Candidate ID',
    'Name',
    'Classification',
    'Status',
    'Field ID',
    'RA (deg)',
    'Dec (deg)',
    'RA (Sexagesimal)',
    'Dec (Sexagesimal)',
    'Displacement (arcsec)',
    'Motion Rate (arcsec/day)',
    'Estimated Distance (AU)',
    'Apparent Mag',
    'Delta Mag',
    'SNR',
    'PSF FWHM',
    'Rank Score',
    'Detected Epoch',
    'Reference Epoch'
  ];

  const row = [
    candidate.id,
    `"${candidate.name}"`,
    `"${candidate.type}"`,
    candidate.status,
    field.id,
    candidate.coordinates.ra.toFixed(6),
    candidate.coordinates.dec.toFixed(6),
    `"${candidate.coordinates.raString || ''}"`,
    `"${candidate.coordinates.decString || ''}"`,
    candidate.displacementArcsec.toFixed(3),
    candidate.displacementRateArcsecPerDay.toFixed(5),
    candidate.orbitHypothesis?.estimatedDistanceAU ?? 'N/A',
    candidate.apparentMagnitude.toFixed(2),
    candidate.deltaMagnitude.toFixed(2),
    candidate.snr.toFixed(1),
    candidate.psfFwhm.toFixed(2),
    candidate.rankScore.toFixed(1),
    candidate.detectedEpoch,
    candidate.referenceEpoch
  ];

  const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), row.join(',')].join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `${candidate.id}_astronomical_report.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function generateScientificPDF(candidate: CandidateSource, field: SkyField, notes?: string): void {
  const doc = new jsPDF();

  // Document Styling & Header
  doc.setFillColor(10, 17, 40);
  doc.rect(0, 0, 210, 35, 'F');

  doc.setTextColor(0, 242, 254);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('SKYENT ASTRONOMICAL DISCOVERY REPORT', 14, 18);

  doc.setFontSize(10);
  doc.setTextColor(180, 210, 255);
  doc.setFont('helvetica', 'normal');
  doc.text('Candidate Detection, Astrometric Measurement & Verification Dossier', 14, 26);
  doc.text(`Generated: ${new Date().toISOString()}`, 14, 31);

  // Disclaimer Box
  doc.setDrawColor(245, 158, 11);
  doc.setFillColor(254, 243, 199);
  doc.roundedRect(14, 42, 182, 22, 2, 2, 'FD');
  doc.setTextColor(146, 64, 14);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('SCIENTIFIC RESPONSIBILITY AND LIMITATION DISCLAIMER:', 18, 48);
  doc.setFont('helvetica', 'normal');
  doc.text(
    'SKYENT is an exploration and preliminary analysis platform. It does not independently confirm discoveries. Any candidate\nidentified is an unverified hypothesis requiring multi-epoch recovery, independent follow-up, and peer-reviewed confirmation.\nThe platform does not claim that Planet X has been discovered.',
    18, 54
  );

  // Candidate Overview Section
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('1. Candidate Identification', 14, 73);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Identifier: ${candidate.id}`, 14, 81);
  doc.text(`Designation: ${candidate.name}`, 14, 87);
  doc.text(`Classification: ${candidate.type}`, 14, 93);
  doc.text(`Investigation Status: ${candidate.status}`, 14, 99);
  doc.text(`Survey Field: ${field.name}`, 14, 105);

  // Astrometry Table
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('2. Astrometric and Photometric Measurements', 14, 118);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Right Ascension (J2000): ${candidate.coordinates.raString} (${candidate.coordinates.ra.toFixed(6)}°)`, 14, 126);
  doc.text(`Declination (J2000):     ${candidate.coordinates.decString} (${candidate.coordinates.dec.toFixed(6)}°)`, 14, 132);
  doc.text(`Observation Baseline:    ${candidate.referenceEpoch} to ${candidate.detectedEpoch}`, 14, 138);
  doc.text(`Total Angular Shift:     ${candidate.displacementArcsec.toFixed(3)} arcsec`, 14, 144);
  doc.text(`Apparent Motion Rate:    ${candidate.displacementRateArcsecPerDay.toFixed(5)} arcsec/day`, 14, 150);
  doc.text(`Apparent Magnitude:      ${candidate.apparentMagnitude.toFixed(2)} mag (Δm = ${candidate.deltaMagnitude.toFixed(2)})`, 14, 156);
  doc.text(`Signal-to-Noise (SNR):   ${candidate.snr.toFixed(1)} σ`, 14, 162);
  doc.text(`PSF FWHM Consistency:   ${candidate.fwhmConsistency.toFixed(1)}% (FWHM: ${candidate.psfFwhm.toFixed(2)} px)`, 14, 168);

  // Orbital Hypothesis (if applicable)
  if (candidate.orbitHypothesis) {
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('3. Dynamical & Orbital Projection', 14, 180);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Heliocentric Distance:   ~${candidate.orbitHypothesis.estimatedDistanceAU} AU (Keplerian motion approximation)`, 14, 188);
    if (candidate.orbitHypothesis.semiMajorAxisAU) {
      doc.text(`Semi-Major Axis (a):     ~${candidate.orbitHypothesis.semiMajorAxisAU} AU`, 14, 194);
    }
    if (candidate.orbitHypothesis.inclinationDeg) {
      doc.text(`Orbital Inclination (i): ~${candidate.orbitHypothesis.inclinationDeg}°`, 14, 200);
    }
    const splitNotes = doc.splitTextToSize(`Notes: ${candidate.orbitHypothesis.notes}`, 180);
    doc.text(splitNotes, 14, 206);
  }

  // Catalog Matches & Notes
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('4. Catalog Cross-Matching & Verification Record', 14, 226);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  let y = 233;
  candidate.matchedCatalogs.forEach(c => {
    const statusText = c.matched ? `MATCHED (${c.designation || 'Present'})` : 'NO RECORD FOUND (Uncatalogued)';
    doc.text(`• ${c.catalog}: ${statusText}`, 14, y);
    y += 5.5;
  });

  if (notes) {
    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.text('Investigator Log:', 14, y);
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.text(doc.splitTextToSize(notes, 180), 14, y);
  }

  // Footer
  doc.setFontSize(8);
  doc.setTextColor(120, 120, 120);
  doc.text('SKYENT Astronomical Exploration Platform • Confidential Scientific Workstation Dossier', 14, 285);

  doc.save(`${candidate.id}_Discovery_Report.pdf`);
}

