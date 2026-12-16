import Phaser from "phaser";

export function isMoving({ path, circle }) {
    return path != null || circle != null;
}

export function getPathTicks({ path, circle }) {
    return circle?.ticks ?? path.at(-1).tick;
}

export function getPathPoint(data, tick) {
    const currentTick = Math.min(tick, getPathTicks(data));

    return data.circle != null ? getCirclePoint(data.circle, currentTick) : getLinePoint(data.path, currentTick);
}

function getLinePoint(path, tick) {
    const nextIndex = Math.max(1, path.findIndex((point) => tick <= point.tick));
    const from = path[nextIndex - 1];
    const to = path[nextIndex];
    const progress = (tick - from.tick) / (to.tick - from.tick);

    return {
        x: Phaser.Math.Linear(from.x, to.x, progress),
        y: Phaser.Math.Linear(from.y, to.y, progress)
    };
}

function getCirclePoint({ x, y, radius, from, to, ticks, andBack }, tick) {
    const progress = (tick - 1) / (ticks - 1);
    const turned = andBack ? 1 - Math.abs(progress * 2 - 1) : progress;
    const angle = Phaser.Math.DegToRad(Phaser.Math.Linear(from, to, turned));

    return {
        x: x + Math.cos(angle) * radius,
        y: y + Math.sin(angle) * radius
    };
}
