import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Html } from '@react-three/drei'
import SceneManager from './components/SceneManager'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Three.js Experimental Playground</h1>
        <p>Тестирование различных 3D моделей</p>
      </header>
      
import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Html } from '@react-three/drei'
import SceneManager from './components/SceneManager'
import ErrorBoundary from './components/ErrorBoundary'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Three.js Experimental Playground</h1>
        <p>Тестирование различных 3D моделей</p>
      </header>
      
      <div className="canvas-container">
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
      </div>
      
      <div className="controls">
        <h3>Контролы:</h3>
        <ul>
          <li>Левая кнопка мыши: поворот камеры</li>
          <li>Правая кнопка мыши: панорамирование</li>
          <li>Колесико: зум</li>
        </ul>
      </div>
    </div>
  )
}

export default App
