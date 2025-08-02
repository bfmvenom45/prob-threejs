import React from 'react'
import { useLanguage } from '../context/LanguageContext'
import { useSceneContext } from '../context/SceneContext'

const ModelDebugInfo: React.FC = () => {
  const { t } = useLanguage()
  const { modelUrl, scale } = useSceneContext()

  if (!modelUrl) {
    return null
  }

  return (
    <div className="debug-info">
      <h6>🔧 {t('debug.mode')}</h6>
      <div className="debug-details">
        <p><strong>📄 Модель:</strong> {modelUrl.split('/').pop()}</p>
        <p><strong>📏 Користувацький масштаб:</strong></p>
        <ul>
          <li>X: {scale.x.toFixed(2)}</li>
          <li>Y: {scale.y.toFixed(2)}</li>
          <li>Z: {scale.z.toFixed(2)}</li>
          <li>Пропорційно: {scale.uniform ? '✅' : '❌'}</li>
        </ul>
        <p className="debug-note">
          💡 Дивіться консоль браузера для детальної інформації про автоскейл
        </p>
      </div>
    </div>
  )
}

export default ModelDebugInfo
