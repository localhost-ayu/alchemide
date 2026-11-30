import type { Extension } from "@codemirror/state";
import { showMinimap } from "@replit/codemirror-minimap";
import type { EditorSettings } from "../../lib/editorSettings";

type MinimapSettings = Pick<EditorSettings, "minimap" | "minimapText" | "minimapOverlay">;

export function minimapExtension(settings: MinimapSettings): Extension {
  if (!settings.minimap) {
    return [];
  }
  return showMinimap.of({
    create: () => {
      const dom = document.createElement("div");
      dom.className = "editor-minimap";
      return { dom };
    },
    displayText: settings.minimapText,
    showOverlay: settings.minimapOverlay,
  });
}
