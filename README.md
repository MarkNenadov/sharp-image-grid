# sharp-image-grid

Composite multiple images into a grid layout using [sharp](https://sharp.pixelplumbing.com/).

## Install

```bash
npm install sharp-image-grid
npm install sharp   # peer dependency
```

## Usage

```typescript
import { createGrid } from "sharp-image-grid";
import { readFile, writeFile } from "fs/promises";

const images = await Promise.all([
  readFile("card1.jpg"),
  readFile("card2.jpg"),
  readFile("card3.jpg"),
  readFile("card4.jpg"),
]);

const grid = await createGrid(images);
await writeFile("grid.jpg", grid);
```

## API

### `createGrid(images, options?)`

| Parameter | Type | Description |
|---|---|---|
| `images` | `Buffer[]` | Image buffers to composite. Must not be empty. |
| `options` | `GridOptions` | Optional layout configuration. |

### `GridOptions`

| Option | Type | Default | Description |
|---|---|---|---|
| `cols` | `number` | `2` | Number of columns. Must be > 0. |
| `cellWidth` | `number` | `400` | Width of each cell in pixels. |
| `cellHeight` | `number` | `560` | Height of each cell in pixels. |
| `gap` | `number` | `12` | Gap between cells (and outer border) in pixels. |
| `background` | `{ r, g, b }` | white | Fill color for letterboxed space and empty cells. |
| `quality` | `number` | `90` | JPEG quality (1–100). |

**Returns:** `Promise<Buffer>` — JPEG image buffer.

Each image is resized with `fit: "contain"` into its cell (centered by sharp's default), with `background` filling any letterbox space. Rows are derived automatically from `images.length` and `cols`. Incomplete last rows are filled with background color. Output is always JPEG regardless of input format.

## Real-world example

This package was extracted from [imago](https://github.com/MarkNenadov/imago), a sports card collection manager that uses it to build composite lot images for marketplace listings.

## License

MIT
