# 🚀 Techfest 3D — Asia's Largest Science & Technology Festival

<div align="center">

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-0.185-black?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![React Three Fiber](https://img.shields.io/badge/R3F-9.7-black?style=for-the-badge&logo=three.js&logoColor=white)](https://docs.pmnd.rs/react-three-fiber)
[![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

**An immersive, futuristic, WebGL-powered 3D web experience built for Techfest, IIT Bombay.**  
*Embark on a hyper-spatial flight journey through interactive holographic sectors, quantum cores, keynote arenas, and orbital telemetry.*

[Explore Demo](#-getting-started) • [Key Features](#-key-features) • [Flight Sectors](#-orbital-sectors) • [Architecture](#-project-architecture) • [Tech Stack](#-technology-stack)

</div>

---

## 🌌 Overview

**Techfest 3D** is a next-generation web application combining cutting-edge WebGL rendering with smooth cinematic camera choreography, zero-asset procedural Web Audio synthesis, and cybernetic HUD overlays. As the user navigates down the page, a unified 3D camera glides across a 3D spline trajectory in deep space, visiting distinct festival zones and interactive waypoints.

---

## ✨ Key Features

### 🎮 3D WebGL & Spline Camera Flight
- **Continuous 3D Camera Rig**: Smooth interpolation along custom bezier 3D flight paths driven by unified scroll progress.
- **Dynamic Warp Factor**: Calculates scroll velocity in real-time, inducing warp distortion, FOV dilation, and starfield particle acceleration.
- **Interactive 3D Waypoints**: Raycastable 3D meshes with hover elevation, glowing halo rings, and interactive click events.

### 🎵 Procedural Sci-Fi Web Audio Synthesizer
- **Zero Audio Assets**: 100% synthesized sound design powered directly by the Web Audio API.
- **Cosmic Reactor Sub-Bass Drone**: Multi-oscillator background ambience with real-time lowpass filter sweeps.
- **Audio Feedback**: Procedural UI hover chirps, warp swooshes, quantum core chimes, and airlock release effects.
- **Real-Time FFT Visualizer**: Live 5-band frequency spectrum visualizer rendered in the top HUD.

### ⚡ Adaptive Performance & Hardware Tiering
- **Device Detection**: Automatic profiling of GPU capabilities, pixel ratios, and viewport performance.
- **Dynamic Tiers**: Switch between `Low`, `High`, and `Ultra` graphic profiles on the fly.
- **Post-Processing Stack**: Configurable Bloom (selective luminance threshold), Vignette, and Chromatic Aberration with WebGL fallback safety.

### 🛡️ Cybernetic UI & HUD Telemetry
- **Top HUD**: Real-time sector indicator, audio toggle with equalizer, graphic tier selector, and direct warp navigation.
- **Flight Path Lateral Telemetry**: Track altitude, current velocity, sector coordinates, and progress markers.
- **Custom Cyber Cursor**: Context-sensitive dual-ring reticle with magnetic hover effects and active state expansion.
- **Interactive Modals**: Holographic dossier popups for competitions, events, and keynote speakers.
- **Easter Egg Sandbox**: Interactive 3D Quantum Core customization lab with real-time speed, wireframe, and color controls.

---

## 🛸 Orbital Sectors

The application is structured into six thematic sectors along the deep-space flight path:

| Sector | Identifier | Description | 3D Features |
| :--- | :--- | :--- | :--- |
| **00** | `GENESIS` | **Techfest Quantum Core** | Rotating multi-ring icosahedron core, pulsating energy rings, and interactive sandbox entry point. |
| **01** | `EPICENTER` | **About Techfest IIT Bombay** | Holographic rotating platform, beacon pylons, and key festival metrics (175K+ Footfall, 2500+ Colleges). |
| **02** | `CONSTELLATION` | **Events & Arenas** | Orbital constellation of interactive nodes spanning Robowars, Aeromodelling, Hackathons, and AI Challenges. |
| **03** | `TITANS` | **Hall of Luminaries** | Keynote speaker pedestals with holographic portrait cylinders, floating badges, and detailed dossiers. |
| **04** | `HYPER MATRIX` | **Sponsors & Alliances** | Suspended futuristic brand matrices, energy conduits, and tier-categorized partner spotlights. |
| **05** | `COMMAND DECK` | **Airlock & Docking Bay** | Cyberpunk transmission terminal, interactive docking contact form, and celebratory launch sequence. |

---

## 🛠️ Technology Stack

### Core Technologies
- **[React 19](https://react.dev/)** — Declarative component architecture and state management.
- **[Three.js](https://threejs.org/)** — Industry-standard WebGL 3D graphics rendering engine.
- **[@react-three/fiber](https://docs.pmnd.rs/react-three-fiber)** — React reconciler for Three.js.
- **[@react-three/drei](https://github.com/pmndrs/drei)** — Ready-to-use Three.js helpers and shader abstractions.
- **[@react-three/postprocessing](https://github.com/pmndrs/react-three-postprocessing)** — High-performance post-processing effects.

### Animation & Motion
- **[Lenis](https://lenis.darkroom.engineering/)** — Smooth inertial scrolling.
- **[Framer Motion](https://www.framer.com/motion/)** — Complex HUD transitions and reactive layout animations.
- **[GSAP](https://greensock.com/gsap/)** — High-precision timeline and camera interpolation.
- **[Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)** — Dynamic particle launch celebrations.

### Styling & Tools
- **[Tailwind CSS v4](https://tailwindcss.com/)** — Modern utility-first CSS engine with custom futuristic design tokens.
- **[Lucide React](https://lucide.dev/)** — Crisp sci-fi vector iconography.
- **[Vite 8](https://vitejs.dev/)** — Ultra-fast frontend build tooling and HMR.
- **[Oxlint](https://oxc.rs/)** — High-performance JavaScript/JSX linter.

---

## 📂 Project Architecture

```
3d/
├── public/                     # Static assets and icons
├── src/
│   ├── assets/                 # Brand assets and imagery
│   ├── components/
│   │   ├── 3d/                 # Three.js 3D scene elements & shaders
│   │   │   ├── AboutHoloStation.jsx       # Sector 01 holographic station
│   │   │   ├── CameraRig.jsx              # Spline camera path choreography
│   │   │   ├── DockingBay.jsx             # Sector 05 airlock dock
│   │   │   ├── EventsConstellation.jsx    # Sector 02 interactive event nodes
│   │   │   ├── HeroQuantumCore.jsx        # Sector 00 interactive quantum core
│   │   │   ├── SceneContainer.jsx         # Canvas wrapper & postprocessing
│   │   │   ├── SpeakersHall.jsx           # Sector 03 keynote speaker podiums
│   │   │   ├── SponsorsGrid.jsx           # Sector 04 alliance matrix
│   │   │   └── Starfield.jsx              # Cosmic particle field & warp shader
│   │   ├── sections/           # 2D overlay HUD sections (pinned to scroll)
│   │   │   ├── AboutOverlay.jsx
│   │   │   ├── ContactDockingOverlay.jsx
│   │   │   ├── EventsOverlay.jsx
│   │   │   ├── HeroOverlay.jsx
│   │   │   ├── SpeakersOverlay.jsx
│   │   │   └── SponsorsOverlay.jsx
│   │   └── ui/                 # Interactive UI components & HUDs
│   │       ├── CyberCursor.jsx            # Reticle cursor with magnetic states
│   │       ├── EventModal.jsx             # Holographic event dossier
│   │       ├── FlightTelemetry.jsx        # Lateral flight tracker
│   │       ├── Preloader.jsx              # Diagnostics initialization screen
│   │       ├── QuantumCoreSandbox.jsx     # Easter egg 3D lab modal
│   │       ├── SpeakerModal.jsx           # Keynote speaker biography modal
│   │       └── TopHUD.jsx                 # Top telemetry & navigation bar
│   ├── data/                   # Structured data (events, speakers, sponsors)
│   ├── hooks/                  # Custom React hooks
│   │   ├── useAudioSynth.js               # Procedural Web Audio synthesizer
│   │   ├── useDeviceTier.js               # Hardware tiering & performance profiler
│   │   └── useScrollProgress.js           # Lenis scroll to 3D spline synchronizer
│   ├── styles/                 # Global styling & Tailwind configurations
│   ├── App.jsx                 # Master application controller
│   └── main.jsx                # Application root entry point
├── package.json
└── vite.config.js
```

---

## 🚦 Getting Started

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **npm** or **pnpm** / **yarn**

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Rebaka8/3dweb.git
   cd 3dweb
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## ⚙️ Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts Vite local development server with Hot Module Replacement (HMR). |
| `npm run build` | Builds minified, production-ready bundle in the `dist/` directory. |
| `npm run preview` | Locally previews the production build. |
| `npm run lint` | Runs Oxlint to check for code quality and syntax standards. |

---

## ⚡ Performance Best Practices

- **Dynamic Draw Calls**: Materials and geometries share buffers where possible to minimize draw call overhead.
- **Context Loss Protection**: Includes custom `CanvasErrorBoundary` and WebGL context checking to prevent unhandled shader crashes.
- **Zero Asset Audio**: Avoids heavy MP3/WAV network payloads by generating all soundscapes procedurally in memory via Web Audio oscillator graphs.
- **Progressive Downsampling**: Dynamically scales pixel density (`dpr`) based on selected hardware tier (`0.75x` on Low, `1.0x` on High, `1.5x` on Ultra).

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<div align="center">
Made with ⚡ for <strong>Techfest, IIT Bombay</strong>
</div>
