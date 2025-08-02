import { useRef, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import CleanGLTF from './CleanGLTF'
import * as THREE from 'three'

interface SafeGLTFModelProps {
  url: string
  position?: [number, number, number]
  scale?: number | [number, number, number]
  rotation?: [number, number, number]
  animate?: boolean
}

const SafeModelContent = ({ 
  url, 
  position = [0, 0, 0], 
  scale = 1, 
  rotation = [0, 0, 0],
  animate = false 
}: SafeGLTFModelProps) => {
  const modelRef = useRef<THREE.Group>(null)

  // Анимация модели
  useFrame((state) => {
    if (animate && modelRef.current) {
      const time = state.clock.getElapsedTime()
      modelRef.current.rotation.y = time * 0.5
    }
  })

  return (
    <CleanGLTF url={url}>
      {(cleanedScene) => (
        <group 
          ref={modelRef}
          position={position} 
          scale={scale} 
          rotation={rotation}
        >
          <primitive object={cleanedScene} />
        </group>
      )}
    </CleanGLTF>
  )
}

const SafeGLTFModel = (props: SafeGLTFModelProps) => {
  return (
    <Suspense fallback={
      <Html center>
        <div style={{ 
          color: 'white', 
          textAlign: 'center',
          background: 'rgba(0, 0, 0, 0.7)',
          padding: '1rem',
          borderRadius: '8px',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <div>Загрузка модели...</div>
          <div style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: '0.5rem' }}>
            {props.url}
          </div>
        </div>
      </Html>
    }>
      <SafeModelContent {...props} />
    </Suspense>
  )
}

export default SafeGLTFModel
