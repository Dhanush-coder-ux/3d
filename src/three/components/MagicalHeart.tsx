import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface MagicalHeartProps {
  position?: [number, number, number];
  count?: number;
  reducedMotion?: boolean;
}

function DistantFireworks({ reducedMotion }: { reducedMotion: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const count = 48;

  const sparks = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const cluster = i % 3;
        const centerX = cluster === 0 ? -7 : cluster === 1 ? 7.5 : 0;
        const centerY = cluster === 0 ? 4.5 : cluster === 1 ? 5.2 : 6.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const radius = 1.4 + Math.random() * 1.8;
        return {
          centerX,
          centerY,
          dx: Math.sin(phi) * Math.cos(theta) * radius,
          dy: Math.sin(phi) * Math.sin(theta) * radius,
          dz: Math.cos(phi) * radius,
          offset: cluster * 1.4,
          color:
            i % 3 === 0
              ? new THREE.Color("#f3d59b")
              : i % 3 === 1
                ? new THREE.Color("#f4b8d4")
                : new THREE.Color("#c9b6f2"),
        };
      }),
    []
  );

  const geometry = useMemo(() => new THREE.SphereGeometry(0.07, 6, 6), []);
  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  useEffect(() => {
    if (meshRef.current) {
      sparks.forEach((s, i) => meshRef.current!.setColorAt(i, s.color));
      if (meshRef.current.instanceColor) {
        meshRef.current.instanceColor.needsUpdate = true;
      }
    }
  }, [sparks]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = reducedMotion ? 1.2 : clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      const s = sparks[i];
      const cycle = (t + s.offset) % 4.2;
      const progress = Math.min(1, cycle / 2.6);
      const ease = 1 - Math.pow(1 - progress, 3);
      const fade = cycle < 2.6 ? Math.sin((cycle / 2.6) * Math.PI) : 0;

      dummy.position.set(
        s.centerX + s.dx * ease,
        s.centerY + s.dy * ease - progress * 0.4,
        -6 + s.dz * ease
      );
      dummy.scale.setScalar(Math.max(0.001, fade * 1.1));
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

export function MagicalHeart({
  position = [0, 1.5, -56],
  count = 420,
  reducedMotion = false,
}: MagicalHeartProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, material } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const gold = new THREE.Color("#f3d59b");
    const blush = new THREE.Color("#f4b8d4");
    const pearl = new THREE.Color("#faf6ff");

    for (let i = 0; i < count; i++) {
      const t = (i / count) * Math.PI * 2;
      // Parametric heart curve
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy =
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t);

      const jitter = (Math.random() - 0.5) * 0.28;
      positions[i * 3] = hx * 0.14 + jitter;
      positions[i * 3 + 1] = hy * 0.14 + jitter;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.45;

      const c = i % 3 === 0 ? gold : i % 3 === 1 ? blush : pearl;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    return { geometry: geo, material: mat };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame(({ clock }) => {
    if (!pointsRef.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    const beat = 1 + Math.sin(t * 1.8) * 0.045;
    pointsRef.current.scale.setScalar(beat);
    pointsRef.current.rotation.y = Math.sin(t * 0.4) * 0.22;
  });

  return (
    <group position={position}>
      <points ref={pointsRef} geometry={geometry} material={material} />
      <DistantFireworks reducedMotion={reducedMotion} />
      <pointLight color="#f4b8d4" intensity={2.2} distance={14} />
    </group>
  );
}
