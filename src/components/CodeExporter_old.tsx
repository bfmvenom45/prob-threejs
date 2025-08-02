import React, { useState } from 'react'
import { useSceneContext } from '../context/SceneContext'
import { useLanguage } from '../context/LanguageContext'

const CodeExporter: React.FC = () => {
  const { animations, material, lighting, modelUrl, sceneType } = useSceneCont  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert(t('export.copied'))
    })
  }
  
  return (
    <div className="code-exporter">
      <h5>{t('export.title')}</h5>
      <p>{t('export.description')}</p>
      <div className="export-buttons">
        <button 
          onClick={() => setShowModal(true)}
          className="export-button"
        >
          👁️ {t('export.view')}
        </button> } = useLanguage()
  const [showModal, setShowModal] = useState(false)
  
  const generateComponentCode = () => {
    if (sceneType === 'primitives') {
      return generatePrimitiveCode()
    } else {
      return generateModelCode()
    }
  }
  
  const generatePrimitiveCode = () => {
    return `import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'

interface AnimatedPrimitiveProps {
  type: 'box' | 'sphere' | 'cylinder'
  position?: [number, number, number]
}

const AnimatedPrimitive: React.FC<AnimatedPrimitiveProps> = ({ 
  type, 
  position = [0, 0, 0] 
}) => {
  const groupRef = useRef<Group>(null)
  
  // Animation settings
  const animations = ${JSON.stringify(animations, null, 2)}
  
  // Material settings
  const material = ${JSON.stringify(material, null, 2)}
  
  // Lighting settings
  const lighting = ${JSON.stringify(lighting, null, 2)}
  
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
    <group>
      {/* Lighting */}
      <ambientLight 
        intensity={lighting.ambientIntensity} 
        color={lighting.ambientColor} 
      />
      <directionalLight
        intensity={lighting.directionalIntensity}
        color={lighting.directionalColor}
        position={lighting.directionalPosition}
        castShadow={lighting.shadows}
      />
      
      {/* Animated Primitive */}
      <group ref={groupRef} position={position}>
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
    </group>
  )
}

export default AnimatedPrimitive

// Usage example:
// <AnimatedPrimitive type="box" position={[0, 0, 0]} />
// <AnimatedPrimitive type="sphere" position={[2, 0, 0]} />
// <AnimatedPrimitive type="cylinder" position={[-2, 0, 0]} />`
  }
  
  const generateModelCode = () => {
    const componentName = modelUrl ? 
      `${modelUrl.split('/').pop()?.replace(/\.[^/.]+$/, '') || 'Model'}Component` : 
      'MyModelComponent'
    
    return `import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import * as THREE from 'three'

interface ${componentName}Props {
  url: string
  position?: [number, number, number]
}

const ${componentName}: React.FC<${componentName}Props> = ({ 
  url, 
  position = [0, 0, 0] 
}) => {
  const groupRef = useRef<Group>(null)
  const gltfResult = useGLTF(url)
  
  // Animation settings
  const animations = ${JSON.stringify(animations, null, 2)}
  
  // Material settings
  const material = ${JSON.stringify(material, null, 2)}
  
  // Lighting settings
  const lighting = ${JSON.stringify(lighting, null, 2)}
  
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
  
  // Apply materials to model
  React.useEffect(() => {
    if (gltfResult.scene) {
      gltfResult.scene.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
          child.material.color.set(material.color)
          child.material.metalness = material.metalness
          child.material.roughness = material.roughness
          child.material.wireframe = material.wireframe
        }
      })
    }
  }, [gltfResult.scene, material])
  
  return (
    <group>
      {/* Lighting */}
      <ambientLight 
        intensity={lighting.ambientIntensity} 
        color={lighting.ambientColor} 
      />
      <directionalLight
        intensity={lighting.directionalIntensity}
        color={lighting.directionalColor}
        position={lighting.directionalPosition}
        castShadow={lighting.shadows}
      />
      
      {/* Model */}
      <group ref={groupRef} position={position}>
        <primitive object={gltfResult.scene} />
      </group>
    </group>
  )
}

export default ${componentName}

// Usage example:
// <${componentName} url="/models/your-model.gltf" position={[0, 0, 0]} />`
  }
  
  const generateSceneCode = () => {
    if (sceneType === 'primitives') {
      return `import React from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import AnimatedPrimitive from './AnimatedPrimitive'

const Scene: React.FC = () => {
  return (
    <Canvas 
      shadows 
      camera={{ position: [3, 3, 3], fov: 75 }}
      style={{ width: '100vw', height: '100vh' }}
    >
      {/* Multiple primitive examples */}
      <AnimatedPrimitive type="box" position={[-2, 0, 0]} />
      <AnimatedPrimitive type="sphere" position={[0, 0, 0]} />
      <AnimatedPrimitive type="cylinder" position={[2, 0, 0]} />
      
      {/* Ground plane for shadows */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
        <planeGeometry args={[10, 10]} />
        <shadowMaterial transparent opacity={0.4} />
      </mesh>
      
      <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
    </Canvas>
  )
}

export default Scene`
    } else {
      return `import React from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import MyModelComponent from './MyModelComponent'

const Scene: React.FC = () => {
  return (
    <Canvas 
      shadows 
      camera={{ position: [3, 3, 3], fov: 75 }}
      style={{ width: '100vw', height: '100vh' }}
    >
      <MyModelComponent url="${modelUrl}" position={[0, 0, 0]} />
      <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
    </Canvas>
  )
}

export default Scene`
    }
  }
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('Код скопійований в буфер обміну!')
    })
  }
  
  return (
    <div className="code-exporter">
      <h5>Експорт коду</h5>
      <p>Скопіюйте налаштування та анімації для використання в інших проектах</p>
      <div className="export-buttons">
        <button 
          onClick={() => setShowModal(true)}
          className="export-button"
        >
          �️ Переглянути код
        </button>
        <button 
          onClick={() => copyToClipboard(generateComponentCode())}
          className="export-button"
        >
          � Копіювати компонент
        </button>
        <button 
          onClick={() => copyToClipboard(generateSceneCode())}
          className="export-button"
        >
          🎬 Копіювати сцену
        </button>
        <button 
          onClick={() => copyToClipboard(JSON.stringify({ animations, material, lighting }, null, 2))}
          className="export-button"
        >
          ⚙️ Тільки налаштування JSON
        </button>
      </div>
      
      {showModal && (
        <div className="code-modal">
          <div className="code-modal-content">
            <div className="code-modal-header">
              <h3>Згенерований код компонента</h3>
              <button 
                onClick={() => setShowModal(false)}
                className="close-button"
              >
                ✕
              </button>
            </div>
            <div className="code-modal-body">
              <pre>
                <code>{generateComponentCode()}</code>
              </pre>
            </div>
            <div className="code-modal-footer">
              <button 
                onClick={() => copyToClipboard(generateComponentCode())}
                className="copy-button"
              >
                📋 Копіювати
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CodeExporter
