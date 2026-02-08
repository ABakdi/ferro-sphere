# Ferrofluid Sphere Simulation

A mesmerizing interactive 3D ferrofluid sphere simulation built with React Three Fiber and custom GLSL shaders. Features organic vibrations, customizable colors, and intuitive controls.

## ✨ Features

- **Organic Ferrofluid Animation**: Realistic vibrating ferrofluid effect using simplex noise
- **Custom Color Mixing**: Random color distribution across the entire surface
- **Interactive Controls**: Real-time adjustment of colors, vibration scale, frequency, and speed
- **Rotation Modes**: Switch between automatic rotation and manual mouse control
- **Metallic Surface**: Physically-based rendering with metallic sheen and specular highlights
- **Responsive Design**: Optimized for various screen sizes

## 🎮 Controls

### Visual Controls
- **Primary Color**: Main color of the ferrofluid surface
- **Secondary Color**: Accent color that mixes randomly across the surface
- **Vibration Scale**: Amplitude of the organic vibrations (0.1 - 1.0)
- **Frequency**: Density of the vibration patterns (0.5 - 5.0)
- **Speed**: Animation playback speed (0.1x - 3.0x)

### Interaction
- **Auto Rotation**: Toggle between automatic and manual rotation
- **Mouse Control** (when auto-rotate is off): Click and drag to rotate
- **Zoom**: Scroll to zoom in/out
- **Reset**: Return all settings to default values

## 🛠️ Technical Architecture

### Component Structure
```
src/
├── components/
│   ├── FerrofluidSphere.tsx    # Main sphere component with shaders
│   ├── Scene.tsx               # 3D scene setup and lighting
│   ├── ControlPanel.tsx        # Interactive control interface
│   ├── InfoPanel.tsx           # Information display
│   └── index.ts                # Component exports
├── types/
│   └── index.ts                # TypeScript type definitions
└── App.tsx                     # Main application component
```

### Key Technologies
- **React Three Fiber**: React renderer for Three.js
- **React Three Drei**: Useful helpers for R3F
- **GLSL Shaders**: Custom vertex and fragment shaders for ferrofluid effect
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and development server

### Shader Implementation
- **Vertex Shader**: Creates organic displacement using multiple layers of simplex noise
- **Fragment Shader**: Implements random color mixing with metallic surface properties
- **Uniform Updates**: Real-time parameter updates through React hooks

## 🎨 Visual Effects

### Ferrofluid Simulation
- Multi-layered simplex noise for organic patterns
- Time-based animation with configurable speed
- Pulsating amplitude for dynamic effect
- Surface displacement along vertex normals

### Color Mixing
- Multiple noise patterns for random distribution
- Position-based color variation
- Normal-aware color blending
- Displacement-influenced color mixing

### Surface Properties
- Fresnel reflection for metallic appearance
- Specular highlights for realistic lighting
- Physically-based rendering workflow
- Custom tone mapping for visual quality

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation
```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd ferro-sphere

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production
```bash
# Build the application
npm run build

# Preview production build
npm run preview
```

## 🎯 Usage Tips

### Color Combinations
- **Classic Ferrofluid**: Black (#000000) & White (#ffffff)
- **Oceanic**: Deep Blue (#001f3f) & Cyan (#0074d9)
- **Cosmic**: Purple (#2c003e) & Magenta (#ff00ff)
- **Fire**: Dark Red (#8b0000) & Orange (#ffa500)
- **Arctic**: Navy (#001a33) & Light Blue (#00ccff)

### Animation Settings
- **Subtle Effect**: Low amplitude (0.1-0.2), medium frequency (2.0)
- **Dynamic Effect**: High amplitude (0.5-0.8), high frequency (3.0-4.0)
- **Calm Effect**: Low amplitude (0.1-0.3), low frequency (0.5-1.5)

### Performance Optimization
- Reduce sphere subdivisions if experiencing performance issues
- Lower frequency values for smoother animation on older devices
- Use auto-rotate mode for better performance during extended viewing

## 🔧 Customization

### Adding New Controls
1. Update the `ControlPanelProps` interface in `types/index.ts`
2. Add new controls to `ControlPanel.tsx`
3. Pass props through the component hierarchy
4. Update shader uniforms if affecting visual properties

### Modifying Shader Effects
- Edit vertex shader in `FerrofluidSphere.tsx` for vibration patterns
- Edit fragment shader in `FerrofluidSphere.tsx` for color and surface effects
- Add new uniforms for additional controllable parameters

### Extending Component Architecture
- Follow the existing pattern for new components
- Use TypeScript interfaces for prop definitions
- Export components through the index file for clean imports

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- React Three Fiber team for the amazing 3D React framework
- Three.js community for the powerful 3D graphics library
- GLSL shader community for noise algorithms and techniques
- Ferrofluid artists and scientists for inspiration

---

**Enjoy the mesmerizing ferrofluid experience! 🌊✨**