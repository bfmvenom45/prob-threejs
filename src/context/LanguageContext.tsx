import React, { createContext, useContext, useState, ReactNode } from 'react'

type Language = 'uk' | 'en'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  uk: {
    // Header
    'header.title': 'Three.js Експериментальний Майданчик',
    'header.subtitle': 'Тестування різних 3D моделей',
    
    // Scene types
    'scene.primitives': 'Примітиви',
    'scene.models': '3D Моделі',
    'scene.type': 'Тип сцени',
    
    // Model controls
    'models.title': 'Управління моделями',
    'models.upload': 'Завантажити нову модель',
    'models.available': 'Доступні моделі',
    'models.select': 'Вибрати модель',
    'models.refresh': 'Оновити список',
    'models.refreshing': 'Сканування...',
    'models.notFound': 'Моделі не знайдені. Помістіть GLTF файли в папку /public/models/',
    'models.current': 'Поточна модель:',
    
    // Animations
    'animations.title': 'Анімації',
    'animations.rotate': 'Обертання',
    'animations.bounce': 'Підстрибування',
    'animations.pulse': 'Пульсація',
    'animations.speed': 'Швидкість',
    
    // Materials
    'materials.title': 'Матеріал',
    'materials.color': 'Колір',
    'materials.metalness': 'Металічність',
    'materials.roughness': 'Шорсткість',
    'materials.wireframe': 'Каркасний режим',
    
    // Lighting
    'lighting.title': 'Освітлення',
    'lighting.ambient': 'Навколишнє світло',
    'lighting.ambientColor': 'Колір навколишнього',
    'lighting.directional': 'Направлене світло',
    'lighting.directionalColor': 'Колір направленого',
    'lighting.shadows': 'Тіні',
    
    // Scale
    'scale.title': 'Масштаб',
    'scale.uniform': 'Однаковий масштаб',
    'scale.x': 'Масштаб X',
    'scale.y': 'Масштаб Y',
    'scale.z': 'Масштаб Z',
    
    // Export
    'export.title': 'Експорт коду',
    'export.description': 'Скопіюйте налаштування та анімації для використання в інших проектах',
    'export.view': 'Переглянути код',
    'export.component': 'Копіювати компонент',
    'export.scene': 'Копіювати сцену',
    'export.settings': 'Тільки налаштування JSON',
    'export.copied': 'Код скопійований в буфер обміну!',
    'export.modalTitle': 'Згенерований код компонента',
    'export.copy': 'Копіювати',
    'export.close': 'Закрити',
    
    // Presets
    'presets.title': 'Готові пресети',
    'presets.description': 'Швидкі налаштування для різних ефектів',
    'presets.gentle': 'Ніжний',
    'presets.energetic': 'Енергійний',
    'presets.wireframe': 'Каркасний',
    'presets.dramatic': 'Драматичний',
    'presets.sunset': 'Захід сонця',
    
    // Help
    'help.toggle': 'Довідка',
    'help.close': 'Закрити',
    'help.title': 'Як користуватися',
    'help.sceneTypes.title': 'Типи сцен',
    'help.sceneTypes.primitives': 'базові 3D об\'єкти (куб, сфера, циліндр)',
    'help.sceneTypes.models': 'завантаження GLTF/GLB файлів',
    'help.animations.title': 'Анімації',
    'help.animations.rotate': 'постійне обертання навколо вертикальної осі',
    'help.animations.bounce': 'вертикальні коливання',
    'help.animations.pulse': 'зміна розміру об\'єкта',
    'help.animations.speed': 'множник швидкості всіх анімацій',
    'help.materials.title': 'Матеріали',
    'help.materials.color': 'основний колір поверхні',
    'help.materials.metalness': 'наскільки металевим виглядає матеріал (0-1)',
    'help.materials.roughness': 'рівень відблисків (0=дзеркало, 1=матовий)',
    'help.materials.wireframe': 'показати тільки ребра об\'єкта',
    'help.lighting.title': 'Освітлення',
    'help.lighting.ambient': 'загальне освітлення сцени',
    'help.lighting.directional': 'основне джерело світла',
    'help.lighting.shadows': 'увімкнути/вимкнути відтінки',
    'help.scale.title': 'Масштаб',
    'help.scale.description': 'зміна розміру моделі по осям X, Y, Z',
    'help.export.title': 'Експорт коду',
    'help.export.view': 'показати повний код компонента',
    'help.export.component': 'React компонент для використання',
    'help.export.scene': 'повна сцена з Canvas',
    'help.export.settings': 'JSON з поточними параметрами',
    'help.presets.title': 'Пресети',
    'help.presets.description': 'Готові комбінації налаштувань для швидкого старту:',
    'help.presets.gentle': 'м\'які кольори і повільні анімації',
    'help.presets.energetic': 'яскраві кольори і швидкі рухи',
    'help.presets.wireframe': 'технічний вигляд із проводів',
    'help.presets.dramatic': 'темні тони з яскравим світлом',
    'help.presets.sunset': 'теплі кольори заходу сонця',
    'help.camera.title': 'Управління камерою',
    'help.camera.left': 'обертання камери',
    'help.camera.right': 'переміщення (pan)',
    'help.camera.wheel': 'зум',
    
    // Controls
    'controls.title': 'Контроли:',
    'controls.leftMouse': 'Ліва кнопка миші:',
    'controls.rightMouse': 'Права кнопка миші:',
    'controls.wheel': 'Колесико:',
    'controls.rotate': 'поворот камери',
    'controls.pan': 'панорамування',
    'controls.zoom': 'зум',
    
    // Debug
    'debug.mode': 'Режим відладки',
    'language.switch': 'English'
  },
  en: {
    // Header
    'header.title': 'Three.js Experimental Playground',
    'header.subtitle': 'Testing various 3D models',
    
    // Scene types
    'scene.primitives': 'Primitives',
    'scene.models': '3D Models',
    'scene.type': 'Scene Type',
    
    // Model controls
    'models.title': 'Model Management',
    'models.upload': 'Upload new model',
    'models.available': 'Available models',
    'models.select': 'Select model',
    'models.refresh': 'Refresh list',
    'models.refreshing': 'Scanning...',
    'models.notFound': 'No models found. Place GLTF files in /public/models/ folder',
    'models.current': 'Current model:',
    
    // Animations
    'animations.title': 'Animations',
    'animations.rotate': 'Rotation',
    'animations.bounce': 'Bounce',
    'animations.pulse': 'Pulse',
    'animations.speed': 'Speed',
    
    // Materials
    'materials.title': 'Material',
    'materials.color': 'Color',
    'materials.metalness': 'Metalness',
    'materials.roughness': 'Roughness',
    'materials.wireframe': 'Wireframe mode',
    
    // Lighting
    'lighting.title': 'Lighting',
    'lighting.ambient': 'Ambient light',
    'lighting.ambientColor': 'Ambient color',
    'lighting.directional': 'Directional light',
    'lighting.directionalColor': 'Directional color',
    'lighting.shadows': 'Shadows',
    
    // Scale
    'scale.title': 'Scale',
    'scale.uniform': 'Uniform scale',
    'scale.x': 'Scale X',
    'scale.y': 'Scale Y',
    'scale.z': 'Scale Z',
    
    // Export
    'export.title': 'Code Export',
    'export.description': 'Copy settings and animations for use in other projects',
    'export.view': 'View code',
    'export.component': 'Copy component',
    'export.scene': 'Copy scene',
    'export.settings': 'Settings JSON only',
    'export.copied': 'Code copied to clipboard!',
    'export.modalTitle': 'Generated component code',
    'export.copy': 'Copy',
    'export.close': 'Close',
    
    // Presets
    'presets.title': 'Ready Presets',
    'presets.description': 'Quick settings for different effects',
    'presets.gentle': 'Gentle',
    'presets.energetic': 'Energetic',
    'presets.wireframe': 'Wireframe',
    'presets.dramatic': 'Dramatic',
    'presets.sunset': 'Sunset',
    
    // Help
    'help.toggle': 'Help',
    'help.close': 'Close',
    'help.title': 'How to use',
    'help.sceneTypes.title': 'Scene Types',
    'help.sceneTypes.primitives': 'basic 3D objects (box, sphere, cylinder)',
    'help.sceneTypes.models': 'loading GLTF/GLB files',
    'help.animations.title': 'Animations',
    'help.animations.rotate': 'continuous rotation around vertical axis',
    'help.animations.bounce': 'vertical oscillations',
    'help.animations.pulse': 'object size changes',
    'help.animations.speed': 'speed multiplier for all animations',
    'help.materials.title': 'Materials',
    'help.materials.color': 'main surface color',
    'help.materials.metalness': 'how metallic the material looks (0-1)',
    'help.materials.roughness': 'level of reflections (0=mirror, 1=matte)',
    'help.materials.wireframe': 'show only object edges',
    'help.lighting.title': 'Lighting',
    'help.lighting.ambient': 'general scene illumination',
    'help.lighting.directional': 'main light source',
    'help.lighting.shadows': 'enable/disable shadows',
    'help.scale.title': 'Scale',
    'help.scale.description': 'change model size along X, Y, Z axes',
    'help.export.title': 'Code Export',
    'help.export.view': 'show full component code',
    'help.export.component': 'React component for use',
    'help.export.scene': 'full scene with Canvas',
    'help.export.settings': 'JSON with current parameters',
    'help.presets.title': 'Presets',
    'help.presets.description': 'Ready combinations of settings for quick start:',
    'help.presets.gentle': 'soft colors and slow animations',
    'help.presets.energetic': 'bright colors and fast movements',
    'help.presets.wireframe': 'technical wireframe look',
    'help.presets.dramatic': 'dark tones with bright lighting',
    'help.presets.sunset': 'warm sunset colors',
    'help.camera.title': 'Camera Controls',
    'help.camera.left': 'camera rotation',
    'help.camera.right': 'panning',
    'help.camera.wheel': 'zoom',
    
    // Controls
    'controls.title': 'Controls:',
    'controls.leftMouse': 'Left mouse button:',
    'controls.rightMouse': 'Right mouse button:',
    'controls.wheel': 'Mouse wheel:',
    'controls.rotate': 'camera rotation',
    'controls.pan': 'panning',
    'controls.zoom': 'zoom',
    
    // Debug
    'debug.mode': 'Debug mode',
    'language.switch': 'Українська'
  }
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('uk')
  
  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key
  }
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
