// IPC communication types

export interface IpcResponse<T = any> {
  success: boolean
  data?: T
  error?: string
}

export interface ConversionProgress {
  percent: number
  currentTime: string
  speed: string
  eta: string
}

export interface FilePickerOptions {
  title: string
  filters: FileFilter[]
  properties?: ('openFile' | 'multiSelections')[]
}

export interface FileFilter {
  name: string
  extensions: string[]
}
