import { OrbitControls } from '@react-three/drei';
import { FerrofluidSphere } from './FerrofluidSphere';
import type { SceneProps } from '../types';

export const Scene: React.FC<SceneProps> = ({
  color1,
  color2,
  amplitude,
  frequency,
  speed,
  autoRotate,
  backgroundColor
}) => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4444ff" />
      
      <FerrofluidSphere 
        color1={color1}
        color2={color2}
        amplitude={amplitude}
        frequency={frequency}
        speed={speed}
      />

      {/* Background plane */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
        <planeGeometry args={[10, 10, 1, 1]} />
        <meshBasicMaterial color={backgroundColor} transparent opacity={0.8} />
      </mesh>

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
        autoRotate={autoRotate}
        autoRotateSpeed={0.5}
        minPolarAngle={0}
        maxPolarAngle={Math.PI}
        minAzimuthAngle={-Infinity}
        maxAzimuthAngle={Infinity}
      />
    </>
  );
};