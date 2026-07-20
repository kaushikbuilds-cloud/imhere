import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { sceneStore } from "../../utils/sceneStore";

/**
 * Ties the camera's dolly + drift to page scroll progress, plus a subtle
 * mouse-parallax layer, so the "camera slowly moves through the universe"
 * feeling reads across the entire scroll — not just inside one scene.
 */
export default function CameraRig() {
  const { camera, pointer } = useThree();
  const targetPos = useRef({ x: 0, y: 0, z: 20 });

  useFrame((state, delta) => {
    const p = sceneStore.state.scrollProgress; // 0..1

    // Gentle forward dolly + drift across the whole journey.
    const baseZ = 20 - p * 34;
    const driftX = Math.sin(p * Math.PI * 2.4) * 3.2;
    const driftY = Math.cos(p * Math.PI * 1.6) * 1.6;

    targetPos.current.x = driftX + pointer.x * 0.6;
    targetPos.current.y = driftY + pointer.y * 0.35;
    targetPos.current.z = baseZ;

    const ease = 1 - Math.pow(0.001, delta);
    camera.position.x += (targetPos.current.x - camera.position.x) * ease;
    camera.position.y += (targetPos.current.y - camera.position.y) * ease;
    camera.position.z += (targetPos.current.z - camera.position.z) * ease;

    camera.lookAt(pointer.x * 1.2, pointer.y * 0.6, targetPos.current.z - 20);
  });

  return null;
}
