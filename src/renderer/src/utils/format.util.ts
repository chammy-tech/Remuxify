// Format utility functions

import { VideoFormat } from '../../../shared/types/video.types'
import { SUPPORTED_FORMATS } from '../../../shared/constants/formats'

export const getFormatLabel = (format: VideoFormat): string => {
  const found = SUPPORTED_FORMATS.find(f => f.value === format)
  return found ? found.label : format.toUpperCase()
}

export const getFormatExtension = (format: VideoFormat): string => {
  const found = SUPPORTED_FORMATS.find(f => f.value === format)
  return found ? found.extension : `.${format}`
}

export const getFormatDescription = (format: VideoFormat): string => {
  const found = SUPPORTED_FORMATS.find(f => f.value === format)
  return found ? found.description : ''
}

export const isVideoFile = (filename: string): boolean => {
  const ext = filename.split('.').pop()?.toLowerCase()
  const supportedExts = ['mp4', 'mov', 'mkv', 'avi', 'ts', 'webm', 'flv', 'm4v']
  return ext ? supportedExts.includes(ext) : false
}
