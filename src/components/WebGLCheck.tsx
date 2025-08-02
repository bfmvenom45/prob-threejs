import { useEffect, useState } from 'react'

interface WebGLCheckProps {
  children: React.ReactNode
}

const WebGLCheck = ({ children }: WebGLCheckProps) => {
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null)

  useEffect(() => {
    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas')
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl') as WebGLRenderingContext | null
        
        if (!gl) {
          setWebglSupported(false)
          return
        }

        // Проверяем основные возможности WebGL
        const debugInfo = gl.getExtension('WEBGL_debug_renderer_info')
        if (debugInfo) {
          const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
          console.log('WebGL Renderer:', renderer)
        }

        setWebglSupported(true)
      } catch (error) {
        console.error('WebGL check failed:', error)
        setWebglSupported(false)
      }
    }

    checkWebGL()
  }, [])

  if (webglSupported === null) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100%',
        color: 'white'
      }}>
        Проверка поддержки WebGL...
      </div>
    )
  }

  if (!webglSupported) {
    return (
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column',
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100%',
        color: 'white',
        padding: '2rem',
        textAlign: 'center'
      }}>
        <h2 style={{ color: '#ff4444' }}>WebGL не поддерживается</h2>
        <p>Ваш браузер не поддерживает WebGL или он отключен.</p>
        <p>Попробуйте:</p>
        <ul style={{ textAlign: 'left', marginTop: '1rem' }}>
          <li>Обновить браузер</li>
          <li>Включить аппаратное ускорение</li>
          <li>Обновить драйверы видеокарты</li>
        </ul>
      </div>
    )
  }

  return <>{children}</>
}

export default WebGLCheck
