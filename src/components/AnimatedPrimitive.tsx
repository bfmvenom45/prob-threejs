import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import { useSceneContext } from '../context/SceneContext'

interface AnimatedPrimitiveProps {
  type: 'box' | 'sphere' | 'cylinder'
  position?: [number, number, number]
}

const AnimatedPrimitive: React.FC<AnimatedPrimitiveProps> = ({ 
  type, 
  position = [0, 0, 0] 
}) => {
  const groupRef = useRef<Group>(null)
  const { animations, material, scale } = useSceneContext()

  // Animation loop
  useFrame((state) => {
    if (!groupRef.current) return
    
    const time = state.clock.getElapsedTime() * animations.speed
    
    // Rotation animation
    if (animations.rotate) {
      groupRef.current.rotation.y = time * 0.5
    }
    
    // Bounce animation
    if (animations.bounce) {
      groupRef.current.position.y = position[1] + Math.sin(time * 2) * 0.2
    } else {
      groupRef.current.position.y = position[1]
    }
    
    // Pulse animation (scale)
    if (animations.pulse) {
      const scale = 1 + Math.sin(time * 3) * 0.1
      groupRef.current.scale.setScalar(scale)
    } else {
      groupRef.current.scale.setScalar(1)
    }
  })

  const renderGeometry = () => {
    switch (type) {
      case 'sphere':
        return <sphereGeometry args={[1, 32, 32]} />
      case 'cylinder':
        return <cylinderGeometry args={[1, 1, 2, 32]} />
      default:
        return <boxGeometry args={[1, 1, 1]} />
    }
  }

  return (
    <group 
      ref={groupRef} 
      position={position}
      scale={scale.uniform ? [scale.x, scale.x, scale.x] : [scale.x, scale.y, scale.z]}
    >
      <mesh castShadow receiveShadow>
        {renderGeometry()}
        <meshStandardMaterial 
          color={material.color}
          metalness={material.metalness}
          roughness={material.roughness}
          wireframe={material.wireframe}
        />
      </mesh>
    </group>
  )
}

export default AnimatedPrimitive
