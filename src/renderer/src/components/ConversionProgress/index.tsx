// Conversion progress display component

import React from 'react'
import { useApp } from '../../context/AppContext'
import { useTheme } from '../../context/ThemeContext'

const ConversionProgress: React.FC = () => {
  const { conversionTask } = useApp()
  const { isDark } = useTheme()

  if (!conversionTask) return null

  const { status, progress, error } = conversionTask

  const getStatusText = () => {
    switch (status) {
      case 'processing':
        return 'Remuxing... (Copying Streams)'
      case 'completed':
        return 'Done! 100% original quality preserved.'
      case 'error':
        return `Error: ${error || 'Conversion failed'}`
      default:
        return 'Ready'
    }
  }

  const getStatusColor = () => {
    switch (status) {
      case 'processing':
        return '#3b82f6'
      case 'completed':
        return '#22c55e'
      case 'error':
        return '#ef4444'
      default:
        return isDark ? '#6b7280' : '#9ca3af'
    }
  }

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}
    >
      {/* Progress Bar */}
      <div
        style={{
          width: '100%',
          height: '8px',
          backgroundColor: isDark ? '#2b303b' : '#e5e7eb',
          borderRadius: '4px',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            backgroundColor: status === 'error' ? '#ef4444' : '#22c55e',
            transition: 'width 0.3s ease',
            borderRadius: '4px'
          }}
        />
      </div>

      {/* Status Text */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px'
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: '13px',
            color: getStatusColor(),
            fontWeight: 500
          }}
        >
          {getStatusText()}
        </p>

        <span
          style={{
            fontSize: '13px',
            fontWeight: 600,
            color: getStatusColor()
          }}
        >
          {progress}%
        </span>
      </div>
    </div>
  )
}

export default ConversionProgress
