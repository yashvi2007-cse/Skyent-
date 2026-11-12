import React, { useState } from 'react';
import { 
  BookOpen, 
  HelpCircle, 
  Lightbulb, 
  CheckCircle2, 
  Layers, 
  Compass, 
  FileCode, 
  Eye, 
  Activity, 
  Orbit, 
  ShieldCheck,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export const LearnExplore: React.FC = () => {
  const [selectedTopicId, setSelectedTopicId] = useState<string>('infrared');
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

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
      summary: 'From near-Earth asteroids to outer Kuiper Belt dwarf planets.',
      content: `Solar system objects move against the background stars due to two components:
1. Orbital Motion: Governed by Kepler's Third Law (P² = a³). Closer objects orbit faster; distant objects orbit extremely slowly (e.g. at 500 AU, orbital period is ~11,000 years).
2. Parallactic Reflex: As Earth moves around the Sun at 30 km/s, nearby objects appear to shift retrogradely by angle π ≈ 1 / d(AU). Measuring the reflex shift allows direct distance calculation.`
    },
    {
      id: 'planet-x',
      title: '9. The Science of the Planet X Hypothesis',
      icon: Orbit,
      summary: 'Gravitational clustering among Extreme Trans-Neptunian Objects (ETNOs).',
      content: `The modern Planet X hypothesis (Batygin & Brown, 2016) is based on orbital anomalies among Extreme Trans-Neptunian Objects (ETNOs) with semi-major axes > 150 AU and perihelia > 30 AU (such as Sedna and 2012 VP113).

Their arguments of perihelion (ω ≈ 318°) and physical orbital planes are clustered together with a statistical probability of random chance < 0.2%. A hypothetical 5–10 Earth mass perturber in an eccentric, inclined orbit (~400–800 AU) can self-consistently explain this gravitational confinement.`
    },
    {
      id: 'verification',
      title: '10. Scientific Verification & Anti-Artifact Protocols',
      icon: ShieldCheck,
      summary: 'Avoiding false positives: cosmic rays, detector ghosting, and peer review.',
      content: `In astronomy, extraordinary claims require rigorous multi-facility verification.
Common False Positives:
• Cosmic Ray Hits: Direct charge deposition on CCDs; rejected because their sharpness exceeds the telescope optical PSF (FWHM < 1.0 px).
• Electronic Bleeding & Diffraction Spikes: Charge leakage from bright saturated stars.
• Optical Ghosts & Reflections: Internal reflections within telescope corrector lenses.

Scientific Directive: SKYENT flags candidates for follow-up but never claims independent discoveries. True discoveries require multi-epoch astrometry, independent confirmation, and submission to the Minor Planet Center or peer-reviewed literature.`
    }
  ];

  const quizQuestions = [
    {
      q: 'Why does near-infrared light penetrate interstellar dust clouds better than optical light?',
      options: [
        'Infrared light has longer wavelengths, resulting in significantly lower Rayleigh scattering.',
        'Infrared light travels faster than visible light through nebulae.',
        'Dust grains absorb all infrared light and convert it into radio waves.',
        'Optical light is blocked by dark matter while infrared passes through.'
      ],
      correct: 0
    },
    {
      q: 'What is the characteristic absorption feature used to identify water-ice crusts on Trans-Neptunian objects?',
      options: [
        'Deep absorption dips around 1.5 μm and 2.0 μm.',
        'Strong emission peaks in the ultraviolet at 0.12 μm.',
        'Iron-hydride bands at 0.99 μm.',
        'Carbon dioxide peaks at 15.0 μm only.'
      ],
      correct: 0
    },
    {
      q: 'What primary orbital clustering anomaly among Extreme TNOs motivates the Planet X hypothesis?',
      options: [
        'Alignment of the arguments of perihelion (ω) and physical orbital planes.',
        'All Kuiper belt objects moving at identical speeds.',
        'Direct collision trajectories with Pluto.',
        'Complete absence of comets in the inner solar system.'
      ],
      correct: 0
    }
  ];

  const handleSelectQuiz = (qIdx: number, optIdx: number) => {
    setQuizAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    quizQuestions.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correct) score++;
    });
    setQuizScore(score);
  };

  const currentTopic = topics.find(t => t.id === selectedTopicId) || topics[0];

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 p-4 rounded-2xl border border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <span>Learn & Explore — Astronomical Academy</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                10 GUIDED MODULES
              </span>
            </h2>
            <p className="text-xs text-slate-400">
              Fundamental principles of infrared observational astronomy, difference imaging, and candidate verification.
            </p>
          </div>
        </div>
      </div>

      {/* Grid: Topics Sidebar & Reading Pane */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column: Topics Navigation (4 cols) */}
        <div className="lg:col-span-4 bg-slate-900/90 rounded-2xl border border-slate-800 p-4 space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Curriculum Modules
          </h3>
          <div className="space-y-1.5 max-h-[580px] overflow-y-auto pr-1">
            {topics.map((t) => {
              const Icon = t.icon;
              const isSelected = t.id === selectedTopicId;
              return (
                <div
                  key={t.id}
                  onClick={() => setSelectedTopicId(t.id)}
                  className={`p-2.5 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-md'
                      : 'bg-slate-800/50 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold text-xs">
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-cyan-400' : 'text-slate-400'}`} />
                    <span>{t.title}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 line-clamp-1 mt-0.5 ml-6">
                    {t.summary}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Topic Deep Dive (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 space-y-4">
            <div className="pb-3 border-b border-slate-800">
              <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">ASTRONOMICAL SCIENCE GUIDE</span>
              <h2 className="text-xl font-bold text-white mt-1">{currentTopic.title}</h2>
              <p className="text-xs text-slate-400 mt-1">{currentTopic.summary}</p>
            </div>

            <div className="prose prose-invert max-w-none text-xs leading-relaxed text-slate-300 whitespace-pre-line space-y-3">
              {currentTopic.content}
            </div>
          </div>

          {/* Interactive Knowledge Check Quiz */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-cyan-400" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Interactive Knowledge Verification Quiz
                </h3>
              </div>
              {quizScore !== null && (
                <span className="text-xs font-mono font-bold text-emerald-400">
                  Score: {quizScore} / {quizQuestions.length} Correct
                </span>
              )}
            </div>

            <div className="space-y-4">
              {quizQuestions.map((q, qIdx) => (
                <div key={qIdx} className="space-y-2 text-xs">
                  <span className="font-semibold text-slate-200 block">
                    Q{qIdx + 1}: {q.q}
                  </span>
                  <div className="space-y-1.5">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = quizAnswers[qIdx] === optIdx;
                      return (
                        <div
                          key={optIdx}
                          onClick={() => handleSelectQuiz(qIdx, optIdx)}
                          className={`p-2 rounded-lg border cursor-pointer transition-all flex items-center gap-2 ${
                            isSelected
                              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                              : 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                            isSelected ? 'border-cyan-400 bg-cyan-400' : 'border-slate-500'
                          }`}>
                            {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />}
                          </div>
                          <span>{opt}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}

              <button
                onClick={calculateScore}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all"
              >
                Submit and Check Answers
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

