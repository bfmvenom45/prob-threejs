import React, { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

const HelpPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useLanguage()

  return (
    <div className="help-panel">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="help-toggle"
      >
        {isOpen ? `❌ ${t('help.close')}` : `❓ ${t('help.toggle')}`}
      </button>
      
      {isOpen && (
        <div className="help-content">
          <h4>🚀 {t('help.title')}</h4>
          
          <div className="help-section">
            <h5>🎬 {t('help.sceneTypes.title')}</h5>
            <ul>
              <li><strong>{t('scene.primitives')}</strong> - {t('help.sceneTypes.primitives')}</li>
              <li><strong>{t('scene.models')}</strong> - {t('help.sceneTypes.models')}</li>
            </ul>
          </div>

          <div className="help-section">
            <h5>🎭 {t('help.animations.title')}</h5>
            <ul>
              <li><strong>{t('animations.rotate')}</strong> - {t('help.animations.rotate')}</li>
              <li><strong>{t('animations.bounce')}</strong> - {t('help.animations.bounce')}</li>
              <li><strong>{t('animations.pulse')}</strong> - {t('help.animations.pulse')}</li>
              <li><strong>{t('animations.speed')}</strong> - {t('help.animations.speed')}</li>
            </ul>
          </div>

          <div className="help-section">
            <h5>🎨 {t('help.materials.title')}</h5>
            <ul>
              <li><strong>{t('materials.color')}</strong> - {t('help.materials.color')}</li>
              <li><strong>{t('materials.metalness')}</strong> - {t('help.materials.metalness')}</li>
              <li><strong>{t('materials.roughness')}</strong> - {t('help.materials.roughness')}</li>
              <li><strong>{t('materials.wireframe')}</strong> - {t('help.materials.wireframe')}</li>
            </ul>
          </div>

          <div className="help-section">
            <h5>💡 {t('help.lighting.title')}</h5>
            <ul>
              <li><strong>{t('lighting.ambient')}</strong> - {t('help.lighting.ambient')}</li>
              <li><strong>{t('lighting.directional')}</strong> - {t('help.lighting.directional')}</li>
              <li><strong>{t('lighting.shadows')}</strong> - {t('help.lighting.shadows')}</li>
            </ul>
          </div>

          <div className="help-section">
            <h5>� {t('help.scale.title')}</h5>
            <ul>
              <li><strong>{t('scale.title')}</strong> - {t('help.scale.description')}</li>
            </ul>
          </div>

          <div className="help-section">
            <h5>📋 {t('help.export.title')}</h5>
            <ul>
              <li><strong>{t('export.view')}</strong> - {t('help.export.view')}</li>
              <li><strong>{t('export.component')}</strong> - {t('help.export.component')}</li>
              <li><strong>{t('export.scene')}</strong> - {t('help.export.scene')}</li>
              <li><strong>{t('export.settings')}</strong> - {t('help.export.settings')}</li>
            </ul>
          </div>

          <div className="help-section">
            <h5>🌸 {t('help.presets.title')}</h5>
            <p>{t('help.presets.description')}</p>
            <ul>
              <li><strong>{t('presets.gentle')}</strong> - {t('help.presets.gentle')}</li>
              <li><strong>{t('presets.energetic')}</strong> - {t('help.presets.energetic')}</li>
              <li><strong>{t('presets.wireframe')}</strong> - {t('help.presets.wireframe')}</li>
              <li><strong>{t('presets.dramatic')}</strong> - {t('help.presets.dramatic')}</li>
              <li><strong>{t('presets.sunset')}</strong> - {t('help.presets.sunset')}</li>
            </ul>
          </div>

          <div className="help-section">
            <h5>🎮 {t('help.camera.title')}</h5>
            <ul>
              <li><strong>{t('help.camera.left')}</strong> - {t('help.camera.left')}</li>
              <li><strong>{t('help.camera.right')}</strong> - {t('help.camera.right')}</li>
              <li><strong>{t('help.camera.wheel')}</strong> - {t('help.camera.wheel')}</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default HelpPanel
