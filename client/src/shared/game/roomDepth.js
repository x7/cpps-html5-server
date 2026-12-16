const DEPTH_PER_ROW = 1000;

export function getRoomDepth(y, depthInRow) {
    return Math.floor(y / 2) * DEPTH_PER_ROW + depthInRow;
}
