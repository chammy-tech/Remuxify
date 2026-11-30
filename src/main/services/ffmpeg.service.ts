// FFmpeg service for video remuxing operations

import { spawn, ChildProcess } from 'child_process'
import * as path from 'path'
import * as fs from 'fs'

// Import FFmpeg and FFprobe binaries
// @ts-ignore
import ffmpegPath from 'ffmpeg-static'
// @ts-ignore
import ffprobeStatic from 'ffprobe-static'

// Critical: Resolve paths for packaged app (.exe)
// Replace 'app.asar' with 'app.asar.unpacked' so binaries work in production
const FFMPEG_PATH = (ffmpegPath || '').replace('app.asar', 'app.asar.unpacked')
const FFPROBE_PATH = (ffprobeStatic.path || '').replace('app.asar', 'app.asar.unpacked')

// Audio format encoding settings
const AUDIO_FORMATS: Record<string, string[]> = {
  'm4a': ['-vn', '-c:a', 'aac'],
  'mp3': ['-vn', '-c:a', 'libmp3lame', '-q:a', '2'],
  'ogg': ['-vn', '-c:a', 'libvorbis', '-q:a', '5'],
  'opus': ['-vn', '-c:a', 'libopus', '-b:a', '128k'],
  'flac': ['-vn', '-c:a', 'flac'],
  'wav': ['-vn', '-c:a', 'pcm_s16le'],
  'aac': ['-vn', '-c:a', 'aac', '-b:a', '192k']
}

export interface RemuxOptions {
  inputPath: string
  targetExt: string
  outputPath?: string
  onProgress?: (percent: number) => void
}

export interface RemuxResult {
  success: boolean
  outputPath?: string
  error?: string
}

class FFmpegService {
  private activeProcess: ChildProcess | null = null

  /**
   * Get video duration in seconds using FFprobe
   */
  private async getVideoDuration(inputPath: string): Promise<number> {
    return new Promise((resolve, reject) => {
      const args = [
        '-v', 'error',
        '-show_entries', 'format=duration',
        '-of', 'default=noprint_wrappers=1:nokey=1',
        inputPath
      ]

      const ffprobe = spawn(FFPROBE_PATH, args)
      let output = ''
      let errorOutput = ''

      ffprobe.stdout.on('data', (data) => {
        output += data.toString()
      })

      ffprobe.stderr.on('data', (data) => {
        errorOutput += data.toString()
      })

      ffprobe.on('close', (code) => {
        if (code === 0) {
          const duration = parseFloat(output.trim())
          if (isNaN(duration)) {
            reject(new Error('Could not parse video duration'))
          } else {
            resolve(duration)
          }
        } else {
          reject(new Error(`FFprobe error: ${errorOutput || 'Unknown error'}`))
        }
      })

      ffprobe.on('error', (err) => {
        reject(new Error(`Failed to spawn FFprobe: ${err.message}`))
      })
    })
  }

  /**
   * Parse FFmpeg time string (HH:MM:SS.ms) to seconds
   */
  private parseTimeToSeconds(timeString: string): number {
    const parts = timeString.split(':')
    if (parts.length !== 3) return 0

    const hours = parseFloat(parts[0])
    const minutes = parseFloat(parts[1])
    const seconds = parseFloat(parts[2])

    return hours * 3600 + minutes * 60 + seconds
  }

  /**
   * Generate output file path
   */
  private generateOutputPath(inputPath: string, targetExt: string, customOutput?: string): string {
    if (customOutput) {
      // If customOutput is a directory, generate filename in that directory
      const stats = fs.existsSync(customOutput) ? fs.statSync(customOutput) : null
      if (stats?.isDirectory()) {
        const basename = path.basename(inputPath, path.extname(inputPath))
        const cleanExt = targetExt.startsWith('.') ? targetExt : `.${targetExt}`
        return path.join(customOutput, `${basename}_remuxed${cleanExt}`)
      }
      // Otherwise treat it as full path
      return customOutput
    }

    const dir = path.dirname(inputPath)
    const basename = path.basename(inputPath, path.extname(inputPath))
    const cleanExt = targetExt.startsWith('.') ? targetExt : `.${targetExt}`

    return path.join(dir, `${basename}_remuxed${cleanExt}`)
  }

  /**
   * Remux video file (stream copy, no re-encoding)
   */
  async remuxVideo(options: RemuxOptions): Promise<RemuxResult> {
    const { inputPath, targetExt, outputPath: customOutput, onProgress } = options

    try {
      // Validate input file exists
      if (!fs.existsSync(inputPath)) {
        return {
          success: false,
          error: 'Input file does not exist'
        }
      }

      // Get video duration for progress calculation
      let totalDuration: number
      try {
        totalDuration = await this.getVideoDuration(inputPath)
      } catch (err) {
        return {
          success: false,
          error: `Failed to read video metadata: ${err instanceof Error ? err.message : 'Unknown error'}`
        }
      }

      // Generate output path
      const outputPath = this.generateOutputPath(inputPath, targetExt, customOutput)

      // Check if output file already exists
      if (fs.existsSync(outputPath)) {
        // Could add a prompt here, for now we'll overwrite with -y flag
        console.log(`Output file exists, will overwrite: ${outputPath}`)
      }

      // FFmpeg arguments for remuxing (stream copy, no re-encoding)
      const cleanExt = targetExt.replace('.', '')
      const isAudioExtraction = cleanExt in AUDIO_FORMATS

      let args: string[]
      if (isAudioExtraction) {
        // Audio extraction with appropriate encoding
        args = [
          '-i', inputPath,
          ...AUDIO_FORMATS[cleanExt],
          '-y',
          outputPath
        ]
      } else {
        // Video remux: fast stream copy (no re-encoding)
        args = [
          '-i', inputPath,
          '-c', 'copy',
          '-y',
          outputPath
        ]
      }

      // Spawn FFmpeg process
      this.activeProcess = spawn(FFMPEG_PATH, args)

      return new Promise((resolve) => {
        let stderrOutput = ''

        // FFmpeg writes progress to stderr
        this.activeProcess!.stderr?.on('data', (data) => {
          const output = data.toString()
          stderrOutput += output

          // Parse progress: look for time=HH:MM:SS.ms
          const timeMatch = output.match(/time=(\d{2}:\d{2}:\d{2}\.\d{2})/)
          if (timeMatch && onProgress && totalDuration > 0) {
            const currentTime = this.parseTimeToSeconds(timeMatch[1])
            const percent = Math.min(100, Math.round((currentTime / totalDuration) * 100))
            onProgress(percent)
          }
        })

        this.activeProcess!.on('close', (code) => {
          this.activeProcess = null

          if (code === 0) {
            // Success
            if (onProgress) onProgress(100)
            resolve({
              success: true,
              outputPath
            })
          } else {
            // Error occurred
            const errorMsg = this.parseFFmpegError(stderrOutput)
            resolve({
              success: false,
              error: errorMsg || `FFmpeg exited with code ${code}`
            })
          }
        })

        this.activeProcess!.on('error', (err) => {
          this.activeProcess = null
          resolve({
            success: false,
            error: `Failed to spawn FFmpeg: ${err.message}`
          })
        })
      })
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : 'Unknown error occurred'
      }
    }
  }

  /**
   * Parse FFmpeg error messages for user-friendly output
   */
  private parseFFmpegError(stderr: string): string {
    if (stderr.includes('Invalid data found')) {
      return 'Invalid or corrupted video file'
    }
    if (stderr.includes('No such file or directory')) {
      return 'File not found'
    }
    if (stderr.includes('Permission denied')) {
      return 'Permission denied - check file access rights'
    }
    if (stderr.includes('could not find codec')) {
      return 'Unsupported codec or format'
    }
    if (stderr.includes('Invalid argument')) {
      return 'Invalid file format or container incompatibility'
    }

    // Return last error line from stderr
    const lines = stderr.trim().split('\n')
    for (let i = lines.length - 1; i >= 0; i--) {
      if (lines[i].trim().length > 0 && !lines[i].includes('frame=')) {
        return lines[i].trim()
      }
    }

    return 'Video conversion failed'
  }

  /**
   * Cancel active remux process
   */
  cancelRemux(): boolean {
    if (this.activeProcess) {
      this.activeProcess.kill('SIGTERM')
      this.activeProcess = null
      return true
    }
    return false
  }

  /**
   * Check if a remux is currently in progress
   */
  isRemuxing(): boolean {
    return this.activeProcess !== null
  }
}

// Export singleton instance
export const ffmpegService = new FFmpegService()
