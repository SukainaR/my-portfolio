import { Canvas, useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import { useRef } from 'react';

function RotatingCube() {
  const meshRef = useRef(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.005;
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#10b981" wireframe={false} />
    </mesh>
  );
}

export default function ThreeScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <directionalLight position={[-5, -5, 5]} intensity={0.5} />
      <RotatingCube />
    </Canvas>
  );
}