// IPC channel names for main <-> renderer communication

export const IPC_CHANNELS = {
  // File operations
  FILE_SELECT: 'file:select',
  FILE_GET_PATH: 'file:get-path',
  FILE_SHOW_IN_FOLDER: 'file:show-in-folder',

  // Conversion operations
  CONVERSION_START: 'conversion:start',
  CONVERSION_CANCEL: 'conversion:cancel',
  CONVERSION_PROGRESS: 'conversion:progress',
  CONVERSION_COMPLETE: 'conversion:complete',
  CONVERSION_ERROR: 'conversion:error',

  // Settings
  SETTINGS_GET: 'settings:get',
  SETTINGS_SET: 'settings:set',

  // Theme
  THEME_TOGGLE: 'theme:toggle',
  THEME_GET: 'theme:get'
} as const

export type IpcChannel = typeof IPC_CHANNELS[keyof typeof IPC_CHANNELS]
