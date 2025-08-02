import { useState, useCallback } from 'react'

interface FileUploaderProps {
  onFileSelect: (file: File) => void
}

const FileUploader = ({ onFileSelect }: FileUploaderProps) => {
  const [isDragOver, setIsDragOver] = useState(false)

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)

    const files = Array.from(e.dataTransfer.files)
    const modelFile = files.find(file => 
      file.name.toLowerCase().endsWith('.gltf') || 
      file.name.toLowerCase().endsWith('.glb')
    )

    if (modelFile) {
      onFileSelect(modelFile)
    }
  }, [onFileSelect])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onFileSelect(file)
    }
  }, [onFileSelect])

  return (
    <div className="file-uploader">
      <div
        className={`drop-zone ${isDragOver ? 'drag-over' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <div className="drop-content">
          <div className="drop-icon">📁</div>
          <div className="drop-text">
            Перетащите .gltf или .glb файл сюда
          </div>
          <div className="drop-subtext">
            или
          </div>
          <label className="file-input-label">
            <input
              type="file"
              accept=".gltf,.glb"
              onChange={handleFileInput}
              style={{ display: 'none' }}
            />
            <span className="file-button">Выберите файл</span>
          </label>
        </div>
      </div>
    </div>
  )
}

export default FileUploader
