# Project Structure - Video Remux App

**Created:** 2026-11-29
**Last Updated:** 2026-11-29 13:50:38 UTC

---

## 📁 Complete Directory Structure

```
my-remux-app/
├── src/
│   ├── main/                          # Electron Main Process (Node.js)
│   │   ├── index.ts                   # ✅ Main entry point
│   │   ├── services/                  # 📁 Business logic services
│   │   │   ├── ffmpeg.service.ts      # ⏳ FFmpeg wrapper service
│   │   │   ├── file.service.ts        # ⏳ File operations service
│   │   │   └── conversion.service.ts  # ⏳ Video conversion orchestration
│   │   ├── handlers/                  # 📁 IPC handlers
│   │   │   ├── file.handler.ts        # ⏳ File selection/save handlers
│   │   │   ├── conversion.handler.ts  # ⏳ Conversion process handlers
│   │   │   └── settings.handler.ts    # ⏳ App settings handlers
│   │   └── utils/                     # 📁 Helper utilities
│   │       ├── path.util.ts           # ⏳ Path manipulation helpers
│   │       └── validation.util.ts     # ⏳ Input validation helpers
│   │
│   ├── preload/                       # Electron Preload Scripts
│   │   ├── index.ts                   # ✅ Preload bridge
│   │   └── index.d.ts                 # ✅ Type definitions
│   │
│   ├── renderer/                      # React UI (Browser)
│   │   ├── index.html                 # ✅ HTML entry point
│   │   └── src/
│   │       ├── main.tsx               # ✅ React entry point
│   │       ├── App.tsx                # ✅ Root component (needs redesign)
│   │       │
│   │       ├── components/            # 📁 React components
│   │       │   ├── Versions.tsx       # ✅ Existing version display
│   │       │   ├── FileDropZone/      # 📁 Drag & drop file area
│   │       │   │   ├── index.tsx      # ⏳ FileDropZone component
│   │       │   │   └── styles.css     # ⏳ Component styles
│   │       │   ├── FileList/          # 📁 File queue display
│   │       │   │   ├── index.tsx      # ⏳ FileList component
│   │       │   │   ├── FileItem.tsx   # ⏳ Individual file item
│   │       │   │   └── styles.css     # ⏳ Component styles
│   │       │   ├── FormatSelector/    # 📁 Output format picker
│   │       │   │   ├── index.tsx      # ⏳ FormatSelector component
│   │       │   │   └── styles.css     # ⏳ Component styles
│   │       │   ├── ConversionProgress/# 📁 Progress tracking
│   │       │   │   ├── index.tsx      # ⏳ Progress bar component
│   │       │   │   └── styles.css     # ⏳ Component styles
│   │       │   └── Settings/          # 📁 Settings panel
│   │       │       ├── index.tsx      # ⏳ Settings component
│   │       │       └── styles.css     # ⏳ Component styles
│   │       │
│   │       ├── hooks/                 # 📁 Custom React hooks
│   │       │   ├── useFileSelection.ts # ⏳ File selection hook
│   │       │   ├── useConversion.ts    # ⏳ Conversion process hook
│   │       │   └── useSettings.ts      # ⏳ Settings management hook
│   │       │
│   │       ├── context/               # 📁 React Context providers
│   │       │   ├── AppContext.tsx     # ⏳ Global app state
│   │       │   └── ConversionContext.tsx # ⏳ Conversion state
│   │       │
│   │       ├── types/                 # 📁 TypeScript types (renderer)
│   │       │   ├── file.types.ts      # ⏳ File-related types
│   │       │   └── conversion.types.ts # ⏳ Conversion types
│   │       │
│   │       ├── utils/                 # 📁 Utility functions
│   │       │   ├── format.util.ts     # ⏳ Format helpers
│   │       │   └── filesize.util.ts   # ⏳ File size formatting
│   │       │
│   │       ├── assets/                # 📁 Static assets
│   │       │   ├── base.css           # ✅ Base styles
│   │       │   ├── main.css           # ✅ Main styles
│   │       │   ├── electron.svg       # ✅ Electron logo
│   │       │   └── wavy-lines.svg     # ✅ Decoration
│   │       │
│   │       └── env.d.ts               # ✅ Environment types
│   │
│   └── shared/                        # Shared code (main + renderer)
│       ├── types/                     # 📁 Shared TypeScript types
│       │   ├── ipc.types.ts           # ⏳ IPC channel types
│       │   ├── video.types.ts         # ⏳ Video metadata types
│       │   └── settings.types.ts      # ⏳ Settings types
│       │
│       └── constants/                 # 📁 Shared constants
│           ├── formats.ts             # ⏳ Supported video formats
│           ├── ipc-channels.ts        # ⏳ IPC channel names
│           └── defaults.ts            # ⏳ Default app settings
│
├── build/                             # Build resources
│   ├── icon.png                       # ✅ App icon (PNG)
│   ├── icon.ico                       # ✅ Windows icon
│   ├── icon.icns                      # ✅ Mac icon
│   └── entitlements.mac.plist         # ✅ Mac entitlements
│
├── resources/                         # App resources
│   └── icon.png                       # ✅ Resource icon
│
├── dist/                              # 📁 Build output (generated)
│   └── [Generated installers]        # ⏳ EXE files after build
│
├── out/                               # 📁 Compiled output (generated)
│   └── [Compiled JS files]            # ⏳ TypeScript → JavaScript
│
├── node_modules/                      # ✅ Dependencies
│
├── .vscode/                           # ✅ VS Code settings
├── .claude/                           # ✅ Claude settings
│
├── package.json                       # ✅ Project config & dependencies
├── tsconfig.json                      # ✅ TypeScript config
├── tsconfig.node.json                 # ✅ TypeScript config (Node)
├── tsconfig.web.json                  # ✅ TypeScript config (Web)
├── electron.vite.config.ts            # ✅ Vite config for Electron
├── electron-builder.yml               # ✅ Electron Builder config
├── eslint.config.mjs                  # ✅ ESLint config
├── .prettierrc.yaml                   # ✅ Prettier config
├── .gitignore                         # ✅ Git ignore rules
├── ROADMAP.md                         # ✅ Development roadmap
└── PROJECT_STRUCTURE.md               # ✅ This file
```

---

## 🎯 Directory Purpose

### `/src/main/` - Backend Logic
**Purpose:** Electron main process (Node.js environment)
- Direct access to Node.js APIs and file system
- Spawns FFmpeg processes
- Handles IPC requests from renderer
- Manages app lifecycle

**Key Files to Create:**
- `services/ffmpeg.service.ts` - FFmpeg wrapper
- `services/conversion.service.ts` - Conversion orchestration
- `handlers/file.handler.ts` - File dialog handlers
- `handlers/conversion.handler.ts` - Conversion IPC handlers

---

### `/src/renderer/` - Frontend UI
**Purpose:** React application (browser environment)
- User interface components
- State management
- User interactions
- Display conversion progress

**Key Components to Build:**
- `FileDropZone` - Drag & drop area for files
- `FileList` - Queue of files to convert
- `FormatSelector` - Choose output format
- `ConversionProgress` - Real-time progress display
- `Settings` - App preferences

---

### `/src/preload/` - Security Bridge
**Purpose:** Secure bridge between main and renderer
- Exposes safe APIs to renderer
- Prevents direct Node.js access from UI
- Type-safe IPC communication

---

### `/src/shared/` - Common Code
**Purpose:** Code shared between main and renderer
- Type definitions (TypeScript interfaces)
- Constants (IPC channel names, supported formats)
- Shared utilities

**Benefits:**
- Single source of truth for types
- Consistent constants across processes
- Reduces duplication

---

## 🔄 Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        RENDERER PROCESS                       │
│                     (React UI - Browser)                      │
│                                                               │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │ FileDropZone │───▶│   FileList   │───▶│FormatSelector│  │
│  └──────────────┘    └──────────────┘    └──────────────┘  │
│          │                   │                     │         │
│          └───────────────────┼─────────────────────┘         │
│                              ▼                                │
│                   ┌──────────────────────┐                   │
│                   │  ConversionProgress  │                   │
│                   └──────────────────────┘                   │
│                              │                                │
└──────────────────────────────┼────────────────────────────────┘
                               │
                               │ IPC Communication
                               │ (contextBridge)
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                       PRELOAD SCRIPT                          │
│                     (Security Bridge)                         │
│                                                               │
│  window.api.selectFiles()                                    │
│  window.api.convertVideo(file, format)                       │
│  window.api.onProgress((progress) => {...})                  │
└──────────────────────────────┬────────────────────────────────┘
                               │
                               │ IPC Channels
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                        MAIN PROCESS                           │
│                     (Node.js Backend)                         │
│                                                               │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │File Handlers │───▶│  Services    │───▶│    Utils     │  │
│  │              │    │              │    │              │  │
│  │ - Open Files │    │ - FFmpeg     │    │ - Validation │  │
│  │ - Save Files │    │ - Conversion │    │ - Path Mgmt  │  │
│  └──────────────┘    └──────┬───────┘    └──────────────┘  │
│                              │                                │
│                              ▼                                │
│                       ┌────────────┐                         │
│                       │   FFmpeg   │                         │
│                       │  Binary    │                         │
│                       └────────────┘                         │
└─────────────────────────────────────────────────────────────┘
```

---

## 📋 File Naming Conventions

- **Services:** `*.service.ts` - Business logic classes
- **Handlers:** `*.handler.ts` - IPC message handlers
- **Components:** `index.tsx` in named folder - React components
- **Types:** `*.types.ts` - TypeScript type definitions
- **Utils:** `*.util.ts` - Helper functions
- **Hooks:** `use*.ts` - Custom React hooks
- **Context:** `*Context.tsx` - React context providers
- **Constants:** `*.ts` in constants/ - Constant values

---

## 🚀 Next Steps

Based on the roadmap, the priority order for implementation:

1. **Define shared types** (`src/shared/types/`)
   - IPC channel definitions
   - Video metadata types
   - Conversion state types

2. **Build main process services** (`src/main/services/`)
   - FFmpeg service wrapper
   - File operations service
   - Conversion orchestration

3. **Create IPC handlers** (`src/main/handlers/`)
   - Connect services to IPC channels

4. **Update preload script** (`src/preload/index.ts`)
   - Expose APIs to renderer

5. **Build UI components** (`src/renderer/src/components/`)
   - FileDropZone → FileList → FormatSelector → ConversionProgress

6. **Connect everything** (`src/renderer/src/App.tsx`)
   - Wire up components with IPC calls

---

## 📝 Notes

- All directories marked with 📁 have been created
- Files marked with ✅ already exist
- Files marked with ⏳ need to be created
- The structure follows Electron security best practices
- Main and renderer processes are strictly separated
- Shared code prevents duplication

---

**Legend:**
- ✅ Exists
- ⏳ To be created
- 📁 Directory (created)
