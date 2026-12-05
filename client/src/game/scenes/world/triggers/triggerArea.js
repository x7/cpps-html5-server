export class TriggerArea {
    constructor(shapes) {
        this.shapes = shapes;
    }

    contains(x, y) {
        let hits = 0;
        for(const points of this.shapes) {
            if(this.isInsideShape(points, x, y)) {
                hits++;
            }
        }

        return hits % 2 === 1;
    }

    isInsideShape(points, x, y) {
        let inside = false;
        let prev = points.length - 2;
        for(let current = 0; current < points.length; current += 2) {
            const startX = points[prev];
            const startY = points[prev + 1];
            const endX = points[current];
            const endY = points[current + 1];
            prev = current;

            if((startY > y) === (endY > y)) {
                continue;
            }

            const edgeX = endX + (y - endY) * (startX - endX) / (startY - endY);
            if(x < edgeX) {
                inside = !inside;
            }
        }

        return inside;
    }
}
