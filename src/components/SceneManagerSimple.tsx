import { useState } from 'react'
import { Html } from '@react-three/drei'

const SceneManagerSimple = () => {
  const [sceneType, setSceneType] = useState<'primitives' | 'models'>('primitives')

  return (
    <group>
      {/* Простая сцена для тестирования */}
      {sceneType === 'primitives' ? (
        <group>
          <mesh position={[0, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#ff6b6b" />
          </mesh>
          <mesh position={[2, 0, 0]} castShadow receiveShadow>
            <sphereGeometry args={[0.7]} />
            <meshStandardMaterial color="#4ecdc4" />
          </mesh>
        </group>
      ) : (
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <torusGeometry args={[1, 0.3, 16, 100]} />
          <meshStandardMaterial color="#45b7d1" />
        </mesh>
      )}

      {/* Простой UI */}
      <Html position={[3, 2, 0]} transform>
        <div style={{ color: 'white', background: 'rgba(0,0,0,0.8)', padding: '10px', borderRadius: '5px' }}>
          <h3>Тип сцены</h3>
          <button 
            style={{ margin: '5px', padding: '5px 10px' }}
            onClick={() => setSceneType('primitives')}
          >
            Примитивы
          </button>
          <button 
            style={{ margin: '5px', padding: '5px 10px' }}
            onClick={() => setSceneType('models')}
          >
            Торус
          </button>
          <p>Текущий режим: {sceneType}</p>
        </div>
      </Html>
    </group>
  )
}

export default SceneManagerSimple
