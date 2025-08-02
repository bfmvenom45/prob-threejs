import React, { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

interface ModelInfoProps {
  models: string[]
  isLoading: boolean
  error: string | null
  onRefresh: () => void
}

const ModelInfo: React.FC<ModelInfoProps> = ({ models, isLoading, error, onRefresh }) => {
  const { t } = useLanguage()
  const [showDetails, setShowDetails] = useState(false)



  const modelDetails = [
    { name: 'asds.gltf', description: 'GLTF модель', type: 'GLTF' },
    { name: 'duck.glb', description: 'Класична модель качки', type: 'GLB' },
    { name: 'my-model.glb', description: 'Користувацька модель', type: 'GLB' },
    { name: 'test-cube.gltf', description: 'Тестовий куб', type: 'GLTF' }
  ]

  return (
    <div className="model-info-panel">
      <div className="model-info-header">
        <h6>{t('models.available')} ({models.length})</h6>
        <button 
          onClick={() => setShowDetails(!showDetails)}
          className="details-toggle"
        >
          {showDetails ? '📋 Сховати деталі' : '📋 Показати деталі'}
        </button>
      </div>

      {showDetails && (
        <div className="model-details">
          <div className="model-stats">
            <p><strong>📁 Папка:</strong> /public/models/</p>
            <p><strong>📊 Знайдено:</strong> {models.length} з {modelDetails.length}</p>
            <p><strong>🔄 Статус:</strong> {isLoading ? 'Сканування...' : 'Готово'}</p>
            {error && <p className="error"><strong>❌ Помилка:</strong> {error}</p>}
          </div>

          <div className="model-list-detailed">
            <p><strong>Детальна інформація:</strong></p>
            {modelDetails.map((model, index) => {
              const isAvailable = models.some(m => m.includes(model.name))
              return (
                <div key={index} className={`model-item ${isAvailable ? 'available' : 'missing'}`}>
                  <div className="model-item-info">
                    <span className="model-name">{model.name}</span>
                    <span className="model-type">{model.type}</span>
                    <span className={`model-status ${isAvailable ? 'available' : 'missing'}`}>
                      {isAvailable ? '✅ Доступна' : '❌ Відсутня'}
                    </span>
                  </div>
                  <div className="model-description">{model.description}</div>
                </div>
              )
            })}
          </div>

          <div className="model-actions">
            <button 
              onClick={onRefresh}
              disabled={isLoading}
              className="refresh-button"
            >
              {isLoading ? '⏳ Сканування...' : '🔄 Оновити список'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ModelInfo
