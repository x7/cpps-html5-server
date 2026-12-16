import { getListBounds } from "./hitTests.js";
import { joinMask } from "./masks.js";
import { IDENTITY, multiply, transformBox } from "./matrix.js";
import { collectChildren } from "./movieRenderer.js";
import { current } from "./movieState.js";

export function getGrid(clip) {
    const isScaled = Math.abs(clip.matrix[0] - 1) >= 1e-4 || Math.abs(clip.matrix[3] - 1) >= 1e-4;

    return isScaled ? current.movie.grids?.[clip.sprite] : null;
}

export function collectGridSprite(movie, clip, matrix, context, items, grid) {
    const box = getListBounds(clip.children, IDENTITY);
    if(box == null) {
        return;
    }

    const scaleX = clip.matrix[0];
    const scaleY = clip.matrix[3];
    const unscaled = multiply(matrix, [1 / scaleX, 0, 0, 1 / scaleY, 0, 0]);
    const columns = getSegments(box[0], box[2], grid[0], grid[2], scaleX);
    const rows = getSegments(box[1], box[3], grid[1], grid[3], scaleY);
    for(const column of columns) {
        for(const row of rows) {
            const slice = [column.scale, 0, 0, row.scale, column.start - column.scale * column.from, row.start - row.scale * row.from];
            const mask = { box: transformBox([column.start, row.start, column.end, row.end], unscaled), shape: null };
            collectChildren(movie, clip, multiply(unscaled, slice), joinMask(context, mask), items);
        }
    }
}

function getSegments(from, to, gridFrom, gridTo, scale) {
    const start = from * scale;
    const end = to * scale;
    const middleStart = start + gridFrom - from;
    const middleEnd = Math.max(middleStart, end - to + gridTo);
    const segments = [
        { from: from, to: gridFrom, start: start, end: middleStart },
        { from: gridFrom, to: gridTo, start: middleStart, end: middleEnd },
        { from: gridTo, to: to, start: middleEnd, end: end }
    ];

    return segments.filter((segment) => segment.to > segment.from).map((segment) => ({ ...segment, scale: (segment.end - segment.start) / (segment.to - segment.from) }));
}
