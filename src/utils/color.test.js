import { test } from "node:test";
import assert from "node:assert/strict";
import { hexToHsl, hexToHslString, readableForeground } from "./color.js";

test("pure green converts to hue 120, full saturation", () => {
  const { h, s, l } = hexToHsl("#00ff00");
  assert.equal(h, 120);
  assert.equal(s, 100);
  assert.equal(l, 50);
});

test("white and black have zero saturation", () => {
  assert.equal(hexToHsl("#ffffff").s, 0);
  assert.equal(hexToHsl("#000000").s, 0);
});

test("hslString has no commas or hsl() wrapper, matching shadcn's CSS var format", () => {
  assert.equal(hexToHslString("#00ff00"), "120 100% 50%");
});

test("dark/saturated colors get white text, pale colors get dark text", () => {
  assert.equal(readableForeground("#0f5c33"), "0 0% 100%");
  assert.equal(readableForeground("#fdf6e3"), "222 20% 12%");
});
