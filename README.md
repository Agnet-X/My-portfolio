# 🌌 Abdullah Esmael — Solar System Portfolio

A premium, production-ready 3D interactive portfolio built as a realistic solar system where every planet represents a project.

## ✨ Features

- **Realistic 3D Solar System** with custom GLSL shaders
- **Interactive Planets** — each representing a unique project
- **Procedural Sun** with animated plasma, corona & solar flares
- **Stations** for Skills, Education & Certifications
- **Cinematic Space Environment** — nebulae, asteroid belt, shooting stars
- **Mouse Parallax** camera with smooth parallax effects
- **Responsive UI** — modals, HUD, loading screen
- **60 FPS Target** with optimized rendering

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + TypeScript |
| 3D Engine | Three.js + React Three Fiber |
| Helpers | Drei |
| Animation | GSAP + Framer Motion |
| Build | Vite |

## 🚀 Installation

```bash
# Clone or extract the project
cd solar-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📦 Build for Production

```bash
npm run build
npm run preview   # Preview locally
```

Output is in the `dist/` folder.

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Drag & drop the dist/ folder to netlify.com
```

### GitHub Pages
```bash
npm run build
# Push dist/ contents to gh-pages branch
```

## 🗂 Project Structure

```
src/
├── components/
│   ├── solar/          # 3D scene components
│   │   ├── SolarSystem.tsx   # Main scene
│   │   ├── Sun.tsx           # Animated Sun with shaders
│   │   ├── Planet.tsx        # Project planets with PBR
│   │   ├── Station.tsx       # Skills/Edu/Cert stations
│   │   ├── OrbitRing.tsx     # Orbital path rings
│   │   ├── Starfield.tsx     # Stars + shooting stars
│   │   ├── AsteroidBelt.tsx  # Asteroid belt particles
│   │   └── NebulaCloud.tsx   # Deep space nebulae
│   └── ui/             # 2D overlay components
│       ├── UIOverlay.tsx
│       ├── HUD.tsx
│       ├── LoadingScreen.tsx
│       ├── ModalWrapper.tsx
│       ├── ProjectModal.tsx
│       ├── SunModal.tsx
│       ├── SkillsModal.tsx
│       ├── EducationModal.tsx
│       └── CertificationsModal.tsx
├── data/
│   └── portfolioData.ts   # All CV data
├── hooks/
│   └── usePortfolioContext.tsx  # Global state
├── App.tsx
├── main.tsx
└── index.css
```

## 🎮 Controls

| Action | Effect |
|--------|--------|
| Move mouse | Camera parallax |
| Click Sun | Contact info panel |
| Click Planet | Project details |
| Click Station | Skills/Education/Certs |
| Press Escape | Close any panel |

## ✏️ Customization

Edit `src/data/portfolioData.ts` to update:
- Your contact information
- Project descriptions and GitHub links
- Skills, education, certifications
- Planet colors and orbit parameters

## 📄 License

MIT — free to use and customize.
