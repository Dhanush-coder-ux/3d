import { soundEngine } from "../components/audio/SoundEngine";
import type { DevicePerformanceProfile } from "../hooks/useDevicePerformance";
import { useExperienceStore } from "../store/experienceStore";
import { AnimatedClouds } from "./components/AnimatedClouds";
import { BirthdayCake } from "./components/BirthdayCake";
import { Butterflies } from "./components/Butterflies";
import { FantasyCastle } from "./components/FantasyCastle";
import { Fireflies } from "./components/Fireflies";
import { FloatingIsland } from "./components/FloatingIsland";
import { FloatingPhotoFrames } from "./components/FloatingPhotoFrames";
import { GlowingFlowers } from "./components/GlowingFlowers";
import { MagicalHeart } from "./components/MagicalHeart";
import { MagicalParticles } from "./components/MagicalParticles";
import { MagicalPortal } from "./components/MagicalPortal";
import { StarField } from "./components/StarField";

interface SceneManagerProps {
  performance: DevicePerformanceProfile;
  reducedMotion: boolean;
}

export function SceneManager({
  performance,
  reducedMotion,
}: SceneManagerProps) {
  const hasEntered = useExperienceStore((s) => s.hasEntered);
  const isEnteringPortal = useExperienceStore((s) => s.isEnteringPortal);
  const memories = useExperienceStore((s) => s.memories);
  const activeMemoryCategory = useExperienceStore((s) => s.activeMemoryCategory);
  const setActiveMemoryId = useExperienceStore((s) => s.setActiveMemoryId);
  const bloomedFlowers = useExperienceStore((s) => s.bloomedFlowers);
  const bloomFlower = useExperienceStore((s) => s.bloomFlower);
  const wishMade = useExperienceStore((s) => s.wishMade);

  const scale = performance.particleScale;
  const lite = performance.tier === "lite";

  const handleBloomFlower = (id: number) => {
    bloomFlower(id);
    soundEngine.playBloomChime();
  };

  return (
    <>
      <color attach="background" args={["#120a21"]} />
      <fog attach="fog" args={["#180d2d", 14, 72]} />

      {/* Soft cinematic fantasy lighting */}
      <ambientLight intensity={0.58} color="#d8c8f8" />
      <hemisphereLight
        args={["#f4b8d4", "#1b0f32", 0.72]}
      />
      <directionalLight
        position={[8, 14, 6]}
        intensity={1.05}
        color="#ffe8c8"
      />
      <directionalLight
        position={[-10, 6, -12]}
        intensity={0.55}
        color="#c9b6f2"
      />

      {/* Starry cosmos spanning the entire universe */}
      <StarField
        count={performance.starCount}
        radius={95}
        reducedMotion={reducedMotion}
      />

      {/* Scene 1: Portal Gateway */}
      {!hasEntered && (
        <group>
          <MagicalPortal
            position={[0, 0.2, 0]}
            isOpening={isEnteringPortal}
            reducedMotion={reducedMotion}
          />
          <MagicalParticles
            count={Math.round(110 * scale)}
            origin={[0, 0.2, 1.5]}
            spread={[10, 8, 8]}
            color="#f3d59b"
            reducedMotion={reducedMotion}
          />
          <Butterflies
            count={Math.max(4, Math.round(10 * scale))}
            origin={[0, 0.2, 1.2]}
            radius={3.4}
            height={2.2}
            reducedMotion={reducedMotion}
          />
        </group>
      )}

      {/* Scenes 2–7: The Enchanted Universe */}
      {hasEntered && (
        <group>
          {/* Scene 2: Enchanted Floating World & Distant Castle */}
          <FloatingIsland
            position={[-3.2, -1.6, -9]}
            scale={0.85}
            hasWaterfall
            hasTrees
            reducedMotion={reducedMotion}
          />
          <FloatingIsland
            position={[3.8, -1.1, -12]}
            scale={0.72}
            hasTrees
            floatSpeed={0.55}
            reducedMotion={reducedMotion}
          />
          <FantasyCastle
            position={[0, 2.8, -28]}
            scale={1.05}
            reducedMotion={reducedMotion}
          />
          <AnimatedClouds
            origin={[0, 3.8, -14]}
            reducedMotion={reducedMotion}
            lite={lite}
          />

          {/* Atmospheric fireflies & butterflies */}
          <Fireflies
            count={Math.max(18, Math.round(45 * scale))}
            origin={[0, 0.6, -16]}
            area={[14, 6, 36]}
            reducedMotion={reducedMotion}
          />
          <Butterflies
            count={Math.max(5, Math.round(14 * scale))}
            origin={[0, 0.8, -16]}
            radius={6.5}
            height={3.2}
            reducedMotion={reducedMotion}
          />
          <MagicalParticles
            count={Math.max(50, Math.round(140 * scale))}
            origin={[0, 1, -28]}
            spread={[20, 10, 56]}
            color="#f3d59b"
            reducedMotion={reducedMotion}
          />

          {/* Scene 3: Floating Glass Memory Gallery */}
          <FloatingPhotoFrames
            memories={memories}
            category={activeMemoryCategory}
            origin={[0, 0.4, -14]}
            onSelectMemory={(id) => setActiveMemoryId(id)}
            reducedMotion={reducedMotion}
          />

          {/* Scene 4: Garden of Wishes */}
          <group position={[0, -0.4, -24.8]}>
            {/* Soft meadow island under the flowers */}
            <mesh position={[0, -1.05, 0]}>
              <cylinderGeometry args={[4.4, 3.6, 0.7, 24]} />
              <meshStandardMaterial color="#372257" roughness={0.9} />
            </mesh>
            <GlowingFlowers
              position={[0, -0.7, 0]}
              bloomedIds={bloomedFlowers}
              onBloom={handleBloomFlower}
              reducedMotion={reducedMotion}
            />
          </group>

          {/* Scene 5: Birthday Celebration Cake */}
          <BirthdayCake
            position={[0, -0.7, -34.5]}
            wishMade={wishMade}
            reducedMotion={reducedMotion}
          />

          {/* Scene 7: Finale Starry Heart */}
          <MagicalHeart
            position={[0, 1.5, -56]}
            count={Math.max(180, Math.round(420 * scale))}
            reducedMotion={reducedMotion}
          />
        </group>
      )}
    </>
  );
}
