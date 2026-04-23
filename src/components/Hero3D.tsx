import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, MeshDistortMaterial, ContactShadows } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import type { Mesh, Group } from 'three';

function Dumbbell() {
  const group = useRef<Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.4;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
  });

  return (
    <group ref={group} scale={1.1}>
      {/* Barre centrale */}
      <mesh castShadow>
        <cylinderGeometry args={[0.12, 0.12, 2.2, 32]} rotation={[0, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#f5f5f5" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Poids gauche */}
      <group position={[-1.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.55, 0.55, 0.3, 32]} />
          <meshStandardMaterial color="#f97316" metalness={0.4} roughness={0.35} emissive="#f97316" emissiveIntensity={0.15} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <torusGeometry args={[0.55, 0.03, 16, 32]} />
          <meshStandardMaterial color="#18181b" metalness={0.9} roughness={0.3} />
        </mesh>
      </group>
      {/* Poids droit */}
      <group position={[1.1, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.55, 0.55, 0.3, 32]} />
          <meshStandardMaterial color="#f97316" metalness={0.4} roughness={0.35} emissive="#f97316" emissiveIntensity={0.15} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <torusGeometry args={[0.55, 0.03, 16, 32]} />
          <meshStandardMaterial color="#18181b" metalness={0.9} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

function GlowOrb() {
  const mesh = useRef<Mesh>(null);
  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.15;
    mesh.current.rotation.z = state.clock.elapsedTime * 0.08;
  });
  return (
    <mesh ref={mesh} position={[0, 0, -3]} scale={2.5}>
      <sphereGeometry args={[1, 64, 64]} />
      <MeshDistortMaterial
        color="#f97316"
        distort={0.45}
        speed={1.2}
        roughness={0.2}
        transparent
        opacity={0.18}
      />
    </mesh>
  );
}

export function Hero3D() {
  return (
    <Canvas
      dpr={[1, 2]}
      shadows
      camera={{ position: [0, 0, 5], fov: 45 }}
      style={{ width: '100%', height: '100%' }}
    >
      <color attach="background" args={['#0a0a0b']} />
      <fog attach="fog" args={['#0a0a0b', 8, 18]} />

      <ambientLight intensity={0.4} />
      <directionalLight
        position={[4, 5, 3]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-4, -2, 3]} intensity={1.3} color="#f97316" />
      <pointLight position={[0, 3, -2]} intensity={0.8} color="#fdba74" />

      <Suspense fallback={null}>
        <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.9}>
          <Dumbbell />
        </Float>
        <GlowOrb />
        <ContactShadows position={[0, -1.4, 0]} opacity={0.35} scale={8} blur={2.5} />
        <Environment preset="sunset" />
      </Suspense>
    </Canvas>
  );
}
