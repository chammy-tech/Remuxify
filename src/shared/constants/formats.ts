// Supported video formats and their configurations

import { VideoFormat } from '../types/video.types'

export interface FormatOption {
  value: VideoFormat
  label: string
  extension: string
  description: string
  category: 'video' | 'broadcast' | 'audio'
}

export const SUPPORTED_FORMATS: FormatOption[] = [
  // Popular Video Formats
  {
    value: 'mp4',
    label: 'MP4',
    extension: '.mp4',
    description: 'MP4 - Universal compatibility',
    category: 'video'
  },
  {
    value: 'mkv',
    label: 'MKV',
    extension: '.mkv',
    description: 'MKV - Matroska container',
    category: 'video'
  },
  {
    value: 'mov',
    label: 'MOV',
    extension: '.mov',
    description: 'MOV - QuickTime format',
    category: 'video'
  },
  {
    value: 'webm',
    label: 'WebM',
    extension: '.webm',
    description: 'WebM - Web optimized',
    category: 'video'
  },
  {
    value: 'm4v',
    label: 'M4V',
    extension: '.m4v',
    description: 'M4V - Apple iTunes format',
    category: 'video'
  },
  {
    value: 'avi',
    label: 'AVI',
    extension: '.avi',
    description: 'AVI - Legacy Windows format',
    category: 'video'
  },
  {
    value: 'flv',
    label: 'FLV',
    extension: '.flv',
    description: 'FLV - Flash video',
    category: 'video'
  },
  {
    value: 'wmv',
    label: 'WMV',
    extension: '.wmv',
    description: 'WMV - Windows Media',
    category: 'video'
  },
  {
    value: 'ogv',
    label: 'OGV',
    extension: '.ogv',
    description: 'OGV - Ogg video',
    category: 'video'
  },
  {
    value: '3gp',
    label: '3GP',
    extension: '.3gp',
    description: '3GP - Mobile format',
    category: 'video'
  },

  // Broadcast & Camera Streams
  {
    value: 'ts',
    label: 'MPEG-TS',
    extension: '.ts',
    description: 'TS - Transport stream',
    category: 'broadcast'
  },
  {
    value: 'm2ts',
    label: 'Blu-ray / AVCHD',
    extension: '.m2ts',
    description: 'M2TS - Blu-ray format',
    category: 'broadcast'
  },
  {
    value: 'mxf',
    label: 'MXF',
    extension: '.mxf',
    description: 'MXF - Professional broadcast',
    category: 'broadcast'
  },
  {
    value: 'vob',
    label: 'DVD Video',
    extension: '.vob',
    description: 'VOB - DVD format',
    category: 'broadcast'
  },
  {
    value: 'mpg',
    label: 'MPEG',
    extension: '.mpg',
    description: 'MPG - MPEG-1/2 format',
    category: 'broadcast'
  },

  // Audio Extraction Only
  {
    value: 'm4a',
    label: 'M4A',
    extension: '.m4a',
    description: 'M4A - AAC audio',
    category: 'audio'
  },
  {
    value: 'mp3',
    label: 'MP3',
    extension: '.mp3',
    description: 'MP3 - Universal audio',
    category: 'audio'
  },
  {
    value: 'ogg',
    label: 'OGG',
    extension: '.ogg',
    description: 'OGG - Vorbis audio',
    category: 'audio'
  },
  {
    value: 'opus',
    label: 'Opus',
    extension: '.opus',
    description: 'Opus - High-quality audio',
    category: 'audio'
  },
  {
    value: 'flac',
    label: 'FLAC',
    extension: '.flac',
    description: 'FLAC - Lossless audio',
    category: 'audio'
  },
  {
    value: 'wav',
    label: 'WAV',
    extension: '.wav',
    description: 'WAV - Uncompressed audio',
    category: 'audio'
  },
  {
    value: 'aac',
    label: 'AAC',
    extension: '.aac',
    description: 'AAC - Advanced audio coding',
    category: 'audio'
  }
]

export const SUPPORTED_INPUT_FORMATS = [
  'mp4',
  'mov',
  'mkv',
  'avi',
  'ts',
  'webm',
  'flv',
  'm4v',
  'wmv',
  'ogv',
  '3gp',
  'm2ts',
  'mxf',
  'vob',
  'mpg'
]

export const VIDEO_FILE_EXTENSIONS = SUPPORTED_INPUT_FORMATS.map(fmt => `.${fmt}`)

export const AUDIO_FORMATS = ['m4a', 'mp3', 'ogg', 'opus', 'flac', 'wav', 'aac']
