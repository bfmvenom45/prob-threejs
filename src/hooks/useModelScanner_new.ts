import { useState, useEffect, useCallback } from 'react'

interface ModelInfo {
  name: string
  path: string
  type: 'gltf' | 'glb'
  description?: string
}

const useModelScanner = () => {
  const [models, setModels] = useState<ModelInfo[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const scanModels = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      // Известные модели с описаниями
      const knownModels: Record<string, string> = {
        'Model_hole1.gltf': 'Первая тестовая модель с отверстием',
        'asds.gltf': 'Модель ASDS - экспериментальная сцена',
      }

      // Список файлов, которые мы знаем что существуют
      const modelFiles = [
        'Model_hole1.gltf',
        'asds.gltf'
      ]

      const modelInfos: ModelInfo[] = []

      for (const file of modelFiles) {
        try {
          // Проверяем доступность файла
          const response = await fetch(`/models/${file}`, { method: 'HEAD' })
          if (response.ok) {
            const name = file.replace(/\.(gltf|glb)$/i, '').replace(/[_-]/g, ' ')
            const capitalizedName = name.replace(/\b\w/g, l => l.toUpperCase())
            
            modelInfos.push({
              name: capitalizedName,
              path: `/models/${file}`,
              type: file.toLowerCase().endsWith('.glb') ? 'glb' : 'gltf',
              description: knownModels[file]
            })
          }
        } catch (err) {
          console.warn(`Model ${file} not accessible:`, err)
        }
      }

      setModels(modelInfos)
    } catch (err) {
      setError('Ошибка при сканировании моделей')
      console.error('Model scanning error:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    scanModels()
  }, [scanModels])

  return { models, loading, error, rescan: scanModels }
}

export default useModelScanner
