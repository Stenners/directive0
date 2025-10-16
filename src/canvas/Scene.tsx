import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { ProbeCore } from "./ProbeCore";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
interface SceneProps {
  stage?: number;
}

export function Scene({ stage = 0 }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 50 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
    >
      {/* Clean Lighting */}
      <ambientLight intensity={0.2} color="#0a0a0a" />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
      <pointLight
        position={[0, 0, 2]}
        intensity={0.3}
        color="#00ffff"
        distance={8}
      />

      <Stars
        radius={50}
        depth={30}
        count={2000}
        factor={2}
        saturation={0}
        fade
        speed={0.3}
      />

      {/* Main Probe */}
      <ProbeCore stage={stage} />
      <EffectComposer>
        <Bloom intensity={0.3} />
      </EffectComposer>
    </Canvas>
  );
}
