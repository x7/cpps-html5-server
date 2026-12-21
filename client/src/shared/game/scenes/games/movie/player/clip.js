import { resolvePath } from "./scripts.js";
import { addChild, drop, duplicate, getChild, jumpTo, loadSprite, swapDepths, swapToDepth } from "./clips.js";
import { getSize, toLocal } from "./hitTests.js";
import { current, DYNAMIC_DEPTH, findExport, getTimeline } from "./movieData.js";

export class Clip {
    constructor(fields) {
        Object.assign(this, fields);
    }

    get x() {
        return this.matrix[4];
    }

    set x(value) {
        setPosition(this, 4, "x", value);
    }

    get y() {
        return this.matrix[5];
    }

    set y(value) {
        setPosition(this, 5, "y", value);
    }

    get angle() {
        return getPlacement(this).angle;
    }

    set angle(value) {
        place(this, "angle", wrapAngle(value));
    }

    get scaleX() {
        return getPlacement(this).scaleX;
    }

    set scaleX(value) {
        place(this, "scaleX", value);
    }

    get scaleY() {
        return getPlacement(this).scaleY;
    }

    set scaleY(value) {
        place(this, "scaleY", value);
    }

    get width() {
        return getSize(this).width;
    }

    set width(value) {
        const { width } = this;
        if(width > 0) {
            this.scaleX *= value / width;
        }
    }

    get height() {
        return getSize(this).height;
    }

    set height(value) {
        const { height } = this;
        if(height > 0) {
            this.scaleY *= value / height;
        }
    }

    get alpha() {
        return this.opacity;
    }

    set alpha(value) {
        if(Number.isFinite(value)) {
            this.opacity = value;
        }
    }

    get mouse() {
        return toLocal(this, this.movie.mouse);
    }

    setX(value) {
        this.x = value;
    }

    setY(value) {
        this.y = value;
    }

    setPosition(x, y) {
        this.x = x;
        this.y = y;
    }

    setAngle(value) {
        this.angle = value;
    }

    setScale(scaleX, scaleY = scaleX) {
        this.scaleX = scaleX;
        this.scaleY = scaleY;
    }

    setAlpha(value) {
        this.alpha = value;
    }

    setVisible(value) {
        this.visible = value;
    }

    setColorTransform(color) {
        this.color = color;
        this.recolored = true;
    }

    setTint(color) {
        this.setColorTransform([0, 0, 0, 1, (color >> 16) & 255, (color >> 8) & 255, color & 255, 0]);
    }

    setMask(mask) {
        if(this.maskedBy != null) {
            this.maskedBy.isMask = false;
        }

        this.maskedBy = mask;
        if(mask != null) {
            mask.isMask = true;
        }
    }

    setText(value) {
        this.text = value;
        if(current.options.keepFieldText && this.field?.var != null) {
            setFieldVar(this, value);
        }
    }

    setTextColor(color) {
        this.field = { ...this.field, color: color };
        this.textObject?.first.setColor(color);
    }

    get totalFrames() {
        return getTimeline(this.sprite).total;
    }

    play() {
        this.playing = true;
    }

    stop() {
        this.playing = false;
    }

    gotoAndPlay(frame) {
        jumpTo(this, frame, true);
    }

    gotoAndStop(frame) {
        jumpTo(this, frame, false);
    }

    nextFrame() {
        this.gotoAndStop(this.frame + 1);
    }

    prevFrame() {
        this.gotoAndStop(this.frame - 1);
    }

    child(path) {
        return getChild(this, path);
    }

    attach(exportName, name, depth) {
        const key = findExport(this.library, exportName);

        return key == null ? null : addChild(this, key, name, depth);
    }

    createEmpty(name, depth) {
        return addChild(this, null, name, depth);
    }

    duplicate(name, depth) {
        return duplicate(this, name, depth);
    }

    load(spriteKey) {
        loadSprite(this, spriteKey);
    }

    remove() {
        drop(this);
    }

    get layer() {
        return this.depth - DYNAMIC_DEPTH;
    }

    get nextLayer() {
        return Math.max(0, ...this.children.map((child) => child.layer + 1));
    }

    setLayer(layer) {
        swapToDepth(this, layer);
    }

    swapWith(clip) {
        swapDepths(this, clip);
    }
}

function setPosition(clip, column, name, value) {
    if(!Number.isFinite(value)) {
        return;
    }

    clip.matrix[column] = value;
    clip.moved = true;
    if(clip.placement != null) {
        clip.placement[name] = value;
    }
}

function getPlacement(clip) {
    clip.placement ??= readPlacement(clip.matrix);

    return clip.placement;
}

function readPlacement([a, b, c, d, x, y]) {
    const flip = a * d - b * c < 0 ? -1 : 1;

    return { x: x, y: y, scaleX: Math.hypot(a, b), scaleY: Math.hypot(c, d) * flip, angle: Math.atan2(b, a) * 180 / Math.PI };
}

function place(clip, name, value) {
    if(!Number.isFinite(value)) {
        return;
    }

    const placement = getPlacement(clip);
    placement[name] = value;

    const { x, y, scaleX, scaleY } = placement;
    const angle = placement.angle * Math.PI / 180;
    clip.matrix = [Math.cos(angle) * scaleX, Math.sin(angle) * scaleX, -Math.sin(angle) * scaleY, Math.cos(angle) * scaleY, x, y];
    clip.moved = true;
}

function wrapAngle(value) {
    const angle = value % 360;
    if(angle > 180) {
        return angle - 360;
    }

    return angle < -180 ? angle + 360 : angle;
}

function setFieldVar(clip, value) {
    const path = clip.field.var.split(".");
    const name = path.pop();
    const owner = path.length === 0 ? clip.parent : resolvePath(clip.parent, path.join("."));
    if(owner?.vars != null) {
        owner.vars[name] = value;
    }
}
