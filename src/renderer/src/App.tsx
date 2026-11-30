// Main application component

import React, { useState } from 'react'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import { AppProvider, useApp } from './context/AppContext'
import Sidebar from './components/Sidebar'
import FileDropZone from './components/FileDropZone'
import FormatSelector from './components/FormatSelector'
import ConversionProgress from './components/ConversionProgress'
import Settings from './components/Settings'
import { formatFileSize } from './utils/filesize.util'
import logoImg from './assets/logo.png'

const AppContent: React.FC = () => {
  const { isDark, toggleTheme } = useTheme()
  const { selectedFile, outputFormat, conversionTask, setConversionTask, addRecentFile, outputDirectory } = useApp()
  const [showSettings, setShowSettings] = useState(false)

  const handleRemuxClick = async () => {
    if (!selectedFile) return

    // Create conversion task
    const task = {
      id: `task-${Date.now()}`,
      inputFile: selectedFile,
      outputFormat,
      status: 'processing' as const,
      progress: 0,
      startedAt: Date.now()
    }

    setConversionTask(task)

    // Add to recent files
    addRecentFile({
      name: selectedFile.name,
      path: selectedFile.path,
      format: selectedFile.format,
      timestamp: Date.now()
    })

    // Subscribe to progress updates
    const unsubscribe = window.api.onProgress((percent: number) => {
      setConversionTask(prev => {
        if (!prev) return null
        return { ...prev, progress: percent }
      })
    })

    try {
      // Start actual FFmpeg conversion with custom output directory if set
      const result = await window.api.remuxVideo(
        selectedFile.path,
        outputFormat,
        outputDirectory || undefined
      )

      if (result.success && result.outputPath) {
        // Success
        setConversionTask(prev => {
          if (!prev) return null
          return {
            ...prev,
            status: 'completed' as const,
            progress: 100,
            outputPath: result.outputPath,
            completedAt: Date.now()
          }
        })
      } else {
        // Error
        setConversionTask(prev => {
          if (!prev) return null
          return {
            ...prev,
            status: 'error' as const,
            error: result.error || 'Conversion failed',
            completedAt: Date.now()
          }
        })
      }
    } catch (err) {
      console.error('Conversion error:', err)
      setConversionTask(prev => {
        if (!prev) return null
        return {
          ...prev,
          status: 'error' as const,
          error: err instanceof Error ? err.message : 'Unknown error occurred',
          completedAt: Date.now()
        }
      })
    } finally {
      // Cleanup progress listener
      unsubscribe()
    }
  }

  const handleShowOutput = async () => {
    if (conversionTask?.outputPath) {
      try {
        await window.api.showInFolder(conversionTask.outputPath)
      } catch (err) {
        console.error('Failed to show file:', err)
        alert('Could not open file location')
      }
    }
  }

  const isProcessing = conversionTask?.status === 'processing'
  const isCompleted = conversionTask?.status === 'completed'
  const canRemux = selectedFile && !isProcessing

  return (
    <div
      style={{
        display: 'flex',
        height: '100vh',
        width: '100vw',
        backgroundColor: isDark ? '#16181d' : '#ffffff',
        color: isDark ? '#e5e7eb' : '#111827',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        overflow: 'hidden'
      }}
    >
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Workspace */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          padding: '32px',
          gap: '24px',
          overflowY: 'auto'
        }}
      >
        {/* Header with Logo and Controls */}
        <header
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* Remuxify Logo */}
            <img
              src={logoImg}
              alt="Remuxify"
              style={{
                height: '40px',
                width: 'auto'
              }}
            />
            <h1
              style={{
                margin: 0,
                fontSize: '24px',
                fontWeight: 700,
                color: isDark ? '#e5e7eb' : '#111827'
              }}
            >
              Remuxify
            </h1>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => setShowSettings(true)}
              style={{
                padding: '8px 16px',
                fontSize: '14px',
                fontWeight: 500,
                color: isDark ? '#e5e7eb' : '#111827',
                backgroundColor: isDark ? '#1e2128' : '#f9fafb',
                border: `1px solid ${isDark ? '#2b303b' : '#e5e7eb'}`,
                borderRadius: '6px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? '#252932' : '#f3f4f6'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? '#1e2128' : '#f9fafb'
              }}
            >
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              Settings
            </button>

            <button
              onClick={toggleTheme}
              style={{
                padding: '8px 16px',
                fontSize: '14px',
                fontWeight: 500,
                color: isDark ? '#e5e7eb' : '#111827',
                backgroundColor: isDark ? '#1e2128' : '#f9fafb',
                border: `1px solid ${isDark ? '#2b303b' : '#e5e7eb'}`,
                borderRadius: '6px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? '#252932' : '#f3f4f6'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? '#1e2128' : '#f9fafb'
              }}
            >
              {isDark ? (
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
              {isDark ? 'Light' : 'Dark'} Mode
            </button>
          </div>
        </header>

        {/* Drag & Drop Zone */}
        <FileDropZone />

        {/* Selected File Info */}
        {selectedFile && (
          <div
            style={{
              padding: '12px 16px',
              backgroundColor: isDark ? '#1e2128' : '#f9fafb',
              border: `1px solid ${isDark ? '#2b303b' : '#e5e7eb'}`,
              borderRadius: '8px',
              fontFamily: 'monospace',
              fontSize: '13px'
            }}
          >
            <span style={{ color: isDark ? '#9ca3af' : '#6b7280' }}>File: </span>
            <span style={{ color: isDark ? '#e5e7eb' : '#111827' }}>{selectedFile.path}</span>
            <span style={{ color: isDark ? '#9ca3af' : '#6b7280', marginLeft: '16px' }}>
              ({formatFileSize(selectedFile.size)})
            </span>
          </div>
        )}

        {/* Action Control Card */}
        <div
          style={{
            padding: '24px',
            backgroundColor: isDark ? '#1e2128' : '#f9fafb',
            border: `1px solid ${isDark ? '#2b303b' : '#e5e7eb'}`,
            borderRadius: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
          }}
        >
          {/* Top Controls */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '16px'
            }}
          >
            {/* Format Selector */}
            <FormatSelector />

            {/* Remux Button */}
            <button
              onClick={handleRemuxClick}
              disabled={!canRemux}
              style={{
                padding: '12px 32px',
                fontSize: '15px',
                fontWeight: 600,
                color: '#ffffff',
                backgroundColor: canRemux ? '#3b82f6' : (isDark ? '#374151' : '#d1d5db'),
                border: 'none',
                borderRadius: '8px',
                cursor: canRemux ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease',
                opacity: canRemux ? 1 : 0.6
              }}
              onMouseEnter={(e) => {
                if (canRemux) e.currentTarget.style.backgroundColor = '#2563eb'
              }}
              onMouseLeave={(e) => {
                if (canRemux) e.currentTarget.style.backgroundColor = '#3b82f6'
              }}
            >
              {isProcessing ? (
                <>
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" style={{ animation: 'spin 1s linear infinite' }}>
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                  Processing...
                </>
              ) : (
                <>
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Remux Now
                </>
              )}
            </button>
          </div>

          {/* Progress Section */}
          {conversionTask && <ConversionProgress />}

          {/* Show Output Button */}
          {isCompleted && (
            <button
              onClick={handleShowOutput}
              style={{
                padding: '10px 24px',
                fontSize: '14px',
                fontWeight: 500,
                color: isDark ? '#e5e7eb' : '#111827',
                backgroundColor: isDark ? '#16181d' : '#ffffff',
                border: `1px solid ${isDark ? '#2b303b' : '#e5e7eb'}`,
                borderRadius: '6px',
                cursor: 'pointer',
                alignSelf: 'center',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? '#252932' : '#f3f4f6'
                e.currentTarget.style.borderColor = '#3b82f6'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? '#16181d' : '#ffffff'
                e.currentTarget.style.borderColor = isDark ? '#2b303b' : '#e5e7eb'
              }}
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                <polyline points="13 2 13 9 20 9" />
              </svg>
              Show Output File
            </button>
          )}
        </div>

        {/* Settings Modal */}
        <Settings isOpen={showSettings} onClose={() => setShowSettings(false)} />
      </main>
    </div>
  )
}

function App(): React.JSX.Element {
  return (
    <ThemeProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </ThemeProvider>
  )
}

export default App
