import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import * as THREE from 'three';
import type { FerrofluidSphereProps } from '../types';

// Custom shader material for the ferrofluid effect
export const FerrofluidMaterial = THREE.ShaderMaterial;

// Vertex Shader - creates the vibrations
const vertexShader = `
  uniform float time;
  uniform float amplitude;
  uniform float frequency;
  
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vOriginalPosition;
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
    vOriginalPosition = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

// Fragment Shader - creates the ferrofluid appearance
const fragmentShader = `
  uniform float time;
  uniform vec3 color1;
  uniform vec3 color2;
  uniform float metalness;
  uniform float roughness;
  
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vOriginalPosition;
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
    
    // Create fixed world coordinates that don't change with rotation
    // We normalize to sphere surface to create consistent patterns
    vec3 fixedPos = normalize(vOriginalPosition);
    
    // Create multiple noise patterns for random color mixing using fixed coordinates
    vec2 pos1 = fixedPos.xy * 5.0 + time * 0.5;
    vec2 pos2 = fixedPos.yz * 8.0 - time * 0.3;
    vec2 pos3 = fixedPos.xz * 6.0 + time * 0.4;
    
    float noise1 = noise(pos1);
    float noise2 = noise(pos2);
    float noise3 = noise(pos3);
    
    // Create position-based variation using fixed coordinates
    float posPattern = sin(fixedPos.x * 10.0 + time) * 
                      cos(fixedPos.y * 8.0 + time * 1.2) * 
                      sin(fixedPos.z * 12.0 + time * 0.8);
    
    // Create normal-based variation
    float normalPattern = dot(vNormal, vec3(1.0, 1.0, 1.0)) * 0.5 + 0.5;
    
    // Create displacement-based variation
    float displacementPattern = smoothstep(-0.3, 0.3, vDisplacement);
    
    // Mix all patterns for random color distribution
    float colorMix = noise1 * 0.25;
    colorMix += noise2 * 0.25;
    colorMix += noise3 * 0.2;
    colorMix += (posPattern * 0.5 + 0.5) * 0.15;
    colorMix += normalPattern * 0.1;
    colorMix += displacementPattern * 0.05;
    
    // Add more variation with additional noise layers using fixed coordinates
    float extraNoise1 = noise(fixedPos.xy * 12.0 + time * 0.7);
    float extraNoise2 = noise(fixedPos.yz * 15.0 - time * 0.4);
    colorMix += (extraNoise1 + extraNoise2) * 0.1;
    
    // Clamp to valid range
    colorMix = clamp(colorMix, 0.0, 1.0);
    
    // Mix colors based on the combined patterns - ONLY color1 and color2
    vec3 color = mix(color1, color2, colorMix);
    
    // Add metallic reflection using the mixed colors, not white
    float f = fresnel(viewDir, vNormal);
    vec3 metallicColor = mix(color1, color2, f * 0.6);
    color = mix(color, metallicColor, f * 0.4);
    
    // Create specular highlights using the mixed colors
    vec3 lightDir = normalize(vec3(1.0, 1.0, 1.0));
    float spec = pow(max(dot(reflect(-lightDir, vNormal), viewDir), 0.0), 32.0);
    vec3 specularColor = mix(color1, color2, 0.7);
    color += specularColor * spec * 0.3;
    
    gl_FragColor = vec4(color, 1.0);
    
    // Set material properties for Three.js PBR
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export const createFerrofluidMaterial = (props: {
  color1: string;
  color2: string;
  amplitude: number;
  frequency: number;
}) => {
  return new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      amplitude: { value: props.amplitude },
      frequency: { value: props.frequency },
      color1: { value: new THREE.Color(props.color1) },
      color2: { value: new THREE.Color(props.color2) },
      metalness: { value: 0.9 },
      roughness: { value: 0.1 }
    },
    vertexShader,
    fragmentShader
  });
};



export const FerrofluidSphere: React.FC<FerrofluidSphereProps> = ({
  color1,
  color2,
  amplitude,
  frequency,
  speed
}) => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const sphereRef = useRef<THREE.Mesh>(null);

  // Update material uniforms when props change
  useEffect(() => {
    if (materialRef.current) {
      const material = materialRef.current;
      material.uniforms.color1.value = new THREE.Color(color1);
      material.uniforms.color2.value = new THREE.Color(color2);
      material.uniforms.frequency.value = frequency;
      material.needsUpdate = true;
    }
  }, [color1, color2, frequency]);

  useFrame((state) => {
    if (materialRef.current) {
      const material = materialRef.current;
      
      // Update time
      material.uniforms.time.value = state.clock.elapsedTime * speed;

      // Update amplitude with pulsating effect
      material.uniforms.amplitude.value = amplitude + 
        Math.sin(state.clock.elapsedTime * 0.5 * speed) * amplitude * 0.2;
    }
  });

  return (
    <Sphere ref={sphereRef} args={[1.5, 256, 256]}>
      <primitive
        object={createFerrofluidMaterial({
          color1,
          color2,
          amplitude,
          frequency
        })}
        ref={materialRef}
        attach="material"
      />
    </Sphere>
  );
};