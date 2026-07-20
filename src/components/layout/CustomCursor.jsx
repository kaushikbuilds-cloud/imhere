import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Lightweight custom cursor: a small dot that tracks instantly and a
 * trailing ring that eases behind it. Disabled automatically on touch
 * devices via the `(hover: hover) and (pointer: fine)` CSS gate in
 * index.css — this component just no-ops there too, defensively.
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer) return undefined;

    document.documentElement.classList.add("custom-cursor");

    const dot = dotRef.current;
    const ring = ringRef.current;
    const ringPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const onMove = (e) => {
      gsap.set(dot, { x: e.clientX, y: e.clientY });
      gsap.to(ringPos, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.35,
        ease: "power3.out",
        onUpdate: () => gsap.set(ring, { x: ringPos.x, y: ringPos.y }),
      });
    };

    const growTargets = "a, button, [data-cursor='grow'], input, textarea";
    const onOver = (e) => {
      if (e.target.closest?.(growTargets)) {
        ring.classList.add("scale-[1.8]", "border-ember");
      }
    };
    const onOut = (e) => {
      if (e.target.closest?.(growTargets)) {
        ring.classList.remove("scale-[1.8]", "border-ember");
      }
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      document.documentElement.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[999] hidden md:block" aria-hidden="true">
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-starlight"
      />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-starlight/50 transition-[transform,border-color] duration-200 ease-out"
      />
    </div>
  );
}
