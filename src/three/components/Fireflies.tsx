import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface FirefliesProps {
  count?: number;
  area?: [number, number, number];
  origin?: [number, number, number];
  color?: string;
  reducedMotion?: boolean;
}

export function Fireflies({
  count = 48,
  area = [16, 7, 16],
  origin = [0, 1, 0],
  color = "#ffe8b8",
  reducedMotion = false,
}: FirefliesProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const flies = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        baseX: (Math.random() - 0.5) * area[0],
        baseY: (Math.random() - 0.5) * area[1],
        baseZ: (Math.random() - 0.5) * area[2],
        speedX: 0.25 + Math.random() * 0.5,
        speedY: 0.35 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        size: 0.045 + Math.random() * 0.04,
      })),
    [count, area]
  );

  const geometry = useMemo(() => new THREE.SphereGeometry(1, 8, 8), []);
  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.92,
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
    const t = reducedMotion ? 0 : clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      const f = flies[i];
      dummy.position.set(
        origin[0] + f.baseX + Math.sin(t * f.speedX + f.phase) * 0.9,
        origin[1] + f.baseY + Math.sin(t * f.speedY + f.phase * 1.3) * 0.55,
        origin[2] + f.baseZ + Math.cos(t * f.speedX + f.phase) * 0.9
      );
      const blink = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.4 + f.phase));
      dummy.scale.setScalar(f.size * blink);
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
