/**
 * Fixed widescreen letterbox bars — the classic "this is a film, not a
 * webpage" cue. Thin gold hairline on the inner edge reads like a title
 * card border. Present throughout, not just at the intro/outro, so the
 * whole scroll reads as one continuous film rather than a web page with
 * animations on it.
 */
export default function Letterbox() {
  return (
    <div className="pointer-events-none fixed inset-0 z-40" aria-hidden="true">
      <div className="absolute inset-x-0 top-0 h-[3.2vh] bg-void-deep sm:h-[4.5vh]">
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[3.2vh] bg-void-deep sm:h-[4.5vh]">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
      </div>
    </div>
  );
}
