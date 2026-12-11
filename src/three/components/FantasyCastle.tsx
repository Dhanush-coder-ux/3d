import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FantasyCastleProps {
  position?: [number, number, number];
  scale?: number;
  reducedMotion?: boolean;
}

export function FantasyCastle({
  position = [0, 3.5, -26],
  scale = 1,
  reducedMotion = false,
}: FantasyCastleProps) {
  const groupRef = useRef<THREE.Group>(null);
  const baseY = position[1];

  useFrame(({ clock }) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.position.y =
      baseY + Math.sin(clock.getElapsedTime() * 0.45) * 0.28;
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Floating rock plinth */}
      <mesh position={[0, -0.8, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[4.4, 3.6, 8]} />
        <meshStandardMaterial color="#2a1946" roughness={0.82} />
      </mesh>
      <mesh position={[0, 1.0, 0]}>
        <cylinderGeometry args={[4.2, 4.4, 0.5, 16]} />
        <meshStandardMaterial color="#4a3173" roughness={0.85} />
      </mesh>

      {/* Main keep */}
      <mesh position={[0, 2.8, 0]}>
        <boxGeometry args={[2.8, 3.2, 2.4]} />
        <meshStandardMaterial color="#e7d9fa" roughness={0.6} />
      </mesh>

      {/* Central spire */}
      <mesh position={[0, 5.2, 0]}>
        <cylinderGeometry args={[0.72, 0.85, 2.4, 16]} />
        <meshStandardMaterial color="#f5ebff" roughness={0.55} />
      </mesh>
      <mesh position={[0, 7.2, 0]}>
        <coneGeometry args={[0.92, 2.0, 16]} />
        <meshStandardMaterial
          color="#f3d59b"
          emissive="#f3d59b"
          emissiveIntensity={0.28}
          metalness={0.6}
          roughness={0.25}
        />
      </mesh>

      {/* Left and right towers */}
      {[-1.95, 1.95].map((x, idx) => (
        <group key={idx} position={[x, 2.8, 0.35]}>
          <mesh position={[0, 0.6, 0]}>
            <cylinderGeometry args={[0.58, 0.68, 3.8, 14]} />
            <meshStandardMaterial color="#dfd0f5" roughness={0.6} />
          </mesh>
          <mesh position={[0, 3.1, 0]}>
            <coneGeometry args={[0.76, 1.65, 14]} />
            <meshStandardMaterial
              color="#f4b8d4"
              emissive="#f4b8d4"
              emissiveIntensity={0.25}
              metalness={0.35}
              roughness={0.3}
            />
          </mesh>
          {/* Warm glowing window */}
          <mesh position={[0, 0.8, 0.66]}>
            <circleGeometry args={[0.18, 12]} />
            <meshBasicMaterial color="#ffe8b8" />
          </mesh>
        </group>
      ))}

      {/* Central glowing gate */}
      <mesh position={[0, 2.1, 1.22]}>
        <planeGeometry args={[0.85, 1.4]} />
        <meshBasicMaterial color="#ffe8b8" />
      </mesh>

      {/* Soft halo light */}
      <pointLight color="#f4b8d4" intensity={4} distance={22} position={[0, 5, 3]} />
    </group>
  );
}
