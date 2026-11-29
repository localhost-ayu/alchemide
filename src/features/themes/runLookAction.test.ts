import { beforeEach, expect, test } from "vitest";
import { saveSettings } from "../../lib/ipc.mock";
import { runLookAction } from "./runLookAction";
import { initThemes, useThemeStore } from "./useThemeStore";

beforeEach(async () => {
  await saveSettings({});
  await initThemes();
});

test("changing the mascot image keeps where and how it is shown", async () => {
  await saveSettings({
    mascot: {
      path: "mascots/old.png",
      corner: "top-left",
      opacity: 0.8,
      size: 120,
      layer: "front",
      position: { x: 0.3, y: 0.4 },
    },
  });
  await initThemes();

  await runLookAction("pick-mascot");

  expect(useThemeStore.getState().custom.mascot).toEqual({
    path: "mascots/sample-flask.svg",
    corner: "top-left",
    opacity: 0.8,
    size: 120,
    layer: "front",
    position: { x: 0.3, y: 0.4 },
  });
});

test("changing the background image keeps its dim, blur and fit", async () => {
  await saveSettings({
    background: { type: "image", path: "backgrounds/old.png", dim: 0.2, blur: 6, fit: "contain" },
  });
  await initThemes();

  await runLookAction("pick-background");

  expect(useThemeStore.getState().custom.background).toMatchObject({
    path: "backgrounds/sample-lab.svg",
    dim: 0.2,
    blur: 6,
    fit: "contain",
  });
});

test("the first mascot starts in the default corner", async () => {
  await runLookAction("pick-mascot");

  expect(useThemeStore.getState().custom.mascot).toMatchObject({
    corner: "bottom-right",
    opacity: 0.35,
    size: 280,
  });
});
