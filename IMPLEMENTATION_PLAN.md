# SOHAMVERSE — Implementation Plan

## Technical Architecture
- **Framework:** React 19 + TypeScript + Vite 6 + Tailwind CSS v4
- **3D Engine:** Three.js + `@react-three/fiber` + `@react-three/drei` (3D CRT Television + Camera Fly-Through + 3D Golden Star Energy Core / Portal + Interactive 3D Transformation Ring)
- **Motion & Scroll:** GSAP + `@gsap/react` + GSAP ScrollTrigger + Lenis Smooth Scroll + `motion` (Framer Motion v12)
- **Vector / Particle / Lottie FX:** HTML5 Canvas particle engine (speed lines, sparks, fireflies, clouds, leaves, CRT noise) + programmatic Lottie animations (`lottie-react`) for comic sparkles, portal rings, and impact bursts + custom 12/24 FPS articulated SVG character rig system.
- **Audio:** `howler` backed by custom procedural retro-cartoon synth audio buffers (WAV blobs generated cleanly in-memory for zero missing audio URLs, completely copyright-free, muted by default, synchronized to every action).

## Directory Layout
```
SOHAMVERSE/
├── public/
│   ├── assets/
│   │   ├── scenes/         # WebP painted environments generated in Phase 2
│   │   ├── concept/        # WebP character & concept sheets (Treasure Chest gallery)
│   │   └── textures/       # Paper grain, halftone & CRT subtle overlays
│   └── favicon.svg
├── src/
│   ├── audio/              # Howler sound manager + procedural cartoon audio synth
│   ├── components/
│   │   ├── characters/     # Articulated 12-24 FPS rigs (Soham 14 states, Pixel, Bolt, Mischief, Titan, Crunch & Dash, Guardians, Fin)
│   │   ├── intro/          # 3D CRT TV + Navi Mumbai Flyover + Star Core Throw + Reveal Portal
│   │   ├── sections/       # HeroPoster, OriginBedroom, SuperpowersChamber, MultiverseMap, TrophyRoom, SunsetContact
│   │   ├── ui/             # BroadcastNav, QuickPortfolioModal, CaseStudyModal, MemoryModal, TreasureChestModal, BonusSceneModal, ComicText
│   │   └── fx/             # CanvasFXOverlay, LottieBurst, CollectibleOrb
│   ├── data/               # Verified profile, skills, 5 project episodes, 10 achievements, easter eggs
│   ├── hooks/              # useInactivity, useKonamiAndSecrets, useReducedMotion, useAssetLoader
│   ├── styles/             # Design tokens, cartoon ink utilities, custom keyframes
│   ├── App.tsx
│   └── main.tsx
├── DESIGN_SYSTEM.md
├── STORYBOARD.md
├── ASSET_MANIFEST.md
├── IMPLEMENTATION_PLAN.md
├── PROGRESS.md
├── TEST_REPORT.md
├── README.md
└── vercel.json
```

## Phase Milestones
1. **Phase 1:** Design system, storyboard, manifest, plan, and workspace documentation.
2. **Phase 2:** Generate original painted cartoon backgrounds and character concept art via `image-generator`, compress & verify into WebP assets, and document every asset in `ASSET_MANIFEST.md`.
3. **Phase 3:** Build Vite + React + TS project + `useAssetLoader` + 3D CRT TV & 4-scene Cinematic Opening Sequence.
4. **Phase 4:** Build Broadcast Navigation + Homepage Animated Anime Poster + Origin Bedroom interactive scene.
5. **Phase 5:** Build Transformation Chamber (6 forms), Multiverse Adventure Map (5 episodes + case studies), Adventure HQ Trophy Room (10 achievements), and Sunset Contact Finale + Credits.
6. **Phase 6:** Wire Howler.js original sound effects & ambient tracks, all 11 hidden Easter eggs, Quick Portfolio recruiter mode, and responsive mobile/tablet compositions.
7. **Phase 7:** Live browser verification (desktop, mobile, reduced motion, intro skip/replay, all modals, zero console errors) and performance tuning.
8. **Phase 8:** Production `npm run build` verification, `vercel.json`, and updated `TEST_REPORT.md` & `PROGRESS.md`.
