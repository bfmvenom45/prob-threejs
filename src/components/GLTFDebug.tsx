import { useGLTF } from '@react-three/drei'
import { useMemo } from 'react'

interface GLTFDebugProps {
  url: string
}

const GLTFDebug = ({ url }: GLTFDebugProps) => {
  const { scene, nodes, materials, animations } = useGLTF(url)

  const debugInfo = useMemo(() => {
    const info = {
      sceneChildren: scene.children.length,
      nodeCount: Object.keys(nodes).length,
      materialCount: Object.keys(materials || {}).length,
      animationCount: animations?.length || 0,
      nodes: Object.keys(nodes),
      materials: Object.keys(materials || {}),
      animations: animations?.map(anim => anim.name) || []
    }
    
    console.group('GLTF Debug Info:', url)
    console.log('Scene:', scene)
    console.log('Nodes:', nodes)
    console.log('Materials:', materials)
    console.log('Animations:', animations)
    console.log('Info:', info)
    console.groupEnd()
    
    return info
  }, [scene, nodes, materials, animations, url])

  return (
    <div style={{
      position: 'absolute',
      top: '10px',
      left: '10px',
      background: 'rgba(0, 0, 0, 0.8)',
      color: 'white',
      padding: '1rem',
      borderRadius: '8px',
      fontSize: '0.8rem',
      maxWidth: '300px',
      zIndex: 1000
    }}>
      <h4 style={{ margin: '0 0 0.5rem 0', color: '#4ecdc4' }}>GLTF Debug</h4>
      <div>Scene Children: {debugInfo.sceneChildren}</div>
      <div>Nodes: {debugInfo.nodeCount}</div>
      <div>Materials: {debugInfo.materialCount}</div>
      <div>Animations: {debugInfo.animationCount}</div>
      
      {debugInfo.nodes.length > 0 && (
        <details style={{ marginTop: '0.5rem' }}>
          <summary>Nodes</summary>
          <ul style={{ margin: '0.5rem 0', paddingLeft: '1rem' }}>
            {debugInfo.nodes.map(name => (
              <li key={name} style={{ fontSize: '0.7rem' }}>{name}</li>
            ))}
          </ul>
        </details>
      )}
      
      {debugInfo.materials.length > 0 && (
        <details style={{ marginTop: '0.5rem' }}>
          <summary>Materials</summary>
          <ul style={{ margin: '0.5rem 0', paddingLeft: '1rem' }}>
            {debugInfo.materials.map(name => (
              <li key={name} style={{ fontSize: '0.7rem' }}>{name}</li>
            ))}
          </ul>
        </details>
      )}
    </div>
  )
}

export default GLTFDebug
