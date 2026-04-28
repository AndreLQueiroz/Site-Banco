import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import {
  Sphere,
  MeshDistortMaterial,
  Stars,
  OrbitControls,
} from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import { TextureLoader } from 'three';

function Orb() {
  const mesh = useRef<THREE.Mesh>(null);

  const texture = useLoader(TextureLoader, '/textures/tech.webp');

  useFrame(() => {
    if (!mesh.current) return;

    mesh.current.rotation.y += 0.005;
    mesh.current.rotation.x += 0.002;
  });

  return (
    <Sphere ref={mesh} args={[1.4, 96, 96]}>
      <MeshDistortMaterial
  map={texture}
  distort={0.25}
  speed={2.6}
  roughness={0.2}
  metalness={0.7}
  emissive="#7d0ce754"
  emissiveIntensity={0.15}
/>
    </Sphere>
  );
}

function Rings() {
  const ringOne = useRef<THREE.Mesh>(null);
  const ringTwo = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (ringOne.current) ringOne.current.rotation.z += 0.006;
    if (ringTwo.current) ringTwo.current.rotation.z -= 0.004;
  });

  return (
    <>
      <mesh ref={ringOne} rotation={[1.25, 0.25, 0]}>
        <torusGeometry args={[1.9, 0.018, 16, 160]} />
        <meshStandardMaterial
          color="#ffb066"
          emissive="#ff6a00"
          emissiveIntensity={1.4}
          transparent
          opacity={0.9}
        />
      </mesh>

      <mesh ref={ringTwo} rotation={[1.05, -0.55, 0.8]}>
        <torusGeometry args={[2.25, 0.01, 16, 160]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ff8a00"
          emissiveIntensity={0.8}
          transparent
          opacity={0.45}
        />
      </mesh>
    </>
  );
}

export default function TechOrb() {
  return (
    <div className="tech-3d">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 4, 5]} intensity={2.8} />
        <pointLight position={[-3, -2, 3]} intensity={3} color="#ff6a00" />

        <Stars
          radius={80}
          depth={40}
          count={900}
          factor={3}
          saturation={0}
          fade
          speed={0.6}
        />

        <Orb />
        <Rings />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.6}
        />
      </Canvas>
    </div>
  );
}