import React from 'react';
import type { 
  ControlPanelProps,
  ControlGroupProps,
  ColorInputProps,
  SliderProps,
  CheckboxProps,
  ResetButtonProps,
  ShareButtonProps
} from '../types';

export const ControlPanel: React.FC<ControlPanelProps> = ({
  color1,
  color2,
  amplitude,
  frequency,
  speed,
  autoRotate,
  rotationSpeed,
  backgroundColor,
  onColor1Change,
  onColor2Change,
  onAmplitudeChange,
  onFrequencyChange,
  onSpeedChange,
  onAutoRotateChange,
  onRotationSpeedChange,
  onBackgroundColorChange,
  onReset
}) => {
  return (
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
      backdropFilter: 'blur(10px)',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)'
    }}>
      <div style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '15px', textAlign: 'center' }}>
        🎛️ Control Panel
      </div>
      
      <ControlGroup label="Primary Color">
        <ColorInput
          value={color1}
          onChange={onColor1Change}
        />
      </ControlGroup>

      <ControlGroup label="Secondary Color">
        <ColorInput
          value={color2}
          onChange={onColor2Change}
        />
      </ControlGroup>

      <ControlGroup label="Background Color">
        <ColorInput
          value={backgroundColor}
          onChange={onBackgroundColorChange}
        />
      </ControlGroup>

      <ControlGroup label={`Vibration Scale: ${amplitude.toFixed(2)}`}>
        <Slider
          min={0.1}
          max={1.0}
          step={0.05}
          value={amplitude}
          onChange={onAmplitudeChange}
        />
      </ControlGroup>

      <ControlGroup label={`Frequency: ${frequency.toFixed(1)}`}>
        <Slider
          min={0.5}
          max={5.0}
          step={0.1}
          value={frequency}
          onChange={onFrequencyChange}
        />
      </ControlGroup>

      <ControlGroup label={`Speed: ${speed.toFixed(1)}x`}>
        <Slider
          min={0.1}
          max={3.0}
          step={0.1}
          value={speed}
          onChange={onSpeedChange}
        />
      </ControlGroup>

      <ControlGroup label="Rotation">
        <Checkbox
          checked={autoRotate}
          onChange={onAutoRotateChange}
          label="Auto Rotation"
          description={autoRotate ? '🔄 Sphere rotates automatically' : '🖱️ Use mouse to rotate'}
        />
        {autoRotate && (
          <ControlGroup label={`Rotation Speed: ${rotationSpeed.toFixed(1)}x`}>
            <Slider
              min={0.1}
              max={2.0}
              step={0.1}
              value={rotationSpeed}
              onChange={onRotationSpeedChange}
            />
          </ControlGroup>
        )}
      </ControlGroup>

      <div style={{ marginTop: '20px', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.2)' }}>
        <ShareButton 
          color1={color1}
          color2={color2}
          amplitude={amplitude}
          frequency={frequency}
          speed={speed}
          autoRotate={autoRotate}
          rotationSpeed={rotationSpeed}
          backgroundColor={backgroundColor}
        />
        <ResetButton onClick={onReset} />
      </div>
    </div>
  );
};

const ControlGroup: React.FC<ControlGroupProps> = ({ label, children }) => (
  <div style={{ marginBottom: '15px' }}>
    <label style={{ display: 'block', marginBottom: '5px', fontSize: '12px' }}>
      {label}
    </label>
    {children}
  </div>
);

const ColorInput: React.FC<ColorInputProps> = ({ value, onChange }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
    <input
      type="color"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ 
        width: '50px', 
        height: '30px', 
        border: 'none', 
        borderRadius: '5px',
        cursor: 'pointer'
      }}
    />
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ 
        flex: 1, 
        background: 'rgba(255,255,255,0.1)', 
        border: '1px solid rgba(255,255,255,0.3)', 
        color: 'white', 
        padding: '5px', 
        borderRadius: '5px',
        fontSize: '12px',
        fontFamily: 'monospace'
      }}
    />
  </div>
);

const Slider: React.FC<SliderProps> = ({ min, max, step, value, onChange }) => (
  <input
    type="range"
    min={min}
    max={max}
    step={step}
    value={value}
    onChange={(e) => onChange(parseFloat(e.target.value))}
    style={{ 
      width: '100%', 
      height: '5px', 
      borderRadius: '5px',
      cursor: 'pointer',
      background: 'rgba(255,255,255,0.2)',
      outline: 'none'
    }}
  />
);

const Checkbox: React.FC<CheckboxProps> = ({ checked, onChange, label, description }) => (
  <div>
    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px', cursor: 'pointer' }}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
      />
      {label}
    </label>
    <div style={{ fontSize: '11px', marginTop: '5px', opacity: 0.7 }}>
      {description}
    </div>
  </div>
);

const ShareButton: React.FC<ShareButtonProps> = ({
  color1,
  color2,
  amplitude,
  frequency,
  speed,
  autoRotate,
  rotationSpeed,
  backgroundColor
}) => {
  const [isHovered, setIsHovered] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const handleShare = async () => {
    const params = new URLSearchParams({
      color1: color1.replace('#', ''),
      color2: color2.replace('#', ''),
      amplitude: amplitude.toString(),
      frequency: frequency.toString(),
      speed: speed.toString(),
      autoRotate: autoRotate.toString(),
      rotationSpeed: rotationSpeed.toString(),
      backgroundColor: backgroundColor.replace('#', '')
    });
    
    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy URL:', err);
    }
  };

  return (
    <button
      onClick={handleShare}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        width: '100%',
        padding: '8px',
        marginBottom: '10px',
        background: copied ? 'rgba(0,255,0,0.3)' : (isHovered ? 'rgba(100,200,255,0.3)' : 'rgba(100,200,255,0.2)'),
        border: '1px solid rgba(100,200,255,0.3)',
        color: 'white',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '12px',
        fontFamily: 'monospace',
        transition: 'background 0.3s, transform 0.2s',
        transform: isHovered ? 'translateY(-1px)' : 'translateY(0)'
      }}
    >
      {copied ? '✅ Link Copied!' : '🔗 Share Configuration'}
    </button>
  );
};

const ResetButton: React.FC<ResetButtonProps> = ({ onClick }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        width: '100%',
        padding: '8px',
        background: isHovered ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.2)',
        border: '1px solid rgba(255,255,255,0.3)',
        color: 'white',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '12px',
        fontFamily: 'monospace',
        transition: 'background 0.3s, transform 0.2s',
        transform: isHovered ? 'translateY(-1px)' : 'translateY(0)'
      }}
    >
      🔄 Reset to Default
    </button>
  );
};