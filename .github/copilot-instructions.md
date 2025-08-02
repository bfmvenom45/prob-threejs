# Copilot Instructions

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

This is an experimental Three.js project using React and Vite for testing different 3D models.

## Project Context
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **3D Library**: Three.js with React Three Fiber (@react-three/fiber)
- **Utilities**: @react-three/drei for common 3D components
- **Purpose**: Experimental playground for testing various 3D models

## Key Guidelines
- Use React Three Fiber for declarative 3D scene management
- Leverage @react-three/drei components when possible (OrbitControls, useGLTF, etc.)
- Keep 3D models in the `public/models/` directory
- Use TypeScript for type safety with Three.js objects
- Implement proper loading states for 3D models
- Consider performance optimizations for complex scenes

## Common Patterns
- Use `useGLTF` hook for loading GLTF/GLB models
- Implement `Suspense` boundaries for async model loading
- Use `OrbitControls` for camera interaction
- Apply proper lighting (ambient + directional)
- Use `useFrame` for animations and updates
