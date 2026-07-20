import { useEffect } from "react";
import { sceneStore } from "../utils/sceneStore";

/** Publishes 0..1 page scroll progress into sceneStore for the R3F canvas to read. */
export default function useScrollProgress() {
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrollable = h.scrollHeight - h.clientHeight;
      const p = scrollable > 0 ? h.scrollTop / scrollable : 0;
      sceneStore.set({ scrollProgress: Math.min(Math.max(p, 0), 1) });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
}
