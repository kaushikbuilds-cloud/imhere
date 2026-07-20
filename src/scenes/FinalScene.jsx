import { useMemo, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import TypewriterLines from "../components/ui/TypewriterLines";
import { sceneStore } from "../utils/sceneStore";
import { playTrack, playOneShot } from "../utils/audioManager";

const LINES = ["If tomorrow scares you&hellip;", "Hold my hand.", "We&apos;ll walk into it together."];

const FIREFLY_COUNT = 22;

export default function FinalScene() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { amount: 0.5, once: true });
  const [typingDone, setTypingDone] = useState(false);
  const [celebrated, setCelebrated] = useState(false);

  const fireflies = useMemo(
    () =>
      Array.from({ length: FIREFLY_COUNT }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 4,
        duration: 4 + Math.random() * 5,
      })),
    []
  );

  const handleClick = () => {
    setCelebrated(true);
    sceneStore.set({ celebrate: true, auroraIntensity: 0.95 });
    playOneShot("swell", { volume: 0.55 });
    playTrack("ambient", { volume: 0.3, fade: 3000 });
  };

  return (
    <section
      ref={sectionRef}
      id="finale"
      aria-label="Thank you for letting me love you"
      className="relative flex min-h-[140svh] w-full flex-col items-center justify-center overflow-hidden bg-void px-6 py-32"
    >
      {celebrated && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {fireflies.map((f, i) => (
            <motion.span
              key={i}
              className="absolute h-1 w-1 rounded-full bg-gold shadow-[0_0_10px_3px_rgba(244,213,141,0.8)]"
              style={{ left: `${f.left}%`, top: `${f.top}%` }}
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 1, 0.3, 1, 0],
                x: [0, 20, -15, 10, 0],
                y: [0, -30, -10, -40, -60],
              }}
              transition={{ duration: f.duration, delay: f.delay, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 max-w-xl text-center">
        {!celebrated && (
          <>
            <div className="min-h-[8rem]">
              {inView && (
                <TypewriterLines
                  lines={LINES}
                  pauseMs={1000}
                  onComplete={() => setTypingDone(true)}
                  className="font-display text-2xl leading-relaxed text-starlight/95 sm:text-3xl md:text-4xl [&_p]:mb-4"
                />
              )}
            </div>

            <AnimatePresence>
              {typingDone && (
                <motion.button
                  type="button"
                  onClick={handleClick}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  data-cursor="grow"
                  aria-label="Tap the heart"
                  className="animate-pulse-slow mt-14 inline-flex h-20 w-20 items-center justify-center rounded-full text-4xl text-glow-ember sm:h-24 sm:w-24 sm:text-5xl"
                  style={{
                    background: "radial-gradient(circle, rgba(232,93,117,0.35), transparent 70%)",
                  }}
                >
                  ❤️
                </motion.button>
              )}
            </AnimatePresence>
          </>
        )}

        <AnimatePresence>
          {celebrated && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.6, delay: 0.8, ease: "easeOut" }}
              className="font-display text-3xl italic leading-relaxed text-starlight text-glow sm:text-5xl"
            >
              Thank you for letting me love you.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
