import React, { createContext, useContext, useState, ReactNode } from 'react'

interface AnimationSettings {
  rotate: boolean
  bounce: boolean
  pulse: boolean
  speed: number
}

interface MaterialSettings {
  color: string
  metalness: number
  roughness: number
  wireframe: boolean
}

interface LightingSettings {
  ambientIntensity: number
  ambientColor: string
  directionalIntensity: number
  directionalColor: string
  directionalPosition: [number, number, number]
  shadows: boolean
}

interface ScaleSettings {
  x: number
  y: number
  z: number
  uniform: boolean
}

interface SceneContextType {
  sceneType: 'primitives' | 'models'
  modelUrl: string
  animations: AnimationSettings
  material: MaterialSettings
  lighting: LightingSettings
  scale: ScaleSettings
  setSceneType: (type: 'primitives' | 'models') => void
  setModelUrl: (url: string) => void
  setAnimations: (animations: AnimationSettings) => void
  setMaterial: (material: MaterialSettings) => void
  setLighting: (lighting: LightingSettings) => void
  setScale: (scale: ScaleSettings) => void
}

const SceneContext = createContext<SceneContextType | undefined>(undefined)

export const useSceneContext = () => {
  const context = useContext(SceneContext)
  if (!context) {
    throw new Error('useSceneContext must be used within a SceneProvider')
  }
  return context
}

export const SceneProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [sceneType, setSceneType] = useState<'primitives' | 'models'>('primitives')
  const [modelUrl, setModelUrl] = useState<string>('')
  const [animations, setAnimations] = useState<AnimationSettings>({
    rotate: false,
    bounce: false,
    pulse: false,
    speed: 1
  })
  const [material, setMaterial] = useState<MaterialSettings>({
    color: '#ffffff',
    metalness: 0.0,
    roughness: 0.5,
    wireframe: false
  })
  
  const [lighting, setLighting] = useState<LightingSettings>({
    ambientIntensity: 0.3,
    ambientColor: '#ffffff',
    directionalIntensity: 1.0,
    directionalColor: '#ffffff',
    directionalPosition: [5, 5, 5],
    shadows: true
  })
  
  const [scale, setScale] = useState<ScaleSettings>({
    x: 1,
    y: 1,
    z: 1,
    uniform: true
  })

  return (
    <SceneContext.Provider
      value={{
        sceneType,
        modelUrl,
        animations,
        material,
        lighting,
        scale,
        setSceneType,
        setModelUrl,
        setAnimations,
        setMaterial,
        setLighting,
        setScale
      }}
    >
      {children}
    </SceneContext.Provider>
  )
}
