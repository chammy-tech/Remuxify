// Default app configuration values

export const DEFAULTS = {
  WINDOW_WIDTH: 1200,
  WINDOW_HEIGHT: 700,
  WINDOW_MIN_WIDTH: 800,
  WINDOW_MIN_HEIGHT: 600,

  SIDEBAR_WIDTH: 220,

  MAX_RECENT_FILES: 10,

  DEFAULT_OUTPUT_FORMAT: 'mp4' as const,

  PROGRESS_UPDATE_INTERVAL: 100, // ms

  FILE_SIZE_UNITS: ['B', 'KB', 'MB', 'GB', 'TB'] as const,

  THEME: {
    DARK: {
      background: '#16181d',
      surface: '#1e2128',
      border: '#2b303b',
      text: '#e5e7eb',
      textSecondary: '#9ca3af',
      primary: '#3b82f6',
      success: '#22c55e',
      error: '#ef4444',
      warning: '#f59e0b'
    },
    LIGHT: {
      background: '#ffffff',
      surface: '#f9fafb',
      border: '#e5e7eb',
      text: '#111827',
      textSecondary: '#6b7280',
      primary: '#3b82f6',
      success: '#22c55e',
      error: '#ef4444',
      warning: '#f59e0b'
    }
  }
} as const
