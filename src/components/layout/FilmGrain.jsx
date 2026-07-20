/**
 * Subtle animated grain + vignette so the whole site reads like it was
 * shot on film rather than rendered flat. Pure CSS/SVG, no canvas cost.
 */
export default function FilmGrain() {
  return (
    <div
      className="animate-flicker pointer-events-none fixed inset-0 z-30 opacity-[0.05] mix-blend-overlay"
      aria-hidden="true"
    >
      <svg width="100%" height="100%">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </div>
  );
}
