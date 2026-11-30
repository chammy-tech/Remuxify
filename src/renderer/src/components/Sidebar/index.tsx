// Sidebar component displaying recent files

import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { useTheme } from '../../context/ThemeContext'
import type { RecentFile } from '../../../../shared/types/video.types'

const Sidebar: React.FC = () => {
  const { recentFiles, loadRecentFile, removeRecentFile, clearAllRecentFiles } = useApp()
  const { isDark } = useTheme()
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleRecentFileClick = (file: RecentFile) => {
    loadRecentFile(file.path)
  }

  const handleDeleteFile = (e: React.MouseEvent, path: string) => {
    e.stopPropagation()
    removeRecentFile(path)
  }

  const handleClearAll = () => {
    if (recentFiles.length === 0) return
    setShowDeleteConfirm(true)
  }

  const confirmClearAll = () => {
    clearAllRecentFiles()
    setShowDeleteConfirm(false)
  }

  const formatTimestamp = (timestamp: number): string => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  return (
    <>
      <aside
        style={{
          width: '220px',
          height: '100vh',
          backgroundColor: isDark ? '#1e2128' : '#f9fafb',
          borderRight: `1px solid ${isDark ? '#2b303b' : '#e5e7eb'}`,
          padding: '20px 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: '14px',
            fontWeight: 600,
            color: isDark ? '#9ca3af' : '#6b7280',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}
        >
          Recent Files
        </h3>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            overflowY: 'auto',
            flex: 1
          }}
        >
          {recentFiles.length === 0 ? (
            <p
              style={{
                fontSize: '13px',
                color: isDark ? '#6b7280' : '#9ca3af',
                textAlign: 'center',
                marginTop: '24px'
              }}
            >
              No recent files yet
            </p>
          ) : (
            recentFiles.map((file, index) => (
              <button
                key={`${file.path}-${index}`}
                onClick={() => handleRecentFileClick(file)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px',
                  backgroundColor: isDark ? '#16181d' : '#ffffff',
                  border: `1px solid ${isDark ? '#2b303b' : '#e5e7eb'}`,
                  borderRadius: '6px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  textAlign: 'left',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = isDark ? '#252932' : '#f3f4f6'
                  e.currentTarget.style.borderColor = isDark ? '#3b82f6' : '#3b82f6'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = isDark ? '#16181d' : '#ffffff'
                  e.currentTarget.style.borderColor = isDark ? '#2b303b' : '#e5e7eb'
                }}
              >
                <svg
                  width="20"
                  height="20"
                  fill="none"
                  stroke={isDark ? '#9ca3af' : '#6b7280'}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <path d="m10 11 2 2 4-4" />
                </svg>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: '13px',
                      fontWeight: 500,
                      color: isDark ? '#e5e7eb' : '#111827',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    {file.name}
                  </div>
                  <div
                    style={{
                      fontSize: '11px',
                      color: isDark ? '#6b7280' : '#9ca3af',
                      marginTop: '2px'
                    }}
                  >
                    {formatTimestamp(file.timestamp)}
                  </div>
                </div>

                {/* Delete X button */}
                <button
                  onClick={(e) => handleDeleteFile(e, file.path)}
                  style={{
                    padding: '4px',
                    backgroundColor: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '4px',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = isDark ? '#ef4444' : '#fee2e2'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent'
                  }}
                  title="Remove from recent"
                >
                  <svg
                    width="14"
                    height="14"
                    fill="none"
                    stroke={isDark ? '#9ca3af' : '#6b7280'}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    viewBox="0 0 24 24"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </button>
            ))
          )}
        </div>

        {/* Clear All button */}
        {recentFiles.length > 0 && (
          <button
            onClick={handleClearAll}
            style={{
              padding: '8px',
              fontSize: '12px',
              fontWeight: 600,
              color: '#ef4444',
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'center',
              transition: 'all 0.2s ease',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.textDecoration = 'underline'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.textDecoration = 'none'
            }}
          >
            Delete All Recent
          </button>
        )}
      </aside>

      {/* Confirmation Modal */}
      {showDeleteConfirm && (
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
          onClick={() => setShowDeleteConfirm(false)}
        >
          <div
            style={{
              backgroundColor: isDark ? '#1e2128' : '#ffffff',
              borderRadius: '12px',
              padding: '24px',
              maxWidth: '400px',
              width: '90%',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              style={{
                margin: '0 0 12px 0',
                fontSize: '18px',
                fontWeight: 600,
                color: isDark ? '#e5e7eb' : '#111827'
              }}
            >
              Delete All Recent Files?
            </h3>
            <p
              style={{
                margin: '0 0 20px 0',
                fontSize: '14px',
                color: isDark ? '#9ca3af' : '#6b7280'
              }}
            >
              Are you sure you want to clear all recent files? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                style={{
                  padding: '8px 16px',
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
                onClick={confirmClearAll}
                style={{
                  padding: '8px 16px',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: '#ffffff',
                  backgroundColor: '#ef4444',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#dc2626'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#ef4444'
                }}
              >
                Delete All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Sidebar
