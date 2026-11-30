// Settings component

import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { useTheme } from '../../context/ThemeContext'

interface SettingsProps {
  isOpen: boolean
  onClose: () => void
}

const Settings: React.FC<SettingsProps> = ({ isOpen, onClose }) => {
  const { outputDirectory, setOutputDirectory } = useApp()
  const { isDark } = useTheme()
  const [tempDirectory, setTempDirectory] = useState<string>(outputDirectory || '')

  if (!isOpen) return null

  const handleSelectDirectory = async () => {
    try {
      const result = await window.api.selectOutputDirectory()
      if (result) {
        setTempDirectory(result)
      }
    } catch (err) {
      console.error('Error selecting directory:', err)
      alert('Failed to select directory')
    }
  }

  const handleSave = () => {
    setOutputDirectory(tempDirectory || null)
    onClose()
  }

  const handleClear = () => {
    setTempDirectory('')
    setOutputDirectory(null)
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: isDark ? '#1e2128' : '#ffffff',
          borderRadius: '12px',
          padding: '32px',
          maxWidth: '500px',
          width: '90%',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)',
          border: `1px solid ${isDark ? '#2b303b' : '#e5e7eb'}`
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2
          style={{
            margin: '0 0 24px 0',
            fontSize: '24px',
            fontWeight: 700,
            color: isDark ? '#e5e7eb' : '#111827'
          }}
        >
          Settings
        </h2>

        {/* Output Directory Section */}
        <div style={{ marginBottom: '24px' }}>
          <label
            style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: 600,
              color: isDark ? '#e5e7eb' : '#111827',
              marginBottom: '8px'
            }}
          >
            Output Directory
          </label>
          <p
            style={{
              fontSize: '13px',
              color: isDark ? '#9ca3af' : '#6b7280',
              margin: '0 0 12px 0'
            }}
          >
            Choose where converted videos will be saved. Leave empty to save in the same folder as
            the input file.
          </p>

          <div
            style={{
              display: 'flex',
              gap: '8px',
              marginBottom: '8px'
            }}
          >
            <input
              type="text"
              value={tempDirectory}
              readOnly
              placeholder="Same as input file (default)"
              style={{
                flex: 1,
                padding: '10px 12px',
                fontSize: '14px',
                color: isDark ? '#e5e7eb' : '#111827',
                backgroundColor: isDark ? '#16181d' : '#f9fafb',
                border: `1px solid ${isDark ? '#2b303b' : '#e5e7eb'}`,
                borderRadius: '6px',
                outline: 'none',
                fontFamily: 'monospace'
              }}
            />
            <button
              onClick={handleSelectDirectory}
              style={{
                padding: '10px 16px',
                fontSize: '14px',
                fontWeight: 500,
                color: isDark ? '#e5e7eb' : '#111827',
                backgroundColor: isDark ? '#16181d' : '#f9fafb',
                border: `1px solid ${isDark ? '#2b303b' : '#e5e7eb'}`,
                borderRadius: '6px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? '#252932' : '#f3f4f6'
                e.currentTarget.style.borderColor = '#3b82f6'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? '#16181d' : '#f9fafb'
                e.currentTarget.style.borderColor = isDark ? '#2b303b' : '#e5e7eb'
              }}
            >
              Browse
            </button>
          </div>

          {tempDirectory && (
            <button
              onClick={handleClear}
              style={{
                padding: '6px 12px',
                fontSize: '12px',
                fontWeight: 500,
                color: '#ef4444',
                backgroundColor: 'transparent',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.textDecoration = 'underline'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.textDecoration = 'none'
              }}
            >
              Clear (use default)
            </button>
          )}
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '32px' }}>
          <button
            onClick={onClose}
            style={{
              padding: '10px 24px',
              fontSize: '14px',
              fontWeight: 500,
              color: isDark ? '#e5e7eb' : '#111827',
              backgroundColor: isDark ? '#16181d' : '#f9fafb',
              border: `1px solid ${isDark ? '#2b303b' : '#e5e7eb'}`,
              borderRadius: '6px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = isDark ? '#252932' : '#f3f4f6'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = isDark ? '#16181d' : '#f9fafb'
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{
              padding: '10px 24px',
              fontSize: '14px',
              fontWeight: 600,
              color: '#ffffff',
              backgroundColor: '#3b82f6',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#2563eb'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#3b82f6'
            }}
          >
            Save Settings
          </button>
        </div>

        {/* About & Open Source Licenses Footer */}
        <div
          style={{
            marginTop: '32px',
            paddingTop: '24px',
            borderTop: `1px solid ${isDark ? '#2b303b' : '#e5e7eb'}`
          }}
        >
          <h3
            style={{
              margin: '0 0 12px 0',
              fontSize: '14px',
              fontWeight: 600,
              color: isDark ? '#e5e7eb' : '#111827'
            }}
          >
            About & Licenses
          </h3>

          <p
            style={{
              margin: '0 0 12px 0',
              fontSize: '13px',
              color: isDark ? '#9ca3af' : '#6b7280',
              lineHeight: '1.5'
            }}
          >
            <strong style={{ color: isDark ? '#e5e7eb' : '#111827' }}>Remuxify v1.0.0</strong>
            <br />
            Fast video format converter and audio extractor
          </p>

          <p
            style={{
              margin: '0 0 12px 0',
              fontSize: '12px',
              color: isDark ? '#9ca3af' : '#6b7280',
              lineHeight: '1.6'
            }}
          >
            This software uses{' '}
            <strong style={{ color: isDark ? '#e5e7eb' : '#111827' }}>FFmpeg</strong>{' '}
            (licensed under GPLv3 / LGPLv2.1) for video processing,{' '}
            <strong style={{ color: isDark ? '#e5e7eb' : '#111827' }}>Electron</strong> for the desktop framework, and{' '}
            <strong style={{ color: isDark ? '#e5e7eb' : '#111827' }}>React</strong> for the user interface.
          </p>

          <p
            style={{
              margin: 0,
              fontSize: '11px',
              color: isDark ? '#6b7280' : '#9ca3af',
              lineHeight: '1.5',
              fontStyle: 'italic'
            }}
          >
            Licensed under GPL-3.0. Provided "AS IS" without warranty of any kind, either expressed or implied.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Settings
