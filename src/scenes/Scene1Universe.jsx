import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { sceneStore } from "../utils/sceneStore";

gsap.registerPlugin(ScrollTrigger);

export default function Scene1Universe() {
  const sectionRef = useRef(null);
  const linesRef = useRef([]);
  linesRef.current = [];

  const addLine = (el) => {
    if (el && !linesRef.current.includes(el)) linesRef.current.push(el);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(linesRef.current, { opacity: 0, y: 40, filter: "blur(10px)" });

      gsap.to(linesRef.current, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.18,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "top 20%",
          toggleActions: "play none none reverse",
        },
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 60%",
        end: "bottom 40%",
        onEnter: () => sceneStore.set({ auroraIntensity: 0.55 }),
        onLeave: () => sceneStore.set({ auroraIntensity: 0.3 }),
        onEnterBack: () => sceneStore.set({ auroraIntensity: 0.55 }),
        onLeaveBack: () => sceneStore.set({ auroraIntensity: 0.3 }),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="promise"
      aria-label="Some people promise forever"
      className="relative flex min-h-[130svh] w-full items-center justify-center px-6 py-32"
    >
      <div className="max-w-3xl text-center">
        <p ref={addLine} className="font-display text-2xl italic text-starlight/70 sm:text-3xl">
          Some people promise forever.
        </p>
        <h2 className="mt-6 font-display text-4xl leading-tight text-glow sm:text-5xl md:text-6xl">
          <span ref={addLine} className="block">
            I promise today.
          </span>
          <span ref={addLine} className="block">
            Tomorrow.
          </span>
          <span ref={addLine} className="block">
            And every day I get.
          </span>
        </h2>
      </div>
    </section>
  );
}
