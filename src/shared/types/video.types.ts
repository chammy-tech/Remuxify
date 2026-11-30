// Shared types for video-related data structures

export interface VideoFile {
  id: string
  name: string
  path: string
  size: number
  format: string
  addedAt: number
}

export interface ConversionTask {
  id: string
  inputFile: VideoFile
  outputFormat: VideoFormat
  status: ConversionStatus
  progress: number
  outputPath?: string
  error?: string
  startedAt?: number
  completedAt?: number
}

export type VideoFormat =
  | 'mp4' | 'mkv' | 'mov' | 'webm' | 'm4v' | 'avi' | 'flv' | 'wmv' | 'ogv' | '3gp'
  | 'ts' | 'm2ts' | 'mxf' | 'vob' | 'mpg'
  | 'm4a' | 'mp3' | 'ogg' | 'opus' | 'flac' | 'wav' | 'aac'

export type ConversionStatus = 'idle' | 'ready' | 'processing' | 'completed' | 'error'

export interface VideoMetadata {
  duration: number
  width: number
  height: number
  codec: string
  bitrate: number
}

export interface RecentFile {
  name: string
  path: string
  format: string
  timestamp: number
}
