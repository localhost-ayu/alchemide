import { beforeEach, expect, test } from "vitest";
import { loadSettings, saveSettings } from "../../lib/ipc.mock";
import type { Entry } from "../../lib/types";
import {
  arrangeEntries,
  DEFAULT_EXPLORER_SETTINGS,
  initExplorerSettings,
  readExplorerSettings,
  useExplorerSettings,
} from "./useExplorerSettings";

const entry = (name: string, ignored: boolean): Entry => ({
  name,
  path: `/p/${name}`,
  isDir: false,
  ignored,
});
const entries = [entry("src", false), entry(".env", true), entry("app.ts", false)];

beforeEach(async () => {
  await saveSettings({});
  useExplorerSettings.setState(DEFAULT_EXPLORER_SETTINGS);
});

test("shows ignored entries dimmed by default and validates the mode", () => {
  expect(readExplorerSettings(undefined)).toEqual({ ignored: "dim" });
  expect(readExplorerSettings({ ignored: "group" })).toEqual({ ignored: "group" });
  expect(readExplorerSettings({ ignored: "sideways" })).toEqual({ ignored: "dim" });
});

test("arranges entries for each mode", () => {
  expect(arrangeEntries(entries, "dim")).toEqual({ shown: entries, grouped: [] });
  expect(arrangeEntries(entries, "group").grouped.map((e) => e.name)).toEqual([".env"]);
  expect(arrangeEntries(entries, "group").shown.map((e) => e.name)).toEqual(["src", "app.ts"]);
  expect(arrangeEntries(entries, "hide")).toEqual({
    shown: [entries[0], entries[2]],
    grouped: [],
  });
});

test("saves the choice and reads it back", async () => {
  await useExplorerSettings.getState().update({ ignored: "group" });
  expect(await loadSettings()).toMatchObject({ explorer: { ignored: "group" } });
  useExplorerSettings.setState(DEFAULT_EXPLORER_SETTINGS);
  await initExplorerSettings();
  expect(useExplorerSettings.getState().ignored).toBe("group");
});
