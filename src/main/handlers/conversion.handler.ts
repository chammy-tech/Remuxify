// Conversion/remux handlers for IPC

import { ffmpegService } from '../services/ffmpeg.service'

export interface RemuxRequest {
  inputPath: string
  targetExt: string
  outputPath?: string
}

export interface RemuxResponse {
  success: boolean
  outputPath?: string
  error?: string
}

/**
 * Handle video remux request
 */
export async function handleRemuxVideo(
  event: Electron.IpcMainInvokeEvent,
  request: RemuxRequest
): Promise<RemuxResponse> {
  const { inputPath, targetExt, outputPath } = request

  console.log(`Starting remux: ${inputPath} -> ${targetExt}`)

  try {
    const result = await ffmpegService.remuxVideo({
      inputPath,
      targetExt,
      outputPath,
      onProgress: (percent: number) => {
        // Send progress updates to renderer
        event.sender.send('remux-progress', percent)
      }
    })

    if (result.success) {
      console.log(`Remux completed: ${result.outputPath}`)
    } else {
      console.error(`Remux failed: ${result.error}`)
    }

    return result
  } catch (err) {
    console.error('Remux error:', err)
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Unknown error occurred'
    }
  }
}

/**
 * Handle cancel remux request
 */
export function handleCancelRemux(): { success: boolean; message: string } {
  const wasRemuxing = ffmpegService.isRemuxing()
  const canceled = ffmpegService.cancelRemux()

  if (canceled) {
    return {
      success: true,
      message: 'Remux canceled successfully'
    }
  } else {
    return {
      success: false,
      message: wasRemuxing ? 'Failed to cancel remux' : 'No active remux to cancel'
    }
  }
}

/**
 * Check if a remux is currently in progress
 */
export function handleIsRemuxing(): boolean {
  return ffmpegService.isRemuxing()
}
