import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LINES = [
  "Nee irundha idam thaan, en veedu.",
  "Un puncha mudhal, en vaazhkai maarudhu.",
  "Kashtam vandhaalum, kanneer vandhaalum,",
  "Un kaiyai pidichu naan nikkiren, mudivu varaikkum.",
  "Kadhal endra vaarthaiyai vida,",
  "Nee thaan enakku nirandhara idam.",
  "Moochu nirkkum varaikkum,",
  "Un pakkam thaan iruppen.",
];

const TRANSLATION = [
  "Wherever you are, that is my home.",
  "Since your smile, my life has changed.",
  "Even if hardship comes, even if tears come,",
  "I'll hold your hand and stand — until the very end.",
  "More than the word ‘love,’",
  "you are my permanent place.",
  "Until my last breath,",
  "I'll be by your side.",
];

export default function Scene9ThanglishPoetry() {
  const sectionRef = useRef(null);
  const linesRef = useRef([]);
  linesRef.current = [];
  const [showTranslation, setShowTranslation] = useState(false);

  const addLine = (el) => el && !linesRef.current.includes(el) && linesRef.current.push(el);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(linesRef.current, { opacity: 0, y: 26, filter: "blur(6px)" });
      gsap.to(linesRef.current, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.9,
        stagger: 0.22,
        ease: "power2.out",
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
      id="thanglish-poetry"
      aria-label="A promise, in Tamil"
      className="relative flex min-h-[130svh] w-full items-center justify-center px-6 py-32"
    >
      <div className="glass relative z-10 max-w-2xl rounded-3xl px-8 py-12 text-center sm:px-14 sm:py-16">
        <p className="mb-8 font-sans text-xs uppercase tracking-[0.35em] text-starlight/40">
          en vaarthaigal &mdash; my words
        </p>

        <div className="space-y-3">
          {LINES.map((line, i) => (
            <p
              key={i}
              ref={addLine}
              className="font-hand text-2xl leading-relaxed text-starlight text-glow sm:text-3xl"
            >
              {line}
            </p>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowTranslation((v) => !v)}
          data-cursor="grow"
          aria-expanded={showTranslation}
          className="mt-10 rounded-full border border-white/25 px-6 py-2 text-xs tracking-[0.25em] uppercase text-starlight/70 transition-colors hover:border-ember hover:text-ember"
        >
          {showTranslation ? "Hide translation" : "Show translation"}
        </button>

        {showTranslation && (
          <div className="mt-6 space-y-1.5 border-t border-white/10 pt-6">
            {TRANSLATION.map((line, i) => (
              <p key={i} className="font-display text-base italic text-starlight/60 sm:text-lg">
                {line}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
