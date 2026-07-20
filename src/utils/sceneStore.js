import { useSyncExternalStore } from "react";

/**
 * Minimal external store shared between the DOM scroll timeline and the
 * persistent R3F canvas. Three.js consumers read `sceneStore.state`
 * directly inside useFrame (no React re-render per scroll tick — that
 * would tank performance). DOM components that need to react to a value
 * changing (e.g. the heartbeat sentence) use the `useSceneStore` hook.
 */

const listeners = new Set();

export const sceneStore = {
  state: {
    scrollProgress: 0, // 0..1 across the whole page
    celebrate: false, // final-scene click fired
    auroraIntensity: 0.35, // 0..1, target the shader lerps toward
    heartActive: false, // scene 4 in view
    heartBeatCount: 0, // increments each beat, drives sentence reveal
  },
  set(partial) {
    sceneStore.state = { ...sceneStore.state, ...partial };
    listeners.forEach((l) => l());
  },
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

export function useSceneStore(selector) {
  return useSyncExternalStore(sceneStore.subscribe, () => selector(sceneStore.state));
}
