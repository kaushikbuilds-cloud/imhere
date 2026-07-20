import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { heartbeatLines } from "../data/heartbeatLines";
import { playTrack, setTrackVolume, stopTrack } from "../utils/audioManager";

gsap.registerPlugin(ScrollTrigger);

export default function Scene4Heartbeat() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const heartRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const lastIndex = useRef(-1);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=320%",
        pin: pinRef.current,
        pinSpacing: true,
        scrub: 0.4,
        onEnter: () => playTrack("heartbeat", { volume: 0.05, fade: 400 }),
        onEnterBack: () => playTrack("heartbeat", { volume: 0.05, fade: 400 }),
        onLeave: () => stopTrack("heartbeat", { fade: 900 }),
        onLeaveBack: () => stopTrack("heartbeat", { fade: 900 }),
        onUpdate: (self) => {
          const p = self.progress;
          setTrackVolume("heartbeat", 0.08 + p * 0.55, 200);

          const idx = Math.min(heartbeatLines.length - 1, Math.floor(p * heartbeatLines.length));
          if (idx !== lastIndex.current) {
            lastIndex.current = idx;
            setActiveIndex(idx);
            gsap.fromTo(
              heartRef.current,
              { scale: 1 },
              { scale: 1.28, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out" }
            );
          }
        },
      });

      return () => st.kill();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="heartbeat" aria-label="I choose you" className="relative w-full">
      <div ref={pinRef} className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden px-6">
        <div ref={heartRef} className="relative" aria-hidden="true">
          <svg viewBox="0 0 32 29" width="120" height="108" className="drop-shadow-[0_0_35px_rgba(232,93,117,0.55)] sm:h-36 sm:w-36">
            <path
              d="M16 28.5S1.5 19.6 1.5 9.9C1.5 4.9 5.4 1 10.2 1c3 0 5.1 1.5 5.8 3.6C16.7 2.5 18.8 1 21.8 1c4.8 0 8.7 3.9 8.7 8.9 0 9.7-14.5 18.6-14.5 18.6Z"
              fill="url(#heartGrad)"
              stroke="#ff8fa3"
              strokeWidth="0.6"
            />
            <defs>
              <linearGradient id="heartGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e85d75" />
                <stop offset="100%" stopColor="#ff8fa3" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-[18%] flex justify-center px-6 sm:bottom-[22%]">
          <AnimatePresence mode="wait">
            {activeIndex >= 0 && (
              <motion.p
                key={activeIndex}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="font-display text-3xl italic text-starlight text-glow-ember sm:text-4xl"
              >
                {heartbeatLines[activeIndex]}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
