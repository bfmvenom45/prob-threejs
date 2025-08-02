import React from 'react'
import { useSceneContext } from '../context/SceneContext'
import { useLanguage } from '../context/LanguageContext'

const PresetsPanel: React.FC = () => {
  const { setAnimations, setMaterial, setLighting } = useSceneContext()
  const { t } = useLanguage()

  const presets = {
    gentle: {
      animations: { rotate: true, bounce: false, pulse: false, speed: 0.5 },
      material: { color: '#87ceeb', metalness: 0.2, roughness: 0.8, wireframe: false },
      lighting: { ambientIntensity: 0.4, ambientColor: '#ffffff', directionalIntensity: 1.2, directionalColor: '#fff8dc', directionalPosition: [3, 4, 5] as [number, number, number], shadows: true }
    },
    energetic: {
      animations: { rotate: true, bounce: true, pulse: true, speed: 2.0 },
      material: { color: '#ff6b6b', metalness: 0.8, roughness: 0.1, wireframe: false },
      lighting: { ambientIntensity: 0.2, ambientColor: '#ff9999', directionalIntensity: 2.0, directionalColor: '#ffff99', directionalPosition: [5, 5, 5] as [number, number, number], shadows: true }
    },
    wireframe: {
      animations: { rotate: true, bounce: false, pulse: false, speed: 1.0 },
      material: { color: '#00ff00', metalness: 0.0, roughness: 1.0, wireframe: true },
      lighting: { ambientIntensity: 0.8, ambientColor: '#ffffff', directionalIntensity: 0.5, directionalColor: '#ffffff', directionalPosition: [2, 3, 4] as [number, number, number], shadows: false }
    },
    dramatic: {
      animations: { rotate: false, bounce: false, pulse: true, speed: 0.8 },
      material: { color: '#4a4a4a', metalness: 0.9, roughness: 0.1, wireframe: false },
      lighting: { ambientIntensity: 0.1, ambientColor: '#444488', directionalIntensity: 3.0, directionalColor: '#ffffff', directionalPosition: [8, 10, 6] as [number, number, number], shadows: true }
    },
    sunset: {
      animations: { rotate: true, bounce: false, pulse: false, speed: 0.3 },
      material: { color: '#ff8c69', metalness: 0.3, roughness: 0.7, wireframe: false },
      lighting: { ambientIntensity: 0.3, ambientColor: '#ff6347', directionalIntensity: 1.5, directionalColor: '#ffa500', directionalPosition: [7, 3, 2] as [number, number, number], shadows: true }
    }
  }

  const applyPreset = (presetName: keyof typeof presets) => {
    const preset = presets[presetName]
    setAnimations(preset.animations)
    setMaterial(preset.material)
    setLighting(preset.lighting)
  }

  return (
    <div className="presets-panel">
      <h5>{t('presets.title')}</h5>
      <p>{t('presets.description')}</p>
      <div className="preset-buttons">
        <button 
          onClick={() => applyPreset('gentle')}
          className="preset-button gentle"
        >
          🌸 {t('presets.gentle')}
        </button>
        <button 
          onClick={() => applyPreset('energetic')}
          className="preset-button energetic"
        >
          ⚡ {t('presets.energetic')}
        </button>
        <button 
          onClick={() => applyPreset('wireframe')}
          className="preset-button wireframe"
        >
          🔲 {t('presets.wireframe')}
        </button>
        <button 
          onClick={() => applyPreset('dramatic')}
          className="preset-button dramatic"
        >
          🎭 {t('presets.dramatic')}
        </button>
        <button 
          onClick={() => applyPreset('sunset')}
          className="preset-button sunset"
        >
          🌅 {t('presets.sunset')}
        </button>
      </div>
    </div>
  )
}

export default PresetsPanel
