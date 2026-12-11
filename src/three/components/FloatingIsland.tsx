import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FloatingIslandProps {
  position?: [number, number, number];
  scale?: number;
  hasWaterfall?: boolean;
  hasTrees?: boolean;
  floatSpeed?: number;
  reducedMotion?: boolean;
}

function GlowingTree({
  position,
  canopyColor = "#f4b8d4",
  scale = 1,
}: {
  position: [number, number, number];
  canopyColor?: string;
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      {/* Trunk */}
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.07, 0.13, 0.9, 8]} />
        <meshStandardMaterial color="#57416f" roughness={0.85} />
      </mesh>
      {/* Glowing layered foliage */}
      <mesh position={[0, 1.05, 0]}>
        <sphereGeometry args={[0.48, 14, 14]} />
        <meshStandardMaterial
          color={canopyColor}
          emissive={canopyColor}
          emissiveIntensity={0.35}
          roughness={0.7}
        />
      </mesh>
      <mesh position={[0.25, 0.9, 0.12]}>
        <sphereGeometry args={[0.3, 12, 12]} />
        <meshStandardMaterial
          color="#c9b6f2"
          emissive="#c9b6f2"
          emissiveIntensity={0.3}
          roughness={0.75}
        />
      </mesh>
    </group>
  );
}

export function FloatingIsland({
  position = [0, 0, 0],
  scale = 1,
  hasWaterfall = false,
  hasTrees = true,
  floatSpeed = 0.7,
  reducedMotion = false,
}: FloatingIslandProps) {
  const groupRef = useRef<THREE.Group>(null);
  const waterfallRef = useRef<THREE.Mesh>(null);
  const baseY = position[1];

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y =
        baseY + Math.sin(t * floatSpeed + position[0]) * 0.22;
    }
    if (waterfallRef.current) {
      const mat = waterfallRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.48 + Math.sin(t * 4) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Upper meadow disc */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[2.6, 2.35, 0.48, 24]} />
        <meshStandardMaterial color="#3c285e" roughness={0.88} />
      </mesh>

      {/* Soft lavender moss top rim */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[2.55, 2.6, 0.14, 24]} />
        <meshStandardMaterial
          color="#7a5ca8"
          emissive="#51367a"
          emissiveIntensity={0.25}
          roughness={0.85}
        />
      </mesh>

      {/* Crystalline rock underside */}
      <mesh position={[0, -1.3, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[2.32, 2.2, 8]} />
        <meshStandardMaterial
          color="#261642"
          roughness={0.78}
          metalness={0.18}
        />
      </mesh>

      {/* Orbiting tiny crystal shards */}
      <mesh position={[-2.9, -0.5, 0.6]} rotation={[0.4, 0.2, 0.3]}>
        <octahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial
          color="#f3d59b"
          emissive="#f3d59b"
          emissiveIntensity={0.45}
        />
      </mesh>
      <mesh position={[2.8, -0.7, -0.4]} rotation={[0.2, 0.5, -0.3]}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color="#f4b8d4"
          emissive="#f4b8d4"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Glowing trees */}
      {hasTrees && (
        <>
          <GlowingTree position={[-1.1, 0.3, -0.5]} canopyColor="#f4b8d4" />
          <GlowingTree
            position={[1.25, 0.3, -0.8]}
            canopyColor="#c9b6f2"
            scale={0.85}
          />
          <GlowingTree
            position={[-0.3, 0.3, 1.1]}
            canopyColor="#fde2ef"
            scale={0.72}
          />
        </>
      )}

      {/* Shimmering waterfall */}
      {hasWaterfall && (
        <group position={[0.4, 0.26, 2.3]}>
          {/* Stream pool on island */}
          <mesh position={[0, 0.04, -0.9]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.75, 2.0]} />
            <meshBasicMaterial
              color="#c8e7ff"
              transparent
              opacity={0.62}
            />
          </mesh>
          {/* Cascading waterfall ribbon */}
          <mesh ref={waterfallRef} position={[0, -2.1, 0.15]}>
            <boxGeometry args={[0.68, 4.3, 0.1]} />
            <meshBasicMaterial
              color="#d8eeff"
              transparent
              opacity={0.55}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
