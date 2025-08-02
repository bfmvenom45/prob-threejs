import { useGLTF } from '@react-three/drei'
import { useMemo } from 'react'
import * as THREE from 'three'

interface CleanGLTFProps {
  url: string
  children: (cleanedScene: THREE.Group) => React.ReactNode
}

export const CleanGLTF = ({ url, children }: CleanGLTFProps) => {
  const { scene } = useGLTF(url)

  const cleanedScene = useMemo(() => {
    const cleanGroup = new THREE.Group()
    
    // Список точно неподдерживаемых типов
    const htmlElementTypes = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'DIV', 'SPAN', 'P', 'A', 'IMG', 'CANVAS']
    
    const processNode = (node: THREE.Object3D, parent: THREE.Object3D) => {
      // Пропускаем HTML элементы
      if (htmlElementTypes.includes(node.type)) {
        console.warn(`Skipping HTML element: ${node.type}`)
        return
      }
      
      // Пропускаем неизвестные типы, но разрешаем стандартные THREE типы
      const allowedTypes = [
        'Object3D', 'Group', 'Scene', 'Mesh', 'SkinnedMesh', 'InstancedMesh',
        'Line', 'LineLoop', 'LineSegments', 'Points', 'Sprite',
        'Bone', 'Light', 'DirectionalLight', 'PointLight', 'SpotLight',
        'AmbientLight', 'HemisphereLight', 'Camera', 'PerspectiveCamera',
        'OrthographicCamera'
      ]
      
      if (!allowedTypes.includes(node.type) && !THREE[node.type as keyof typeof THREE]) {
        console.warn(`Skipping unknown element: ${node.type}`)
        return
      }

      let processedNode: THREE.Object3D

      if (node instanceof THREE.Mesh) {
        // Создаем новый mesh с правильным материалом
        const geometry = node.geometry.clone()
        let material = node.material

        if (!material || Array.isArray(material)) {
          material = new THREE.MeshStandardMaterial({
            color: 0x888888,
            roughness: 0.5,
            metalness: 0.1
          })
        }

        processedNode = new THREE.Mesh(geometry, material)
        processedNode.castShadow = true
        processedNode.receiveShadow = true
      } else if (node instanceof THREE.Group) {
        processedNode = new THREE.Group()
      } else {
        // Для других типов пытаемся клонировать
        try {
          processedNode = node.clone(false) // Клонируем без детей
        } catch (err) {
          console.warn(`Failed to clone ${node.type}, creating Group instead:`, err)
          processedNode = new THREE.Group()
        }
      }

      // Копируем трансформации
      processedNode.position.copy(node.position)
      processedNode.rotation.copy(node.rotation)
      processedNode.scale.copy(node.scale)
      processedNode.name = node.name

      parent.add(processedNode)

      // Рекурсивно обрабатываем детей
      node.children.forEach(child => {
        processNode(child, processedNode)
      })
    }

    // Обрабатываем всех детей сцены
    scene.children.forEach(child => {
      processNode(child, cleanGroup)
    })

    return cleanGroup
  }, [scene])

  return <>{children(cleanedScene)}</>
}

export default CleanGLTF
