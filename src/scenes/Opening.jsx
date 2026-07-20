import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import TypewriterLines from "../components/ui/TypewriterLines";
import { playTrack } from "../utils/audioManager";

const LINES = [
  "I don't know what tomorrow will look like&hellip;",
  "But I know where I will be.",
  "Right beside you.",
];

export default function Opening({ started }) {
  const [typingDone, setTypingDone] = useState(false);
  const [starsVisible, setStarsVisible] = useState(false);

  useEffect(() => {
    if (!started) return;
    playTrack("piano", { volume: 0.35, fade: 2500 });
    const t = setTimeout(() => setStarsVisible(true), 900);
    return () => clearTimeout(t);
  }, [started]);

  return (
    <section
      id="opening"
      aria-label="Opening"
      className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 bg-void"
        initial={{ opacity: 1 }}
        animate={
          started
            ? typingDone
              ? { opacity: 0 }
              : { opacity: starsVisible ? 0.94 : 1 }
            : { opacity: 1 }
        }
        transition={{ duration: typingDone ? 2.4 : 1.6, ease: "easeInOut" }}
      />

      {/* white flash marking "fade to white, transition into space" */}
      <motion.div
        className="pointer-events-none absolute inset-0 bg-white"
        initial={{ opacity: 0 }}
        animate={typingDone ? { opacity: [0, 0.9, 0] } : { opacity: 0 }}
        transition={{ duration: 1.8, times: [0, 0.35, 1], ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-2xl px-6 text-center">
        {started && (
          <TypewriterLines
            lines={LINES}
            onComplete={() => setTypingDone(true)}
            className="font-display text-2xl leading-relaxed text-starlight/95 sm:text-3xl md:text-4xl [&_p]:mb-4"
          />
        )}
      </div>

      <span className="sr-only">
        I don&apos;t know what tomorrow will look like. But I know where I will be. Right beside you.
      </span>
    </section>
  );
}
