import { useGLTF } from '@react-three/drei'
import { useRef, useMemo, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

interface GLTFModelProps {
  url: string
  position?: [number, number, number]
  scale?: number | [number, number, number]
  rotation?: [number, number, number]
  animate?: boolean
}

const ModelContent = ({ 
  url, 
  position = [0, 0, 0], 
  scale = 1, 
  rotation = [0, 0, 0],
  animate = false 
}: GLTFModelProps) => {
  const { scene } = useGLTF(url)
  const modelRef = useRef<THREE.Group>(null)

  // Безопасное клонирование сцены с мемоизацией
  const clonedScene = useMemo(() => {
    try {
      const cloned = scene.clone()
      
      // Список неподдерживаемых типов элементов
      const unsupportedTypes = ['H3', 'H1', 'H2', 'H4', 'H5', 'H6', 'DIV', 'SPAN', 'P', 'A']
      const elementsToRemove: THREE.Object3D[] = []
      
      // Настройка материалов и удаление неподдерживаемых элементов
      cloned.traverse((child) => {
        // Проверяем на неподдерживаемые типы
        if (unsupportedTypes.includes(child.type)) {
          console.warn(`Marking for removal unsupported element: ${child.type}`)
          elementsToRemove.push(child)
          return
        }
        
        // Проверяем, существует ли тип в THREE namespace
        if (child.type && child.type !== 'Object3D' && child.type !== 'Group' && !THREE[child.type as keyof typeof THREE]) {
          console.warn(`Marking for removal unknown element: ${child.type}`)
          elementsToRemove.push(child)
          return
        }
        
        if (child instanceof THREE.Mesh) {
          child.castShadow = true
          child.receiveShadow = true
          
          // Если материал не загрузился, создаем базовый
          if (!child.material) {
            child.material = new THREE.MeshStandardMaterial({ 
              color: 0x888888,
              roughness: 0.5,
              metalness: 0.1
            })
          }
        }
      })
      
      // Удаляем неподдерживаемые элементы
      elementsToRemove.forEach(element => {
        if (element.parent) {
          element.parent.remove(element)
        }
      })
      
      return cloned
    } catch (error) {
      console.warn('Failed to clone scene, using original:', error)
      
      // Возвращаем оригинальную сцену, но очищаем ее от проблемных элементов
      const unsupportedTypes = ['H3', 'H1', 'H2', 'H4', 'H5', 'H6', 'DIV', 'SPAN', 'P', 'A']
      const elementsToRemove: THREE.Object3D[] = []
      
      scene.traverse((child) => {
        if (unsupportedTypes.includes(child.type) || 
            (child.type && child.type !== 'Object3D' && child.type !== 'Group' && !THREE[child.type as keyof typeof THREE])) {
          console.warn(`Marking for removal from original: ${child.type}`)
          elementsToRemove.push(child)
        }
      })
      
      elementsToRemove.forEach(element => {
        if (element.parent) {
          element.parent.remove(element)
        }
      })
      
      return scene
    }
  }, [scene])

  // Анимация модели (если включена)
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
      <primitive object={clonedScene} />
    </group>
  )
}

const GLTFModel = (props: GLTFModelProps) => {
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
      <ModelContent {...props} />
    </Suspense>
  )
}

export default GLTFModel
