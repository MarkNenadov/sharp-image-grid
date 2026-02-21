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

describe("createGrid — output", () => {
  it("returns a valid JPEG buffer for a single image", async () => {
    const img = await makeTestImage();
    const result = await createGrid([img]);
    expect(result).toBeInstanceOf(Buffer);
    const meta = await sharp(result).metadata();
    expect(meta.format).toBe("jpeg");
  });

  it("returns a valid JPEG buffer for multiple images spanning rows", async () => {
    const images = await Promise.all(
      Array.from({ length: 5 }, () => makeTestImage()),
    );
    const result = await createGrid(images, { cols: 2 });
    expect(result).toBeInstanceOf(Buffer);
    const meta = await sharp(result).metadata();
    expect(meta.format).toBe("jpeg");
  });

  it("output canvas dimensions match options", async () => {
    const img = await makeTestImage();
    // cols=1, cellWidth=200, cellHeight=300, gap=10
    // canvasWidth  = 1 * 200 + (1 + 1) * 10 = 220
    // rows         = ceil(1 / 1) = 1
    // canvasHeight = 1 * 300 + (1 + 1) * 10 = 320
    const result = await createGrid([img], {
      cols: 1,
      cellWidth: 200,
      cellHeight: 300,
      gap: 10,
    });
    const meta = await sharp(result).metadata();
    expect(meta.width).toBe(220);
    expect(meta.height).toBe(320);
  });

  it("incomplete last row still produces correct canvas height", async () => {
    // 3 images, cols=2 → 2 rows
    // canvasHeight with defaults: 2 * 560 + 3 * 12 = 1156
    const images = await Promise.all(
      Array.from({ length: 3 }, () => makeTestImage()),
    );
    const result = await createGrid(images, { cols: 2 });
    const meta = await sharp(result).metadata();
    const expectedHeight = 2 * 560 + 3 * 12;
    expect(meta.height).toBe(expectedHeight);
  });
});
