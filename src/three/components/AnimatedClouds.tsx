import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface AnimatedCloudsProps {
  origin?: [number, number, number];
  reducedMotion?: boolean;
  lite?: boolean;
}

interface CloudClusterProps {
  position: [number, number, number];
  scale: number;
  speed: number;
  color: string;
  reducedMotion: boolean;
}

function CloudCluster({
  position,
  scale,
  speed,
  color,
  reducedMotion,
}: CloudClusterProps) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    ref.current.position.x = position[0] + Math.sin(t * speed) * 2.2;
    ref.current.position.y = position[1] + Math.cos(t * speed * 1.4) * 0.25;
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.4, 14, 14]} />
        <meshStandardMaterial
          color={color}
          roughness={0.95}
          metalness={0}
          transparent
          opacity={0.42}
        />
      </mesh>
      <mesh position={[-1.1, -0.25, 0.2]}>
        <sphereGeometry args={[1.0, 12, 12]} />
        <meshStandardMaterial
          color={color}
          roughness={0.95}
          transparent
          opacity={0.38}
        />
      </mesh>
      <mesh position={[1.2, -0.2, -0.1]}>
        <sphereGeometry args={[1.1, 12, 12]} />
        <meshStandardMaterial
          color={color}
          roughness={0.95}
          transparent
          opacity={0.38}
        />
      </mesh>
    </group>
  );
}

export function AnimatedClouds({
  origin = [0, 4, -18],
  reducedMotion = false,
  lite = false,
}: AnimatedCloudsProps) {
  const clusters: Array<{
    pos: [number, number, number];
    scale: number;
    speed: number;
    color: string;
  }> = [
    { pos: [-10, 4, -8], scale: 1.8, speed: 0.12, color: "#f4b8d4" },
    { pos: [11, 5.5, -14], scale: 2.2, speed: 0.09, color: "#c9b6f2" },
    { pos: [-4, 7, -22], scale: 2.5, speed: 0.07, color: "#e5cef9" },
    { pos: [6, 2.5, -6], scale: 1.4, speed: 0.14, color: "#f9d5e7" },
  ];

  const active = lite ? clusters.slice(0, 2) : clusters;

  return (
    <group position={origin}>
      {active.map((c, idx) => (
        <CloudCluster
          key={idx}
          position={c.pos}
          scale={c.scale}
          speed={c.speed}
          color={c.color}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}
