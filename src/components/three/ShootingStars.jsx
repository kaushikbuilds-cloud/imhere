import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const METEOR_COUNT = 5;
const TRAIL_LENGTH = 7;

function makeMeteor(radius) {
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);
  const start = new THREE.Vector3(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.sin(phi) * Math.sin(theta),
    radius * Math.cos(phi)
  );
  const dir = new THREE.Vector3(-1, -0.6 + Math.random() * -0.4, Math.random() * 0.4 - 0.2).normalize();
  return {
    start,
    dir,
    speed: 22 + Math.random() * 16,
    progress: -Math.random() * 8, // negative = delay before appearing
    life: 1.4 + Math.random(),
  };
}

export default function ShootingStars({ radius = 45, color = "#f5f0ff" }) {
  const groupRef = useRef(null);
  const meteors = useMemo(() => Array.from({ length: METEOR_COUNT }, () => makeMeteor(radius)), [radius]);
  const geoms = useRef([]);

  useFrame((state, delta) => {
    meteors.forEach((m, i) => {
      m.progress += delta * m.speed * 0.12;

      if (m.progress > m.life) {
        Object.assign(m, makeMeteor(radius));
        m.progress = -Math.random() * 10;
      }
      if (m.progress < 0) {
        const geom = geoms.current[i];
        if (geom) geom.setDrawRange(0, 0);
        return;
      }

      const t = m.progress / m.life;
      const headDist = t * m.speed;
      const head = m.start.clone().add(m.dir.clone().multiplyScalar(headDist));
      const tail = head.clone().sub(m.dir.clone().multiplyScalar(TRAIL_LENGTH * (0.3 + t)));

      const geom = geoms.current[i];
      if (!geom) return;
      const pos = geom.attributes.position;
      pos.setXYZ(0, tail.x, tail.y, tail.z);
      pos.setXYZ(1, head.x, head.y, head.z);
      pos.needsUpdate = true;
      geom.setDrawRange(0, 2);

      const mat = geom.userData.material;
      if (mat) {
        const fadeIn = Math.min(t / 0.15, 1);
        const fadeOut = 1 - Math.max((t - 0.7) / 0.3, 0);
        mat.opacity = Math.max(0, Math.min(fadeIn, fadeOut)) * 0.9;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {meteors.map((_, i) => (
        <line key={i}>
          <bufferGeometry
            ref={(g) => {
              if (g && !geoms.current[i]) {
                g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(6), 3));
                geoms.current[i] = g;
              }
            }}
          >
            <bufferAttribute attach="attributes-position" args={[new Float32Array(6), 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            ref={(m) => {
              if (m && geoms.current[i]) geoms.current[i].userData.material = m;
            }}
            color={color}
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </line>
      ))}
    </group>
  );
}
