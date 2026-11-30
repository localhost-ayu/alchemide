import { create } from "zustand";
import { loadSettings, saveSettings } from "../../lib/ipc";
import type { Entry } from "../../lib/types";

export const IGNORED_MODES = ["dim", "group", "hide"] as const;

export type IgnoredMode = (typeof IGNORED_MODES)[number];

export type ExplorerSettings = { ignored: IgnoredMode };

export const DEFAULT_EXPLORER_SETTINGS: ExplorerSettings = { ignored: "dim" };

export function readExplorerSettings(raw: unknown): ExplorerSettings {
  const fields = typeof raw === "object" && raw !== null ? (raw as Record<string, unknown>) : {};
  return {
    ignored:
      IGNORED_MODES.find((mode) => mode === fields.ignored) ?? DEFAULT_EXPLORER_SETTINGS.ignored,
  };
}

export function arrangeEntries(
  entries: Entry[],
  mode: IgnoredMode,
): { shown: Entry[]; grouped: Entry[] } {
  if (mode === "dim") {
    return { shown: entries, grouped: [] };
  }
  const shown = entries.filter((entry) => !entry.ignored);
  return { shown, grouped: mode === "group" ? entries.filter((entry) => entry.ignored) : [] };
}

type State = ExplorerSettings & {
  update: (changes: Partial<ExplorerSettings>) => Promise<void>;
};

export const useExplorerSettings = create<State>((set, get) => ({
  ...DEFAULT_EXPLORER_SETTINGS,
  update: async (changes) => {
    const next = readExplorerSettings({ ignored: get().ignored, ...changes });
    set(next);
    try {
      const settings = await loadSettings();
      await saveSettings({ ...settings, explorer: next });
    } catch {
      return;
    }
  },
}));

export async function initExplorerSettings(): Promise<void> {
  try {
    useExplorerSettings.setState(readExplorerSettings((await loadSettings()).explorer));
  } catch {
    return;
  }
}
