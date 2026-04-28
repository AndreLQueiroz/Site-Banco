import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, RoundedBox, Text } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function CardModel() {
  const cardRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!cardRef.current) return;

    cardRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.35;
    cardRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6) * 0.12;
  });

  return (
    <Float speed={2.2} rotationIntensity={0.4} floatIntensity={1.5}>
      <group ref={cardRef}>
        <RoundedBox args={[4.2, 2.65, 0.16]} radius={0.18} smoothness={8}>
          <meshStandardMaterial
            color="#ff5a00"
            metalness={0.55}
            roughness={0.22}
          />
        </RoundedBox>

        <RoundedBox position={[-1.45, 0.75, 0.12]} args={[0.6, 0.42, 0.05]} radius={0.06}>
          <meshStandardMaterial color="#f5c16c" metalness={0.4} roughness={0.25} />
        </RoundedBox>

        <Text
          position={[-0.45, -0.15, 0.14]}
          fontSize={0.28}
          color="white"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.18}
        >
          VISION CARD
        </Text>

        <Text
          position={[-0.65, -0.75, 0.14]}
          fontSize={0.18}
          color="white"
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.25}
        >
          •••• 2048
        </Text>
      </group>
    </Float>
  );
}

export default function BankCard3D() {
  return (
    <div className="three-card-wrapper">
      <Canvas camera={{ position: [0, 0, 6], fov: 42 }}>
        <ambientLight intensity={1.4} />
        <directionalLight position={[4, 4, 4]} intensity={3} />
        <pointLight position={[-3, -2, 3]} intensity={3} color="#ff7a00" />

        <CardModel />

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}