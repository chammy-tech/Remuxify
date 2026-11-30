// App settings types

export interface AppSettings {
  theme: 'light' | 'dark' | 'system'
  defaultOutputFormat: string
  outputDirectory: string | null
  keepOriginalFiles: boolean
  recentFilesLimit: number
  showNotifications: boolean
}

export const defaultSettings: AppSettings = {
  theme: 'dark',
  defaultOutputFormat: 'mp4',
  outputDirectory: null,
  keepOriginalFiles: true,
  recentFilesLimit: 10,
  showNotifications: true
}
