# Alchemide

A lightweight, mood-themed code editor built with Tauri, React and CodeMirror.

![screenshot](docs/screenshot.png)

## Features

- **Editor:** syntax highlighting for PHP, JavaScript, TypeScript, JSX/TSX, SQL, Markdown, HTML,
  CSS, JSON, Rust, Python and Go; tabs that show the folder when names repeat; inline blame on the
  cursor line; Markdown preview
- **Language servers you install:** autocomplete, hover, inline errors and go to definition (`F12`)
  with Intelephense (PHP), `typescript-language-server` (JS/TS/React) and `sqls` (SQL)
- **Snippets** in the VS Code format: your own files, an import from VS Code and built-in packs for
  PHP, Laravel, CodeIgniter 3 and 4, JS/TS, Node.js, React, Next.js, Rust, Python, Go, SQL and
  SQL Server ([docs/snippets.md](docs/snippets.md))
- **Explorer:** files ignored by git (like `.env`) dimmed, grouped or hidden; create, rename and delete to the trash; recent projects
  (`Ctrl+Alt+O`); open a single file (`Ctrl+O`) or a folder (`Ctrl+K Ctrl+O`)
- **Git:** a dock with changes, stage and commit, history with local/pushed badges, a branch picker
  with search and create, and an uncommitted changes tab with side-by-side diffs
- **Terminal** with automatic Windows, Linux and WSL profiles, its own palettes, font and cursor
- **Docker panel:** running and stopped containers, start, stop, restart and logs without opening
  Docker Desktop ([docs/docker.md](docs/docker.md))
- **Layout:** activity bar, resizable side bar and terminal, a menu bar that hides itself,
  hideable status bar and tabs, and zen mode ([docs/layout.md](docs/layout.md))
- **Themes by mood** and a live theme editor: colors with contrast hints, glass, wallpapers and
  videos, a draggable mascot, corners and interface font, starting points, and import of VS Code
  color themes ([docs/themes.md](docs/themes.md))
- **Comfort:** six bundled code fonts or any installed font, separate editor and terminal sizes,
  line height, ligatures, interface zoom (`Ctrl+=`, `Ctrl+-`, `Ctrl+0`), editable keyboard
  shortcuts and searchable settings
- **Interface in English or Brazilian Portuguese**, following the system by default

## Install

Download the installer for your system from [Releases](../../releases).

On Windows there are two installers:

- `Alchemide_<version>_x64_en-US.msi` installs for every user in `Program Files` and needs
  administrator rights. Prefer it on work machines with endpoint protection, which tends to
  flag unsigned programs running from a user folder.
- `Alchemide_<version>_x64-setup.exe` installs only for you in `%LOCALAPPDATA%`, without
  administrator rights.

Windows builds are not code-signed yet, so SmartScreen may show a warning on first install, and
endpoint protection such as SentinelOne may block the app until it is allowed by your IT team.

## Development

Requirements: Rust (stable), Node LTS, pnpm and the [Tauri prerequisites](https://tauri.app/start/prerequisites/).

```bash
pnpm install
pnpm dev        # desktop app
pnpm dev:web    # UI only, in the browser, with a mocked backend
pnpm check      # lint, typecheck and tests
```

A dev container with the Linux toolchain lives in `.devcontainer/`.
Architecture notes and decisions are in [`docs/`](docs/).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

## License

[GPL-3.0-only](LICENSE). Use of the app is also subject to the [Terms of Use](TERMS.md).
