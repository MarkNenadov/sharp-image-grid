import { describe, it, expect } from "vitest";
import sharp from "sharp";
import { createGrid } from "../src/index.js";

async function makeTestImage(
  width = 100,
  height = 100,
  color = { r: 200, g: 200, b: 200 },
): Promise<Buffer> {
  return sharp({
    create: { width, height, channels: 3, background: color },
  })
    .jpeg()
    .toBuffer();
}

describe("createGrid — validation", () => {
  it("throws when images is empty", async () => {
    await expect(createGrid([])).rejects.toThrow("images must not be empty");
  });

  it("throws when cols is 0", async () => {
    const img = await makeTestImage();
    await expect(createGrid([img], { cols: 0 })).rejects.toThrow(
      "cols must be greater than 0",
    );
  });

  it("throws when cols is negative", async () => {
    const img = await makeTestImage();
    await expect(createGrid([img], { cols: -1 })).rejects.toThrow(
      "cols must be greater than 0",
    );
  });

  it("throws when quality is 0", async () => {
    const img = await makeTestImage();
    await expect(createGrid([img], { quality: 0 })).rejects.toThrow(
      "quality must be between 1 and 100",
    );
  });

  it("throws when quality is 101", async () => {
    const img = await makeTestImage();
    await expect(createGrid([img], { quality: 101 })).rejects.toThrow(
      "quality must be between 1 and 100",
    );
  });
});
