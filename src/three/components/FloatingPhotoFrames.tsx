import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { MemoryCategory, MemoryItem } from "../../data/memories";

interface FloatingPhotoFramesProps {
  memories: MemoryItem[];
  category?: "all" | MemoryCategory;
  origin?: [number, number, number];
  onSelectMemory: (id: number) => void;
  reducedMotion?: boolean;
}

interface PhotoFrameItemProps {
  memory: MemoryItem;
  position: [number, number, number];
  rotationY: number;
  index: number;
  onSelect: () => void;
  reducedMotion: boolean;
}

function PhotoFrameItem({
  memory,
  position,
  rotationY,
  index,
  onSelect,
  reducedMotion,
}: PhotoFrameItemProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const [aspect, setAspect] = useState<number>(memory.aspectRatio ?? 0.8);

  useEffect(() => {
    let active = true;
    let loadedTex: THREE.Texture | null = null;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!active) return;
      const tex = new THREE.Texture(img);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
      loadedTex = tex;
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        setAspect(img.naturalWidth / img.naturalHeight);
      }
      setTexture(tex);
    };
    img.onerror = () => {
      if (!active) return;
      setTexture(null);
    };
    img.src = memory.image;

    return () => {
      active = false;
      if (loadedTex) {
        loadedTex.dispose();
      }
    };
  }, [memory.image]);

  useFrame(({ clock }) => {
    if (!groupRef.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    groupRef.current.position.y =
      position[1] + Math.sin(t * 0.9 + index * 1.1) * 0.18;
    groupRef.current.rotation.y =
      rotationY + Math.sin(t * 0.45 + index) * 0.05;
  });

  // Preserve original photo proportions cleanly (clamped safely for extreme panoramas)
  const frameHeight = 1.85;
  const clampedAspect = Math.max(0.55, Math.min(1.75, aspect));
  const frameWidth = frameHeight * clampedAspect;

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={[0, rotationY, 0]}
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
      {/* Frosted glass backing */}
      <mesh position={[0, 0, -0.04]}>
        <boxGeometry args={[frameWidth + 0.24, frameHeight + 0.28, 0.06]} />
        <meshStandardMaterial
          color="#2c1d4b"
          transparent
          opacity={0.72}
          roughness={0.25}
          metalness={0.2}
        />
      </mesh>

      {/* Champagne gold border strips */}
      <mesh position={[0, (frameHeight + 0.24) / 2, 0]}>
        <boxGeometry args={[frameWidth + 0.28, 0.045, 0.08]} />
        <meshStandardMaterial
          color="#f3d59b"
          emissive="#f3d59b"
          emissiveIntensity={0.35}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, -(frameHeight + 0.24) / 2, 0]}>
        <boxGeometry args={[frameWidth + 0.28, 0.045, 0.08]} />
        <meshStandardMaterial
          color="#f3d59b"
          emissive="#f3d59b"
          emissiveIntensity={0.35}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[-(frameWidth + 0.24) / 2, 0, 0]}>
        <boxGeometry args={[0.045, frameHeight + 0.28, 0.08]} />
        <meshStandardMaterial
          color="#f3d59b"
          emissive="#f3d59b"
          emissiveIntensity={0.35}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[(frameWidth + 0.24) / 2, 0, 0]}>
        <boxGeometry args={[0.045, frameHeight + 0.28, 0.08]} />
        <meshStandardMaterial
          color="#f3d59b"
          emissive="#f3d59b"
          emissiveIntensity={0.35}
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Photo plane or elegant star placeholder */}
      {texture ? (
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[frameWidth, frameHeight]} />
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
      ) : (
        <group position={[0, 0, 0.01]}>
          <mesh>
            <planeGeometry args={[frameWidth, frameHeight]} />
            <meshStandardMaterial
              color="#22153d"
              emissive="#3b2363"
              emissiveIntensity={0.35}
              roughness={0.4}
            />
          </mesh>
          <mesh position={[0, 0.1, 0.02]}>
            <octahedronGeometry args={[0.24, 0]} />
            <meshStandardMaterial
              color="#f3d59b"
              emissive="#f3d59b"
              emissiveIntensity={0.75}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}

export function FloatingPhotoFrames({
  memories,
  category = "all",
  origin = [0, 0.4, -14],
  onSelectMemory,
  reducedMotion = false,
}: FloatingPhotoFramesProps) {
  const layout = useMemo(() => {
    let visible: MemoryItem[];
    if (category === "all") {
      const baby = memories.filter((m) => m.category === "baby").slice(0, 2);
      const her = memories.filter((m) => m.category === "her").slice(0, 3);
      const friendship = memories.filter((m) => m.category === "friendship");
      const extras = memories.filter((m) => !m.category).slice(0, 2);
      visible = [...friendship, ...baby, ...her, ...extras].slice(0, 7);
    } else {
      visible = memories.filter((m) => m.category === category).slice(0, 9);
    }

    return visible.map((m, idx) => {
      const side = idx % 2 === 0 ? -1 : 1;
      const x =
        visible.length === 1 ? 0 : side * (1.7 + (idx % 3) * 0.45);
      const y = (idx % 2 === 0 ? 0.55 : -0.2) + Math.floor(idx / 2) * 0.15;
      const z = -idx * 1.6;
      const rotY = visible.length === 1 ? 0 : -side * 0.22;
      return { memory: m, position: [x, y, z] as [number, number, number], rotY };
    });
  }, [memories, category]);

  return (
    <group position={origin}>
      {layout.map((item, idx) => (
        <PhotoFrameItem
          key={item.memory.id}
          memory={item.memory}
          position={item.position}
          rotationY={item.rotY}
          index={idx}
          onSelect={() => onSelectMemory(item.memory.id)}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}
