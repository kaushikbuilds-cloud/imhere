import { useEffect, useRef } from "react";
import Typed from "typed.js";

/**
 * Sequential typed lines using Typed.js — joined into one HTML string with
 * `^pauseMs` pause tokens between lines so each sentence stays on screen
 * while the next types in beneath it (backSpace disabled, so nothing gets
 * deleted).
 */
export default function TypewriterLines({
  lines,
  className = "",
  typeSpeed = 42,
  pauseMs = 900,
  startDelay = 300,
  onComplete,
}) {
  const elRef = useRef(null);
  const typedRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      if (elRef.current) {
        elRef.current.innerHTML = lines.map((l) => `<p>${l}</p>`).join("");
      }
      onComplete?.();
      return undefined;
    }

    const joined = lines.map((l) => `<p>${l}</p>`).join(`^${pauseMs}`);

    typedRef.current = new Typed(elRef.current, {
      strings: [joined],
      typeSpeed,
      startDelay,
      backSpeed: 0,
      backSpace: false,
      showCursor: true,
      cursorChar: "|",
      contentType: "html",
      loop: false,
      onComplete: () => onComplete?.(),
    });

    return () => typedRef.current?.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <span ref={elRef} className={className} />;
}
