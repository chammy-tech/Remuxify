// App context for global state management

import React, { createContext, useContext, useState, ReactNode } from 'react'
import type { VideoFile, ConversionTask, VideoFormat, RecentFile } from '../../../shared/types/video.types'

interface AppContextType {
  selectedFile: VideoFile | null
  setSelectedFile: (file: VideoFile | null) => void

  outputFormat: VideoFormat
  setOutputFormat: (format: VideoFormat) => void

  conversionTask: ConversionTask | null
  setConversionTask: (task: ConversionTask | null | ((prev: ConversionTask | null) => ConversionTask | null)) => void

  recentFiles: RecentFile[]
  addRecentFile: (file: RecentFile) => void
  loadRecentFile: (path: string) => void
  removeRecentFile: (path: string) => void
  clearAllRecentFiles: () => void

  outputDirectory: string | null
  setOutputDirectory: (dir: string | null) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export const useApp = (): AppContextType => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

interface AppProviderProps {
  children: ReactNode
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [selectedFile, setSelectedFileState] = useState<VideoFile | null>(null)
  const [outputFormat, setOutputFormat] = useState<VideoFormat>('mp4')
  const [conversionTask, setConversionTask] = useState<ConversionTask | null>(null)
  const [outputDirectory, setOutputDirectory] = useState<string | null>(() => {
    const stored = localStorage.getItem('outputDirectory')
    return stored || null
  })
  const [recentFiles, setRecentFiles] = useState<RecentFile[]>(() => {
    // Load recent files from localStorage
    const stored = localStorage.getItem('recentFiles')
    return stored ? JSON.parse(stored) : []
  })

  // Wrapper to reset conversion state when selecting new file
  const setSelectedFile = (file: VideoFile | null) => {
    setSelectedFileState(file)
    // Clear conversion task when selecting new file
    setConversionTask(null)
  }

  // Update localStorage when output directory changes
  const setOutputDirectoryWithStorage = (dir: string | null) => {
    setOutputDirectory(dir)
    if (dir) {
      localStorage.setItem('outputDirectory', dir)
    } else {
      localStorage.removeItem('outputDirectory')
    }
  }

  const addRecentFile = (file: RecentFile) => {
    setRecentFiles(prev => {
      // Remove duplicates and add new file at the beginning
      const filtered = prev.filter(f => f.path !== file.path)
      const updated = [file, ...filtered].slice(0, 10) // Keep max 10 recent files
      localStorage.setItem('recentFiles', JSON.stringify(updated))
      return updated
    })
  }

  const removeRecentFile = (path: string) => {
    setRecentFiles(prev => {
      const filtered = prev.filter(f => f.path !== path)
      localStorage.setItem('recentFiles', JSON.stringify(filtered))
      return filtered
    })
  }

  const clearAllRecentFiles = () => {
    setRecentFiles([])
    localStorage.removeItem('recentFiles')
  }

  const loadRecentFile = async (path: string) => {
    try {
      // Check if file still exists
      const exists = await window.api.checkFileExists(path)

      if (!exists) {
        alert('File no longer exists on disk')
        // Remove from recent files
        removeRecentFile(path)
        return
      }

      // Get file info and load it
      const fileInfo = await window.api.getFileInfo(path)

      if (fileInfo.exists && fileInfo.name) {
        const videoFile = {
          id: `${Date.now()}-${fileInfo.name}`,
          name: fileInfo.name,
          path: path,
          size: fileInfo.size || 0,
          format: fileInfo.ext?.replace('.', '') || '',
          addedAt: Date.now()
        }

        // This will trigger setSelectedFile which clears conversion state
        setSelectedFile(videoFile)
      }
    } catch (err) {
      console.error('Error loading recent file:', err)
      alert('Failed to load file')
    }
  }

  return (
    <AppContext.Provider
      value={{
        selectedFile,
        setSelectedFile,
        outputFormat,
        setOutputFormat,
        conversionTask,
        setConversionTask,
        recentFiles,
        addRecentFile,
        loadRecentFile,
        removeRecentFile,
        clearAllRecentFiles,
        outputDirectory,
        setOutputDirectory: setOutputDirectoryWithStorage
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
