import React from 'react';
import type { InfoPanelProps } from '../types';

export const InfoPanel: React.FC<InfoPanelProps> = ({ title, description }) => {
  return (
    <div style={{
      position: 'absolute',
      top: '20px',
      left: '20px',
      color: 'white',
      fontFamily: 'monospace',
      fontSize: '14px',
      backgroundColor: 'rgba(0,0,0,0.5)',
      padding: '10px',
      borderRadius: '5px',
      backdropFilter: 'blur(5px)',
      border: '1px solid rgba(255,255,255,0.1)'
    }}>
      <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
        {title}
      </div>
      <div style={{ fontSize: '12px', opacity: 0.8 }}>
        {description}
      </div>
    </div>
  );
};