import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface MagicalParticlesProps {
  count?: number;
  spread?: [number, number, number];
  origin?: [number, number, number];
  color?: string;
  size?: number;
  speed?: number;
  reducedMotion?: boolean;
}

export function MagicalParticles({
  count = 140,
  spread = [18, 12, 18],
  origin = [0, 0, 0],
  color = "#f3d59b",
  size = 0.08,
  speed = 0.35,
  reducedMotion = false,
}: MagicalParticlesProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      x: (Math.random() - 0.5) * spread[0],
      y: (Math.random() - 0.5) * spread[1],
      z: (Math.random() - 0.5) * spread[2],
      phase: Math.random() * Math.PI * 2,
      scale: 0.5 + Math.random() * 0.9,
      drift: 0.4 + Math.random() * 0.8,
    }));
  }, [count, spread]);

  const geometry = useMemo(() => new THREE.OctahedronGeometry(size, 0), [size]);
  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [color]
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = reducedMotion ? 0 : clock.getElapsedTime() * speed;

    for (let i = 0; i < count; i++) {
      const p = particles[i];
      const yOffset = Math.sin(t * p.drift + p.phase) * 0.8;
      const xOffset = Math.cos(t * 0.6 * p.drift + p.phase) * 0.45;
      dummy.position.set(
        origin[0] + p.x + xOffset,
        origin[1] + p.y + yOffset,
        origin[2] + p.z
      );
      const pulse = 0.75 + 0.35 * Math.sin(t * 2.2 + p.phase);
      dummy.scale.setScalar(p.scale * pulse);
      dummy.rotation.set(t + p.phase, t * 0.7, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, count]}
      frustumCulled={false}
    />
  );
}
