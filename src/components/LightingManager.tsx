import React from 'react'
import { useSceneContext } from '../context/SceneContext'

const LightingManager: React.FC = () => {
  const { lighting } = useSceneContext()
  
  return (
    <group>
      {/* Ambient Light */}
      <ambientLight 
        intensity={lighting.ambientIntensity} 
        color={lighting.ambientColor} 
      />
      
      {/* Directional Light */}
      <directionalLight
        intensity={lighting.directionalIntensity}
        color={lighting.directionalColor}
        position={lighting.directionalPosition}
        castShadow={lighting.shadows}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
    </group>
  )
}

export default LightingManager
