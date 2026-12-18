const DEPTH_PER_ROW = 1000;

export const FOREGROUND_DEPTH = 900000;

export function getRoomDepth(y, depthInRow) {
    return Math.floor(y / 2) * DEPTH_PER_ROW + depthInRow;
}
