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
