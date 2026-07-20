/**
 * A soft radial darkening at the screen edges over the whole page (DOM
 * content included, not just the canvas) — pairs with the postprocessing
 * Vignette on the Three.js layer so photos, the letter, and glass panels
 * get the same "shot on camera" edge falloff.
 */
export default function CinematicVignette() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-20"
      style={{
        background:
          "radial-gradient(ellipse at center, transparent 45%, rgba(2,2,4,0.55) 100%)",
      }}
      aria-hidden="true"
    />
  );
}
