import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface BirthdayCakeProps {
  position?: [number, number, number];
  wishMade: boolean;
  reducedMotion?: boolean;
}

function CelebrationBurst({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const startTimeRef = useRef<number | null>(null);
  const count = 90;

  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.4 + Math.random() * 2.8;
        return {
          vx: Math.cos(angle) * speed,
          vy: 2.2 + Math.random() * 3.4,
          vz: Math.sin(angle) * speed,
          spin: (Math.random() - 0.5) * 6,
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

  const geometry = useMemo(() => new THREE.BoxGeometry(0.08, 0.12, 0.02), []);
  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: 0.92,
      }),
    []
  );

  useEffect(() => {
    if (meshRef.current) {
      particles.forEach((p, i) => meshRef.current!.setColorAt(i, p.color));
      if (meshRef.current.instanceColor) {
        meshRef.current.instanceColor.needsUpdate = true;
      }
    }
  }, [particles]);

  useEffect(() => {
    if (!active) {
      startTimeRef.current = null;
    }
  }, [active]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    if (!active) {
      dummy.scale.setScalar(0);
      dummy.updateMatrix();
      for (let i = 0; i < count; i++) {
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
      return;
    }

    if (startTimeRef.current === null) {
      startTimeRef.current = clock.getElapsedTime();
    }

    const elapsed = clock.getElapsedTime() - startTimeRef.current;
    const loopT = reducedMotion ? 0.6 : elapsed % 4.5;

    for (let i = 0; i < count; i++) {
      const p = particles[i];
      const x = p.vx * loopT;
      const y = 1.6 + p.vy * loopT - 0.5 * 2.1 * loopT * loopT;
      const z = p.vz * loopT;
      const fade = Math.max(0, 1 - loopT / 4.2);

      dummy.position.set(x, Math.max(-0.5, y), z);
      dummy.rotation.set(loopT * p.spin, loopT * p.spin * 0.7, 0);
      dummy.scale.setScalar(fade * 1.15);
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

export function BirthdayCake({
  position = [0, -0.6, -34],
  wishMade,
  reducedMotion = false,
}: BirthdayCakeProps) {
  const cakeGroupRef = useRef<THREE.Group>(null);
  const flamesRef = useRef<THREE.Group>(null);
  const candleLightRef = useRef<THREE.PointLight>(null);

  const candlePositions: [number, number, number][] = [
    [0, 1.56, 0],
    [-0.36, 1.54, 0.22],
    [0.36, 1.54, 0.22],
    [-0.25, 1.54, -0.3],
    [0.25, 1.54, -0.3],
  ];

  useFrame(({ clock }, delta) => {
    const t = reducedMotion ? 0 : clock.getElapsedTime();
    if (cakeGroupRef.current && !reducedMotion) {
      cakeGroupRef.current.rotation.y = Math.sin(t * 0.35) * 0.18;
      cakeGroupRef.current.position.y =
        position[1] + Math.sin(t * 0.9) * 0.08;
    }

    if (flamesRef.current) {
      flamesRef.current.children.forEach((flame, idx) => {
        const targetScale = wishMade
          ? 0
          : 0.9 + Math.sin(t * 11 + idx * 1.7) * 0.16;
        const current = flame.scale.y;
        const next = THREE.MathUtils.lerp(current, targetScale, delta * 5.5);
        flame.scale.set(next, next * 1.25, next);
      });
    }

    if (candleLightRef.current) {
      const targetIntensity = wishMade ? 0.4 : 2.8 + Math.sin(t * 9) * 0.35;
      candleLightRef.current.intensity = THREE.MathUtils.lerp(
        candleLightRef.current.intensity,
        targetIntensity,
        delta * 4
      );
    }
  });

  return (
    <group ref={cakeGroupRef} position={position}>
      {/* Champagne gold cake stand */}
      <mesh position={[0, -0.25, 0]}>
        <cylinderGeometry args={[0.75, 0.95, 0.25, 24]} />
        <meshStandardMaterial color="#f3d59b" metalness={0.8} roughness={0.22} />
      </mesh>
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[1.68, 1.68, 0.12, 32]} />
        <meshStandardMaterial color="#f3d59b" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Bottom pastel blush tier */}
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[1.38, 1.42, 0.85, 32]} />
        <meshStandardMaterial color="#f6c7dc" roughness={0.5} />
      </mesh>

      {/* Cream frosting collar */}
      <mesh position={[0, 0.86, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.36, 0.07, 10, 32]} />
        <meshStandardMaterial color="#fff6fa" roughness={0.45} />
      </mesh>

      {/* Upper cream-pearl tier */}
      <mesh position={[0, 1.15, 0]}>
        <cylinderGeometry args={[0.92, 0.96, 0.65, 32]} />
        <meshStandardMaterial color="#fff3f7" roughness={0.45} />
      </mesh>

      {/* Golden decorative pearls */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.96, 0.88, Math.sin(angle) * 0.96]}
          >
            <sphereGeometry args={[0.055, 8, 8]} />
            <meshStandardMaterial
              color="#f3d59b"
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
        );
      })}

      {/* Candles */}
      {candlePositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <cylinderGeometry args={[0.04, 0.04, 0.42, 10]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#fde2ef" : "#e3d6fa"}
            roughness={0.4}
          />
        </mesh>
      ))}

      {/* Candle flames */}
      <group ref={flamesRef}>
        {candlePositions.map((pos, i) => (
          <mesh key={i} position={[pos[0], pos[1] + 0.28, pos[2]]}>
            <sphereGeometry args={[0.055, 10, 10]} />
            <meshBasicMaterial color="#ffe29a" />
          </mesh>
        ))}
      </group>

      <pointLight
        ref={candleLightRef}
        position={[0, 2.2, 0.4]}
        color="#ffdba1"
        intensity={2.8}
        distance={9}
      />

      <CelebrationBurst active={wishMade} reducedMotion={reducedMotion} />
    </group>
  );
}
