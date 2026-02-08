import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, extend } from '@react-three/fiber';
import { Sphere, shaderMaterial, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Custom shader material for the ferrofluid effect
const FerrofluidMaterial = shaderMaterial(
  {
    time: 0,
    amplitude: 0.3,
    frequency: 2.0,
    color1: new THREE.Color('#000000'),
    color2: new THREE.Color('#ffffff'),
    metalness: 0.9,
    roughness: 0.1
  },
  // Vertex Shader - creates the vibrations
  `
    uniform float time;
    uniform float amplitude;
    uniform float frequency;
    
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying float vDisplacement;
    
    // Simplex noise function for organic patterns
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }
    
    float snoise(vec2 v) {
      const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                         -0.577350269189626, 0.024390243902439);
      vec2 i  = floor(v + dot(v, C.yy));
      vec2 x0 = v - i + dot(i, C.xx);
      vec2 i1;
      i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod289(i);
      vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
        + i.x + vec3(0.0, i1.x, 1.0));
      vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
        dot(x12.zw,x12.zw)), 0.0);
      m = m*m;
      m = m*m;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
      vec3 g;
      g.x  = a0.x  * x0.x  + h.x  * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }
    
    void main() {
      vNormal = normalize(normalMatrix * normal);
      vec3 pos = position;
      
      // Create organic displacement using multiple layers of noise
      float t = time * 0.5;
      float noise1 = snoise(vec2(pos.x * frequency + t, pos.z * frequency));
      float noise2 = snoise(vec2(pos.y * frequency * 1.3 + t * 1.2, pos.x * frequency * 1.3));
      float noise3 = snoise(vec2(pos.z * frequency * 0.7 + t * 0.8, pos.y * frequency * 0.7));
      
      float displacement = (noise1 + noise2 + noise3) / 3.0;
      
      // Add larger wave-like patterns
      float wave1 = sin(pos.x * 3.0 + t * 1.5) * 0.1;
      float wave2 = cos(pos.y * 2.5 + t * 1.3) * 0.1;
      float wave3 = sin(pos.z * 2.0 + t * 1.1) * 0.1;
      
      displacement += (wave1 + wave2 + wave3) * 0.3;
      vDisplacement = displacement;
      
      // Apply displacement along normal
      pos += normal * displacement * amplitude;
      vPosition = pos;
      
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  // Fragment Shader - creates the black/white ferrofluid appearance
  `
    uniform float time;
    uniform vec3 color1;
    uniform vec3 color2;
    uniform float metalness;
    uniform float roughness;
    
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying float vDisplacement;
    
    // Simple 2D noise function
    float random(vec2 st) {
      return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
    }
    
    float noise(vec2 st) {
      vec2 i = floor(st);
      vec2 f = fract(st);
      
      float a = random(i);
      float b = random(i + vec2(1.0, 0.0));
      float c = random(i + vec2(0.0, 1.0));
      float d = random(i + vec2(1.0, 1.0));
      
      vec2 u = f * f * (3.0 - 2.0 * f);
      
      return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
    }
    
    // Function to create metallic sheen
    float fresnel(vec3 viewDir, vec3 normal) {
      return pow(1.0 - dot(normalize(viewDir), normalize(normal)), 3.0);
    }
    
    void main() {
      vec3 viewDir = normalize(-vPosition);
      
      // Create multiple noise patterns for random color mixing
      vec2 pos1 = vPosition.xy * 5.0 + time * 0.5;
      vec2 pos2 = vPosition.yz * 8.0 - time * 0.3;
      vec2 pos3 = vPosition.xz * 6.0 + time * 0.4;
      
      float noise1 = noise(pos1);
      float noise2 = noise(pos2);
      float noise3 = noise(pos3);
      
      // Create position-based variation
      float posPattern = sin(vPosition.x * 10.0 + time) * 
                        cos(vPosition.y * 8.0 + time * 1.2) * 
                        sin(vPosition.z * 12.0 + time * 0.8);
      
      // Create normal-based variation
      float normalPattern = dot(vNormal, vec3(1.0, 1.0, 1.0)) * 0.5 + 0.5;
      
      // Create displacement-based variation
      float displacementPattern = smoothstep(-0.3, 0.3, vDisplacement);
      
      // Mix all patterns for random color distribution
      float colorMix = noise1 * 0.3;
      colorMix += noise2 * 0.3;
      colorMix += noise3 * 0.2;
      colorMix += (posPattern * 0.5 + 0.5) * 0.1;
      colorMix += normalPattern * 0.05;
      colorMix += displacementPattern * 0.05;
      
      // Clamp to valid range
      colorMix = clamp(colorMix, 0.0, 1.0);
      
      // Mix colors based on the combined patterns
      vec3 color = mix(color1, color2, colorMix);
      
      // Add metallic reflection
      float f = fresnel(viewDir, vNormal);
      color = mix(color, vec3(1.0), f * 0.3);
      
      // Create specular highlights
      vec3 lightDir = normalize(vec3(1.0, 1.0, 1.0));
      float spec = pow(max(dot(reflect(-lightDir, vNormal), viewDir), 0.0), 32.0);
      color += vec3(spec * 0.5);
      
      gl_FragColor = vec4(color, 1.0);
      
      // Set material properties for Three.js PBR
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `
);

// Extend the material to make it available in JSX
extend({ FerrofluidMaterial });

const FerrofluidSphere = ({ 
  color1 = '#000000', 
  color2 = '#ffffff', 
  amplitude = 0.3, 
  frequency = 2.0, 
  speed = 1.0 
}) => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const sphereRef = useRef<THREE.Mesh>(null);

  // Update material uniforms when props change
  useEffect(() => {
    if (materialRef.current) {
      const material = materialRef.current as any;
      material.uniforms.color1.value = new THREE.Color(color1);
      material.uniforms.color2.value = new THREE.Color(color2);
      material.uniforms.frequency.value = frequency;
      material.needsUpdate = true;
    }
  }, [color1, color2, frequency]);

  useFrame((state) => {
    if (materialRef.current) {
      const material = materialRef.current as any;
      
      // Update time
      material.uniforms.time.value = state.clock.elapsedTime * speed;

      // Update amplitude with pulsating effect
      material.uniforms.amplitude.value = amplitude + Math.sin(state.clock.elapsedTime * 0.5 * speed) * amplitude * 0.2;
    }
  });

  return (
    <Sphere ref={sphereRef} args={[1.5, 256, 256]}>
      <primitive
        object={new FerrofluidMaterial({
          time: 0,
          amplitude: amplitude,
          frequency: frequency,
          color1: new THREE.Color(color1),
          color2: new THREE.Color(color2),
          metalness: 0.9,
          roughness: 0.1
        })}
        ref={materialRef}
        attach="material"
      />
    </Sphere>
  );
};

const Scene = ({ 
  color1, 
  color2, 
  amplitude, 
  frequency, 
  speed,
  autoRotate
}: { 
  color1: string; 
  color2: string; 
  amplitude: number; 
  frequency: number; 
  speed: number; 
  autoRotate: boolean;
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

      {/* Add a subtle background effect */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
        <planeGeometry args={[10, 10, 1, 1]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.8} />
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
      />
    </>
  );
};

const App = () => {
  const [color1, setColor1] = useState('#000000');
  const [color2, setColor2] = useState('#ffffff');
  const [amplitude, setAmplitude] = useState(0.3);
  const [frequency, setFrequency] = useState(2.0);
  const [speed, setSpeed] = useState(1.0);
  const [autoRotate, setAutoRotate] = useState(true);

  return (
    <div style={{ width: '100vw', height: '100vh', background: 'linear-gradient(to bottom, #000000, #1a1a2e)' }}>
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
        />
      </Canvas>

      {/* Control Panel */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        color: 'white',
        fontFamily: 'monospace',
        fontSize: '14px',
        backgroundColor: 'rgba(0,0,0,0.8)',
        padding: '20px',
        borderRadius: '10px',
        minWidth: '250px',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '15px', textAlign: 'center' }}>
          🎛️ Control Panel
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontSize: '12px' }}>
            Primary Color
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input
              type="color"
              value={color1}
              onChange={(e) => setColor1(e.target.value)}
              style={{ width: '50px', height: '30px', border: 'none', borderRadius: '5px' }}
            />
            <input
              type="text"
              value={color1}
              onChange={(e) => setColor1(e.target.value)}
              style={{ 
                flex: 1, 
                background: 'rgba(255,255,255,0.1)', 
                border: '1px solid rgba(255,255,255,0.3)', 
                color: 'white', 
                padding: '5px', 
                borderRadius: '5px',
                fontSize: '12px'
              }}
            />
          </div>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontSize: '12px' }}>
            Secondary Color
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input
              type="color"
              value={color2}
              onChange={(e) => setColor2(e.target.value)}
              style={{ width: '50px', height: '30px', border: 'none', borderRadius: '5px' }}
            />
            <input
              type="text"
              value={color2}
              onChange={(e) => setColor2(e.target.value)}
              style={{ 
                flex: 1, 
                background: 'rgba(255,255,255,0.1)', 
                border: '1px solid rgba(255,255,255,0.3)', 
                color: 'white', 
                padding: '5px', 
                borderRadius: '5px',
                fontSize: '12px'
              }}
            />
          </div>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontSize: '12px' }}>
            Vibration Scale: {amplitude.toFixed(2)}
          </label>
          <input
            type="range"
            min="0.1"
            max="1.0"
            step="0.05"
            value={amplitude}
            onChange={(e) => setAmplitude(parseFloat(e.target.value))}
            style={{ width: '100%', height: '5px', borderRadius: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontSize: '12px' }}>
            Frequency: {frequency.toFixed(1)}
          </label>
          <input
            type="range"
            min="0.5"
            max="5.0"
            step="0.1"
            value={frequency}
            onChange={(e) => setFrequency(parseFloat(e.target.value))}
            style={{ width: '100%', height: '5px', borderRadius: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontSize: '12px' }}>
            Speed: {speed.toFixed(1)}x
          </label>
          <input
            type="range"
            min="0.1"
            max="3.0"
            step="0.1"
            value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
            style={{ width: '100%', height: '5px', borderRadius: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={autoRotate}
              onChange={(e) => setAutoRotate(e.target.checked)}
              style={{ width: '16px', height: '16px' }}
            />
            Auto Rotation
          </label>
          <div style={{ fontSize: '11px', marginTop: '5px', opacity: 0.7 }}>
            {autoRotate ? '🔄 Sphere rotates automatically' : '🖱️ Use mouse to rotate'}
          </div>
        </div>

        <div style={{ marginTop: '20px', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.2)' }}>
          <button
            onClick={() => {
              setColor1('#000000');
              setColor2('#ffffff');
              setAmplitude(0.3);
              setFrequency(2.0);
              setSpeed(1.0);
              setAutoRotate(true);
            }}
            style={{
              width: '100%',
              padding: '8px',
              background: 'rgba(255,255,255,0.2)',
              border: '1px solid rgba(255,255,255,0.3)',
              color: 'white',
              borderRadius: '5px',
              cursor: 'pointer',
              fontSize: '12px',
              transition: 'background 0.3s'
            }}
            onMouseOver={(e) => (e.target as HTMLButtonElement).style.background = 'rgba(255,255,255,0.3)'}
            onMouseOut={(e) => (e.target as HTMLButtonElement).style.background = 'rgba(255,255,255,0.2)'}
          >
            🔄 Reset to Default
          </button>
        </div>
      </div>

      {/* Info Panel */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        color: 'white',
        fontFamily: 'monospace',
        fontSize: '14px',
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: '10px',
        borderRadius: '5px'
      }}>
        <div>Ferrofluid Sphere Simulation</div>
        <div style={{ fontSize: '12px', marginTop: '5px', opacity: 0.8 }}>
          Organic vibrations with customizable metallic surface
        </div>
      </div>
    </div>
  );
};

export default App;
