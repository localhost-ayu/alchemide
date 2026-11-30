import { EditorState } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { expect, test } from "vitest";
import { minimapExtension } from "./minimap";

function editor(minimap: boolean) {
  const state = EditorState.create({
    doc: "const a = 1;\nconst b = 2;\n",
    extensions: minimapExtension({ minimap, minimapText: "blocks", minimapOverlay: "always" }),
  });
  return new EditorView({ state, parent: document.body });
}

test("draws the minimap only when it is on", () => {
  const on = editor(true);
  expect(on.dom.querySelector(".editor-minimap")).not.toBeNull();
  on.destroy();

  const off = editor(false);
  expect(off.dom.querySelector(".editor-minimap")).toBeNull();
  off.destroy();
});
