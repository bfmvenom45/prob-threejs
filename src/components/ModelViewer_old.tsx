import React from 'react'
import AnimatedPrimitive from './AnimatedPrimitive'

import AnimatedPrimitive from './AnimatedPrimitive'

const ModelViewer = () => {
  return (
    <group>
      {/* Различные примитивы с анимациями */}
      <AnimatedPrimitive type="box" position={[-2, 0, 0]} />
      <AnimatedPrimitive type="sphere" position={[0, 0, 0]} />
      <AnimatedPrimitive type="cylinder" position={[2, 0, 0]} />
      
      {/* Дополнительные примеры для тестирования */}
      <AnimatedPrimitive type="box" position={[-2, 0, 2]} />
      <AnimatedPrimitive type="sphere" position={[0, 0, 2]} />
      <AnimatedPrimitive type="cylinder" position={[2, 0, 2]} />
      
      {/* Плоскость для тени */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]}>
        <planeGeometry args={[10, 10]} />
        <shadowMaterial transparent opacity={0.4} />
      </mesh>
    </group>
  )
}

export default ModelViewer
    
    // Обновляем анимацию только каждый второй кадр для производительности
    if (Math.floor(time * 60) % 2 === 0) return

    if (boxRef.current) {
      boxRef.current.rotation.y = time * 0.5
      boxRef.current.position.y = Math.sin(time) * 0.2
    }
    
    if (sphereRef.current) {
      sphereRef.current.rotation.x = time * 0.3
      sphereRef.current.rotation.z = time * 0.2
    }
    
    if (torusRef.current) {
      torusRef.current.rotation.x = time * 0.4
      torusRef.current.rotation.y = time * 0.6
    }
  })

  return (
    <group>
      {/* Куб */}
      <Box
        ref={boxRef}
        args={[1, 1, 1]}
        position={[-2, 0, 0]}
        castShadow
        receiveShadow
        material={materials.box}
      />

      {/* Сфера */}
      <Sphere
        ref={sphereRef}
        args={[0.7]}
        position={[0, 0, 0]}
        castShadow
        receiveShadow
        material={materials.sphere}
      />

      {/* Тор */}
      <Torus
        ref={torusRef}
        args={[0.6, 0.2, 16, 100]}
        position={[2, 0, 0]}
        castShadow
        receiveShadow
        material={materials.torus}
      />

      {/* Дополнительные примитивы */}
      <mesh position={[0, 1.5, -2]} castShadow material={materials.cylinder}>
        <cylinderGeometry args={[0.3, 0.5, 1, 8]} />
      </mesh>

      <mesh position={[0, -0.5, 2]} castShadow material={materials.cone}>
        <coneGeometry args={[0.5, 1, 8]} />
      </mesh>
    </group>
  )
}

export default ModelViewer
