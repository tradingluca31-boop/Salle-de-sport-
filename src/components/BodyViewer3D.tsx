import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { Suspense, useRef, useState } from 'react';
import type { Group } from 'three';

/** Mannequin low-poly avec muscles cliquables qui s'illuminent selon la zone */
type Zone = 'ventre' | 'bras' | 'dos' | 'jambes' | null;

interface Props {
  onSelect?: (zone: Zone) => void;
  highlight?: Zone;
}

function Figure({ highlight, onSelect }: Props) {
  const group = useRef<Group>(null);
  const [hover, setHover] = useState<Zone>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
  });

  const col = (zone: Zone): string => {
    if (hover === zone) return '#fdba74';
    if (highlight === zone) return '#f97316';
    return '#3f3f46';
  };

  const active = (zone: Zone): number => (highlight === zone || hover === zone ? 0.45 : 0.1);

  return (
    <group ref={group} position={[0, -1.2, 0]} scale={1.05}>
      {/* Tête */}
      <mesh position={[0, 2.5, 0]}>
        <sphereGeometry args={[0.35, 24, 24]} />
        <meshStandardMaterial color="#52525b" roughness={0.6} />
      </mesh>
      {/* Cou */}
      <mesh position={[0, 2.15, 0]}>
        <cylinderGeometry args={[0.12, 0.15, 0.2, 16]} />
        <meshStandardMaterial color="#52525b" />
      </mesh>

      {/* Torse = dos (arrière) */}
      <mesh
        position={[0, 1.55, -0.05]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover('dos');
        }}
        onPointerOut={() => setHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect?.('dos');
        }}
      >
        <boxGeometry args={[0.95, 1.1, 0.35]} />
        <meshStandardMaterial
          color={col('dos')}
          emissive="#f97316"
          emissiveIntensity={active('dos')}
          roughness={0.5}
        />
      </mesh>

      {/* Ventre / abdos (avant) */}
      <mesh
        position={[0, 1, 0.15]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover('ventre');
        }}
        onPointerOut={() => setHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect?.('ventre');
        }}
      >
        <boxGeometry args={[0.85, 0.8, 0.2]} />
        <meshStandardMaterial
          color={col('ventre')}
          emissive="#f97316"
          emissiveIntensity={active('ventre')}
          roughness={0.5}
        />
      </mesh>

      {/* Bras gauche */}
      <mesh
        position={[-0.75, 1.55, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover('bras');
        }}
        onPointerOut={() => setHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect?.('bras');
        }}
      >
        <capsuleGeometry args={[0.16, 1, 8, 16]} />
        <meshStandardMaterial
          color={col('bras')}
          emissive="#f97316"
          emissiveIntensity={active('bras')}
        />
      </mesh>
      {/* Bras droit */}
      <mesh
        position={[0.75, 1.55, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover('bras');
        }}
        onPointerOut={() => setHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect?.('bras');
        }}
      >
        <capsuleGeometry args={[0.16, 1, 8, 16]} />
        <meshStandardMaterial
          color={col('bras')}
          emissive="#f97316"
          emissiveIntensity={active('bras')}
        />
      </mesh>

      {/* Bassin */}
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[0.8, 0.3, 0.35]} />
        <meshStandardMaterial color="#52525b" />
      </mesh>

      {/* Jambes */}
      <mesh
        position={[-0.22, -0.35, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover('jambes');
        }}
        onPointerOut={() => setHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect?.('jambes');
        }}
      >
        <capsuleGeometry args={[0.2, 1.3, 8, 16]} />
        <meshStandardMaterial
          color={col('jambes')}
          emissive="#f97316"
          emissiveIntensity={active('jambes')}
        />
      </mesh>
      <mesh
        position={[0.22, -0.35, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover('jambes');
        }}
        onPointerOut={() => setHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect?.('jambes');
        }}
      >
        <capsuleGeometry args={[0.2, 1.3, 8, 16]} />
        <meshStandardMaterial
          color={col('jambes')}
          emissive="#f97316"
          emissiveIntensity={active('jambes')}
        />
      </mesh>
    </group>
  );
}

export function BodyViewer3D({ onSelect, highlight }: Props) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 1, 5.5], fov: 38 }}>
      <color attach="background" args={['#0a0a0b']} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 4]} intensity={1.3} />
      <pointLight position={[-4, 2, 2]} intensity={1} color="#f97316" />
      <Suspense fallback={null}>
        <Figure highlight={highlight} onSelect={onSelect} />
        <Environment preset="sunset" />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
    </Canvas>
  );
}
