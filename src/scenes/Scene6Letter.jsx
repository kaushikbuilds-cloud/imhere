import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PARAGRAPHS = [
  "If one day life becomes difficult, I don't want you fighting it alone.",
  "I don't know what tomorrow holds.",
  "But I know I don't want you carrying your fears by yourself.",
  "If you need someone beside you, I'll be there.",
  "Not because life is perfect.",
  "But because you're worth staying for.",
];

export default function Scene6Letter() {
  const sectionRef = useRef(null);
  const paperRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 55%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        paperRef.current,
        { rotateX: -110, scaleY: 0.12, opacity: 0, transformOrigin: "top center" },
        { rotateX: 0, scaleY: 1, opacity: 1, duration: 1.5, ease: "power3.out" }
      ).fromTo(
        textRef.current.children,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.22, ease: "power2.out" },
        "-=0.5"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="letter"
      aria-label="A letter"
      className="relative flex min-h-[130svh] w-full items-center justify-center px-6 py-32"
      style={{ perspective: "1400px" }}
    >
      <div
        ref={paperRef}
        className="relative w-[min(92vw,34rem)] rounded-sm bg-[#f6efe0] px-8 py-12 text-[#2b2418] shadow-[0_40px_90px_-20px_rgba(0,0,0,0.6)] sm:px-14 sm:py-16"
      >
        <div
          className="pointer-events-none absolute inset-0 rounded-sm opacity-40"
          style={{
            backgroundImage:
              "repeating-linear-gradient(rgba(0,0,0,0.05) 0 1px, transparent 1px 34px)",
          }}
          aria-hidden="true"
        />
        <div ref={textRef} className="relative font-hand text-2xl leading-relaxed sm:text-3xl">
          {PARAGRAPHS.map((line, i) => (
            <p key={i} className={i > 0 ? "mt-4" : ""}>
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
