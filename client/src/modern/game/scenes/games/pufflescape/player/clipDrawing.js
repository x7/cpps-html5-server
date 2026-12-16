import { TimelineNode } from "../../../../../../shared/game/scenes/games/timeline/player/timelineNode.js";
import { mergeBounds } from "../../../../../../shared/game/scenes/games/timeline/player/timelineMath.js";

const CURVE_STEPS = 8;

export class ClipDrawing extends TimelineNode {
    constructor(scene, parent) {
        super(scene, parent);
        this.pencil = scene.make.graphics({ add: false });
        this.inner.add(this.pencil);
        this.clear();
    }

    clear() {
        this.pencil.clear();
        this.line = null;
        this.fill = null;
        this.path = [];
        this.position = { x: 0, y: 0 };
        this.boxes = [];
    }

    lineStyle(thickness, color, alpha = 1) {
        this.finishPath();
        this.line = { thickness: thickness, color: color, alpha: alpha };
    }

    beginFill(color, alpha) {
        this.finishPath();
        this.fill = { color: color, alpha: alpha };
    }

    endFill() {
        this.finishPath();
        this.fill = null;
    }

    applyStyles() {
        if(this.fill != null) {
            this.pencil.fillStyle(this.fill.color, this.fill.alpha);
        }

        if(this.line != null) {
            this.pencil.lineStyle(this.line.thickness, this.line.color, this.line.alpha);
        }
    }

    moveTo(x, y) {
        this.strokePath();
        this.position = { x: x, y: y };
        this.path = [this.position];
    }

    lineTo(x, y) {
        this.startPath();
        this.position = { x: x, y: y };
        this.path.push(this.position);
    }

    curveTo(controlX, controlY, x, y) {
        this.startPath();
        const start = this.position;
        for(let i = 1; i <= CURVE_STEPS; i++) {
            const end = i / CURVE_STEPS;
            const rest = 1 - end;
            this.path.push({
                x: rest * rest * start.x + 2 * rest * end * controlX + end * end * x,
                y: rest * rest * start.y + 2 * rest * end * controlY + end * end * y
            });
        }

        this.position = { x: x, y: y };
    }

    startPath() {
        if(this.path.length === 0) {
            this.path.push(this.position);
        }
    }

    drawRect(x, y, width, height) {
        this.finishPath();
        this.boxes.push({ left: x, top: y, right: x + width, bottom: y + height });
        this.applyStyles();
        if(this.fill?.alpha > 0) {
            this.pencil.fillRect(x, y, width, height);
        }

        if(this.line != null) {
            this.pencil.strokeRect(x, y, width, height);
        }
    }

    drawCircle(x, y, radius) {
        this.finishPath();
        this.applyStyles();
        if(this.fill != null) {
            this.pencil.fillCircle(x, y, radius);
        }

        if(this.line != null) {
            this.pencil.strokeCircle(x, y, radius);
        }
    }

    strokePath() {
        if(this.line == null || this.path.length < 2) {
            return;
        }

        this.applyStyles();
        this.pencil.strokePoints(this.path, false);
    }

    finishPath() {
        if(this.fill != null && this.path.length > 2) {
            this.applyStyles();
            this.pencil.fillPoints(this.path, true);
        }

        this.strokePath();
        this.path = [];
    }

    getLocalBounds() {
        return this.boxes.reduce(mergeBounds, null);
    }
}
