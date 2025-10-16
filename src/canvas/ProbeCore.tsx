import { useRef } from "react";
import { Mesh, Group } from "three";
import { useFrame } from "@react-three/fiber";

interface ProbeCoreProps {
  stage: number;
}

export function ProbeCore({ stage = 0 }: ProbeCoreProps) {
  const coreRef = useRef<Mesh>(null);
  const ringRef = useRef<Mesh>(null);
  const innerRef = useRef<Mesh>(null);
  const particlesRef = useRef<Group>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Core subtle pulse
    if (coreRef.current) {
      const scale = 1 + Math.sin(time) * 0.03;
      coreRef.current.scale.setScalar(scale);
    }

    // Ring rotation (stage 1+)
    if (stage >= 1 && ringRef.current) {
      ringRef.current.rotation.z = time * 0.1;
    }

    // Inner geometry rotation (stage 2+)
    if (stage >= 2 && innerRef.current) {
      innerRef.current.rotation.x = time * 0.2;
      innerRef.current.rotation.y = time * 0.3;
    }

    // Particle field movement (stage 3+)
    if (stage >= 3 && particlesRef.current) {
      particlesRef.current.children.forEach((particle, i) => {
        const offset = i * 0.1;
        const radius = 0.8 + Math.sin(time + offset) * 0.2;
        const angle = time * 0.2 + offset;
        particle.position.x = Math.cos(angle) * radius;
        particle.position.y = Math.sin(angle) * radius;
      });
    }
  });

  return (
    <group>
      {/* Stage 0: Basic Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial
          color="#000000"
          emissive="#ffffff"
          emissiveIntensity={1.6}
          toneMapped={false}
          wireframe
        />
      </mesh>

      {/* Stage 1: Outer Ring */}
      {stage >= 1 && (
        <mesh ref={ringRef}>
          <torusGeometry args={[0.4, 0.015, 16, 32]} />
          <meshStandardMaterial
            color="#000000"
            emissive="#ffffff"
            emissiveIntensity={1}
            toneMapped={false}
          />
        </mesh>
      )}

      {/* Stage 2: Inner Rotating Geometry */}
      {stage >= 2 && (
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.15, 0]} />
          <meshStandardMaterial
            color="#000000"
            emissive="#00ffff"
            emissiveIntensity={0.6}
            wireframe
          />
        </mesh>
      )}

      {/* Stage 3: Particle Field */}
      {stage >= 3 && (
        <group ref={particlesRef}>
          {Array.from({ length: 12 }).map((_, i) => (
            <mesh key={i} position={[0, 0, 0]}>
              <sphereGeometry args={[0.02, 8, 8]} />
              <meshStandardMaterial
                color="#00ffff"
                emissive="#00ffff"
                emissiveIntensity={0.8}
                transparent
                opacity={0.4}
              />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}