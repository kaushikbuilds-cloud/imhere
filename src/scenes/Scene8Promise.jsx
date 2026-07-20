import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const PETAL_COUNT = 18;

export default function Scene8Promise() {
  const sectionRef = useRef(null);
  const linesRef = useRef([]);
  linesRef.current = [];
  const addLine = (el) => el && !linesRef.current.includes(el) && linesRef.current.push(el);

  const petals = useMemo(
    () =>
      Array.from({ length: PETAL_COUNT }, () => ({
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 9 + Math.random() * 8,
        size: 8 + Math.random() * 10,
        rotate: Math.random() * 360,
      })),
    []
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(linesRef.current, { opacity: 0, y: 30, filter: "blur(8px)" });
      gsap.to(linesRef.current, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="promise-moon"
      aria-label="No illness, no fear, no difficult day will ever make me stop caring about you"
      className="relative flex min-h-[130svh] w-full flex-col items-center justify-center overflow-hidden px-6 py-32"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {petals.map((p, i) => (
          <motion.span
            key={i}
            className="absolute top-[-5%] rounded-[60%_40%_60%_40%] bg-gradient-to-br from-ember/70 to-aurora-violet/50"
            style={{ left: `${p.left}%`, width: p.size, height: p.size * 0.7 }}
            initial={{ rotate: p.rotate }}
            animate={{ y: ["0vh", "115vh"], rotate: [p.rotate, p.rotate + 200] }}
            transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </div>

      <div
        className="animate-float relative mb-16 h-40 w-40 rounded-full sm:h-56 sm:w-56"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, #fffdf5 0%, #f4d58d 38%, #cbb27a 65%, #7a6a4c 100%)",
          boxShadow:
            "0 0 90px 20px rgba(244,213,141,0.35), 0 0 200px 60px rgba(167,139,250,0.15)",
        }}
        aria-hidden="true"
      >
        <div className="absolute left-[20%] top-[28%] h-4 w-4 rounded-full bg-black/10 blur-[2px]" />
        <div className="absolute left-[55%] top-[55%] h-6 w-6 rounded-full bg-black/10 blur-[2px]" />
        <div className="absolute left-[65%] top-[20%] h-3 w-3 rounded-full bg-black/10 blur-[1px]" />
      </div>

      <div className="relative z-10 text-center">
        <h2 className="font-display text-3xl italic leading-tight text-glow sm:text-5xl">
          <span ref={addLine} className="block">
            No illness.
          </span>
          <span ref={addLine} className="block">
            No fear.
          </span>
          <span ref={addLine} className="block">
            No difficult day&hellip;
          </span>
          <span ref={addLine} className="mt-4 block text-2xl text-starlight/90 sm:text-4xl">
            will ever make me stop caring about you.
          </span>
        </h2>

        <p ref={addLine} className="mt-10 font-display text-xl italic text-starlight/60 sm:text-2xl">
          We&apos;ll face whatever comes&hellip; together.
        </p>
      </div>
    </section>
  );
}
