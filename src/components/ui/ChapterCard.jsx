import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * A brief "act break" card — roman numeral + title, like a chapter card
 * in a film. Fades up on entry, holds, then fades out as the next scene
 * takes over, giving the scroll a sense of movement between chapters
 * instead of one continuous unbroken feed.
 */
export default function ChapterCard({ roman, title, id }) {
  const sectionRef = useRef(null);
  const numeralRef = useRef(null);
  const titleRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play reverse play reverse",
        },
      });

      tl.fromTo(
        numeralRef.current,
        { opacity: 0, letterSpacing: "0.1em" },
        { opacity: 1, letterSpacing: "0.4em", duration: 1, ease: "power2.out" }
      )
        .fromTo(lineRef.current, { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "power2.out" }, "-=0.5")
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" },
          "-=0.5"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-hidden="true"
      className="relative flex h-[55svh] w-full items-center justify-center px-6"
    >
      <div className="flex flex-col items-center text-center">
        <span ref={numeralRef} className="font-sans text-xs uppercase text-starlight/40">
          Chapter {roman}
        </span>
        <span ref={lineRef} className="my-4 h-px w-16 origin-center bg-gold/50" />
        <h2 className="font-display text-3xl italic text-starlight/85 sm:text-4xl">
          <span ref={titleRef}>{title}</span>
        </h2>
      </div>
    </section>
  );
}
