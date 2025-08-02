import { useGLTF } from '@react-three/drei'

// Прелоадинг моделей
export const preloadModels = (urls: string[]) => {
  urls.forEach(url => useGLTF.preload(url))
}

// Типы для 3D моделей
export interface ModelProps {
  position?: [number, number, number]
  scale?: number | [number, number, number]
  rotation?: [number, number, number]
  animate?: boolean
}

// Общие настройки для сцены
export const sceneConfig = {
  camera: {
    position: [0, 2, 5] as [number, number, number],
    fov: 60
  },
  lighting: {
    ambient: 0.4,
    directional: 1
  }
}
