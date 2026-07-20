import { useRef, useState } from "react";
import { motion } from "framer-motion";

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  top: Math.random() * 100,
  size: Math.random() * 3 + 1.5,
  delay: Math.random() * 4,
  duration: 5 + Math.random() * 5,
}));

export default function Scene2PhotoFrame({ defaultSrc = null }) {
  const [photo, setPhoto] = useState(defaultSrc);
  const inputRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPhoto(url);
  };

  return (
    <section
      id="photo"
      aria-label="You became my safest place"
      className="relative flex min-h-[120svh] w-full flex-col items-center justify-center gap-10 px-6 py-32"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-aurora/70"
            style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size }}
            animate={{ y: [0, -22, 0], opacity: [0.15, 0.8, 0.15] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, filter: "blur(14px)" }}
        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="group relative w-[min(84vw,26rem)]"
      >
        <div
          className="glass relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] p-3 transition-shadow duration-500 group-hover:shadow-[0_0_70px_-10px_rgba(167,139,250,0.55)]"
          data-cursor="grow"
        >
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-aurora-violet/15 via-void to-ember/10 text-left"
            aria-label={photo ? "Change our photo" : "Upload our photo"}
          >
            {photo ? (
              <img src={photo} alt="A photo of us" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            ) : (
              <div className="flex flex-col items-center gap-3 px-6 text-center text-starlight/60">
                <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <circle cx="9" cy="10" r="2" />
                  <path d="m21 17-5.5-5.5L11 16" />
                </svg>
                <span className="font-display text-lg italic">Click to add our photo</span>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="sr-only"
            aria-label="Choose a photo of us"
          />
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="font-display text-2xl italic text-starlight/90 text-glow sm:text-3xl"
      >
        You became my safest place.
      </motion.p>
    </section>
  );
}
