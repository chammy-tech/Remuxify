// Utility functions for file size formatting

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B'

  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
}

export const getFileExtension = (filename: string): string => {
  const parts = filename.split('.')
  return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : ''
}

export const getFileName = (path: string): string => {
  return path.split(/[\\/]/).pop() || path
}

export const changeFileExtension = (filename: string, newExtension: string): string => {
  const parts = filename.split('.')
  if (parts.length > 1) {
    parts[parts.length - 1] = newExtension.replace('.', '')
    return parts.join('.')
  }
  return `${filename}.${newExtension.replace('.', '')}`
}
