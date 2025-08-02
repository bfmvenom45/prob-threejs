import { useGLTF } from '@react-three/drei'
import { useRef, useMemo, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

interface UltraSafeGLTFProps {
  url: string
  position?: [number, number, number]
  scale?: number | [number, number, number]
  rotation?: [number, number, number]
  animate?: boolean
}

const UltraSafeModelContent = ({ 
  url, 
  position = [0, 0, 0], 
  scale = 1, 
  rotation = [0, 0, 0],
  animate = false 
}: UltraSafeGLTFProps) => {
  const { scene } = useGLTF(url)
  const modelRef = useRef<THREE.Group>(null)

  // Создаём полностью новую геометрию только из Mesh объектов
  const rebuiltScene = useMemo(() => {
    const newGroup = new THREE.Group()
    const meshes: THREE.Mesh[] = []
    
    // Собираем только Mesh объекты
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh && child.geometry) {
        try {
          const newMesh = new THREE.Mesh(
            child.geometry.clone(),
            new THREE.MeshStandardMaterial({
              color: child.material instanceof THREE.MeshStandardMaterial && child.material.color
                ? child.material.color 
                : new THREE.Color(0x888888),
              roughness: 0.5,
              metalness: 0.1
            })
          )
          
          // Копируем трансформации
          newMesh.position.copy(child.getWorldPosition(new THREE.Vector3()))
          newMesh.rotation.copy(child.rotation)
          newMesh.scale.copy(child.scale)
          
          newMesh.castShadow = true
          newMesh.receiveShadow = true
          
          meshes.push(newMesh)
        } catch (error) {
          console.warn('Failed to process mesh:', error)
        }
      }
    })
    
    // Добавляем все mesh'ы в группу
    meshes.forEach(mesh => newGroup.add(mesh))
    
    // Если нет mesh'ей, создаём fallback
    if (meshes.length === 0) {
      console.warn('No valid meshes found, creating fallback')
      const fallbackMesh = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.MeshStandardMaterial({ 
          color: 0xff6b6b,
          roughness: 0.5,
          metalness: 0.1
        })
      )
      fallbackMesh.castShadow = true
      fallbackMesh.receiveShadow = true
      newGroup.add(fallbackMesh)
    }
    
    return newGroup
  }, [scene])

  // Анимация модели
  useFrame((state) => {
    if (animate && modelRef.current) {
      const time = state.clock.getElapsedTime()
      modelRef.current.rotation.y = time * 0.5
    }
  })

  return (
    <group 
      ref={modelRef}
      position={position} 
      scale={scale} 
      rotation={rotation}
    >
      <primitive object={rebuiltScene} />
    </group>
  )
}

const UltraSafeGLTF = (props: UltraSafeGLTFProps) => {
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
          <div>Загрузка и очистка модели...</div>
          <div style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: '0.5rem' }}>
            {props.url}
          </div>
        </div>
      </Html>
    }>
      <UltraSafeModelContent {...props} />
    </Suspense>
  )
}

export default UltraSafeGLTF
