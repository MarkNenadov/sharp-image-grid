import sharpLib from "sharp";

export interface GridOptions {
  cols?: number;
  cellWidth?: number;
  cellHeight?: number;
  gap?: number;
  background?: { r: number; g: number; b: number };
  quality?: number;
}

const DEFAULTS = {
  cols: 2,
  cellWidth: 400,
  cellHeight: 560,
  gap: 12,
  background: { r: 255, g: 255, b: 255 },
  quality: 90,
} as const;

export async function createGrid(
  images: Buffer[],
  options?: GridOptions,
): Promise<Buffer> {
  if (images.length === 0) {
    throw new Error("images must not be empty");
  }

  const cols = options?.cols ?? DEFAULTS.cols;
  if (cols <= 0) {
    throw new Error("cols must be greater than 0");
  }

  const quality = options?.quality ?? DEFAULTS.quality;
  if (quality < 1 || quality > 100) {
    throw new Error("quality must be between 1 and 100");
  }

  throw new Error("not implemented");
}
