<div align="center">

<img src="src-tauri/icons/icon.svg" width="128" height="128" alt="Alchemide icon: a flask with a green potion and floating bubbles" />

# Alchemide

**A lightweight code editor you can make your own: themes by mood, a live theme editor and everything you need for day-to-day web work.**

[![CI](https://github.com/localhost-ayu/alchemide/actions/workflows/ci.yml/badge.svg)](https://github.com/localhost-ayu/alchemide/actions/workflows/ci.yml)
[![Latest release](https://img.shields.io/github/v/release/localhost-ayu/alchemide?color=b6f24a&label=release)](https://github.com/localhost-ayu/alchemide/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/localhost-ayu/alchemide/total?color=ff7ac6)](https://github.com/localhost-ayu/alchemide/releases)
[![License: GPL v3](https://img.shields.io/badge/license-GPL--3.0-8E7CC3)](LICENSE)
![Platforms](https://img.shields.io/badge/platforms-Windows%20%7C%20Linux%20%7C%20WSL-ffc857)
[![Built with Tauri](https://img.shields.io/badge/built%20with-Tauri%202-24C8DB)](https://v2.tauri.app)
[![CodeMirror 6](https://img.shields.io/badge/editor-CodeMirror%206-d30707)](https://codemirror.net)

English · [Português](README.pt-BR.md)

<img src=".github/assets/screenshot-editor.png" width="900" alt="Alchemide editing a React component, with the explorer on the left, inline blame on the cursor line and the minimap on the right" />

</div>

---

## What it is

Alchemide is a desktop code editor for Windows and Linux (WSL included). It opens fast, stays light and covers the everyday: an editor with language servers, Git, a terminal and Docker in one window.

What sets it apart is how much of it you can change without touching a CSS file. Pick a theme by mood, then tune colors, glass panels, a wallpaper or video, a mascot, corners and fonts in a live editor.

## Features

### Editing

- **Syntax highlighting** for PHP, JavaScript, TypeScript, JSX/TSX, SQL, Markdown, HTML, CSS, JSON, Rust, Python and Go
- **Language servers you install:** autocomplete, hover, inline errors and go to definition (`F12`) with Intelephense (PHP), `typescript-language-server` (JS/TS/React) and `sqls` (SQL)
- **Snippets** in the VS Code format: your own files, an import from VS Code and built-in packs for PHP, Laravel, CodeIgniter 3 and 4, JS/TS, Node.js, React, Next.js, Rust, Python, Go, SQL and SQL Server ([docs/snippets.md](docs/snippets.md))
- **Minimap** floating over the code, with size, position and opacity settings
- **Markdown preview**, inline blame on the cursor line, and tabs that show the folder when names repeat

### Project and tools

- **Explorer:** create, rename and delete to the trash; files ignored by git (like `.env`) dimmed, grouped or hidden; recent projects (`Ctrl+Alt+O`)
- **Git:** a dock with changes, stage and commit, history with local/pushed badges, a branch picker with search and create, and an uncommitted changes tab with side-by-side diffs
- **Terminal** with automatic Windows, Linux and WSL profiles, its own palettes, font and cursor
- **Docker panel:** running and stopped containers, start, stop, restart and logs without opening Docker Desktop ([docs/docker.md](docs/docker.md))
- **Command palette** (`Ctrl+Shift+P`), quick open (`Ctrl+P`) and project-wide search and replace (`Ctrl+Shift+F`)

### Made to be yours

<div align="center">
<img src=".github/assets/screenshot-themes.png" width="900" alt="The theme editor open beside the code: shape, interface font, glass, background and mascot settings" />
</div>

- **Themes by mood** (`Ctrl+K M`) and a **live theme editor** (`Ctrl+K E`): colors with contrast hints, glass panels, wallpapers and videos, a draggable mascot (PNG, WebP or GIF), corners and interface font ([docs/themes.md](docs/themes.md))
- **Import VS Code color themes**, from your installed extensions or from a `.json` file
- **Layout:** activity bar, resizable side bar and terminal, a menu bar that hides itself, hideable status bar and tabs, and zen mode ([docs/layout.md](docs/layout.md))
- **Comfort:** six bundled code fonts or any installed font, separate editor and terminal sizes, line height, ligatures, interface zoom (`Ctrl+=`, `Ctrl+-`, `Ctrl+0`), editable keyboard shortcuts and searchable settings
- **Interface in English or Brazilian Portuguese**, following the system by default

## Install

Download the installer for your system from the [latest release](https://github.com/localhost-ayu/alchemide/releases/latest).

| System  | File                                | Notes                                                                                  |
| ------- | ----------------------------------- | -------------------------------------------------------------------------------------- |
| Windows | `Alchemide_<version>_x64_en-US.msi` | Installs for every user in `Program Files` (needs admin). Recommended on work machines |
| Windows | `Alchemide_<version>_x64-setup.exe` | Installs only for you in `%LOCALAPPDATA%`, no admin needed                             |
| Linux   | `.deb`, `.rpm` or `.AppImage`       | The AppImage may need `libfuse2`                                                       |

Alchemide updates itself on start (you can turn this off in Settings); the `.deb` and `.rpm` are updated by installing the new package.

Windows builds are not code-signed yet, so SmartScreen shows a warning on first install: choose "More info" → "Run anyway". Endpoint protection such as SentinelOne may block the app until your IT team allows it.

## Status

Alchemide is in active development (`0.x`). Expect changes between releases until `1.0`; the [CHANGELOG](CHANGELOG.md) lists every one.

## Building from source

Requirements:

- Node.js LTS and pnpm (`corepack enable`)
- Rust stable
- The [Tauri 2 prerequisites](https://v2.tauri.app/start/prerequisites/) for your operating system

```sh
pnpm install
pnpm dev          # desktop app with hot reload
pnpm dev:web      # UI only, in the browser, with a mocked backend
pnpm tauri build  # installers in src-tauri/target/release/bundle
```

Checks:

```sh
pnpm check        # lint, typecheck, Vitest and cargo test
pnpm test:e2e     # Playwright against pnpm dev:web (first run: pnpm exec playwright install chromium)
```

A dev container with the Linux toolchain lives in `.devcontainer/`.

### Repository layout

| Path           | What's there                                                    |
| -------------- | --------------------------------------------------------------- |
| `src/features` | One folder per feature (editor, explorer, git, themes…)         |
| `src/lib`      | Shared code: IPC (`ipc.ts` and its mock), i18n, commands, types |
| `src-tauri`    | Rust backend: files, Git, terminal, Docker, language servers    |
| `tests/e2e`    | Playwright tests running on the mocked backend                  |
| `docs`         | Architecture, feature guides and [decisions](docs/decisions)    |

Start with [docs/architecture.md](docs/architecture.md).

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request, and follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Security

Found a vulnerability? See [SECURITY.md](SECURITY.md) and report it privately.

## License

Alchemide is free software under the [GNU General Public License v3.0](LICENSE). Use of the app is also subject to the [Terms of Use](TERMS.md).
