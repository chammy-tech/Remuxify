// Drag and drop file selection zone

import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { useTheme } from '../../context/ThemeContext'
import { isVideoFile } from '../../utils/format.util'
import { getFileExtension } from '../../utils/filesize.util'

const FileDropZone: React.FC = () => {
  const { setSelectedFile } = useApp()
  const { isDark } = useTheme()
  const [isDragging, setIsDragging] = useState(false)

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      const file = files[0]
      if (isVideoFile(file.name)) {
        processFile(file)
      } else {
        alert('Please select a valid video file (MP4, MOV, MKV, AVI, etc.)')
      }
    }
  }

  const processFile = async (file: File) => {
    try {
      // Get the real file path using Electron's webUtils
      const filePath = window.api.getFilePath(file)
      console.log('File path:', filePath)

      // Get file info from backend
      const fileInfo = await window.api.getFileInfo(filePath)
      console.log('File info:', fileInfo)

      if (!fileInfo.exists) {
        alert('Could not access the selected file')
        return
      }

      const videoFile = {
        id: `${Date.now()}-${file.name}`,
        name: fileInfo.name || file.name,
        path: filePath,
        size: fileInfo.size || file.size,
        format: getFileExtension(fileInfo.name || file.name),
        addedAt: Date.now()
      }

      setSelectedFile(videoFile)
    } catch (err) {
      console.error('Error processing file:', err)
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      alert(`Failed to process file: ${errorMessage}`)
    }
  }

  const handleClick = async () => {
    // Use native file picker as fallback
    try {
      const filePath = await window.api.selectVideoFile()

      if (filePath) {
        const fileInfo = await window.api.getFileInfo(filePath)

        if (fileInfo.exists && fileInfo.name) {
          const videoFile = {
            id: `${Date.now()}-${fileInfo.name}`,
            name: fileInfo.name,
            path: filePath,
            size: fileInfo.size || 0,
            format: getFileExtension(fileInfo.name),
            addedAt: Date.now()
          }

          setSelectedFile(videoFile)
        }
      }
    } catch (err) {
      console.error('Error selecting file:', err)
      alert('Failed to select file')
    }
  }

  return (
    <div
      onClick={handleClick}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      style={{
        width: '100%',
        minHeight: '200px',
        border: `2px dashed ${isDragging ? '#3b82f6' : (isDark ? '#4b5563' : '#d1d5db')}`,
        borderRadius: '12px',
        backgroundColor: isDragging
          ? (isDark ? '#1e3a5f' : '#eff6ff')
          : (isDark ? '#1e2128' : '#f9fafb'),
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
        padding: '40px 20px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        userSelect: 'none'
      }}
    >

      {/* Upload Cloud Icon */}
      <svg
        width="48"
        height="48"
        fill="none"
        stroke={isDragging ? '#3b82f6' : (isDark ? '#6b7280' : '#9ca3af')}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>

      <div style={{ textAlign: 'center' }}>
        <p
          style={{
            margin: 0,
            fontSize: '16px',
            fontWeight: 600,
            color: isDark ? '#e5e7eb' : '#111827',
            marginBottom: '4px'
          }}
        >
          Drag & drop video file (MKV, MP4, MOV, AVI)
        </p>
        <p
          style={{
            margin: 0,
            fontSize: '14px',
            color: isDark ? '#9ca3af' : '#6b7280'
          }}
        >
          {isDragging ? 'Drop to Import' : 'or click to browse'}
        </p>
      </div>
    </div>
  )
}

export default FileDropZone
