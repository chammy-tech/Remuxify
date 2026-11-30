// TypeScript definitions for preload bridge

import { ElectronAPI } from '@electron-toolkit/preload'

declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      /**
       * Get real file path from dropped File object
       * @param file - File object from drag-and-drop or file input
       * @returns Full file system path
       */
      getFilePath: (file: File) => string

      /**
       * Open native file picker dialog
       * @returns Selected file path or null if canceled
       */
      selectVideoFile: () => Promise<string | null>

      /**
       * Open directory picker dialog for output directory
       * @returns Selected directory path or null if canceled
       */
      selectOutputDirectory: () => Promise<string | null>

      /**
       * Check if a file exists on disk
       * @param filePath - Full path to file
       * @returns True if file exists, false otherwise
       */
      checkFileExists: (filePath: string) => Promise<boolean>

      /**
       * Get file information
       * @param filePath - Full path to file
       * @returns File metadata or exists: false
       */
      getFileInfo: (filePath: string) => Promise<{
        exists: boolean
        name?: string
        size?: number
        ext?: string
      }>

      /**
       * Start video remux operation
       * @param inputPath - Input video file path
       * @param targetExt - Target format extension (e.g., 'mp4', 'mkv')
       * @param outputPath - Optional custom output path
       * @returns Remux result with output path or error
       */
      remuxVideo: (
        inputPath: string,
        targetExt: string,
        outputPath?: string
      ) => Promise<{
        success: boolean
        outputPath?: string
        error?: string
      }>

      /**
       * Cancel active remux operation
       * @returns Success status and message
       */
      cancelRemux: () => Promise<{ success: boolean; message: string }>

      /**
       * Check if a remux is currently in progress
       * @returns True if remuxing, false otherwise
       */
      isRemuxing: () => Promise<boolean>

      /**
       * Show file in system file explorer
       * @param filePath - Full path to file
       * @returns Success status
       */
      showInFolder: (filePath: string) => Promise<{ success: boolean }>

      /**
       * Subscribe to remux progress updates
       * @param callback - Function to call with progress percentage (0-100)
       * @returns Unsubscribe function for cleanup
       */
      onProgress: (callback: (percent: number) => void) => () => void
    }
  }
}
