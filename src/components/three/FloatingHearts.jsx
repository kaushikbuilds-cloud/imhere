import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function heartGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.35);
  shape.bezierCurveTo(0, 0.6, -0.3, 0.75, -0.55, 0.55);
  shape.bezierCurveTo(-0.85, 0.3, -0.7, -0.15, 0, -0.6);
  shape.bezierCurveTo(0.7, -0.15, 0.85, 0.3, 0.55, 0.55);
  shape.bezierCurveTo(0.3, 0.75, 0, 0.6, 0, 0.35);
  return new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: false });
}

export default function FloatingHearts({ count = 46, active = false, spread = 26 }) {
  const meshRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const geometry = useMemo(() => heartGeometry(), []);

  const items = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * spread,
        y: Math.random() * -22 - 4,
        z: (Math.random() - 0.5) * 14 - 8,
        speed: 0.6 + Math.random() * 0.9,
        sway: Math.random() * Math.PI * 2,
        swayAmp: 0.6 + Math.random() * 1.2,
        scale: 0.12 + Math.random() * 0.16,
        rot: Math.random() * Math.PI,
      })),
    [count, spread]
  );

  const opacityRef = useRef(0);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const target = active ? 0.85 : 0;
    opacityRef.current += (target - opacityRef.current) * Math.min(delta * 1.2, 1);
    meshRef.current.material.opacity = opacityRef.current;
    if (opacityRef.current < 0.01 && !active) {
      meshRef.current.visible = false;
      return;
    }
    meshRef.current.visible = true;

    items.forEach((item, i) => {
      item.y += delta * item.speed;
      if (item.y > 16) item.y = -22;
      const swayX = Math.sin(state.clock.elapsedTime * 0.6 + item.sway) * item.swayAmp;

      dummy.position.set(item.x + swayX, item.y, item.z);
      dummy.rotation.set(0, 0, item.rot + state.clock.elapsedTime * 0.15);
      dummy.scale.setScalar(item.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[geometry, undefined, count]} visible={false}>
      <meshStandardMaterial
        color="#ff8fa3"
        emissive="#e85d75"
        emissiveIntensity={1.1}
        transparent
        opacity={0}
        depthWrite={false}
      />
    </instancedMesh>
  );
}
