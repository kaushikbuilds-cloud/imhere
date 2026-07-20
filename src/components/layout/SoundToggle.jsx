import { setMasterMuted } from "../../utils/audioManager";

export default function SoundToggle({ muted, setMuted }) {
  const toggle = () => {
    const next = !muted;
    setMuted(next);
    setMasterMuted(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      data-cursor="grow"
      aria-pressed={!muted}
      aria-label={muted ? "Unmute ambient sound" : "Mute ambient sound"}
      className="glass fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full text-starlight/80 transition-colors hover:text-ember md:bottom-8 md:right-8"
    >
      {muted ? (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          <line x1="16" y1="9" x2="21" y2="15" />
          <line x1="21" y1="9" x2="16" y2="15" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18 6a9 9 0 0 1 0 12" />
        </svg>
      )}
    </button>
  );
}
