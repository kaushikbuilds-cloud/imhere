import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { timeline } from "../data/timeline";

gsap.registerPlugin(ScrollTrigger);

export default function Scene3Timeline() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const cardsRef = useRef([]);
  cardsRef.current = [];

  const addCard = (el) => {
    if (el && !cardsRef.current.includes(el)) cardsRef.current.push(el);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 70%",
            scrub: 0.6,
          },
        }
      );

      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60, filter: "blur(8px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );

        const dot = card.querySelector("[data-dot]");
        if (dot) {
          gsap.fromTo(
            dot,
            { scale: 0 },
            {
              scale: 1,
              duration: 0.5,
              ease: "back.out(2.4)",
              scrollTrigger: { trigger: card, start: "top 82%", toggleActions: "play none none reverse" },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="timeline"
      aria-label="Our story so far"
      className="relative w-full px-6 py-32"
    >
      <h2 className="mb-20 text-center font-display text-3xl italic text-starlight/85 sm:text-4xl">
        Our story so far
      </h2>

      <div className="relative mx-auto max-w-xl">
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/10" aria-hidden="true">
          <div
            ref={lineRef}
            className="h-full w-full origin-top bg-gradient-to-b from-aurora-violet via-aurora to-ember"
          />
        </div>

        <ol className="relative flex flex-col gap-24">
          {timeline.map((item, i) => (
            <li key={item.title} ref={addCard} className="relative flex justify-center">
              <span
                data-dot
                className="absolute top-1/2 left-1/2 z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember shadow-[0_0_18px_4px_rgba(232,93,117,0.6)]"
                aria-hidden="true"
              />
              <div
                className={`glass w-[80%] max-w-sm rounded-2xl px-6 py-5 text-center ${
                  i % 2 === 0 ? "mr-auto md:mr-[52%]" : "ml-auto md:ml-[52%]"
                }`}
              >
                <p className="font-display text-xl italic text-starlight sm:text-2xl">{item.title}</p>
                <p className="mt-2 text-sm text-starlight/60 sm:text-base">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
