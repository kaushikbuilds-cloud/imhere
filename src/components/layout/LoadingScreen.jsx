import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useProgress } from "@react-three/drei";

const MIN_DURATION_MS = 2600;

/**
 * Loading screen with a real progress readout (three.js asset loader via
 * drei's useProgress) blended with a minimum cinematic duration, followed
 * by a "Begin" gate. The gate exists for two reasons: it lets the story
 * open on an intentional gesture, and — critically — a user click is what
 * unlocks autoplay for the ambient audio in most browsers.
 */
export default function LoadingScreen({ onBegin }) {
  // Real drei/three progress only moves when actual textures/models load —
  // this scene is all procedural shaders and geometry, so nothing is ever
  // queued on the loading manager and `progress` would sit at 0 forever.
  // Blend it in for cosmetic realism, but the minimum-duration timer is
  // what actually gates readiness.
  const { progress } = useProgress();
  const [elapsedReady, setElapsedReady] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const ready = elapsedReady;

  useEffect(() => {
    const t = setTimeout(() => setElapsedReady(true), MIN_DURATION_MS);
    return () => clearTimeout(t);
  }, []);

  const displayProgress = Math.round(
    elapsedReady ? 100 : Math.min(Math.max(progress, 0), 92)
  );

  const handleBegin = () => {
    setDismissed(true);
    onBegin?.();
  };

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          key="loading-screen"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-void text-starlight"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        >
          <div className="relative flex flex-col items-center gap-8 px-6 text-center">
            <motion.div
              className="h-3 w-3 rounded-full bg-ember"
              animate={{ scale: [1, 1.6, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            />

            <AnimatePresence mode="wait">
              {!ready ? (
                <motion.div
                  key="progress"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="flex flex-col items-center gap-4"
                >
                  <p className="font-display text-lg tracking-[0.3em] text-starlight/60 uppercase">
                    Until My Last Breath
                  </p>
                  <div className="h-px w-40 overflow-hidden bg-white/10">
                    <motion.div
                      className="h-full bg-gradient-to-r from-aurora-violet via-aurora to-ember"
                      style={{ width: `${displayProgress}%` }}
                    />
                  </div>
                  <span className="font-sans text-xs tracking-[0.2em] text-starlight/40">
                    {displayProgress}%
                  </span>
                </motion.div>
              ) : (
                <motion.button
                  key="begin"
                  type="button"
                  onClick={handleBegin}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="group flex flex-col items-center gap-5"
                  data-cursor="grow"
                  aria-label="Begin the story"
                >
                  <span className="font-display text-2xl italic text-starlight/90">
                    for you
                  </span>
                  <span className="rounded-full border border-white/25 px-8 py-3 font-sans text-xs tracking-[0.35em] uppercase text-starlight/80 transition-all duration-300 group-hover:border-ember group-hover:text-glow-ember">
                    Begin
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
