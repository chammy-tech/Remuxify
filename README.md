# Remuxify

**Fast video format converter and audio extractor for Windows**

Remuxify is a desktop application that converts video files between formats using fast stream copying (no re-encoding) and extracts audio tracks with format-specific encoding.

![Remuxify](resources/icon.png)

---

## Features

- **27 Output Formats** - Convert to popular video formats (MP4, MKV, MOV, WebM, etc.) and extract audio (MP3, M4A, FLAC, WAV, etc.)
- **Fast Stream Copy** - Video remuxing happens in seconds, not minutes (lossless quality)
- **Smart Audio Extraction** - Format-specific encoding for guaranteed compatibility
- **Drag & Drop** - Simple interface with file drag-drop support
- **Real-time Progress** - See conversion progress as it happens
- **Dark/Light Theme** - Choose your preferred interface style
- **Recent Files** - Quick access to previously converted files
- **Offline** - No internet required, all processing happens locally

---

## Supported Formats

### Popular Video
MP4, MKV, MOV, WebM, M4V, AVI, FLV, WMV, OGV, 3GP

### Broadcast & Camera Streams
MPEG-TS, M2TS, MXF, VOB, MPG

### Audio Extraction Only
M4A, MP3, OGG, Opus, FLAC, WAV, AAC

---

## Installation

1. Download `remuxify-1.0.0-setup.exe` from the [Releases](https://github.com/chammy-tech/remuxify/releases) page
2. Run the installer
3. Launch Remuxify from your desktop or Start Menu

**Note:** Windows may show a SmartScreen warning since the app is not code-signed. Click "More info" → "Run anyway" to proceed.

---

## Usage

1. **Select a file** - Drag & drop a video file or click to browse
2. **Choose output format** - Select your desired format from the dropdown
3. **Click "Remux Now"** - Wait for the conversion to complete
4. **Access your file** - Click "Show Output File" to open the folder

### Custom Output Directory

Click the **Settings** button (gear icon) to choose where converted files are saved. By default, files are saved in the same folder as the original.

---

## System Requirements

- **OS:** Windows 10 or later (64-bit)
- **Disk Space:** ~200MB for installation
- **RAM:** 4GB recommended
- **Processor:** Any modern CPU (conversion speed depends on disk I/O)

---

## How It Works

Remuxify uses **FFmpeg** to perform fast container changes without re-encoding:

- **Video formats** - Stream copy mode preserves quality and completes in seconds
- **Audio formats** - Extracts and encodes audio tracks with format-specific codecs

This approach is **lossless** for video remuxing and much faster than traditional conversion.

---

## Troubleshooting

### "Failed to process file" error
- Verify the input file is a valid video format
- Check that you have write permissions to the output directory
- Try a different output format

### Conversion is slow
- Audio extraction requires encoding, which takes longer than video remuxing
- Large files (>2GB) may take several minutes
- Video remuxing should be very fast (seconds)

### Antivirus warning
- Some antivirus software may scan FFmpeg.exe on first run (normal behavior)
- Add Remuxify to your antivirus whitelist if needed

### Output file won't play
- Not all media players support all formats
- Try VLC Media Player for maximum compatibility
- Verify the input file was not corrupted

---

## Building from Source

```bash
# Clone the repository
git clone https://github.com/chammy-tech/remuxify.git
cd remuxify

# Install dependencies
npm install

# Run in development mode
npm run dev

# Build Windows installer
npm run build:win
```

**Build output:** `dist/remuxify-1.0.0-setup.exe`

---

## License & Credits

**License:** [GNU General Public License v3.0](LICENSE)

Remuxify is free and open-source software. This program is provided **"AS IS"** without warranty of any kind, either expressed or implied, including but not limited to the implied warranties of merchantability and fitness for a particular purpose.

### Open Source Credits

This software is built with:

- **[FFmpeg](https://ffmpeg.org/)** - Licensed under GPLv3 / LGPLv2.1 (video processing engine)
- **[Electron](https://www.electronjs.org/)** - MIT License (desktop framework)
- **[React](https://react.dev/)** - MIT License (UI framework)
- **[ffmpeg-static](https://www.npmjs.com/package/ffmpeg-static)** - GPL-3.0 (FFmpeg binaries)
- **[ffprobe-static](https://www.npmjs.com/package/ffprobe-static)** - GPL-3.0 (FFprobe binaries)

**FFmpeg Attribution:**  
FFmpeg is a trademark of Fabrice Bellard. This software uses FFmpeg libraries under the terms of the [GPL v3.0](https://www.gnu.org/licenses/gpl-3.0.html) license. FFmpeg source code is available at [ffmpeg.org](https://ffmpeg.org/download.html).

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## Privacy

Remuxify processes all files locally on your computer. No data is sent to external servers. No analytics or tracking is performed.

---

## Support

- **Issues:** Report bugs via [GitHub Issues](https://github.com/chammy-tech/remuxify/issues)
- **Questions:** Open a [Discussion](https://github.com/chammy-tech/remuxify/discussions)

---

## Changelog

### v1.0.0 (2026-11-30)
- Initial release
- 27 format support (video + audio)
- Fast stream copy remuxing
- Audio extraction with format-specific encoding
- Dark/light theme
- Settings panel with custom output directory
- Recent files sidebar

---

**Made with ❤️ using Electron, React, and FFmpeg**
