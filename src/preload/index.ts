// Preload script - secure bridge between main and renderer

import { contextBridge, ipcRenderer, webUtils } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// Custom API for renderer
const api = {
  /**
   * Get real file path from dropped File object
   * Critical for drag-and-drop functionality
   */
  getFilePath: (file: File): string => {
    return webUtils.getPathForFile(file)
  },

  /**
   * Open native file picker dialog
   * Returns file path or null if canceled
   */
  selectVideoFile: (): Promise<string | null> => {
    return ipcRenderer.invoke('select-video-file')
  },

  /**
   * Open directory picker dialog for output directory
   * Returns directory path or null if canceled
   */
  selectOutputDirectory: (): Promise<string | null> => {
    return ipcRenderer.invoke('select-output-directory')
  },

  /**
   * Check if a file exists on disk
   * Useful for validating recent files
   */
  checkFileExists: (filePath: string): Promise<boolean> => {
    return ipcRenderer.invoke('check-file-exists', filePath)
  },

  /**
   * Get file information (size, name, extension)
   */
  getFileInfo: (filePath: string): Promise<{
    exists: boolean
    name?: string
    size?: number
    ext?: string
  }> => {
    return ipcRenderer.invoke('get-file-info', filePath)
  },

  /**
   * Start video remux operation
   */
  remuxVideo: (
    inputPath: string,
    targetExt: string,
    outputPath?: string
  ): Promise<{
    success: boolean
    outputPath?: string
    error?: string
  }> => {
    return ipcRenderer.invoke('remux-video', {
      inputPath,
      targetExt,
      outputPath
    })
  },

  /**
   * Cancel active remux operation
   */
  cancelRemux: (): Promise<{ success: boolean; message: string }> => {
    return ipcRenderer.invoke('cancel-remux')
  },

  /**
   * Check if a remux is currently in progress
   */
  isRemuxing: (): Promise<boolean> => {
    return ipcRenderer.invoke('is-remuxing')
  },

  /**
   * Show file in system file explorer
   */
  showInFolder: (filePath: string): Promise<{ success: boolean }> => {
    return ipcRenderer.invoke('show-in-folder', filePath)
  },

  /**
   * Subscribe to remux progress updates
   * Returns unsubscribe function for cleanup
   */
  onProgress: (callback: (percent: number) => void): (() => void) => {
    const listener = (_event: Electron.IpcRendererEvent, percent: number) => {
      callback(percent)
    }

    ipcRenderer.on('remux-progress', listener)

    // Return cleanup function
    return () => {
      ipcRenderer.removeListener('remux-progress', listener)
    }
  }
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
