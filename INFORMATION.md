# Project Information & Documentation

This document provides a comprehensive overview of the **shinaOS** codebase. It is designed to help developers understand the project structure, key components, and how to modify common elements.

## Table of Contents
1. [Project Overview](#project-overview)
2. [Directory Structure](#directory-structure)
3. [Key Components & Files](#key-components--files)
   - [Core Game Logic](#core-game-logic)
   - [Applications](#applications)
   - [File System & State](#file-system--state)
   - [Utilities](#utilities)
   - [Server & Backend](#server--backend)
4. [Configuration & Customization](#configuration--customization)

---

## Project Overview
**shinaOS** is a React-based web operating system simulation with a cyberpunk aesthetic. It features a functional window manager, file system, terminal, and various applications. The project uses **Vite** for the frontend and a **Node.js/Express** backend with **Socket.io** for real-time features.

---

## Directory Structure

```
/
├── .agent/              # AI Agent configuration and rules
├── .github/             # GitHub workflows (CI/CD)
├── .scripts/            # Utility scripts (e.g., cleanup, migration)
├── docs/                # Project documentation
├── public/              # Static assets (images, icons, sounds)
├── server/              # Backend server code
├── src/                 # Frontend source code
│   ├── components/      # React components
│   │   ├── apps/        # Individual OS applications
│   │   ├── Game/        # Core game loop components
│   │   ├── ui/          # Reusable UI components
│   │   └── websites/    # In-game browser websites
│   ├── hooks/           # Custom React hooks
│   ├── i18n/            # Internationalization (Translations)
│   ├── services/        # External services (Sound, etc.)
│   ├── utils/           # Helper functions
│   └── styles/          # Global styles (Tailwind)
└── index.html           # Entry point
```

---

## Key Components & Files

### Core Game Logic (`src/components/Game/`)

#### `src/components/Game/GameRoot.tsx`
*   **Purpose**: The root component that manages the high-level game state (`INTRO`, `MENU`, `BOOT`, `GAMEPLAY`).
*   **Key Functions**:
    *   `handleStart`: Logic to start a new game or continue an existing one.
    *   State management for `gameState`.
*   **Modifying**: Change the flow of the game (e.g., skip intro) by modifying the `switch(gameState)` block.

#### `src/components/Game/MainMenu.tsx`
*   **Purpose**: The main menu screen displayed on launch.
*   **Key Functions**:
    *   `menuItems`: Configuration for menu buttons (Continue, Settings, Exit).
    *   `handleKeyDown`: Keyboard navigation logic.
*   **Modifying**: Add new menu items by updating the `menuItems` array. Change text/icons in the `useMemo` block.

#### `src/components/Game/Desktop.tsx`
*   **Purpose**: Renders the desktop environment, including icons, windows, and the taskbar.
*   **Key Functions**:
    *   `findNextFreeCell`: Grid logic for icon placement.
    *   Window management (z-index, minimizing).
*   **Modifying**: Change grid size or layout logic here.

#### `src/components/Game/Window.tsx`
*   **Purpose**: A wrapper component that provides the window frame (title bar, close/minimize buttons) for apps.
*   **Modifying**: Update the `Header` section to change window controls or styling.

---

### Applications (`src/components/apps/`)

#### `src/components/apps/Terminal.tsx`
*   **Purpose**: A fully functional terminal emulator.
*   **Key Functions**:
    *   `handleCommand`: Parses and executes user input.
    *   Integrates with `useFileSystem` to manipulate files.
*   **Modifying**: Add new commands in `src/utils/terminal/commands/`.

#### `src/components/apps/Nexus/Nexus.tsx`
*   **Purpose**: The code editor application.
*   **Key Functions**:
    *   Uses Monaco Editor for code editing.
    *   File tab management.

#### `src/components/apps/Browser.tsx`
*   **Purpose**: In-game web browser.
*   **Modifying**: Add new mock websites in `src/components/websites/registry.ts`.

---

### File System & State (`src/hooks/`)

#### `src/hooks/useFileSystem.tsx`
*   **Purpose**: The core engine of the OS. Manages the virtual file system (VFS).
*   **Key Functions**:
    *   `fs`: The current file system state (JSON tree).
    *   `readFile`, `writeFile`, `mkdir`, `deletePath`: File operations.
    *   `saveFileSystem`: Persists state to `localStorage`.

#### `src/components/FileSystemContext.tsx`
*   **Purpose**: Provides the file system state to the entire app via React Context.

---

### Utilities (`src/utils/`)

#### `src/utils/fileSystemUtils.ts`
*   **Purpose**: Helper functions for path manipulation and file node operations.
*   **Key Functions**:
    *   `resolvePath`: Converts relative paths to absolute.
    *   `findNode`: Locates a file node in the tree.

#### `src/utils/integrity.ts`
*   **Purpose**: Security checks to ensure the game hasn't been tampered with (anti-cheat/anti-mod validation).
*   **Modifying**: **Caution**. Modifying this may trigger "System Compromised" states.

---

### Server & Backend (`server/`)

#### `server/server.js`
*   **Purpose**: The main backend entry point.
*   **Key Functions**:
    *   Sets up Express and Socket.io.
    *   Handles API routes for authentication and game data.

#### `server/database.js`
*   **Purpose**: SQLite database connection and schema.
*   **Modifying**: Add new tables or columns here.

---

## Configuration & Customization

### Text & Translations
*   **File**: `src/i18n/locales/en.ts` (and other languages)
*   **System**: Uses a custom `useI18n` hook for reactive translations.
*   **Key Namespaces**:
    *   `common.*`: Reusable labels (Save, Cancel, Name).
    *   `game.mainMenu.*`: Main menu items and descriptions.
    *   `login.*`: Login screen UI, password prompts, and session management.
    *   `appDescriptions.*`: Tooltips and descriptions for all OS applications.
    *   `menubar.*`: Global and app-specific menu items.
    *   `notifications.*`: System-wide notification titles and messages.
    *   `terminal.commands.*`: Help text and usage for all terminal commands.
    *   `fileManager.*`: Finder UI, details, and context menu actions.
*   **Adding New Keys**: When adding UI elements, always add a key to `en.ts` and use the `t('namespace.key')` function in your component.

---

### Internationalization (i18n) Mapping Reference

| UI Element | i18n Key Namespace | Example Usage |
|------------|-------------------|---------------|
| App Names | `appDescriptions` | `t('appDescriptions.terminal')` |
| Menu Labels | `menubar.menus` | `t('menubar.menus.file')` |
| Form Actions | `common` | `t('common.save')` |
| Login Hints | `login` | `t('login.enterPasswordToUnlock')` |
| Error Toasts | `notifications.subtitles` | `t('notifications.subtitles.error')` |
| Terminal Help | `terminal.commands` | `t('terminal.commands.ls.description')` |

---

### Styles
*   **File**: `src/index.css`
*   **How to Modify**: Global Tailwind CSS directives and custom animations.
*   **Theme**: Colors are largely defined via Tailwind utility classes (e.g., `text-cyan-400`, `bg-zinc-950`).

### Apps Registry
*   **File**: `src/components/apps/registry.ts` (if applicable) or `Desktop.tsx`
*   **How to Modify**: To add a new app, create the component in `src/components/apps/`, then register it in the desktop icon list in `Desktop.tsx` or `GameContext`.

### Boot Sequence
*   **File**: `src/components/Game/BootSequence.tsx`
*   **How to Modify**: Adjust the ASCII art or boot logs here.

---

*Created by shinaOS Dev Assistant*
