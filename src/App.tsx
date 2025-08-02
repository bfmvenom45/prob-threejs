import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Html } from '@react-three/drei'
import SceneManager, { SceneManagerUI } from './components/SceneManager'
import ErrorBoundary from './components/ErrorBoundary'
import WebGLCheck from './components/WebGLCheck'
import { SceneProvider } from './context/SceneContext'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import './App.css'

function AppContent() {
  const { t } = useLanguage()
  
  return (
    <SceneProvider>
      <div className="app">
      <header className="app-header">
        <h1>{t('header.title')}</h1>
        <p>{t('header.subtitle')}</p>
      </header>
      
      <div className="canvas-container">
        <WebGLCheck>
          <ErrorBoundary>
            <Canvas
              camera={{ position: [0, 2, 5], fov: 60 }}
              shadows
              style={{ background: '#1a1a1a' }}
              gl={{ 
                antialias: true,
                alpha: false,
                powerPreference: "high-performance",
                preserveDrawingBuffer: false
              }}
              dpr={[1, 2]}
              performance={{ min: 0.5 }}
            >
            <ambientLight intensity={0.4} />
            <directionalLight
              position={[10, 10, 5]}
              intensity={1}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            
            <Environment preset="city" />
            
            <OrbitControls 
              enablePan={true} 
              enableZoom={true} 
              enableRotate={true}
              maxPolarAngle={Math.PI * 0.75}
              minDistance={1}
              maxDistance={20}
            />
            
            <Suspense fallback={
              <Html center>
                <div style={{ color: 'white', textAlign: 'center' }}>
                  Загрузка модели...
                </div>
              </Html>
            }>
              <SceneManager />
            </Suspense>
            
            <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
              <planeGeometry args={[10, 10]} />
              <meshStandardMaterial color="#404040" />
            </mesh>
            </Canvas>
          </ErrorBoundary>
        </WebGLCheck>
      </div>
      
      {/* Статична панель управління справа */}
      <SceneManagerUI />
      
      <div className="controls">
        <h3>{t('controls.title')}</h3>
        <ul>
          <li>{t('controls.leftMouse')} {t('controls.rotate')}</li>
          <li>{t('controls.rightMouse')} {t('controls.pan')}</li>
          <li>{t('controls.wheel')} {t('controls.zoom')}</li>
        </ul>
      </div>
      </div>
    </SceneProvider>
  )
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}

export default App