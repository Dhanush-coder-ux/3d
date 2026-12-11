import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ButterfliesProps {
  count?: number;
  origin?: [number, number, number];
  radius?: number;
  height?: number;
  reducedMotion?: boolean;
}

export function Butterflies({
  count = 14,
  origin = [0, 1, 0],
  radius = 6,
  height = 3.5,
  reducedMotion = false,
}: ButterfliesProps) {
  const leftWingsRef = useRef<THREE.InstancedMesh>(null);
  const rightWingsRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const flightData = useMemo(
    () =>
      Array.from({ length: count }, (_, idx) => ({
        angle: (idx / count) * Math.PI * 2,
        orbitRadius: radius * (0.45 + Math.random() * 0.65),
        yOffset: (Math.random() - 0.3) * height,
        speed: 0.22 + Math.random() * 0.22,
        flapSpeed: 8 + Math.random() * 5,
        phase: Math.random() * Math.PI * 2,
        scale: 0.75 + Math.random() * 0.5,
        color:
          idx % 3 === 0
            ? new THREE.Color("#f4b8d4")
            : idx % 3 === 1
              ? new THREE.Color("#c9b6f2")
              : new THREE.Color("#f3d59b"),
      })),
    [count, radius, height]
  );

  // Stylized delicate butterfly wing geometry
  const wingGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.14, 0.2, 0.34, 0.22, 0.3, 0.04);
    shape.bezierCurveTo(0.28, -0.08, 0.16, -0.18, 0, -0.08);
    shape.closePath();
    return new THREE.ShapeGeometry(shape, 6);
  }, []);

  const wingMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#ffffff",
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.86,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  useEffect(() => {
    if (leftWingsRef.current && rightWingsRef.current) {
      flightData.forEach((b, i) => {
        leftWingsRef.current!.setColorAt(i, b.color);
        rightWingsRef.current!.setColorAt(i, b.color);
      });
      if (leftWingsRef.current.instanceColor) {
        leftWingsRef.current.instanceColor.needsUpdate = true;
      }
      if (rightWingsRef.current.instanceColor) {
        rightWingsRef.current.instanceColor.needsUpdate = true;
      }
    }
  }, [flightData]);

  useEffect(() => {
    return () => {
      wingGeo.dispose();
      wingMat.dispose();
    };
  }, [wingGeo, wingMat]);

  useFrame(({ clock }) => {
    const left = leftWingsRef.current;
    const right = rightWingsRef.current;
    if (!left || !right) return;
    const t = reducedMotion ? 0.5 : clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      const b = flightData[i];
      const theta = b.angle + t * b.speed;
      const x = origin[0] + Math.cos(theta) * b.orbitRadius;
      const z = origin[2] + Math.sin(theta) * b.orbitRadius;
      const y =
        origin[1] + b.yOffset + Math.sin(t * 1.4 + b.phase) * 0.45;
      const flap = Math.sin(t * b.flapSpeed + b.phase) * 0.95;

      // Left wing
      dummy.position.set(x, y, z);
      dummy.rotation.set(0.35, -theta + Math.PI / 2, flap);
      dummy.scale.set(b.scale, b.scale, b.scale);
      dummy.updateMatrix();
      left.setMatrixAt(i, dummy.matrix);

      // Right wing (mirrored along X)
      dummy.rotation.set(0.35, -theta + Math.PI / 2, -flap);
      dummy.scale.set(-b.scale, b.scale, b.scale);
      dummy.updateMatrix();
      right.setMatrixAt(i, dummy.matrix);
    }

    left.instanceMatrix.needsUpdate = true;
    right.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh
        ref={leftWingsRef}
        args={[wingGeo, wingMat, count]}
        frustumCulled={false}
      />
      <instancedMesh
        ref={rightWingsRef}
        args={[wingGeo, wingMat, count]}
        frustumCulled={false}
      />
    </group>
  );
}
