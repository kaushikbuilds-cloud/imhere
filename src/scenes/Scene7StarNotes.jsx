import { Suspense, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Instances, Instance, OrbitControls } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import { loveNotes } from "../data/loveNotes";

function NoteStar({ position, onSelect, isActive }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Instance
      position={position}
      color={isActive ? "#f4d58d" : hovered ? "#ff8fa3" : "#f5f0ff"}
      scale={hovered || isActive ? 1.9 : 1}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    />
  );
}

function NoteStars({ onSelect, activeIndex }) {
  const positions = useMemo(
    () =>
      loveNotes.map(() => {
        const r = 6.5 + Math.random() * 2.2;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        return [
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi),
        ];
      }),
    []
  );

  return (
    <Instances limit={loveNotes.length}>
      <sphereGeometry args={[0.09, 12, 12]} />
      <meshStandardMaterial emissive="#f5f0ff" emissiveIntensity={1.4} toneMapped={false} />
      {positions.map((pos, i) => (
        <NoteStar key={i} position={pos} isActive={activeIndex === i} onSelect={() => onSelect(i)} />
      ))}
    </Instances>
  );
}

export default function Scene7StarNotes() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section
      id="notes"
      aria-label="A hundred little love notes"
      className="relative w-full px-6 py-32"
    >
      <div className="relative z-10 mb-4 text-center">
        <h2 className="font-display text-3xl italic text-starlight/85 sm:text-4xl">
          Every star is a memory.
        </h2>
        <p className="mt-2 text-sm text-starlight/50 sm:text-base">
          Click one to read it.
        </p>
      </div>

      <div className="relative h-[70svh] w-full">
        <Canvas camera={{ position: [0, 0, 12], fov: 50 }} dpr={[1, 1.6]}>
          <ambientLight intensity={0.6} />
          <pointLight position={[5, 5, 5]} intensity={0.8} color="#a78bfa" />
          <Suspense fallback={null}>
            <NoteStars onSelect={setActiveIndex} activeIndex={activeIndex} />
          </Suspense>
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            rotateSpeed={0.35}
          />
        </Canvas>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-void/70 px-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              className="glass max-w-md rounded-2xl px-8 py-10 text-center"
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="A love note"
            >
              <p className="font-display text-xl italic leading-relaxed text-starlight sm:text-2xl">
                {loveNotes[activeIndex]}
              </p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="mt-8 rounded-full border border-white/25 px-6 py-2 text-xs tracking-[0.25em] uppercase text-starlight/70 transition-colors hover:border-ember hover:text-ember"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
