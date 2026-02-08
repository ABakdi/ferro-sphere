import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { Scene } from './components/Scene';
import { ControlPanel } from './components/ControlPanel';
import { InfoPanel } from './components/InfoPanel';

const App: React.FC = () => {
  const [color1, setColor1] = useState('#000000');
  const [color2, setColor2] = useState('#ffffff');
  const [amplitude, setAmplitude] = useState(0.3);
  const [frequency, setFrequency] = useState(2.0);
  const [speed, setSpeed] = useState(1.0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [backgroundColor, setBackgroundColor] = useState('#000000');

  const handleReset = () => {
    setColor1('#000000');
    setColor2('#ffffff');
    setAmplitude(0.3);
    setFrequency(2.0);
    setSpeed(1.0);
    setAutoRotate(true);
    setBackgroundColor('#000000');
  };

  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      background: backgroundColor,
      overflow: 'hidden',
      position: 'relative'
    }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        shadows
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2
        }}
      >
        <Scene 
          color1={color1}
          color2={color2}
          amplitude={amplitude}
          frequency={frequency}
          speed={speed}
          autoRotate={autoRotate}
          backgroundColor={backgroundColor}
        />
      </Canvas>

      <ControlPanel
        color1={color1}
        color2={color2}
        amplitude={amplitude}
        frequency={frequency}
        speed={speed}
        autoRotate={autoRotate}
        backgroundColor={backgroundColor}
        onColor1Change={setColor1}
        onColor2Change={setColor2}
        onAmplitudeChange={setAmplitude}
        onFrequencyChange={setFrequency}
        onSpeedChange={setSpeed}
        onAutoRotateChange={setAutoRotate}
        onBackgroundColorChange={setBackgroundColor}
        onReset={handleReset}
      />

      <InfoPanel
        title="Ferrofluid Sphere Simulation"
        description="Organic vibrations with customizable metallic surface"
      />
    </div>
  );
};

export default App;