import { Canvas } from '@react-three/fiber'
import './App.css'

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#333' }}>
      <h1 style={{ color: 'white', margin: 0, padding: '20px' }}>Three.js Test</h1>
      <div style={{ width: '100%', height: '80vh' }}>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 60 }}
          style={{ background: '#1a1a1a' }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#ff6b6b" />
          </mesh>
          
          <mesh position={[2, 0, 0]}>
            <sphereGeometry args={[0.7]} />
            <meshStandardMaterial color="#4ecdc4" />
          </mesh>
        </Canvas>
      </div>
    </div>
  )
}

export default App
