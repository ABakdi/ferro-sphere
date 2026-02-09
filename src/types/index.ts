import type { ReactNode } from 'react';

// Ferrofluid sphere props
export interface FerrofluidSphereProps {
  color1: string;
  color2: string;
  amplitude: number;
  frequency: number;
  speed: number;
}

// Scene props
export interface SceneProps extends FerrofluidSphereProps {
  autoRotate: boolean;
  rotationSpeed: number;
  backgroundColor: string;
}

// Control panel props
export interface ControlPanelProps {
  color1: string;
  color2: string;
  amplitude: number;
  frequency: number;
  speed: number;
  autoRotate: boolean;
  rotationSpeed: number;
  backgroundColor: string;
  onColor1Change: (color: string) => void;
  onColor2Change: (color: string) => void;
  onAmplitudeChange: (value: number) => void;
  onFrequencyChange: (value: number) => void;
  onSpeedChange: (value: number) => void;
  onAutoRotateChange: (value: boolean) => void;
  onRotationSpeedChange: (value: number) => void;
  onBackgroundColorChange: (color: string) => void;
  onReset: () => void;
}

// Info panel props
export interface InfoPanelProps {
  title: string;
  description: string;
}

// Control group props
export interface ControlGroupProps {
  label: string;
  children: ReactNode;
}

// Color input props
export interface ColorInputProps {
  value: string;
  onChange: (value: string) => void;
}

// Slider props
export interface SliderProps {
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}

// Checkbox props
export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description: string;
}

// Reset button props
export interface ResetButtonProps {
  onClick: () => void;
}

// Share button props
export interface ShareButtonProps {
  color1: string;
  color2: string;
  amplitude: number;
  frequency: number;
  speed: number;
  autoRotate: boolean;
  rotationSpeed: number;
  backgroundColor: string;
}