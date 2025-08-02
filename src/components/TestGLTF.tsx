import React, { useRef, useEffect, useState } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'
import * as THREE from 'three'

interface TestGLTFProps {
  url: string
  position?: [number, number, number]
  animations?: {
    rotate: boolean
    bounce: boolean
    pulse: boolean
    speed: number
  }
  material?: {
    color: string
    metalness: number
    roughness: number
    wireframe: boolean
  }
  scale?: {
    x: number
    y: number
    z: number
    uniform: boolean
  }
}

const TestGLTF: React.FC<TestGLTFProps> = ({ 
  url, 
  position = [0, 0, 0],
  animations = { rotate: false, bounce: false, pulse: false, speed: 1 },
  material,
  scale = { x: 1, y: 1, z: 1, uniform: true }
}) => {
  const groupRef = useRef<Group>(null)
  const [cleanedMeshes, setCleanedMeshes] = useState<THREE.Mesh[]>([])
  const [modelBounds, setModelBounds] = useState<THREE.Box3 | null>(null)
  
  // Hooks должны быть вызваны безусловно
  const gltfResult = useGLTF(url)
  
  useEffect(() => {
    if (groupRef.current && gltfResult.scene) {
      // Очистить группу
      while (groupRef.current.children.length > 0) {
        groupRef.current.remove(groupRef.current.children[0])
      }
      
      // Создаем полностью новую сцену только с валидными мешами
      const cleanScene = new THREE.Group()
      const meshes: THREE.Mesh[] = []
      
      // Вычисляем размер модели
      const box = new THREE.Box3().setFromObject(gltfResult.scene)
      const size = box.getSize(new THREE.Vector3())
      const maxDimension = Math.max(size.x, size.y, size.z)
      
      // Если модель слишком большая (больше 10 единиц), автоматически уменьшаем
      let autoScale = 1
      if (maxDimension > 10) {
        autoScale = 5 / maxDimension
        console.log(`🔧 Модель "${url}" слишком большая:`)
        console.log(`📏 Размер: ${size.x.toFixed(2)} x ${size.y.toFixed(2)} x ${size.z.toFixed(2)}`)
        console.log(`📐 Максимальное измерение: ${maxDimension.toFixed(2)}`)
        console.log(`⚖️ Применяется автоскейл: ${autoScale.toFixed(3)}`)
      } else {
        console.log(`✅ Модель "${url}" нормального размера: ${maxDimension.toFixed(2)}`)
      }
      
      setModelBounds(box)
      
      gltfResult.scene.traverse((child) => {
        console.log('Processing child:', child.type, child.constructor.name)
        
        // Фильтруем только THREE.Mesh объекты и исключаем все HTML элементы
        if (child instanceof THREE.Mesh && 
            child.geometry && 
            child.material &&
            child.constructor.name === 'Mesh') {
          try {
            // Создаем новый меш с клонированной геометрией и материалом
            const newGeometry = child.geometry.clone()
            let newMaterial = child.material instanceof Array 
              ? child.material.map(mat => mat.clone())
              : child.material.clone()
            
            // Применяем пользовательский материал если задан
            if (material) {
              if (newMaterial instanceof Array) {
                newMaterial = newMaterial.map(mat => {
                  if (mat instanceof THREE.MeshStandardMaterial) {
                    mat.color.set(material.color)
                    mat.metalness = material.metalness
                    mat.roughness = material.roughness
                    mat.wireframe = material.wireframe
                  }
                  return mat
                })
              } else if (newMaterial instanceof THREE.MeshStandardMaterial) {
                newMaterial.color.set(material.color)
                newMaterial.metalness = material.metalness
                newMaterial.roughness = material.roughness
                newMaterial.wireframe = material.wireframe
              }
            }
            
            const newMesh = new THREE.Mesh(newGeometry, newMaterial)
            
            // Копируем трансформацию
            newMesh.position.copy(child.position)
            newMesh.rotation.copy(child.rotation)
            newMesh.scale.copy(child.scale)
            
            // Копируем имя для отладки
            newMesh.name = child.name + '_clean'
            
            cleanScene.add(newMesh)
            meshes.push(newMesh)
            console.log('Added clean mesh:', newMesh.name)
          } catch (error) {
            console.warn('Skipped problematic mesh:', error)
          }
        } else {
          console.log('Skipped non-mesh object:', child.type, child.constructor.name)
        }
      })
      
      // Добавляем очищенную сцену
      groupRef.current.add(cleanScene)
      setCleanedMeshes(meshes)
      
      console.log('GLTF loaded successfully with', cleanScene.children.length, 'clean meshes')
    }
  }, [gltfResult.scene, material, url])

  // Анимационный луп
  useFrame((state) => {
    if (!groupRef.current || !animations) return
    
    const time = state.clock.getElapsedTime() * animations.speed
    
    // Анимация вращения
    if (animations.rotate) {
      groupRef.current.rotation.y = time * 0.5
    }
    
    // Анимация подпрыгивания
    if (animations.bounce) {
      groupRef.current.position.y = position[1] + Math.sin(time * 2) * 0.2
    } else {
      groupRef.current.position.y = position[1]
    }
    
    // Анимация пульсации (масштаб) с учетом автоскейла и пользовательского масштаба
    const box = modelBounds || new THREE.Box3()
    const size = box.getSize(new THREE.Vector3())
    const maxDimension = Math.max(size.x, size.y, size.z)
    const autoScale = maxDimension > 10 ? 5 / maxDimension : 1
    
    const baseScale = scale.uniform ? [scale.x, scale.x, scale.x] : [scale.x, scale.y, scale.z]
    
    // Логируем один раз в секунду для отладки
    if (Math.floor(time) !== Math.floor(time - 0.016)) {
      console.log(`🎭 Масштаб для ${url}:`, {
        userScale: baseScale,
        autoScale: autoScale.toFixed(3),
        finalScale: [
          (baseScale[0] * autoScale).toFixed(3),
          (baseScale[1] * autoScale).toFixed(3), 
          (baseScale[2] * autoScale).toFixed(3)
        ]
      })
    }
    
    if (animations.pulse) {
      const pulseScale = 1 + Math.sin(time * 3) * 0.1
      groupRef.current.scale.set(
        baseScale[0] * autoScale * pulseScale,
        baseScale[1] * autoScale * pulseScale, 
        baseScale[2] * autoScale * pulseScale
      )
    } else {
      groupRef.current.scale.set(
        baseScale[0] * autoScale, 
        baseScale[1] * autoScale, 
        baseScale[2] * autoScale
      )
    }
  })
  
  return (
    <group 
      ref={groupRef} 
      position={[position[0], position[1], position[2]]}
    >
      {/* Fallback куб показывается только если нет загруженных мешей */}
      <mesh position={[0, 0.5, 0]} visible={!gltfResult.scene}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial color="#888888" transparent opacity={0.3} />
      </mesh>
    </group>
  )
}

export default TestGLTF
