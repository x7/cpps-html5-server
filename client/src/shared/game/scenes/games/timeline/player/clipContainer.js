import { ArtNode } from "./artNode.js";
import { boundsOfPoints, getCorners, mergeBounds } from "./timelineMath.js";
import { newContainer, TimelineNode } from "./timelineNode.js";

export function getBoundsInParent(node) {
    const bounds = node.getLocalBounds();
    if(bounds == null) {
        return null;
    }

    const [a, b, c, d, left, top] = node.getMatrix();

    return boundsOfPoints(getCorners(bounds).map(([x, y]) => ({ x: a * x + c * y + left, y: b * x + d * y + top })));
}

export class ClipContainer extends TimelineNode {
    constructor(scene, parent, key, data) {
        super(scene, parent, data);
        this.key = key;
        this.grid = this.data.grids?.[key];
        this.children = [];
        this.named = {};
        this.drawing = null;
        this.orderChanged = true;
    }

    get childNodes() {
        return this.children;
    }

    addChild(node) {
        this.children.push(node);
        this.sortChildren();
        if(node.name != null) {
            this.named[node.name] = node;
        }
    }

    sortChildren() {
        this.children.sort((left, right) => left.sortDepth - right.sortDepth);
        this.orderChanged = true;
    }

    removeChild(node) {
        this.children = this.children.filter((child) => child !== node);
        if(node.name != null && this.named[node.name] === node) {
            delete this.named[node.name];
        }

        node.destroy();
        this.orderChanged = true;
    }

    rebuildOrder() {
        if(!this.orderChanged) {
            return;
        }

        this.orderChanged = false;
        this.inner.removeAll(false);
        if(this.drawing != null) {
            this.inner.add(this.drawing);
        }

        let mask = null;
        for(const child of this.children) {
            if(child.clipDepth != null) {
                mask = child;
                this.startMaskGroup(mask);
                continue;
            }

            const masked = mask != null && !child.dynamic && child.depth <= mask.clipDepth;
            const container = masked ? mask.maskGroup : this.inner;
            container.add(child.holder);
        }
    }

    startMaskGroup(mask) {
        if(mask.maskGroup == null) {
            mask.maskGroup = newContainer(this.scene);
            mask.maskGroup.enableFilters();
            mask.maskGroup.setFiltersFocusContext(true);
            mask.maskGroup.filters.internal.addMask(mask.holder);
        }

        mask.maskGroup.removeAll(false);
        this.inner.add(mask.maskGroup);
        mask.holder.parentContainer = this.inner;
    }

    applyTransform() {
        if(this.grid == null) {
            super.applyTransform();
            return;
        }

        this.applyGrid();
    }

    applyGrid() {
        if(this.grid == null) {
            return;
        }

        const { x, y, scaleX, scaleY } = this.transform;
        this.holder.setPosition(x, y);
        this.holder.setRotation(0);
        this.holder.setScale(Math.sign(scaleX) || 1, Math.sign(scaleY) || 1);
        for(const child of this.children.filter((node) => node instanceof ArtNode)) {
            child.setGridScale(Math.abs(scaleX), Math.abs(scaleY), this.grid);
        }
    }

    getLocalBounds() {
        return this.children.map(getBoundsInParent).reduce(mergeBounds, null);
    }

    find(path) {
        let target = this;
        for(const name of path.split(".")) {
            target = name === "_parent" ? target?.parent : target?.named?.[name];
        }

        return target ?? null;
    }

    getLayer(depth) {
        return this.children.find((child) => child.sortDepth === depth);
    }

    get nextLayer() {
        return Math.max(-1, ...this.children.filter((child) => child.dynamic).map((child) => child.depth)) + 1;
    }

    addClip(key, name, depth) {
        const clip = new this.constructor(this.scene, this, key);
        const replaced = this.getLayer(depth);
        if(replaced != null) {
            this.removeChild(replaced);
        }

        clip.name = name;
        clip.depth = depth;
        clip.sortDepth = depth;
        clip.dynamic = true;
        this.addChild(clip);
        this.rebuildOrder();

        return clip;
    }

    attach(symbol, name, depth) {
        return this.addClip(String(this.data.symbols[symbol]), name, depth);
    }

    createEmpty(name, depth) {
        return this.addClip("empty", name, depth);
    }

    duplicate(name, depth) {
        const copy = this.parent.addClip(this.key, name, depth);
        copy.setMatrix(this.getMatrix());
        copy.setColor(this.ownColor);

        return copy;
    }

    attachPiece(key) {
        const piece = new ArtNode(this.scene, this, key);
        piece.dynamic = true;
        this.addChild(piece);
        this.rebuildOrder();
    }

    drawLine(x, y, thickness) {
        if(this.drawing == null) {
            this.drawing = this.scene.make.graphics({ add: false });
            this.orderChanged = true;
            this.rebuildOrder();
        }

        this.drawing.clear();
        this.drawing.lineStyle(thickness, 0x000000, 1);
        this.drawing.lineBetween(0, 0, x, y);
    }

    remove() {
        if(this.removed || !this.dynamic) {
            return;
        }

        this.parent.removeChild(this);
        this.parent.rebuildOrder();
    }

    setDepth(depth) {
        const layer = Math.floor(depth);
        const other = this.parent.getLayer(layer);
        if(other === this) {
            return;
        }

        if(other != null) {
            this.swapWith(other);
            this.dynamic = true;

            return;
        }

        this.depth = layer;
        this.sortDepth = layer;
        this.dynamic = true;
        this.parent.sortChildren();
        this.parent.rebuildOrder();
    }

    swapWith(other) {
        const { depth, sortDepth, dynamic } = this;
        this.depth = other.depth;
        this.sortDepth = other.sortDepth;
        this.dynamic = other.dynamic;
        other.depth = depth;
        other.sortDepth = sortDepth;
        other.dynamic = dynamic;
        this.parent.sortChildren();
        this.parent.rebuildOrder();
    }

    toScreen(x, y) {
        const point = this.inner.getWorldTransformMatrix().transformPoint(x, y);

        return { x: point.x / 2, y: point.y / 2 };
    }

    fromScreen(x, y) {
        return this.inner.getWorldTransformMatrix().applyInverse(x * 2, y * 2);
    }
}
