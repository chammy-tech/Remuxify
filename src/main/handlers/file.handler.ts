// File operation handlers for IPC

import { dialog, shell, BrowserWindow } from 'electron'
import * as fs from 'fs'
import * as path from 'path'

/**
 * Open file picker dialog for video files
 */
export async function handleSelectVideoFile(mainWindow: BrowserWindow): Promise<string | null> {
  const result = await dialog.showOpenDialog(mainWindow, {
    title: 'Select Video File',
    filters: [
      {
        name: 'Video Files',
        extensions: [
          'mkv', 'mp4', 'mov', 'avi', 'ts', 'webm', 'flv', 'm4v',
          'wmv', 'ogv', '3gp', 'm2ts', 'mxf', 'vob', 'mpg'
        ]
      },
      {
        name: 'All Files',
        extensions: ['*']
      }
    ],
    properties: ['openFile']
  })

  if (result.canceled || result.filePaths.length === 0) {
    return null
  }

  return result.filePaths[0]
}

/**
 * Open directory picker dialog for output directory
 */
export async function handleSelectOutputDirectory(
  mainWindow: BrowserWindow
): Promise<string | null> {
  const result = await dialog.showOpenDialog(mainWindow, {
    title: 'Select Output Directory',
    properties: ['openDirectory']
  })

  if (result.canceled || result.filePaths.length === 0) {
    return null
  }

  return result.filePaths[0]
}

/**
 * Check if a file exists on disk
 */
export function handleCheckFileExists(filePath: string): boolean {
  try {
    return fs.existsSync(filePath)
  } catch (err) {
    console.error('Error checking file existence:', err)
    return false
  }
}

/**
 * Show file in system file explorer
 */
export function handleShowInFolder(filePath: string): void {
  if (fs.existsSync(filePath)) {
    shell.showItemInFolder(filePath)
  } else {
    console.error('Cannot show file in folder: file does not exist')
  }
}

/**
 * Get file metadata (size, name, etc.)
 */
export function handleGetFileInfo(filePath: string): {
  exists: boolean
  name?: string
  size?: number
  ext?: string
} {
  try {
    if (!fs.existsSync(filePath)) {
      return { exists: false }
    }

    const stats = fs.statSync(filePath)
    return {
      exists: true,
      name: path.basename(filePath),
      size: stats.size,
      ext: path.extname(filePath).toLowerCase()
    }
  } catch (err) {
    console.error('Error getting file info:', err)
    return { exists: false }
  }
}
