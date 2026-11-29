import { describe, expect, test } from "vitest";
import {
  backgroundFromPath,
  changeBackground,
  changeMascot,
  mascotFromPath,
  NO_CUSTOM_LOOK,
  readCustomLook,
  removeBackground,
  removeMascot,
  replaceBackground,
  replaceMascot,
  resetMascot,
  shownBackground,
  shownMascot,
  withCustomLook,
} from "./customLook";
import { FALLBACK_THEME } from "./fallbackTheme";

test("detects videos by extension", () => {
  expect(backgroundFromPath("backgrounds/rain.webm").type).toBe("video");
  expect(backgroundFromPath("backgrounds/rain.MP4").type).toBe("video");
  expect(backgroundFromPath("backgrounds/lab.gif").type).toBe("image");
});

describe("readCustomLook", () => {
  test("reads a saved background and mascot", () => {
    const look = readCustomLook(
      {
        background: backgroundFromPath("backgrounds/lab.png"),
        mascot: mascotFromPath("mascots/m.png"),
      },
      FALLBACK_THEME,
    );
    expect(look.background).toMatchObject({ type: "image", path: "backgrounds/lab.png" });
    expect(look.mascot).toMatchObject({ path: "mascots/m.png", corner: "bottom-right" });
  });

  test("ignores missing, unsafe or non-media values", () => {
    expect(readCustomLook({}, FALLBACK_THEME)).toEqual(NO_CUSTOM_LOOK);
    expect(
      readCustomLook(
        { background: { type: "image", path: "../x.png" }, mascot: { path: "/etc/x.png" } },
        FALLBACK_THEME,
      ),
    ).toEqual(NO_CUSTOM_LOOK);
    expect(
      readCustomLook({ background: { type: "solid", color: "#000000" } }, FALLBACK_THEME),
    ).toEqual(NO_CUSTOM_LOOK);
  });
});

test("custom background and mascot override the theme's own", () => {
  const custom = { background: backgroundFromPath("backgrounds/a.png"), mascot: null };
  const theme = withCustomLook(FALLBACK_THEME, custom);
  expect(theme.background).toEqual(custom.background);
  expect(theme.mascot).toBeNull();
  expect(theme.ui).toBe(FALLBACK_THEME.ui);
  expect(withCustomLook(FALLBACK_THEME, NO_CUSTOM_LOOK).background).toBe(FALLBACK_THEME.background);
});

describe("adjusting the background and mascot on screen", () => {
  const imageTheme = {
    ...FALLBACK_THEME,
    background: backgroundFromPath("backgrounds/theme.png"),
    mascot: mascotFromPath("mascots/theme.png"),
  };

  test("changes the theme's own background and mascot when there is no custom look", () => {
    const look = { theme: imageTheme, custom: NO_CUSTOM_LOOK };

    const changed = changeMascot(changeBackground(look, { dim: 0.2, fit: "contain" }), {
      size: 120,
      corner: "top-left",
    });

    expect(shownBackground(changed)).toMatchObject({ path: "backgrounds/theme.png", dim: 0.2 });
    expect(changed.theme.background).toMatchObject({ fit: "contain" });
    expect(changed.theme.mascot).toMatchObject({ size: 120, corner: "top-left" });
    expect(changed.custom).toBe(NO_CUSTOM_LOOK);
  });

  test("changes your own background and mascot, which win over the theme's", () => {
    const custom = {
      background: backgroundFromPath("backgrounds/mine.png"),
      mascot: mascotFromPath("mascots/mine.png"),
    };
    const look = { theme: imageTheme, custom };

    const changed = changeMascot(changeBackground(look, { blur: 8 }), { opacity: 0.9 });

    expect(shownBackground(changed)).toMatchObject({ path: "backgrounds/mine.png", blur: 8 });
    expect(shownMascot(changed)).toMatchObject({ path: "mascots/mine.png", opacity: 0.9 });
    expect(changed.theme).toBe(imageTheme);
  });

  test("leaves solid and gradient backgrounds and a missing mascot alone", () => {
    const look = { theme: FALLBACK_THEME, custom: NO_CUSTOM_LOOK };

    expect(shownBackground(look)).toBeNull();
    expect(shownMascot(look)).toBeNull();
    expect(changeMascot(changeBackground(look, { dim: 0 }), { size: 64 })).toBe(look);
  });
});

const plain = { theme: FALLBACK_THEME, custom: NO_CUSTOM_LOOK };

test("a chosen background replaces the file but keeps the adjustments", () => {
  const first = replaceBackground(plain, "backgrounds/lab.png");
  expect(first.custom.background).toEqual(backgroundFromPath("backgrounds/lab.png"));

  const tuned = changeBackground(first, { dim: 0.2, fit: "contain" });
  const second = replaceBackground(tuned, "backgrounds/loop.webm");

  expect(second.custom.background).toMatchObject({
    type: "video",
    path: "backgrounds/loop.webm",
    dim: 0.2,
    fit: "contain",
  });
});

test("a chosen mascot keeps its corner, size and opacity", () => {
  const tuned = changeMascot(replaceMascot(plain, "mascots/a.png"), {
    size: 120,
    corner: "top-left",
  });

  const next = replaceMascot(tuned, "mascots/dance.gif");

  expect(next.custom.mascot).toMatchObject({
    path: "mascots/dance.gif",
    size: 120,
    corner: "top-left",
  });
});

test("removing drops your own file first, then the theme's", () => {
  const image = backgroundFromPath("backgrounds/theme.png");
  const withTheme = {
    theme: { ...FALLBACK_THEME, background: image, mascot: mascotFromPath("m.png") },
    custom: NO_CUSTOM_LOOK,
  };
  const withBoth = replaceMascot(
    replaceBackground(withTheme, "backgrounds/mine.png"),
    "mascots/mine.png",
  );

  const once = removeMascot(removeBackground(withBoth));
  expect(shownBackground(once)?.path).toBe("backgrounds/theme.png");
  expect(shownMascot(once)?.path).toBe("m.png");

  const twice = removeMascot(removeBackground(once));
  expect(shownBackground(twice)).toBeNull();
  expect(twice.theme.background).toEqual({ type: "solid", color: FALLBACK_THEME.ui.bg });
  expect(shownMascot(twice)).toBeNull();
});

test("resetting the mascot keeps the image and restores size, opacity and corner", () => {
  const moved = changeMascot(replaceMascot(plain, "mascots/dance.gif"), {
    size: 64,
    opacity: 1,
    corner: "top-left",
    layer: "front",
    position: { x: 0.5, y: 0.5 },
  });

  expect(shownMascot(resetMascot(moved))).toEqual(mascotFromPath("mascots/dance.gif"));
  expect(resetMascot(plain)).toBe(plain);
});
