import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import StarField from "./StarField";
import ShootingStars from "./ShootingStars";
import AuroraPlane from "./AuroraPlane";
import FloatingHearts from "./FloatingHearts";
import CameraRig from "./CameraRig";
import { useSceneStore } from "../../utils/sceneStore";

/**
 * A single fixed, full-viewport Three.js canvas sits behind the entire
 * scrollable DOM story. Every scene's "space" backdrop is really the same
 * persistent universe, just lit/intensified differently — this is what
 * makes the transitions between scenes feel continuous rather than like
 * separate pages.
 */
export default function Universe({ reducedMotion = false }) {
  const celebrate = useSceneStore((s) => s.celebrate);

  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      <Canvas
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        camera={{ fov: 55, near: 0.1, far: 200, position: [0, 0, 20] }}
      >
        <color attach="background" args={["#05050a"]} />
        <fog attach="fog" args={["#05050a", 20, 85]} />
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={0.6} color="#a78bfa" />

        <Suspense fallback={null}>
          <StarField count={reducedMotion ? 1400 : 3600} />
          {!reducedMotion && <ShootingStars />}
          <AuroraPlane />
          <FloatingHearts active={celebrate} count={reducedMotion ? 20 : 46} />
          {!reducedMotion && <CameraRig />}
        </Suspense>

        {!reducedMotion && (
          <EffectComposer multisampling={0}>
            <Bloom intensity={0.55} luminanceThreshold={0.15} luminanceSmoothing={0.4} mipmapBlur />
            <Vignette eskil={false} offset={0.15} darkness={0.9} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
