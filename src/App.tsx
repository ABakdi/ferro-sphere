import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { Scene } from './components/Scene';
import { ControlPanel } from './components/ControlPanel';
import { InfoPanel } from './components/InfoPanel';

const App: React.FC = () => {
  // Parse URL parameters on initial load
  const getInitialState = () => {
    const params = new URLSearchParams(window.location.search);
    
    return {
      color1: params.get('color1') ? `#${params.get('color1')}` : '#000000',
      color2: params.get('color2') ? `#${params.get('color2')}` : '#ffffff',
      amplitude: params.get('amplitude') ? parseFloat(params.get('amplitude')!) : 0.3,
      frequency: params.get('frequency') ? parseFloat(params.get('frequency')!) : 2.0,
      speed: params.get('speed') ? parseFloat(params.get('speed')!) : 1.0,
      autoRotate: params.get('autoRotate') !== null ? params.get('autoRotate') === 'true' : true,
      rotationSpeed: params.get('rotationSpeed') ? parseFloat(params.get('rotationSpeed')!) : 0.5,
      backgroundColor: params.get('backgroundColor') ? `#${params.get('backgroundColor')}` : '#000000'
    };
  };

  const initialState = getInitialState();
  const [color1, setColor1] = useState(initialState.color1);
  const [color2, setColor2] = useState(initialState.color2);
  const [amplitude, setAmplitude] = useState(initialState.amplitude);
  const [frequency, setFrequency] = useState(initialState.frequency);
  const [speed, setSpeed] = useState(initialState.speed);
  const [autoRotate, setAutoRotate] = useState(initialState.autoRotate);
  const [rotationSpeed, setRotationSpeed] = useState(initialState.rotationSpeed);
  const [backgroundColor, setBackgroundColor] = useState(initialState.backgroundColor);

  const handleReset = () => {
    setColor1('#000000');
    setColor2('#ffffff');
    setAmplitude(0.3);
    setFrequency(2.0);
    setSpeed(1.0);
    setAutoRotate(true);
    setRotationSpeed(0.5);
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
          rotationSpeed={rotationSpeed}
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
        rotationSpeed={rotationSpeed}
        backgroundColor={backgroundColor}
        onColor1Change={setColor1}
        onColor2Change={setColor2}
        onAmplitudeChange={setAmplitude}
        onFrequencyChange={setFrequency}
        onSpeedChange={setSpeed}
        onAutoRotateChange={setAutoRotate}
        onRotationSpeedChange={setRotationSpeed}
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