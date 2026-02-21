export interface GridOptions {
  cols?: number;
  cellWidth?: number;
  cellHeight?: number;
  gap?: number;
  background?: { r: number; g: number; b: number };
  quality?: number;
}

export async function createGrid(
  _images: Buffer[],
  _options?: GridOptions,
): Promise<Buffer> {
  throw new Error("not implemented");
}
