// Main Electron process

import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'

// Import handlers
import {
  handleSelectVideoFile,
  handleCheckFileExists,
  handleShowInFolder,
  handleGetFileInfo,
  handleSelectOutputDirectory
} from './handlers/file.handler'

import {
  handleRemuxVideo,
  handleCancelRemux,
  handleIsRemuxing
} from './handlers/conversion.handler'

function createWindow(): void {
  // Load icon path
  const iconPath = join(__dirname, '../../resources/icon.png')

  // Create the browser window
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 700,
    minWidth: 900,
    minHeight: 600,
    show: false,
    autoHideMenuBar: true,
    title: 'Remuxify',
    icon: iconPath,
    backgroundColor: '#16181d',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      nodeIntegration: false,
      contextIsolation: true
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  // HMR for renderer base on electron-vite cli
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }

  // Setup IPC handlers
  setupIpcHandlers(mainWindow)
}

function setupIpcHandlers(mainWindow: BrowserWindow): void {
  // File operations
  ipcMain.handle('select-video-file', async () => {
    return await handleSelectVideoFile(mainWindow)
  })

  ipcMain.handle('select-output-directory', async () => {
    return await handleSelectOutputDirectory(mainWindow)
  })

  ipcMain.handle('check-file-exists', (_, filePath: string) => {
    return handleCheckFileExists(filePath)
  })

  ipcMain.handle('show-in-folder', (_, filePath: string) => {
    handleShowInFolder(filePath)
    return { success: true }
  })

  ipcMain.handle('get-file-info', (_, filePath: string) => {
    return handleGetFileInfo(filePath)
  })

  // Conversion operations
  ipcMain.handle('remux-video', async (event, request) => {
    return await handleRemuxVideo(event, request)
  })

  ipcMain.handle('cancel-remux', () => {
    return handleCancelRemux()
  })

  ipcMain.handle('is-remuxing', () => {
    return handleIsRemuxing()
  })
}

// App lifecycle
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron.video-remuxer')

  // Default open or close DevTools by F12 in development
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  createWindow()

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Quit when all windows are closed, except on macOS
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.
