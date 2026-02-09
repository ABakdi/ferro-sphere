import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { FerrofluidSphere } from './FerrofluidSphere';
import type { SceneProps } from '../types';

export const Scene: React.FC<SceneProps> = ({
  color1,
  color2,
  amplitude,
  frequency,
  speed,
  autoRotate,
  rotationSpeed
}) => {
  const sphereRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (autoRotate && sphereRef.current) {
      // Rotate on multiple axes for more interesting movement
      sphereRef.current.rotation.x += 0.01 * rotationSpeed;
      sphereRef.current.rotation.y += 0.015 * rotationSpeed;
      sphereRef.current.rotation.z += 0.005 * rotationSpeed;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4444ff" />
      
      <group ref={sphereRef}>
        <FerrofluidSphere 
          color1={color1}
          color2={color2}
          amplitude={amplitude}
          frequency={frequency}
          speed={speed}
        />
      </group>

      {/* OrbitControls for mouse/touch rotation */}
      <OrbitControls 
        enableZoom={true}
        enablePan={false}
        minDistance={2}
        maxDistance={10}
        enableDamping={true}
        dampingFactor={0.05}
        rotateSpeed={0.5}
        zoomSpeed={0.8}
        enableRotate={!autoRotate}
        minPolarAngle={0}
        maxPolarAngle={Math.PI}
        minAzimuthAngle={-Infinity}
        maxAzimuthAngle={Infinity}
      />
    </>
  );
};