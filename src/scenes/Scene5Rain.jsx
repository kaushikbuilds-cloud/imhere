import { useMemo } from "react";
import { motion } from "framer-motion";
import { playTrack, stopTrack } from "../utils/audioManager";

const STREAKS = 60;
const DROPS = 16;

export default function Scene5Rain() {
  const streaks = useMemo(
    () =>
      Array.from({ length: STREAKS }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        duration: 0.6 + Math.random() * 0.7,
        opacity: 0.08 + Math.random() * 0.22,
        height: 60 + Math.random() * 90,
      })),
    []
  );

  const drops = useMemo(
    () =>
      Array.from({ length: DROPS }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 5 + Math.random() * 6,
        size: 6 + Math.random() * 10,
      })),
    []
  );

  return (
    <motion.section
      id="rain"
      aria-label="Even storms don't make me leave"
      className="relative flex min-h-[110svh] w-full items-center justify-center overflow-hidden px-6 py-32"
      onViewportEnter={() => playTrack("rain", { volume: 0.32, fade: 1500 })}
      onViewportLeave={() => stopTrack("rain", { fade: 1200 })}
      viewport={{ amount: 0.4 }}
    >
      {/* darkened storm backdrop */}
      <div className="absolute inset-0 bg-gradient-to-b from-void via-[#0a0a14] to-void" aria-hidden="true" />

      {/* falling streaks */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {streaks.map((s) => (
          <motion.span
            key={s.id}
            className="absolute top-[-20%] w-px bg-gradient-to-b from-transparent via-aurora/70 to-transparent"
            style={{ left: `${s.left}%`, height: s.height, opacity: s.opacity }}
            animate={{ y: ["0%", "140%"] }}
            transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </div>

      {/* glass drops sliding down, like rain on a window pane */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden backdrop-blur-[1px]" aria-hidden="true">
        {drops.map((d) => (
          <motion.span
            key={d.id}
            className="absolute top-[-8%] rounded-full bg-white/20 shadow-[0_10px_18px_-4px_rgba(255,255,255,0.15)]"
            style={{ left: `${d.left}%`, width: d.size, height: d.size * 1.3 }}
            animate={{ y: ["0vh", "115vh"], x: [0, (Math.random() - 0.5) * 40] }}
            transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: "easeIn" }}
          />
        ))}
      </div>

      <div className="glass relative z-10 max-w-xl rounded-3xl px-8 py-10 text-center sm:px-12 sm:py-14">
        <p className="font-display text-2xl italic leading-relaxed text-starlight text-glow sm:text-3xl">
          Even storms don&apos;t make me leave.
        </p>
        <p className="mt-4 font-display text-2xl italic leading-relaxed text-starlight/85 sm:text-3xl">
          They make me hold your hand tighter.
        </p>
      </div>
    </motion.section>
  );
}
