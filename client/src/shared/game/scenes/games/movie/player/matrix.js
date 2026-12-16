export const IDENTITY = [1, 0, 0, 1, 0, 0];

export function scaleMatrix(scale, x = 0, y = 0) {
    return [scale, 0, 0, scale, x, y];
}

export function multiply(outer, inner) {
    const [a1, b1, c1, d1, x1, y1] = outer;
    const [a2, b2, c2, d2, x2, y2] = inner;

    return [
        a1 * a2 + c1 * b2,
        b1 * a2 + d1 * b2,
        a1 * c2 + c1 * d2,
        b1 * c2 + d1 * d2,
        a1 * x2 + c1 * y2 + x1,
        b1 * x2 + d1 * y2 + y1
    ];
}

export function invert(matrix) {
    const [a, b, c, d, x, y] = matrix;
    const determinant = a * d - b * c;

    return [d / determinant, -b / determinant, -c / determinant, a / determinant, (c * y - d * x) / determinant, (b * x - a * y) / determinant];
}

export function transformPoint(matrix, x, y) {
    return {
        x: matrix[0] * x + matrix[2] * y + matrix[4],
        y: matrix[1] * x + matrix[3] * y + matrix[5]
    };
}

export function decompose(matrix) {
    const [a, b, c, d] = matrix;
    const even = (a + d) / 2;
    const odd = (a - d) / 2;
    const skew = (b + c) / 2;
    const turn = (b - c) / 2;
    const evenLength = Math.hypot(even, turn);
    const oddLength = Math.hypot(odd, skew);
    const oddAngle = Math.atan2(skew, odd);
    const evenAngle = Math.atan2(turn, even);

    return {
        scaleX: evenLength + oddLength,
        scaleY: evenLength - oddLength,
        outerAngle: (evenAngle + oddAngle) / 2,
        innerAngle: (evenAngle - oddAngle) / 2
    };
}

export function placeObject(holder, child, matrix, x, y) {
    const { scaleX, scaleY, outerAngle, innerAngle } = decompose(matrix);
    const cos = Math.cos(innerAngle);
    const sin = Math.sin(innerAngle);

    holder.setPosition(matrix[4], matrix[5]);
    holder.setRotation(outerAngle);
    holder.setScale(scaleX, scaleY);
    child.setPosition(cos * x - sin * y, sin * x + cos * y);
    child.setRotation(innerAngle);
}

function getCorners([left, top, right, bottom]) {
    return [[left, top], [right, top], [left, bottom], [right, bottom]];
}

export function transformBox(box, matrix) {
    const points = getCorners(box).map(([x, y]) => transformPoint(matrix, x, y));
    const xs = points.map((point) => point.x);
    const ys = points.map((point) => point.y);

    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

export function growBox(box, other) {
    if(box == null) {
        return other;
    }

    return [Math.min(box[0], other[0]), Math.min(box[1], other[1]), Math.max(box[2], other[2]), Math.max(box[3], other[3])];
}

export function intersectBox(box, other) {
    if(box == null || other == null) {
        return box ?? other;
    }

    return [Math.max(box[0], other[0]), Math.max(box[1], other[1]), Math.min(box[2], other[2]), Math.min(box[3], other[3])];
}
