import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useEffect, useState } from 'react';

function PortfolioScene() {
  const coreRef = useRef(null);
  const groupRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setScale(0.7); // Mobile
      } else if (window.innerWidth < 1024) {
        setScale(0.85); // Tablet
      } else {
        setScale(1); // Desktop
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
    }

    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.3;
      coreRef.current.rotation.z += delta * 0.15;
    }
  });

  const orbitPoints = [
    [10, 4, 0],
    [-9, -3.5, 6],
    [0, 9, -9],
  ];

  const coreSize = 16 * scale;
  const orbitBoxSize = 3.2 * scale;
  const cameraZ = 22; //* scale;

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[4, 4, 4]} intensity={1.1} color="#10b981" />
      <pointLight position={[-3, -2, -4]} intensity={0.8} color="#6366F1" />
      <directionalLight position={[3, 4, 3]} intensity={0.7} color="#f8fafc" />

      <group ref={groupRef}>
        <mesh ref={coreRef} position={[0, 0, 0]}>
          <boxGeometry args={[coreSize, coreSize, coreSize]} />
          <meshPhysicalMaterial
            color="#10b981"
            emissive="#0f3d2e"
            emissiveIntensity={0.35}
            metalness={0.18}
            roughness={0.18}
            transmission={0.05}
            clearcoat={0.8}
            clearcoatRoughness={0.15}
          />
        </mesh>

        <mesh position={[0, 0, 0]} scale={1.04}>
          <boxGeometry args={[coreSize, coreSize, coreSize]} />
          <meshBasicMaterial color="#7dd3fc" wireframe transparent opacity={0.24} />
        </mesh>

        {orbitPoints.map(([x, y, z], index) => (
          <mesh key={`${x}-${y}-${z}`} position={[x * scale, y * scale, z * scale]}>
            <boxGeometry args={[orbitBoxSize, orbitBoxSize, orbitBoxSize]} />
            <meshStandardMaterial
              color={index % 2 === 0 ? '#10b981' : '#6366F1'}
              emissive={index % 2 === 0 ? '#0f3d2e' : '#182554'}
              emissiveIntensity={0.6}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

export default function ThreeScene() {
  const [cameraZ, setCameraZ] = useState(22);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCameraZ(15.4);
      } else if (window.innerWidth < 1024) {
        setCameraZ(18.7);
      } else {
        setCameraZ(22);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <Canvas camera={{ position: [0, 0, cameraZ] }} style={{ width: '100%', height: '100%' }} gl={{ antialias: true, alpha: true }}>
      <PortfolioScene />
    </Canvas>
  );
}