import { useState } from 'react'
import ModelViewer from './ModelViewer'
import TestGLTF from './TestGLTF'
import FileUploader from './FileUploader'
import LightingManager from './LightingManager'
import CodeExporter from './CodeExporter'
import PresetsPanel from './PresetsPanel'
import HelpPanel from './HelpPanel'
import ModelInfo from './ModelInfo'
import ModelDebugInfo from './ModelDebugInfo'
import useModelScanner from '../hooks/useModelScanner'
import { useSceneContext } from '../context/SceneContext'
import { useLanguage } from '../context/LanguageContext'

const SceneManager = () => {
  const { sceneType, modelUrl, animations, material, scale } = useSceneContext()
  
  return (
    <group>
      {/* Освещение всегда присутствует */}
      <LightingManager />
      
      {/* Отображение выбранной сцены */}
      {sceneType === 'primitives' ? (
        <ModelViewer />
      ) : modelUrl ? (
        <TestGLTF 
          url={modelUrl} 
          position={[0, 0, 0]} 
          animations={animations}
          material={material}
          scale={scale}
        />
      ) : (
        <group>
          {/* Временный тест без модели */}
          <mesh position={[0, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#4ecdc4" />
          </mesh>
          <mesh position={[2, 0, 0]} castShadow receiveShadow>
            <sphereGeometry args={[0.7]} />
            <meshStandardMaterial color="#ff6b6b" />
          </mesh>
        </group>
      )}
    </group>
  )
}

// Статичная UI панель вне Canvas
export const SceneManagerUI = () => {
  const { 
    sceneType, modelUrl, animations, material, lighting, scale,
    setSceneType, setModelUrl, setAnimations, setMaterial, setLighting, setScale 
  } = useSceneContext()
  const { t, language, setLanguage } = useLanguage()
  const [debugMode, setDebugMode] = useState<boolean>(false)
  
  const { availableModels, isLoading, error: scanError, scanModels } = useModelScanner()

  const handleFileSelect = (file: File) => {
    const url = URL.createObjectURL(file)
    setModelUrl(url)
    setSceneType('models')
  }

  const handleModelSelect = (url: string) => {
    setModelUrl(url)
    setSceneType('models')
  }

  const handleAnimationChange = (key: keyof typeof animations, value: boolean | number) => {
    setAnimations({
      ...animations,
      [key]: value
    })
  }

  const handleMaterialChange = (key: keyof typeof material, value: string | number | boolean) => {
    setMaterial({
      ...material,
      [key]: value
    })
  }

  const handleLightingChange = (key: keyof typeof lighting, value: string | number | boolean | [number, number, number]) => {
    setLighting({
      ...lighting,
      [key]: value
    })
  }

  const handleScaleChange = (key: keyof typeof scale, value: number | boolean) => {
    if (key === 'uniform' && value === true) {
      // Якщо включаємо uniform, встановлюємо всі осі однаково
      setScale({
        ...scale,
        uniform: true,
        y: scale.x,
        z: scale.x
      })
    } else if (key === 'x' && scale.uniform) {
      // Якщо uniform увімкнено, змінюємо всі осі разом
      setScale({
        ...scale,
        x: value as number,
        y: value as number,
        z: value as number
      })
    } else {
      setScale({
        ...scale,
        [key]: value
      })
    }
  }

  return (
    <div className="scene-controls-panel">
      {/* Перемикач мови */}
      <div className="language-switch">
        <button 
          onClick={() => setLanguage(language === 'uk' ? 'en' : 'uk')}
          className="language-button"
        >
          🌐 {t('language.switch')}
        </button>
      </div>

      <h3>{t('scene.type')}</h3>
      <div className="button-group">
        <button 
          className={sceneType === 'primitives' ? 'active' : ''}
          onClick={() => setSceneType('primitives')}
        >
          {t('scene.primitives')}
        </button>
        <button 
          className={sceneType === 'models' ? 'active' : ''}
          onClick={() => setSceneType('models')}
        >
          {t('scene.models')}
        </button>
      </div>

      {/* Пресети */}
      <PresetsPanel />

      {sceneType === 'models' && (
        <div className="model-controls">
          <h4>{t('models.title')}</h4>
          
          <div className="upload-section">
            <h5>{t('models.upload')}</h5>
            <FileUploader onFileSelect={handleFileSelect} />
          </div>

          <div className="models-section">
            <ModelInfo 
              models={availableModels}
              isLoading={isLoading}
              error={scanError}
              onRefresh={scanModels}
            />
            
            {availableModels.length > 0 && (
              <div className="models-list">
                <h6>{t('models.select')}:</h6>
                {availableModels.map((model: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => handleModelSelect(model)}
                    className={modelUrl === model ? 'model-button active' : 'model-button'}
                  >
                    {model.split('/').pop()?.replace(/\.[^/.]+$/, '')}
                  </button>
                ))}
              </div>
            )}
            
            {availableModels.length === 0 && !isLoading && (
              <p>{t('models.notFound')}</p>
            )}
          </div>

          {/* Контроли анімацій */}
          <div className="animation-controls">
            <h5>{t('animations.title')}</h5>
            <div className="control-group">
              <label>
                <input
                  type="checkbox"
                  checked={animations.rotate}
                  onChange={(e) => handleAnimationChange('rotate', e.target.checked)}
                />
                {t('animations.rotate')}
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={animations.bounce}
                  onChange={(e) => handleAnimationChange('bounce', e.target.checked)}
                />
                {t('animations.bounce')}
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={animations.pulse}
                  onChange={(e) => handleAnimationChange('pulse', e.target.checked)}
                />
                {t('animations.pulse')}
              </label>
            </div>
            <div className="slider-control">
              <label>
                {t('animations.speed')}: {animations.speed.toFixed(1)}x
                <input
                  type="range"
                  min="0.1"
                  max="3"
                  step="0.1"
                  value={animations.speed}
                  onChange={(e) => handleAnimationChange('speed', parseFloat(e.target.value))}
                />
              </label>
            </div>
          </div>

          {/* Контроли матеріалів */}
          <div className="material-controls">
            <h5>{t('materials.title')}</h5>
            <div className="control-group">
              <div className="color-control">
                <label>
                  {t('materials.color')}:
                  <input
                    type="color"
                    value={material.color}
                    onChange={(e) => handleMaterialChange('color', e.target.value)}
                  />
                </label>
              </div>
              <div className="slider-control">
                <label>
                  {t('materials.metalness')}: {material.metalness.toFixed(2)}
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={material.metalness}
                    onChange={(e) => handleMaterialChange('metalness', parseFloat(e.target.value))}
                  />
                </label>
              </div>
              <div className="slider-control">
                <label>
                  {t('materials.roughness')}: {material.roughness.toFixed(2)}
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={material.roughness}
                    onChange={(e) => handleMaterialChange('roughness', parseFloat(e.target.value))}
                  />
                </label>
              </div>
              <label>
                <input
                  type="checkbox"
                  checked={material.wireframe}
                  onChange={(e) => handleMaterialChange('wireframe', e.target.checked)}
                />
                {t('materials.wireframe')}
              </label>
            </div>
          </div>

          {/* Контроли освітлення */}
          <div className="lighting-controls">
            <h5>{t('lighting.title')}</h5>
            <div className="control-group">
              <div className="slider-control">
                <label>
                  {t('lighting.ambient')}: {lighting.ambientIntensity.toFixed(2)}
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    value={lighting.ambientIntensity}
                    onChange={(e) => handleLightingChange('ambientIntensity', parseFloat(e.target.value))}
                  />
                </label>
              </div>
              <div className="color-control">
                <label>
                  {t('lighting.ambientColor')}:
                  <input
                    type="color"
                    value={lighting.ambientColor}
                    onChange={(e) => handleLightingChange('ambientColor', e.target.value)}
                  />
                </label>
              </div>
              <div className="slider-control">
                <label>
                  {t('lighting.directional')}: {lighting.directionalIntensity.toFixed(2)}
                  <input
                    type="range"
                    min="0"
                    max="3"
                    step="0.1"
                    value={lighting.directionalIntensity}
                    onChange={(e) => handleLightingChange('directionalIntensity', parseFloat(e.target.value))}
                  />
                </label>
              </div>
              <div className="color-control">
                <label>
                  {t('lighting.directionalColor')}:
                  <input
                    type="color"
                    value={lighting.directionalColor}
                    onChange={(e) => handleLightingChange('directionalColor', e.target.value)}
                  />
                </label>
              </div>
              <label>
                <input
                  type="checkbox"
                  checked={lighting.shadows}
                  onChange={(e) => handleLightingChange('shadows', e.target.checked)}
                />
                {t('lighting.shadows')}
              </label>
            </div>
          </div>

          {/* Контроли масштабу */}
          <div className="scale-controls">
            <h5>{t('scale.title')}</h5>
            <div className="control-group">
              <label>
                <input
                  type="checkbox"
                  checked={scale.uniform}
                  onChange={(e) => handleScaleChange('uniform', e.target.checked)}
                />
                {t('scale.uniform')}
              </label>
              <div className="slider-control">
                <label>
                  {scale.uniform ? t('scale.uniform') : t('scale.x')}: {scale.x.toFixed(2)}
                  <input
                    type="range"
                    min="0.1"
                    max="5"
                    step="0.1"
                    value={scale.x}
                    onChange={(e) => handleScaleChange('x', parseFloat(e.target.value))}
                  />
                </label>
              </div>
              {!scale.uniform && (
                <>
                  <div className="slider-control">
                    <label>
                      {t('scale.y')}: {scale.y.toFixed(2)}
                      <input
                        type="range"
                        min="0.1"
                        max="5"
                        step="0.1"
                        value={scale.y}
                        onChange={(e) => handleScaleChange('y', parseFloat(e.target.value))}
                      />
                    </label>
                  </div>
                  <div className="slider-control">
                    <label>
                      {t('scale.z')}: {scale.z.toFixed(2)}
                      <input
                        type="range"
                        min="0.1"
                        max="5"
                        step="0.1"
                        value={scale.z}
                        onChange={(e) => handleScaleChange('z', parseFloat(e.target.value))}
                      />
                    </label>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Debug Information */}
          <ModelDebugInfo />

          {/* Експорт коду */}
          <CodeExporter />

          <div className="debug-section">
            <label>
              <input
                type="checkbox"
                checked={debugMode}
                onChange={(e) => setDebugMode(e.target.checked)}
              />
              {t('debug.mode')}
            </label>
          </div>

          {modelUrl && (
            <div className="model-info">
              <h6>{t('models.current')}</h6>
              <p>{modelUrl}</p>
            </div>
          )}
        </div>
      )}

      {/* Довідка */}
      <HelpPanel />
    </div>
  )
}

export default SceneManager
