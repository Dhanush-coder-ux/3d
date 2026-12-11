import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useExperienceStore } from "../store/experienceStore";

interface CameraControllerProps {
  reducedMotion?: boolean;
}

const WAYPOINTS = [
  { pos: new THREE.Vector3(0, 0.5, -2.5), look: new THREE.Vector3(0, 0.8, -14) }, // Enchanted World
  { pos: new THREE.Vector3(0, 0.5, -10.5), look: new THREE.Vector3(0, 0.4, -20) }, // Memories
  { pos: new THREE.Vector3(0, 0.6, -19.8), look: new THREE.Vector3(0, -0.2, -26) }, // Wish Garden
  { pos: new THREE.Vector3(0, 0.9, -29.2), look: new THREE.Vector3(0, 0.3, -34.5) }, // Cake
  { pos: new THREE.Vector3(0, 1.3, -40.5), look: new THREE.Vector3(0, 1.2, -50) }, // Letter Twilight
  { pos: new THREE.Vector3(0, 1.6, -48.5), look: new THREE.Vector3(0, 1.5, -56) }, // Finale Heart
];

export function CameraController({ reducedMotion = false }: CameraControllerProps) {
  const { camera } = useThree();
  const hasEntered = useExperienceStore((s) => s.hasEntered);
  const isEnteringPortal = useExperienceStore((s) => s.isEnteringPortal);
  const scrollProgress = useExperienceStore((s) => s.scrollProgress);
  const wishMade = useExperienceStore((s) => s.wishMade);

  const pointerOffset = useRef(new THREE.Vector2(0, 0));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const targetPos = useRef(new THREE.Vector3(0, 0.2, 6));
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerOffset.current.set(nx * 0.4, -ny * 0.25);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [reducedMotion]);

  useFrame((_, delta) => {
    const smooth = reducedMotion ? 1 : Math.min(1, delta * 4.2);

    if (!hasEntered && !isEnteringPortal) {
      targetPos.current.set(
        pointerOffset.current.x * 0.7,
        0.2 + pointerOffset.current.y * 0.4,
        6.2
      );
      targetLook.current.set(0, 0.15, 0);
    } else if (isEnteringPortal && !hasEntered) {
      targetPos.current.set(0, 0.2, -1.8);
      targetLook.current.set(0, 0.4, -12);
    } else {
      const clamped = Math.max(0, Math.min(1, scrollProgress));
      const scaled = clamped * (WAYPOINTS.length - 1);
      const index = Math.min(WAYPOINTS.length - 2, Math.floor(scaled));
      const frac = scaled - index;

      const a = WAYPOINTS[index];
      const b = WAYPOINTS[index + 1];

      targetPos.current.lerpVectors(a.pos, b.pos, frac);
      targetLook.current.lerpVectors(a.look, b.look, frac);

      // Gentle zoom-out during Birthday Celebration when wish is made
      if (wishMade && index >= 2 && index <= 4) {
        targetPos.current.z += 1.6;
        targetPos.current.y += 0.35;
      }

      targetPos.current.x += pointerOffset.current.x * 0.55;
      targetPos.current.y += pointerOffset.current.y * 0.3;
    }

    camera.position.lerp(targetPos.current, smooth);
    currentLookAt.current.lerp(targetLook.current, smooth);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
