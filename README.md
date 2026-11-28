# SKYENT
## Explore the Invisible. Discover the Unexpected.
### An Interactive Astronomical Exploration and Intelligent Cosmic Discovery Platform

**Category:** Space Technology | Astronomy | Artificial Intelligence | Data Science | Scientific Visualization  
**Project Type:** Web-Based Astronomical Exploration and Analysis Platform  
**Tagline:** Explore the Invisible. Discover the Unexpected.

<img width="1672" height="941" alt="image" src="https://github.com/user-attachments/assets/3700ab21-18a8-4aa3-8a18-44bf99b106b7" />

---

## 1. System Overview

SKYENT is an interactive, web-based digital observatory engineered to make astronomical exploration accessible, scientifically transparent, and engaging. The platform centers around repeated observations of the sky across **102 near-infrared spectral bands (0.75 – 5.0 μm)**, enabling users to:

- Inspect multi-epoch astronomical fields in World Coordinate System (WCS J2000).
- Compare temporal observations with **Cosmic Blink**, opacity overlays, and mathematical difference imaging ($I_{\Delta} = I_2 - I_1$).
- Execute scientific **AI Discovery pipelines** (preprocessing, 3-sigma background estimation, Gaussian PSF source extraction, astrometric registration, difference imaging, and machine learning candidate classification).
- Maintain multi-epoch ledgers in the **Object Tracker** with orbital projection and light curves.
- Investigate **102 Near-Infrared Spectral Bands** with diagnostic molecular absorption signatures ($H_2O$ ice at 1.5 & 2.0 μm, $CH_4$ methane at 3.3 μm, $CO$ at 4.67 μm, etc.).
- Explore the **Planet X Lab** with ETNO perihelion clustering calculations, heliocentric distance solvers, and rigorous non-discovery disclaimers.
- Query cross-matched records across the **Multi-Mission Data Lab** (Primary Infrared, Space Telescopes, Lightkurve time-series, Exoplanet Archive).
- Conduct **Unified Astronomical Searches** across coordinates and designations.
- Export formal **Discovery Reports** in peer-reviewed PDF and CSV formats.
- Master 10 guided educational modules in **Learn & Explore**.

---

## 2. Core Functional Modules

| Module | Core Capabilities |
|---|---|
| **1. Sky Explorer** | RA/Dec J2000 coordinate inputs, 102 NIR spectral band selector, WCS reticle, interactive zoom/pan canvas, colormaps (Inferno, Viridis, Plasma, Cool-Warm), scientific stretches (Asinh, Log, Sqrt, Linear), FITS header inspector. |
| **2. Cosmic Blink** | Signature feature: alternating multi-epoch blink comparator (variable rate 100ms - 1200ms), side-by-side mode, opacity curtain wipe, difference imaging ($I_2 - I_1$), and temporal baseline timeline. |
| **3. AI Discovery** | Automated 6-stage image analysis pipeline: Preprocessing ➔ Background Sigma-Clipping ➔ Source Extraction ➔ Alignment ➔ Difference Residuals ➔ Machine Learning Candidate Ranking & Classification. |
| **4. Object Tracker** | Candidate monitoring ledger, coordinate delta history, Keplerian trajectory projection, future position recovery prediction, and investigator research logs. |
| **5. Spectral Intelligence** | Complete library of all 102 Near-Infrared Spectral Channels (0.75 - 5.00 μm) with molecular transition overlays ($H_2O$ ice, $CH_4$, $CO_2$, $CO$, PAHs) and interactive Spectral Energy Distribution (SED) modeling. |
| **6. Planet X Lab** | Evidence-based outer solar system investigation: Keplerian proper motion distance solver, Extreme Trans-Neptunian Object (ETNO) argument of perihelion ($\omega \approx 318^\circ$) clustering, and strict scientific non-discovery disclaimer. |
| **7. Multi-Mission Data Lab** | Federated astronomical archives: Primary Infrared Archive (WISE, 2MASS, JWST, Spitzer), Space Telescope Archive (HST, Roman, Chandra), Lightkurve time-series analysis (TRAPPIST-1 transit), and Exoplanet Archive. |
| **8. Unified Search** | Universal celestial name and coordinate resolver with instant deep-linking into all analytical tools. |
| **9. Discovery Reports** | Formal printable PDF dossiers and CSV ledger exports with astrometric uncertainties, PSF consistency scores, and catalog cross-matches. |
| **10. Learn & Explore** | 10 interactive educational curricula with diagrams, astrophysical formulas, and knowledge verification quizzes. |

---

## 3. Technology Stack

- **Frontend Framework:** React 18, TypeScript, Vite
- **Styling & UI:** Tailwind CSS, Lucide Icons, Glassmorphic Observatory Theme, Dark Adaptation Red Light Mode
- **Image Processing & Math:** HTML5 Canvas 2D Matrix Rendering, 3-sigma background clipping, Gaussian Point-Spread Function fitting, WCS tangent projection, mathematical difference imaging
- **Astronomical File Support:** Browser-native big-endian binary FITS header card parser (IAU 2880-byte standard)
- **Reporting:** jsPDF scientific dossier generation, CSV data tables

---

## 4. Getting Started

### Option A: Standard Development Server
```bash
# Install dependencies
npm install

# Start local observatory server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Option B: Standalone Zero-Install Launch
Open `standalone.html` directly in any modern browser (Chrome, Safari, Firefox, Edge).

---

## 5. Scientific Responsibility & Directive

> **SKYENT does not claim that Planet X has been discovered.**  
> Any anomalous candidate identified by the platform is treated as an unverified hypothesis requiring multi-epoch recovery, independent follow-up, and peer-reviewed confirmation by accredited astronomical observatories.

