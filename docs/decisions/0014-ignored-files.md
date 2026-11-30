# 0014. Files ignored by git in the explorer

- Status: accepted (changes the explorer part of 0001, which hid everything `.gitignore` lists)
- Date: 2026-11-30

## Context

The explorer used to hide every entry git ignores. That kept `node_modules`, `vendor` and build
folders out of the way, but it also hid files people edit all the time, such as `.env`, which
could then only be opened with `Ctrl+O`.

## Decision

- `list_dir` lists every entry (except `.git`) and marks the ones git ignores with `ignored`: it
  lists the folder once with the ignore rules and once without, and the difference is ignored.
- Settings → Explorer → "Files ignored by git": **dimmed in place** (default, like VS Code and
  Zed), **grouped** under a collapsible "Ignored (N)" item at the end of each folder, or
  **hidden** (the old behavior). Entries inside an ignored folder are dimmed too.
- Search and quick open still skip ignored files, so `node_modules` and the like do not slow
  them down or fill the results.

## Consequences

- Each folder listing walks the directory twice, one level deep; cheap for a single folder.
- Ignored files can be opened, edited and saved from the tree like any other file.
