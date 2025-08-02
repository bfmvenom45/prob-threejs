import { useState, useEffect, useCallback } from 'react'

const useModelScanner = () => {
  const [availableModels, setAvailableModels] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const scanModels = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      // Список моделей, які ми знаємо що існують у папці /public/models/
      const knownModels = [
        '/models/asds.gltf',
        '/models/duck.glb', 
        '/models/my-model.gltf',
        '/models/test-cube.gltf'
      ]

      const validModels: string[] = []
      
      // Перевіряємо кожну модель на доступність
      for (const path of knownModels) {
        try {
          const response = await fetch(path, { method: 'HEAD' })
          if (response.ok) {
            validModels.push(path)
            console.log(`✅ Модель знайдена: ${path}`)
          } else {
            console.log(`❌ Модель недоступна: ${path} (HTTP ${response.status})`)
          }
        } catch (fetchError) {
          console.log(`❌ Помилка завантаження: ${path}`, fetchError)
        }
      }

      // Додаємо відносні шляхи для кращої сумісності
      
      setAvailableModels(validModels)
      console.log('🎯 Знайдені моделі:', validModels)
      
      if (validModels.length === 0) {
        setError('Моделі не знайдені. Перевірте папку /public/models/')
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Невідома помилка'
      setError(errorMessage)
      console.error('❌ Помилка сканування моделей:', errorMessage)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Автоматическое сканирование при инициализации
  useEffect(() => {
    scanModels()
  }, [scanModels])

  return {
    availableModels,
    isLoading,
    error,
    scanModels
  }
}

export default useModelScanner
