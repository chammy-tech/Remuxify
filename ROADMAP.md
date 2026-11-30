# Video Remux App - Development Roadmap

**Project Goal:** Offline desktop application for converting video formats (MOV → MP4, etc.) with final Windows EXE distribution.

**Last Updated:** 2026-11-30 05:49 UTC

---

**🎉 PROJECT STATUS: FEATURE-COMPLETE - READY FOR PRODUCTION BUILD**

See [PRODUCTION.md](./PRODUCTION.md) for detailed production readiness checklist and build instructions.

---

## 📊 Project Status Overview

| Component | Status | Priority |
|-----------|--------|----------|
| Electron Setup | ✅ Complete | - |
| FFmpeg Integration | ✅ Complete | - |
| Project Structure | ✅ Complete | - |
| Shared Types & Constants | ✅ Complete | - |
| UI/UX Design | ✅ Complete | High |
| Theme System (Dark/Light) | ✅ Complete | Medium |
| Drag & Drop Zone | ✅ Complete | High |
| Recent Files Sidebar | ✅ Complete | Medium |
| Format Selector | ✅ Complete | High |
| Progress Bar Display | ✅ Complete | High |
| File Path Display | ✅ Complete | Medium |
| Core Remux Logic (Backend) | ✅ Complete | High |
| IPC Communication Setup | ✅ Complete | High |
| FFmpeg Service Integration | ✅ Complete | High |
| Real Progress Tracking | ✅ Complete | High |
| File Selection Handlers | ✅ Complete | High |
| Output File Management | ✅ Complete | Medium |
| Show in Folder Feature | ✅ Complete | Medium |
| Format Detection | ✅ Complete | Medium |
| Error Handling | ✅ Complete | Medium |
| Cancel Conversion | ✅ Complete | Low |
| Settings/Preferences | ✅ Complete | Low |
| Testing with Real Videos | ⏳ Pending | High |
| Windows EXE Build | ⏳ Pending | High |

---

## ✅ What You Already Have

### 1. **Foundation Setup** ✅
- ✅ Electron app boilerplate with React + TypeScript
- ✅ Electron v44.7.2 installed
- ✅ Electron Builder configured for packaging
- ✅ Development environment with hot reload
- ✅ Build scripts for Windows, Mac, Linux

### 2. **Dependencies** ✅
- ✅ `ffmpeg-static` (v5.3.0) - FFmpeg binaries for video processing
- ✅ `ffprobe-static` (v3.1.0) - FFprobe for video metadata
- ✅ React 19 for UI
- ✅ TypeScript for type safety
- ✅ Electron Vite for fast builds

### 3. **Project Structure** ✅
```
my-remux-app/
├── src/
│   ├── main/        # Electron main process
│   ├── preload/     # Preload scripts (IPC bridge)
│   └── renderer/    # React UI
├── build/           # Icons and assets
├── resources/       # App resources
└── package.json     # Dependencies and scripts
```

---

## 🚧 What Still Needs to Be Built

### Phase 1: Core Functionality (HIGH PRIORITY)

#### 1.1 File Selection System
- [ ] Add file picker dialog in main process
- [ ] Support for drag-and-drop files
- [ ] File type validation (video formats only)
- [ ] Display selected file info (name, size, format)
- [ ] Multiple file queue support

#### 1.2 FFmpeg Integration
- [ ] Create FFmpeg wrapper service in main process
- [ ] Implement remux logic (container change without re-encoding)
- [ ] Set up IPC communication for video processing
- [ ] Handle FFmpeg binary paths correctly
- [ ] Add format detection using FFprobe

#### 1.3 Format Conversion Logic
- [ ] Support MOV → MP4 conversion
- [ ] Support MP4 → MOV conversion
- [ ] Add other common formats (AVI, MKV, WEBM)
- [ ] Fast remux mode (stream copy, no re-encoding)
- [ ] Quality preservation

#### 1.4 User Interface
- [ ] Design main app layout
- [ ] File selection area with drag-drop zone
- [ ] Format selector dropdown
- [ ] Convert button
- [ ] File list/queue display
- [ ] Output destination selector

---

### Phase 2: User Experience (MEDIUM PRIORITY)

#### 2.1 Progress Tracking
- [ ] Real-time conversion progress bar
- [ ] Processing status messages
- [ ] Time remaining estimate
- [ ] Success/failure notifications
- [ ] Cancel conversion option

#### 2.2 Output Management
- [ ] Default output folder selection
- [ ] Custom output path per file
- [ ] Auto-naming converted files
- [ ] Open output folder button
- [ ] File overwrite warnings

#### 2.3 Video Information Display
- [ ] Show video codec, resolution, duration
- [ ] Display audio codec and bitrate
- [ ] File size comparison (before/after)
- [ ] Video preview thumbnails (optional)

---

### Phase 3: Polish & Distribution (MEDIUM-LOW PRIORITY)

#### 3.1 Settings & Preferences
- [x] Remember output folder preference
- [ ] Default output format setting
- [ ] Keep/delete original files option
- [x] Dark/light theme toggle
- [ ] Window size/position memory

#### 3.2 Error Handling
- [ ] Handle corrupted video files
- [ ] FFmpeg error messages
- [ ] Disk space validation
- [ ] Permission errors
- [ ] User-friendly error notifications

#### 3.3 Testing
- [ ] Test with various video formats
- [ ] Test with large files (>1GB)
- [ ] Test multiple file conversions
- [ ] Test on different Windows versions
- [ ] Edge case testing (network drives, special characters in filenames)

#### 3.4 Windows EXE Distribution
- [ ] Configure electron-builder for Windows
- [ ] Create app icons (.ico)
- [ ] Set up code signing (optional)
- [ ] Build installer (NSIS or Squirrel)
- [ ] Test installation on clean Windows system
- [ ] Create portable version (no installer)

---

## 🛠️ Technical Architecture

### Main Process (Node.js/Electron)
- File system operations
- FFmpeg process spawning
- IPC handlers for renderer communication
- Video processing logic

### Preload Script
- Secure IPC bridge between main and renderer
- Expose safe APIs to renderer

### Renderer Process (React)
- User interface
- File selection UI
- Progress visualization
- Settings management

### Data Flow
```
User selects file → Renderer UI → IPC → Main Process → FFmpeg → 
Progress updates → IPC → Renderer UI → Display progress
```

---

## 📝 Implementation Notes

### Key FFmpeg Command for Remuxing
```bash
ffmpeg -i input.mov -c copy output.mp4
```
- `-c copy`: Copy streams without re-encoding (fast!)
- Preserves quality perfectly
- Very fast processing (seconds instead of minutes)

### Supported Formats Plan
**Input formats:** MOV, MP4, AVI, MKV, WEBM, FLV  
**Output formats:** MP4, MOV, MKV, WEBM

### File Size Expectations
- Remux is **lossless** - output size ≈ input size
- Processing speed: ~100-500MB/sec (depending on disk speed)
- No quality degradation

---

## 🎯 Next Immediate Steps

1. **Design and implement the UI** (Phase 1.4)
   - Clean, simple interface
   - Drag-drop zone for files
   - Format selection dropdown
   - Convert button

2. **Build FFmpeg integration** (Phase 1.2)
   - Create video service in main process
   - Add IPC handlers for conversion
   - Test basic MOV → MP4 conversion

3. **Add file selection** (Phase 1.1)
   - File picker dialog
   - Display selected file information

4. **Implement progress tracking** (Phase 2.1)
   - Parse FFmpeg output for progress
   - Update UI in real-time

5. **Test and package** (Phase 3.4)
   - Build Windows EXE
   - Test on Windows 10/11

---

## 📦 Build Commands Reference

```bash
# Development
npm run dev              # Start dev server with hot reload

# Testing
npm run typecheck        # Type checking

# Production Build
npm run build            # Compile TypeScript
npm run build:win        # Build Windows EXE installer
npm run build:unpack     # Build unpacked directory (for testing)

# Distribution files will be in: dist/
```

---

## ✨ Feature Ideas (Future Enhancements)

- [ ] Batch conversion with multiple files
- [ ] Preset output formats (web optimized, mobile, etc.)
- [ ] Video trimming/cutting
- [ ] Audio extraction
- [ ] Subtitle embedding
- [ ] Hardware acceleration support (if re-encoding needed)
- [ ] Video compression options
- [ ] Format conversion history
- [ ] Update checker

---

## 🐛 Known Issues / To Investigate

- [ ] Verify FFmpeg binary paths on Windows
- [ ] Handle long file paths (Windows 260 char limit)
- [ ] Test with network drive locations
- [ ] Verify antivirus doesn't flag FFmpeg execution

---

## 📚 Resources

- [Electron Documentation](https://www.electronjs.org/docs)
- [FFmpeg Documentation](https://ffmpeg.org/documentation.html)
- [Electron Builder](https://www.electron.build/)
- [React Documentation](https://react.dev/)

---

**Legend:**
- ✅ Complete
- ⏳ Pending / Not Started
- 🚧 In Progress
- ❌ Blocked
