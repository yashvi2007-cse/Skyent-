import React, { useState } from 'react';
import { 
  BookOpen, 
  HelpCircle, 
  CheckCircle2, 
  XCircle,
  Layers, 
  Compass, 
  FileCode, 
  Eye, 
  Activity, 
  Orbit, 
  ShieldCheck, 
  Sparkles,
  RotateCcw,
  Award
} from 'lucide-react';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const ASTRONOMY_MCQS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Why does near-infrared light (0.75 – 5.0 μm) penetrate dense interstellar dust clouds far better than visible optical light?',
    options: [
      'Dust grains amplify infrared photons via stimulated emission',
      'Interstellar dust scattering scales steeply as 1/λ⁴, so longer infrared wavelengths scatter much less',
      'Infrared photons travel faster than visible photons in vacuum',
      'Cosmic dust absorbs only ultraviolet and X-ray wavelengths'
    ],
    correctIndex: 1,
    explanation: 'Rayleigh/Mie dust scattering drops rapidly with increasing wavelength (∝ 1/λ⁴), allowing NIR light to pass through nebulae like Orion M42.'
  },
  {
    id: 2,
    question: 'Which molecular species produces a prominent absorption feature near 3.3 μm in cold brown dwarfs and giant exoplanets?',
    options: [
      'Molecular Nitrogen (N₂)',
      'Methane (CH₄)',
      'Carbon Dioxide (CO₂) only',
      'Helium (He)'
    ],
    correctIndex: 1,
    explanation: 'Fundamental C–H stretching vibrations in Methane (CH₄) create a deep diagnostic absorption band around 3.3 μm in Long-NIR.'
  },
  {
    id: 3,
    question: 'In a FITS file, what is the standard block size for ASCII header keyword cards?',
    options: [
      '512 bytes',
      '1024 bytes',
      '2880 bytes (36 cards of 80 characters each)',
      '4096 bytes'
    ],
    correctIndex: 2,
    explanation: 'The IAU FITS standard stores header metadata in 2880-byte logical records consisting of 80-character ASCII keyword cards.'
  },
  {
    id: 4,
    question: 'How does optimal difference imaging (e.g., ZOGY) isolate moving or variable sources between two epochs?',
    options: [
      'By deleting all pixels below 100 ADU',
      'By matching the Point-Spread Function (PSF) of the reference frame and subtracting it from the science frame',
      'By converting RA/Dec coordinates into Galactic latitude',
      'By averaging all 102 spectral channels into grayscale'
    ],
    correctIndex: 1,
    explanation: 'PSF-matched subtraction cancels out stationary stars to zero mean residual noise, leaving only moving objects, transients, and variables.'
  },
  {
    id: 5,
    question: 'What is the approximate apparent daily proper motion of a hypothetical outer Solar System body at ~470 AU?',
    options: [
      '~15 arcminutes per day',
      '~1.5 degrees per day',
      '~0.03 – 0.04 arcseconds per day (dominated by Earth’s parallax reflex)',
      'Zero arcseconds per year'
    ],
    correctIndex: 2,
    explanation: 'At ~470 AU, orbital velocity is extremely slow; apparent sky motion (~0.037"/day) is dominated by Earth’s annual orbital reflex.'
  },
  {
    id: 6,
    question: 'Before claiming any astronomical candidate discovery, what verification steps are mandatory?',
    options: [
      'Cross-matching Gaia DR3/MPC catalogs, checking PSF consistency, and obtaining multi-epoch independent observatory recovery',
      'Checking only a single-epoch raw JPEG preview',
      'Ignoring background RMS noise thresholds',
      'Assuming all uncatalogued 3-sigma spikes are new planets'
    ],
    correctIndex: 0,
    explanation: 'Responsible astronomy requires falsifying artifacts, cross-matching Gaia/MPC, and confirming parallax/motion across independent facilities.'
  }
];

export const LearnExplore: React.FC = () => {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('infrared');
  const [activeView, setActiveView] = useState<'courseware' | 'mcqs'>('courseware');
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  const topics = [
    {
      id: 'infrared',
      title: '1. Near-Infrared Astronomy (0.75 – 5.0 μm)',
      icon: Layers,
      summary: 'Why observing beyond the visible spectrum unlocks the universe.',
      content: `Infrared light has longer wavelengths than visible light, spanning from 0.75 microns up to hundreds of microns. 

In astronomy, infrared is revolutionary for three primary reasons:
1. Piercing Cosmic Dust: Interstellar dust grains scatter optical light heavily (Rayleigh scattering: scattering ∝ 1/λ⁴). Near-infrared light glides through dust clouds, revealing stars and young protostellar disks hidden within dark nebulae like Orion M42.
2. Revealing Cold Objects: Objects cooler than stars—such as planets, brown dwarfs, and icy Kuiper Belt objects (30 K to 1500 K)—emit their peak thermal radiation at infrared wavelengths (Wien's Displacement Law: λ_peak = 2898 / T).
3. Redshifted Distant Galaxies: The cosmological expansion of spacetime stretches visible and ultraviolet light from early galaxies into the infrared.`
    },
    {
      id: 'spectral-bands',
      title: '2. The 102 Near-Infrared Spectral Bands',
      icon: Sparkles,
      summary: 'Narrow-band diagnostic filters for water, methane, and atmospheric chemistry.',
      content: `SKYENT categorizes 102 distinct spectral channels between 0.75 and 5.00 microns:
• Short-NIR (0.75 – 1.40 μm): Probes low-mass stellar atmospheres and the J-band transmission peak.
• Medium-NIR (1.40 – 2.50 μm): Key water-ice (H₂O) diagnostic windows at 1.5 μm and 2.0 μm, plus Brackett-gamma hydrogen emission (2.16 μm).
• Long-NIR (2.50 – 4.00 μm): Diagnostic fundamental methane (CH₄) absorption at 3.3 μm, characteristic of cold brown dwarfs and giant exoplanets.
• Thermal-NIR (4.00 – 5.00 μm): Astronomical M-band window capturing intrinsic thermal emission from planetary bodies.`
    },
    {
      id: 'fits-files',
      title: '3. What are FITS Files?',
      icon: FileCode,
      summary: 'The universal scientific image format of modern observatories.',
      content: `FITS stands for Flexible Image Transport System, standardized by IAU and NASA since 1981.

Unlike standard JPEG or PNG files:
• 32-bit and 64-bit Floating-Point Data: FITS stores raw physical photon counts (ADU) without lossy compression.
• Astronomical Headers: Metadata cards (80 characters each in 2880-byte blocks) record exact telescope, exposure, filter, detector temperature, and World Coordinate System (WCS).
• Dynamic Range: Preserves both the brightest central stars and the faintest background galaxies in the same matrix.`
    },
    {
      id: 'coordinates',
      title: '4. Celestial Coordinates & WCS (RA / Dec)',
      icon: Compass,
      summary: 'Mapping the celestial sphere using Right Ascension and Declination.',
      content: `To locate any object in the cosmos, astronomers project Earth's equator and poles into space:
• Right Ascension (RA, α): The celestial equivalent of longitude, measured eastwards from the Vernal Equinox in hours, minutes, and seconds (24h = 360°).
• Declination (Dec, δ): Celestial latitude, measured in degrees north (+) or south (-) from the celestial equator (-90° to +90°).
• Epoch J2000: The reference standard coordinate system fixed at year 2000.0 to account for Earth's slow 26,000-year axial precession.`
    },
    {
      id: 'blinking',
      title: '5. The Art & Science of Image Blinking',
      icon: Eye,
      summary: 'How Clyde Tombaugh discovered Pluto and how modern surveys detect motion.',
      content: `In 1930, Clyde Tombaugh used a mechanical blink comparator to alternate photographic plates taken days apart. 

When aligned images are flashed in rapid succession (typically 2 to 5 Hz), stationary stars appear frozen, while any object that has moved jumps back and forth. Cosmic Blink in SKYENT simulates this classic scientific methodology digitally with sub-pixel alignment.`
    },
    {
      id: 'difference-imaging',
      title: '6. Difference Imaging (Optimal PSF Subtraction)',
      icon: Activity,
      summary: 'Subtracting reference frames to reveal subtle transients and supernovae.',
      content: `Difference imaging computes the mathematical difference between two epochs:
I_diff = I(t₂) - PSF_kernel ⊗ I(t₁)

Because telescope seeing and atmospheric conditions vary, modern algorithms (like ZOGY and Alard-Lupton) convolve a Point-Spread Function kernel to match image sharpness before subtracting. Stationary objects cancel out to zero background noise, leaving only changing sources (supernovae, variable stars, or moving asteroids).`
    },
    {
      id: 'light-curves',
      title: '7. Photometric Light Curves',
      icon: Activity,
      summary: 'Measuring brightness variations over time to discover exoplanets and flares.',
      content: `A light curve plots the measured flux (brightness) of a celestial source against time.
• Planetary Transits: When an exoplanet passes in front of its host star, flux dips proportionally to the area ratio (ΔF/F ≈ (R_p / R_* )²).
• Pulsating Variable Stars: Cepheids and RR Lyrae stars oscillate in radius and temperature with strict period-luminosity relations used as cosmic distance ladders.
• Flares & Outbursts: Magnetic reconnection events produce rapid spikes followed by exponential decays.`
    },
    {
      id: 'moving-objects',
      title: '8. Hunting Moving Objects in the Solar System',
      icon: Orbit,
      summary: 'Asteroids, comets, Kuiper Belt Objects, and the hypothetical Planet X.',
      content: `Objects orbiting the Sun show characteristic apparent motion that decreases with distance from the Sun (Kepler's Third Law: v ∝ 1/√r).
• Near-Earth Asteroids: Move degrees per day.
• Main-Belt Asteroids: Move ~10–15 arcminutes per day.
• Kuiper Belt Objects (30–50 AU): Move ~1–3 arcseconds per hour.
• Hypothetical Planet X (~400–800 AU): Apparent retrograde motion is dominated by Earth's orbital reflex motion, drifting at merely 0.02–0.05 arcseconds per day.`
    },
    {
      id: 'etno-clustering',
      title: '9. Extreme TNOs & The Planet X Hypothesis',
      icon: Orbit,
      summary: 'The orbital anomalies motivating the search for a 5-10 Earth mass outer planet.',
      content: `The Planet X hypothesis (Batygin & Brown 2016) stems from statistical anomalies among Extreme Trans-Neptunian Objects (ETNOs) with semi-major axes a > 150 AU and perihelia q > 30 AU:
1. Argument of Perihelion Clustering: Perihelia cluster near ω ≈ 318°.
2. Physical Orbital Alignment: Longitudes of ascending node (Ω) and perihelion (ϖ) show tight spatial clustering that should disperse within a billion years without a gravitational shepherd.
3. High Inclination Objects: Predicts a population of highly inclined, retrograde TNOs that have since been discovered.`
    },
    {
      id: 'responsible-astronomy',
      title: '10. Responsible Astronomy: Verification vs Sensation',
      icon: ShieldCheck,
      summary: 'Why multiple independent checks are required before claiming any discovery.',
      content: `In modern observational astronomy, anomalous signals are overwhelmingly mundane before being confirmed exotic:
• Image Artifacts: Ghost reflections, diffraction spikes, warm pixels, and cosmic ray hits can mimic real sources.
• Cross-Matching: Candidates must be verified against Gaia DR3, Minor Planet Center (MPC) ephemerides, and previous survey baselines.
• Independent Recovery: A genuine moving object requires follow-up observations from at least two separate observatories with measured parallax reflex over months.`
    }
  ];

  const currentTopic = topics.find(t => t.id === selectedTopicId) || topics[0];

  const handleSelectAnswer = (qId: number, optionIdx: number) => {
    if (quizSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [qId]: optionIdx }));
  };

  const correctCount = ASTRONOMY_MCQS.reduce((acc, q) => {
    return acc + (quizAnswers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-astro-900/75 backdrop-blur-md p-4 rounded-2xl border border-astro-700 shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-800 text-cyan-glow">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-astro-text flex items-center gap-2">
              <span>Interactive Astronomy Learning &amp; MCQ Assessment</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-astro-950 text-cyan-glow border border-astro-700">
                10 MODULES + MCQs
              </span>
            </h2>
            <p className="text-xs text-astro-muted">
              Deep foundational concepts in infrared astronomy, FITS standards, difference imaging, and interactive MCQ self-testing.
            </p>
          </div>
        </div>

        {/* Mode Switcher: Courseware vs MCQs */}
        <div className="flex items-center bg-astro-950 p-1 rounded-xl border border-astro-700">
          <button
            onClick={() => setActiveView('courseware')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeView === 'courseware'
                ? 'bg-cyan-glow text-astro-950 font-semibold shadow-glow-cyan-sm'
                : 'text-astro-muted hover:text-astro-text'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>10 Study Modules</span>
          </button>
          <button
            onClick={() => setActiveView('mcqs')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeView === 'mcqs'
                ? 'bg-cyan-glow text-astro-950 font-semibold shadow-glow-cyan-sm'
                : 'text-astro-muted hover:text-astro-text'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Interactive MCQs ({ASTRONOMY_MCQS.length})</span>
          </button>
        </div>
      </div>

      {/* View 1: 10 Guided Educational Modules */}
      {activeView === 'courseware' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Column: Topics List (4 cols) */}
          <div className="lg:col-span-4 bg-astro-900/75 backdrop-blur-md rounded-2xl border border-astro-700 p-4 space-y-2 shadow-md">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-astro-dim font-mono mb-2">
              Educational Courseware
            </h3>
            <div className="space-y-1.5 max-h-[600px] overflow-y-auto pr-1">
              {topics.map((t) => {
                const Icon = t.icon;
                const isSelected = selectedTopicId === t.id;
                return (
                  <div
                    key={t.id}
                    onClick={() => setSelectedTopicId(t.id)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-astro-850 border-cyan-glow text-cyan-glow shadow-glow-cyan-sm'
                        : 'bg-astro-950/60 border-astro-700 text-astro-muted hover:bg-astro-850 hover:text-astro-text'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 font-bold text-xs">
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-cyan-glow' : 'text-astro-dim'}`} />
                      <span>{t.title}</span>
                    </div>
                    <p className="text-[10px] text-astro-dim mt-1 line-clamp-1">{t.summary}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Active Topic Body (8 cols) */}
          <div className="lg:col-span-8 bg-astro-900/75 backdrop-blur-md rounded-2xl border border-astro-700 p-6 space-y-4 shadow-xl">
            <div className="border-b border-astro-700 pb-3 flex items-center justify-between">
              <h3 className="text-base font-bold text-white">{currentTopic.title}</h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-astro-950 text-cyan-glow border border-astro-700">
                ACADEMIC REFERENCE
              </span>
            </div>

            <div className="prose prose-invert max-w-none text-xs text-astro-muted leading-relaxed whitespace-pre-line font-sans space-y-3">
              {currentTopic.content}
            </div>

            <div className="pt-4 border-t border-astro-700/60 flex justify-end">
              <button
                onClick={() => setActiveView('mcqs')}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-astro-850 hover:bg-astro-800 text-cyan-glow border border-cyan-glow/40 text-xs font-semibold transition-all"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Test Your Knowledge with MCQs</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View 2: Interactive MCQs */}
      {activeView === 'mcqs' && (
        <div className="bg-astro-900/75 backdrop-blur-md rounded-2xl border border-astro-700 p-5 space-y-5 shadow-xl">
          {/* Quiz Header & Score Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-astro-700">
            <div className="flex items-center gap-2.5">
              <Award className="w-5 h-5 text-cyan-glow" />
              <div>
                <h3 className="text-sm font-bold text-astro-text">
                  Astrophysics &amp; Observatory Assessment (MCQs)
                </h3>
                <p className="text-xs text-astro-muted">
                  Select the best answer for each question and submit to verify your understanding.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {quizSubmitted && (
                <div className="px-3 py-1.5 rounded-xl bg-astro-950 border border-cyan-glow/50 font-mono text-xs text-cyan-glow font-bold">
                  SCORE: {correctCount} / {ASTRONOMY_MCQS.length} ({Math.round((correctCount / ASTRONOMY_MCQS.length) * 100)}%)
                </div>
              )}

              <button
                onClick={handleResetQuiz}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-astro-850 hover:bg-astro-800 text-astro-muted hover:text-astro-text border border-astro-700 text-xs font-medium transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>

              {!quizSubmitted && (
                <button
                  onClick={() => setQuizSubmitted(true)}
                  disabled={Object.keys(quizAnswers).length === 0}
                  className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-cyan-glow to-blue-accent text-astro-950 font-bold text-xs shadow-glow-cyan-sm disabled:opacity-50 transition-all"
                >
                  Check Answers
                </button>
              )}
            </div>
          </div>

          {/* Questions Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {ASTRONOMY_MCQS.map((q, qIdx) => {
              const selectedOpt = quizAnswers[q.id];
              return (
                <div key={q.id} className="p-4 rounded-xl bg-astro-950/75 border border-astro-700/80 space-y-3">
                  <div className="flex items-start gap-2">
                    <span className="text-[11px] font-mono font-bold text-cyan-glow px-1.5 py-0.5 rounded bg-astro-900 border border-astro-700 shrink-0">
                      Q{qIdx + 1}
                    </span>
                    <h4 className="text-xs font-semibold text-astro-text leading-relaxed">
                      {q.question}
                    </h4>
                  </div>

                  <div className="space-y-1.5">
                    {q.options.map((opt, optIdx) => {
                      const isChosen = selectedOpt === optIdx;
                      const isCorrect = q.correctIndex === optIdx;

                      let optClass = 'bg-astro-900/70 border-astro-700 text-astro-muted hover:bg-astro-850 hover:text-astro-text';
                      if (quizSubmitted) {
                        if (isCorrect) {
                          optClass = 'bg-emerald-950/80 border-emerald-500 text-emerald-200';
                        } else if (isChosen && !isCorrect) {
                          optClass = 'bg-red-950/80 border-red-500 text-red-200';
                        }
                      } else if (isChosen) {
                        optClass = 'bg-cyan-950/80 border-cyan-glow text-cyan-glow shadow-glow-cyan-sm';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelectAnswer(q.id, optIdx)}
                          className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-all flex items-center justify-between gap-2 ${optClass}`}
                        >
                          <span>
                            <span className="font-mono font-bold mr-2 opacity-70">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            {opt}
                          </span>
                          {quizSubmitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                          {quizSubmitted && isChosen && !isCorrect && <XCircle className="w-4 h-4 text-red-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div className="p-2.5 rounded-lg bg-astro-900/90 border border-astro-700 text-[11px] text-astro-muted leading-relaxed">
                      <span className="font-mono text-cyan-glow font-bold mr-1">EXPLANATION:</span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
