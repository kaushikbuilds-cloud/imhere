# Until My Last Breath

A cinematic, scroll-driven interactive love letter. Not a proposal, not a
wedding site — a quiet promise, told through ten scenes of typed intros,
a persistent Three.js universe, GSAP-driven reveals, and one glowing
button at the end.

## Stack

React 19 + Vite · Tailwind CSS v4 · Framer Motion · GSAP + ScrollTrigger ·
Three.js + React Three Fiber + Drei + postprocessing · Lenis smooth
scroll · Typed.js · Howler (audio) · lottie-react

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL. Click **Begin** on the loading screen — that
click is what unlocks ambient audio playback in the browser and starts
the opening typewriter sequence.

## Project structure

```
src/
  components/
    layout/     loading screen, custom cursor, sound toggle, scroll bar
    three/      the persistent universe canvas: stars, aurora, shooting
                stars, floating hearts, camera rig
    ui/         small reusable pieces (typewriter)
  scenes/       one file per story beat (Opening → FinalScene)
  data/         timeline steps, heartbeat lines, the 100 love notes
  hooks/        Lenis wiring, scroll progress, reduced-motion
  utils/        sceneStore (cross-scene state) + audioManager (Howler)
public/
  audio/        drop your own royalty-free tracks here (see README inside)
  images/       optional default couple photo (see README inside)
```

## Adding your own assets

Nothing here is required to run — every audio track and the couple photo
are optional and fail gracefully when missing. To personalize:

- **Photo**: click the glass frame in Scene 2 to upload a photo live in
  the browser (kept only in memory), or drop a file at
  `public/images/us.jpg` and set it as `defaultSrc` in
  `src/scenes/Scene2PhotoFrame.jsx`.
- **Audio**: see `public/audio/README.md` for the exact filenames the
  audio manager looks for (piano, ambient pad, heartbeat, rain, swell).
- **Names / dates**: edit `src/data/timeline.js`, `src/data/loveNotes.js`,
  and the paragraph text directly inside each `src/scenes/*.jsx` file.

## Accessibility & performance notes

- Respects `prefers-reduced-motion`: Lenis smooth scroll, shooting stars,
  the camera rig, and postprocessing bloom are all skipped, and typed
  text renders instantly instead of animating.
- A skip link jumps straight past the opening intro.
- The custom cursor and Three.js particle counts scale down automatically
  under reduced motion / lower-end devices.
- All decorative canvases are `aria-hidden`; every scene has a real
  semantic heading and an `aria-label` on its `<section>`.

## Build

```bash
npm run build
npm run preview
```
