// Format selector dropdown component

import React from 'react'
import { useApp } from '../../context/AppContext'
import { useTheme } from '../../context/ThemeContext'
import { SUPPORTED_FORMATS } from '../../../../shared/constants/formats'
import type { VideoFormat } from '../../../../shared/types/video.types'

const FormatSelector: React.FC = () => {
  const { outputFormat, setOutputFormat } = useApp()
  const { isDark } = useTheme()

  // Group formats by category
  const videoFormats = SUPPORTED_FORMATS.filter((f) => f.category === 'video')
  const broadcastFormats = SUPPORTED_FORMATS.filter((f) => f.category === 'broadcast')
  const audioFormats = SUPPORTED_FORMATS.filter((f) => f.category === 'audio')

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setOutputFormat(e.target.value as VideoFormat)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <label
        htmlFor="format-select"
        style={{
          fontSize: '14px',
          fontWeight: 600,
          color: isDark ? '#e5e7eb' : '#111827'
        }}
      >
        Target Container:
      </label>

      <select
        id="format-select"
        value={outputFormat}
        onChange={handleChange}
        style={{
          padding: '10px 12px',
          fontSize: '14px',
          color: isDark ? '#e5e7eb' : '#111827',
          backgroundColor: isDark ? '#16181d' : '#ffffff',
          border: `1px solid ${isDark ? '#2b303b' : '#e5e7eb'}`,
          borderRadius: '6px',
          cursor: 'pointer',
          outline: 'none',
          minWidth: '240px'
        }}
      >
        <optgroup label="Popular Video">
          {videoFormats.map((format) => (
            <option key={format.value} value={format.value}>
              {format.label} ({format.extension})
            </option>
          ))}
        </optgroup>

        <optgroup label="Broadcast & Camera Streams">
          {broadcastFormats.map((format) => (
            <option key={format.value} value={format.value}>
              {format.label} ({format.extension})
            </option>
          ))}
        </optgroup>

        <optgroup label="Audio Extraction Only">
          {audioFormats.map((format) => (
            <option key={format.value} value={format.value}>
              {format.label} ({format.extension})
            </option>
          ))}
        </optgroup>
      </select>

      <p
        style={{
          margin: 0,
          fontSize: '12px',
          color: isDark ? '#9ca3af' : '#6b7280'
        }}
      >
        {SUPPORTED_FORMATS.find((f) => f.value === outputFormat)?.description}
      </p>
    </div>
  )
}

export default FormatSelector
