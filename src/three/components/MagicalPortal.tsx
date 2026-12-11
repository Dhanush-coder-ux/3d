import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface MagicalPortalProps {
  position?: [number, number, number];
  isOpening?: boolean;
  reducedMotion?: boolean;
}

export function MagicalPortal({
  position = [0, 0, 0],
  isOpening = false,
  reducedMotion = false,
}: MagicalPortalProps) {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }, delta) => {
    const t = reducedMotion ? 0 : clock.getElapsedTime();

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.18;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.28;
    }
    if (coreRef.current) {
      const mat = coreRef.current.material as THREE.MeshBasicMaterial;
      const targetOpacity = isOpening ? 0.92 : 0.48 + Math.sin(t * 2) * 0.08;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, delta * 3);
      const targetScale = isOpening ? 1.45 : 1 + Math.sin(t * 1.6) * 0.03;
      coreRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, 1),
        delta * 3
      );
    }
    if (groupRef.current) {
      const targetGroupScale = isOpening ? 2.4 : 1;
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetGroupScale, targetGroupScale, targetGroupScale),
        delta * 2.2
      );
    }
    if (lightRef.current) {
      const targetIntensity = isOpening ? 10 : 3.4 + Math.sin(t * 2) * 0.5;
      lightRef.current.intensity = THREE.MathUtils.lerp(
        lightRef.current.intensity,
        targetIntensity,
        delta * 3
      );
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <pointLight
        ref={lightRef}
        color="#f3d59b"
        intensity={3.4}
        distance={14}
      />

      {/* Outer champagne gold filigree ring */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[2.15, 0.055, 16, 72]} />
        <meshStandardMaterial
          color="#f3d59b"
          emissive="#f3d59b"
          emissiveIntensity={0.6}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      {/* Inner blush-lavender halo ring */}
      <mesh ref={innerRingRef}>
        <torusGeometry args={[1.82, 0.035, 16, 64]} />
        <meshStandardMaterial
          color="#f4b8d4"
          emissive="#c9b6f2"
          emissiveIntensity={0.8}
          metalness={0.5}
          roughness={0.25}
        />
      </mesh>

      {/* Glowing portal veil */}
      <mesh ref={coreRef}>
        <circleGeometry args={[1.76, 48]} />
        <meshBasicMaterial
          color="#c9b6f2"
          transparent
          opacity={0.48}
          blending={THREE.AdditiveBlending}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Subtle inner pearl core */}
      <mesh position={[0, 0, -0.05]}>
        <circleGeometry args={[1.15, 36]} />
        <meshBasicMaterial
          color="#fde2ef"
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
