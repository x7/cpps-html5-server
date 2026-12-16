const NO_COLOR = [1, 1, 1, 1, 0, 0, 0, 0];

export function splitMatrix([a, b, c, d]) {
    const even = (a + d) / 2;
    const odd = (a - d) / 2;
    const skew = (b + c) / 2;
    const turn = (b - c) / 2;
    const first = Math.hypot(even, turn);
    const second = Math.hypot(odd, skew);
    const firstAngle = Math.atan2(skew, odd);
    const secondAngle = Math.atan2(turn, even);

    return {
        scaleX: first + second,
        scaleY: first - second,
        outerRotation: (secondAngle + firstAngle) / 2,
        innerRotation: (secondAngle - firstAngle) / 2
    };
}

export function normalizeAngle(degrees) {
    const angle = degrees % 360;
    if(angle > 180) {
        return angle - 360;
    }

    return angle <= -180 ? angle + 360 : angle;
}

export function composeColor(outer, inner) {
    const parent = outer ?? NO_COLOR;
    if(inner == null) {
        return parent;
    }

    const multiply = [0, 1, 2].map((channel) => parent[channel] * inner[channel]);
    const add = [0, 1, 2].map((channel) => parent[channel] * inner[channel + 4] + parent[channel + 4]);

    return [...multiply, 1, ...add, 0];
}

export function isPlainColor(color) {
    return color.slice(0, 3).every((channel) => channel === 1) && color.slice(4, 7).every((channel) => channel === 0);
}

export function toColor(red, green, blue) {
    const [redByte, greenByte, blueByte] = [red, green, blue].map((channel) => Math.max(0, Math.min(255, Math.round(channel))));

    return (redByte << 16) | (greenByte << 8) | blueByte;
}

export function solidColor(color, alpha = 1) {
    return [0, 0, 0, alpha, (color >> 16) & 0xff, (color >> 8) & 0xff, color & 0xff, 0];
}

export function mergeBounds(bounds, other) {
    if(bounds == null || other == null) {
        return bounds ?? other;
    }

    return {
        left: Math.min(bounds.left, other.left),
        top: Math.min(bounds.top, other.top),
        right: Math.max(bounds.right, other.right),
        bottom: Math.max(bounds.bottom, other.bottom)
    };
}

export function boundsOfPoints(points) {
    const xs = points.map((point) => point.x);
    const ys = points.map((point) => point.y);

    return { left: Math.min(...xs), top: Math.min(...ys), right: Math.max(...xs), bottom: Math.max(...ys) };
}

export function getCorners({ left, top, right, bottom }) {
    return [[left, top], [right, top], [left, bottom], [right, bottom]];
}
