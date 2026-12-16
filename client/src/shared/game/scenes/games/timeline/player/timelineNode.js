import Phaser from "phaser";
import { composeColor, isPlainColor, normalizeAngle, solidColor, splitMatrix } from "./timelineMath.js";

const RADIANS = Math.PI / 180;
const NO_COLOR = [1, 1, 1, 1, 0, 0, 0, 0];

export function newContainer(scene) {
    return new Phaser.GameObjects.Container(scene, 0, 0);
}

export class TimelineNode {
    constructor(scene, parent, data = parent?.data ?? scene.timeline.data) {
        this.scene = scene;
        this.parent = parent;
        this.data = data;
        this.holder = newContainer(scene);
        this.inner = newContainer(scene);
        this.holder.add(this.inner);
        this.name = null;
        this.depth = 0;
        this.sortDepth = 0;
        this.placeKey = null;
        this.dynamic = false;
        this.locked = false;
        this.colorLocked = false;
        this.clipDepth = null;
        this.maskGroup = null;
        this.ownColor = null;
        this.blur = null;
        this.glow = null;
        this.opacity = 1;
        this.colorAlpha = 1;
        this.removed = false;
        this.transform = { x: 0, y: 0, scaleX: 1, scaleY: 1, rotationX: 0, rotationY: 0 };
    }

    get childNodes() {
        return [];
    }

    setMatrix([a, b, c, d, x, y]) {
        const flipped = a * d - b * c < 0;
        this.transform = {
            x: x,
            y: y,
            scaleX: Math.hypot(a, b),
            scaleY: flipped ? -Math.hypot(c, d) : Math.hypot(c, d),
            rotationX: Math.atan2(b, a),
            rotationY: flipped ? Math.atan2(c, -d) : Math.atan2(-c, d)
        };
        this.applyTransform();
    }

    getMatrix() {
        const { x, y, scaleX, scaleY, rotationX, rotationY } = this.transform;

        return [scaleX * Math.cos(rotationX), scaleX * Math.sin(rotationX), -scaleY * Math.sin(rotationY), scaleY * Math.cos(rotationY), x, y];
    }

    applyTransform() {
        const { scaleX, scaleY, outerRotation, innerRotation } = splitMatrix(this.getMatrix());
        this.holder.setPosition(this.transform.x, this.transform.y);
        this.holder.setRotation(outerRotation);
        this.holder.setScale(scaleX, scaleY);
        this.inner.setRotation(innerRotation);
    }

    setTransform(name, value) {
        const number = Number(value);
        if(Number.isNaN(number)) {
            return;
        }

        this.locked = true;
        this.transform[name] = number;
        this.applyTransform();
    }

    get x() {
        return this.transform.x;
    }

    set x(value) {
        this.setTransform("x", value);
    }

    get y() {
        return this.transform.y;
    }

    set y(value) {
        this.setTransform("y", value);
    }

    get scaleX() {
        return this.transform.scaleX;
    }

    set scaleX(value) {
        this.setTransform("scaleX", value);
    }

    get scaleY() {
        return this.transform.scaleY;
    }

    set scaleY(value) {
        this.setTransform("scaleY", value);
    }

    get angle() {
        return normalizeAngle(this.transform.rotationX / RADIANS);
    }

    set angle(value) {
        const turn = normalizeAngle(Number(value)) * RADIANS - this.transform.rotationX;
        if(Number.isNaN(turn)) {
            return;
        }

        this.transform.rotationY += turn;
        this.setTransform("rotationX", this.transform.rotationX + turn);
    }

    get visible() {
        return this.holder.visible;
    }

    set visible(value) {
        this.holder.setVisible(Boolean(value));
    }

    get height() {
        const bounds = this.getLocalBounds();

        return bounds == null ? 0 : (bounds.bottom - bounds.top) * Math.abs(this.scaleY);
    }

    set height(value) {
        const bounds = this.getLocalBounds();
        if(bounds != null && bounds.bottom > bounds.top) {
            this.scaleY = Number(value) / (bounds.bottom - bounds.top);
        }
    }

    getLocalBounds() {
        return null;
    }

    setColor(color) {
        const channels = color ?? NO_COLOR;
        this.colorAlpha = channels[3];
        this.holder.setAlpha(this.opacity * this.colorAlpha);
        const ownColor = isPlainColor(channels) ? null : channels;
        if(String(ownColor) === String(this.ownColor)) {
            return;
        }

        this.ownColor = ownColor;
        this.refreshColor();
    }

    setTint(color) {
        this.colorLocked = true;
        this.setColor(solidColor(color, this.colorAlpha));
    }

    getColor() {
        return composeColor(this.parent?.getColor(), this.ownColor);
    }

    refreshColor() {
        for(const child of this.childNodes) {
            child.refreshColor();
        }
    }

    setBlur(blur) {
        if(String(blur) === String(this.blur)) {
            return;
        }

        this.blur = blur;
        this.refreshFilters();
    }

    setGlow(glow) {
        this.glow = glow;
        this.refreshFilters();
    }

    refreshFilters() {
        const { blur, glow } = this;
        this.holder.filters?.internal.clear();
        if(blur == null && glow == null) {
            return;
        }

        this.holder.enableFilters();
        if(blur != null) {
            this.holder.filters.internal.addBlur(1, blur[0] / 4, blur[1] / 4, 1, 0xffffff, blur[2] * 2);
        }

        if(glow != null) {
            this.holder.filters.internal.addGlow(glow.color, Math.min(8, glow.strength * 2), 0, 1, false, 10, glow.blur);
        }
    }

    isShown() {
        return this.holder.visible && !this.removed && (this.parent == null || this.parent.isShown());
    }

    markRemoved() {
        this.removed = true;
        for(const child of this.childNodes) {
            child.markRemoved();
        }
    }

    destroy() {
        this.maskGroup?.removeAll(false);
        this.maskGroup?.destroy();
        this.markRemoved();
        this.holder.destroy();
    }
}
