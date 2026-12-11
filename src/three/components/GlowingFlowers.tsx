import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { birthdayContent } from "../../data/birthdayContent";

interface GlowingFlowersProps {
  position?: [number, number, number];
  bloomedIds: number[];
  onBloom: (id: number) => void;
  reducedMotion?: boolean;
}

interface SingleFlowerProps {
  position: [number, number, number];
  petalColor: string;
  glowColor: string;
  isBloomed: boolean;
  onSelect: () => void;
  reducedMotion: boolean;
}

function SingleFlower({
  position,
  petalColor,
  glowColor,
  isBloomed,
  onSelect,
  reducedMotion,
}: SingleFlowerProps) {
  const headRef = useRef<THREE.Group>(null);
  const petalsRef = useRef<THREE.Group>(null);
  const openProgress = useRef(isBloomed ? 1 : 0.25);

  useFrame(({ clock }, delta) => {
    const t = reducedMotion ? 0 : clock.getElapsedTime();
    const target = isBloomed ? 1 : 0.22;
    openProgress.current = THREE.MathUtils.lerp(
      openProgress.current,
      target,
      delta * 3.8
    );

    if (headRef.current) {
      headRef.current.position.y =
        0.95 + Math.sin(t * 1.6 + position[0]) * 0.06;
      headRef.current.rotation.z = Math.sin(t * 0.9 + position[2]) * 0.06;
    }

    if (petalsRef.current) {
      petalsRef.current.children.forEach((petal, idx) => {
        const tilt = 0.25 + openProgress.current * 0.95;
        petal.rotation.x = tilt;
        const angle = (idx / 6) * Math.PI * 2;
        petal.position.set(
          Math.sin(angle) * (0.14 + openProgress.current * 0.14),
          0,
          Math.cos(angle) * (0.14 + openProgress.current * 0.14)
        );
      });
    }
  });

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* Stem */}
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.03, 0.05, 0.95, 8]} />
        <meshStandardMaterial color="#587b69" roughness={0.8} />
      </mesh>

      {/* Leaves */}
      <mesh position={[-0.14, 0.38, 0]} rotation={[0, 0, 0.65]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color="#67937c" roughness={0.75} />
      </mesh>
      <mesh position={[0.14, 0.48, 0]} rotation={[0, 0, -0.65]}>
        <sphereGeometry args={[0.11, 8, 8]} />
        <meshStandardMaterial color="#67937c" roughness={0.75} />
      </mesh>

      {/* Blossom head */}
      <group ref={headRef} position={[0, 0.95, 0]}>
        {/* Golden glowing heart */}
        <mesh>
          <sphereGeometry args={[0.16, 12, 12]} />
          <meshStandardMaterial
            color="#ffe8b8"
            emissive="#f3d59b"
            emissiveIntensity={isBloomed ? 1.8 : 0.7}
          />
        </mesh>

        {/* 6 Petals */}
        <group ref={petalsRef}>
          {Array.from({ length: 6 }).map((_, idx) => {
            const angle = (idx / 6) * Math.PI * 2;
            return (
              <mesh
                key={idx}
                rotation={[0.4, angle, 0]}
                position={[
                  Math.sin(angle) * 0.18,
                  0,
                  Math.cos(angle) * 0.18,
                ]}
              >
                <sphereGeometry args={[0.18, 10, 10]} />
                <meshStandardMaterial
                  color={petalColor}
                  emissive={glowColor}
                  emissiveIntensity={isBloomed ? 0.75 : 0.25}
                  roughness={0.45}
                />
              </mesh>
            );
          })}
        </group>

        {isBloomed && (
          <pointLight color={glowColor} intensity={1.6} distance={4} />
        )}
      </group>
    </group>
  );
}

export function GlowingFlowers({
  position = [0, -1, -24],
  bloomedIds,
  onBloom,
  reducedMotion = false,
}: GlowingFlowersProps) {
  const wishes = birthdayContent.gardenOfWishes.wishes;
  const offsets: [number, number, number][] = [
    [-2.4, 0, 0.8],
    [-0.8, 0.15, -0.5],
    [0.9, 0.1, -0.3],
    [2.3, 0, 0.9],
  ];

  return (
    <group position={position}>
      {wishes.map((wish, idx) => {
        const offset = offsets[idx % offsets.length];
        return (
          <SingleFlower
            key={wish.id}
            position={offset}
            petalColor={wish.petalColor}
            glowColor={wish.glowColor}
            isBloomed={bloomedIds.includes(wish.id)}
            onSelect={() => onBloom(wish.id)}
            reducedMotion={reducedMotion}
          />
        );
      })}
    </group>
  );
}
