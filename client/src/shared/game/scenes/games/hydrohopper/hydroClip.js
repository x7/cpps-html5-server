import Phaser from "phaser";
import { ATLAS_KEY, hydroData } from "./hydroData.js";
import { runFrameScript } from "./hydroScripts.js";

const TIMELINE_BASE = -16384;
const NO_COLOR = [1, 1, 1, 1, 0, 0, 0, 0];

function newContainer(scene) {
    return new Phaser.GameObjects.Container(scene, 0, 0);
}

function decompose(matrix) {
    const [a, b, c, d] = matrix;
    const even = (a + d) / 2;
    const odd = (a - d) / 2;
    const skew = (b + c) / 2;
    const turn = (b - c) / 2;
    const first = Math.hypot(even, turn);
    const second = Math.hypot(odd, skew);
    const angleOne = Math.atan2(skew, odd);
    const angleTwo = Math.atan2(turn, even);

    return {
        scaleX: first + second,
        scaleY: first - second,
        outer: (angleTwo + angleOne) / 2,
        inner: (angleTwo - angleOne) / 2
    };
}

function composeColor(outer, inner) {
    if(inner == null) {
        return outer;
    }

    const ret = [];
    for(let i = 0; i < 3; i++) {
        ret.push(outer[i] * inner[i]);
    }

    ret.push(1);
    for(let i = 0; i < 3; i++) {
        ret.push(outer[i] * inner[i + 4] + outer[i + 4]);
    }

    ret.push(0);

    return ret;
}

function channelsToColor(red, green, blue) {
    const clamp = (value) => Math.max(0, Math.min(255, Math.round(value)));

    return (clamp(red) << 16) | (clamp(green) << 8) | clamp(blue);
}

class DisplayNode {
    constructor(scene, parent) {
        this.scene = scene;
        this.parent = parent;
        this.holder = newContainer(scene);
        this.inner = newContainer(scene);
        this.holder.add(this.inner);
        this.name = null;
        this.depth = 0;
        this.sortDepth = 0;
        this.placeKey = null;
        this.dynamic = false;
        this.locked = false;
        this.ownColor = null;
        this.alphaValue = 1;
        this.colorAlpha = 1;
        this.removed = false;
        this.matrix = [1, 0, 0, 1, 0, 0];
    }

    setMatrix(matrix) {
        this.matrix = matrix.slice();
        const parts = decompose(matrix);
        this.holder.setPosition(matrix[4], matrix[5]);
        this.holder.setRotation(parts.outer);
        this.holder.setScale(parts.scaleX, parts.scaleY);
        this.inner.setRotation(parts.inner);
    }

    get x() {
        return this.matrix[4];
    }

    set x(value) {
        if(Number.isNaN(Number(value))) {
            return;
        }

        this.locked = true;
        this.matrix[4] = Number(value);
        this.holder.x = this.matrix[4];
    }

    get y() {
        return this.matrix[5];
    }

    set y(value) {
        if(Number.isNaN(Number(value))) {
            return;
        }

        this.locked = true;
        this.matrix[5] = Number(value);
        this.holder.y = this.matrix[5];
    }

    get visible() {
        return this.holder.visible;
    }

    set visible(value) {
        this.holder.setVisible(Boolean(value));
    }

    setColor(color) {
        const values = color ?? NO_COLOR;
        this.colorAlpha = values[3];
        this.holder.setAlpha(this.alphaValue * this.colorAlpha);
        const rgb = values[0] === 1 && values[1] === 1 && values[2] === 1 && values[4] === 0 && values[5] === 0 && values[6] === 0 ? null : values;
        if(JSON.stringify(rgb) === JSON.stringify(this.ownColor)) {
            return;
        }

        this.ownColor = rgb;
        this.refreshColor();
    }

    effectiveColor() {
        const parentColor = this.parent == null ? NO_COLOR : this.parent.effectiveColor();

        return composeColor(parentColor, this.ownColor);
    }

    refreshColor() {
    }

    destroy() {
        markRemoved(this);
        this.holder.destroy();
    }
}

function markRemoved(node) {
    node.removed = true;
    const kids = node.allNodes != null ? node.allNodes() : node.children ?? [];
    for(const child of kids) {
        markRemoved(child);
    }
}

class Leaf extends DisplayNode {
    constructor(scene, parent, key) {
        super(scene, parent);
        this.key = key;
        this.images = [];
        this.overlays = [];
        const tiles = hydroData.pieces[key] ?? [];
        for(const tile of tiles) {
            const image = this.scene.make.image({ x: tile[1], y: tile[2], key: ATLAS_KEY, frame: tile[0], add: false });
            image.setOrigin(0, 0);
            image.setScale(1 / tile[5]);
            this.inner.add(image);
            this.images.push(image);
        }

        this.refreshColor();
    }

    refreshColor() {
        const color = this.effectiveColor();
        const hasMultiply = color[0] !== 1 || color[1] !== 1 || color[2] !== 1;
        const hasAdd = color[4] !== 0 || color[5] !== 0 || color[6] !== 0;
        for(const image of this.images) {
            applyBaseTint(image, color, hasMultiply);
        }

        this.setOverlays(hasAdd && (color[0] + color[1] + color[2]) > 0 ? color : null);
    }

    setOverlays(color) {
        for(const overlay of this.overlays) {
            overlay.destroy();
        }

        this.overlays = [];
        if(color == null) {
            return;
        }

        for(const image of this.images) {
            const overlay = this.scene.make.image({ x: image.x, y: image.y, key: ATLAS_KEY, frame: image.frame.name, add: false });
            overlay.setOrigin(0, 0);
            overlay.setScale(image.scaleX);
            overlay.setTint(channelsToColor(color[4], color[5], color[6]));
            overlay.setTintMode(Phaser.TintModes.FILL);
            overlay.setBlendMode(Phaser.BlendModes.ADD);
            this.inner.add(overlay);
            this.overlays.push(overlay);
        }
    }
}

function applyBaseTint(image, color, hasMultiply) {
    if(color[0] + color[1] + color[2] === 0) {
        image.setTint(channelsToColor(color[4], color[5], color[6]));
        image.setTintMode(Phaser.TintModes.FILL);

        return;
    }

    if(hasMultiply) {
        image.setTint(channelsToColor(color[0] * 255, color[1] * 255, color[2] * 255));
        image.setTintMode(Phaser.TintModes.MULTIPLY);

        return;
    }

    image.clearTint();
    image.setTintMode(Phaser.TintModes.MULTIPLY);
}

class TextNode extends DisplayNode {
    constructor(scene, parent, ref) {
        super(scene, parent);
        this.def = hydroData.texts.dynamic[ref];
        this.label = createLabel(scene, this.def);
        this.inner.add(this.label);
        this.value = "";
        this.text = this.def.text.replace(/\r/g, "\n");
    }

    get text() {
        return this.value;
    }

    set text(value) {
        this.value = String(value);
        this.label.setText(this.value);
    }

    get length() {
        return this.value.length;
    }
}

function createLabel(scene, def) {
    const width = def.bounds[2] - def.bounds[0] - 4 - def.leftMargin - def.rightMargin;
    const style = {
        fontFamily: def.font,
        fontSize: `${def.size}px`,
        color: def.color ?? "#000000",
        align: def.align,
        lineSpacing: def.leading,
        resolution: 2
    };

    if(def.wordWrap) {
        style.wordWrap = { callback: (text) => flashWrap(text, def, width) };
    }

    const origins = { left: 0, center: 0.5, right: 1, justify: 0 };
    const offsets = { left: 0, center: width / 2, right: width, justify: 0 };
    const left = def.bounds[0] + 2 + def.leftMargin;
    const label = scene.make.text({ x: left + offsets[def.align], y: def.bounds[1] + 2, text: "", style: style, add: false });
    label.setOrigin(origins[def.align], 0);

    return label;
}

let measureCtx = null;

// flash doesn't count the trailing space when it breaks a line, phaser does
function flashWrap(text, def, width) {
    if(measureCtx == null) {
        measureCtx = document.createElement("canvas").getContext("2d");
    }

    measureCtx.font = `${def.size}px ${def.font}`;
    const ret = [];
    for(const para of text.split("\n")) {
        ret.push(...wrapParagraph(para, width));
    }

    return ret;
}

function wrapParagraph(para, width) {
    const lines = [];
    let line = "";
    for(const word of para.split(" ")) {
        const next = line === "" ? word : `${line} ${word}`;
        if(line !== "" && measureCtx.measureText(next).width > width) {
            lines.push(line);
            line = word;
            continue;
        }

        line = next;
    }

    lines.push(line);

    return lines;
}

class ButtonNode extends DisplayNode {
    constructor(scene, parent, key) {
        super(scene, parent);
        this.key = key;
        this.def = hydroData.buttons[key];
        this.states = {};
        this.state = "up";
        for(const state of ["up", "over", "down", "hit"]) {
            const container = newContainer(scene);
            const nodes = [];
            for(const entry of this.def[state]) {
                const node = createNode(scene, this, entry);
                container.add(node.holder);
                nodes.push(node);
            }

            container.setVisible(state === "up");
            this.inner.add(container);
            this.states[state] = { container, nodes };
        }

        this.states.hit.container.setAlpha(0);
        this.states.hit.container.setVisible(true);
        this.named = {};
        this.vars = {};
    }

    setState(state) {
        if(state === this.state) {
            return;
        }

        this.state = state;
        for(const name of ["up", "over", "down"]) {
            this.states[name].container.setVisible(name === state);
        }
    }

    refreshColor() {
        for(const name in this.states) {
            refreshNodes(this.states[name].nodes);
        }
    }

    allNodes() {
        const ret = [];
        for(const name in this.states) {
            ret.push(...this.states[name].nodes);
        }

        return ret;
    }
}

function refreshNodes(nodes) {
    for(const node of nodes) {
        node.refreshColor();
    }
}

function createNode(scene, parent, entry) {
    const ref = entry[1];
    const extra = entry[4] ?? {};
    const node = buildNode(scene, parent, ref);
    node.depth = entry[0];
    node.sortDepth = TIMELINE_BASE + entry[0];
    node.placeKey = entry[2];
    node.name = extra.n ?? null;
    node.setMatrix(entry[3]);
    node.setColor(extra.c ?? null);

    return node;
}

function buildNode(scene, parent, ref) {
    if(typeof ref === "number") {
        return new Clip(scene, parent, String(ref));
    }

    if(ref[0] === "b") {
        return new ButtonNode(scene, parent, ref.slice(1));
    }

    if(ref[0] === "e" && hydroData.texts.dynamic[ref] != null) {
        return new TextNode(scene, parent, ref);
    }

    return new Leaf(scene, parent, ref);
}

export class Clip extends DisplayNode {
    constructor(scene, parent, key) {
        super(scene, parent);
        this.key = key;
        this.def = hydroData.clips[key];
        this.currentFrame = 0;
        this.playing = true;
        this.children = [];
        this.named = {};
        this.vars = {};
        this.onEnterFrame = null;
        this.drawing = null;
        this.orderDirty = true;
        this.bornTick = scene.gameState.tickCount;
        this.showFrame(1);
    }

    resolveFrame(target) {
        if(typeof target === "number") {
            return Math.max(1, Math.min(this.def.frames, Math.floor(target)));
        }

        return this.def.labels[target] ?? null;
    }

    gotoAndStop(target) {
        this.playing = false;
        this.jumpTo(target);
    }

    gotoAndPlay(target) {
        this.playing = true;
        this.jumpTo(target);
    }

    jumpTo(target) {
        const frame = this.resolveFrame(target);
        if(frame == null || this.removed) {
            return;
        }

        this.showFrame(frame);
    }

    play() {
        this.playing = true;
    }

    stop() {
        this.playing = false;
    }

    advance() {
        if(!this.playing || this.def.frames <= 1) {
            return;
        }

        const next = this.currentFrame >= this.def.frames ? 1 : this.currentFrame + 1;
        this.showFrame(next);
    }

    showFrame(frame) {
        if(frame === this.currentFrame) {
            return;
        }

        this.currentFrame = frame;
        this.scene.gameState.actionQueue.push([this, frame]);
        this.applyState(this.def.frameStates[frame - 1]);
    }

    applyState(indices) {
        const wanted = new Map();
        for(const idx of indices) {
            const entry = this.def.entries[idx];
            wanted.set(entry[0], entry);
        }

        for(const child of this.children.slice()) {
            this.dropIfStale(child, wanted.get(child.depth));
        }

        for(const entry of wanted.values()) {
            this.placeEntry(entry);
        }

        this.rebuildOrder();
    }

    dropIfStale(child, entry) {
        if(child.dynamic) {
            return;
        }

        if(entry != null && entry[2] === child.placeKey && entry[1] === child.ref) {
            return;
        }

        this.removeChild(child);
    }

    placeEntry(entry) {
        const existing = this.timelineChild(entry[0]);
        if(existing == null) {
            const node = createNode(this.scene, this, entry);
            node.ref = entry[1];
            this.addChild(node);

            return;
        }

        if(!existing.locked) {
            existing.setMatrix(entry[3]);
        }

        existing.setColor(entry[4]?.c ?? null);
    }

    timelineChild(depth) {
        for(const child of this.children) {
            if(!child.dynamic && child.depth === depth) {
                return child;
            }
        }

        return null;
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
        this.orderDirty = true;
    }

    removeChild(node) {
        const idx = this.children.indexOf(node);
        if(idx >= 0) {
            this.children.splice(idx, 1);
        }

        if(node.name != null && this.named[node.name] === node) {
            delete this.named[node.name];
        }

        node.destroy();
        this.orderDirty = true;
    }

    rebuildOrder() {
        if(!this.orderDirty) {
            return;
        }

        this.orderDirty = false;
        this.inner.removeAll(false);
        if(this.drawing != null) {
            this.inner.add(this.drawing);
        }

        for(const child of this.children) {
            this.inner.add(child.holder);
        }
    }

    refreshColor() {
        refreshNodes(this.children);
    }
}

export function createRoot(scene, layer) {
    const root = new Clip(scene, null, "root");
    root.vars = scene.gameState;
    root.holder.setScale(2);
    layer.add(root.holder);

    return root;
}

function childAtDepth(clip, sortDepth) {
    for(const child of clip.children) {
        if(child.sortDepth === sortDepth) {
            return child;
        }
    }

    return null;
}

export function duplicateMovieClip(node, name, depth) {
    const parent = node.parent;
    const existing = childAtDepth(parent, depth);
    if(existing != null) {
        parent.removeChild(existing);
    }

    const copy = new Clip(node.scene, parent, node.key);
    copy.setMatrix(node.matrix);
    copy.setColor(node.ownColor);
    copy.name = name;
    copy.depth = depth;
    copy.sortDepth = depth;
    copy.dynamic = true;
    copy.ref = node.ref;
    parent.addChild(copy);
    parent.rebuildOrder();

    return copy;
}

export function removeMovieClip(node) {
    if(node == null || node.removed || !node.dynamic) {
        return;
    }

    node.parent.removeChild(node);
    node.parent.rebuildOrder();
}

// swapDepths(number)
export function setDepth(node, depth) {
    if(node == null || node.removed) {
        return;
    }

    const parent = node.parent;
    const target = Math.floor(depth);
    const other = childAtDepth(parent, target);
    if(other === node) {
        return;
    }

    if(other != null) {
        other.depth = node.depth;
        other.sortDepth = node.sortDepth;
        other.dynamic = node.dynamic;
    }

    node.depth = target;
    node.sortDepth = target;
    node.dynamic = true;
    parent.sortChildren();
    parent.rebuildOrder();
}

export function attachPiece(clip, key) {
    const leaf = new Leaf(clip.scene, clip, key);
    leaf.dynamic = true;
    clip.addChild(leaf);
    clip.rebuildOrder();

    return leaf;
}

export function drawLine(clip, x, y, thickness) {
    if(clip.drawing == null) {
        clip.drawing = clip.scene.make.graphics({ add: false });
        clip.orderDirty = true;
        clip.rebuildOrder();
    }

    clip.drawing.clear();
    clip.drawing.lineStyle(thickness, 0x000000, 1);
    clip.drawing.beginPath();
    clip.drawing.moveTo(0, 0);
    clip.drawing.lineTo(x, y);
    clip.drawing.strokePath();
}

export function localToGlobal(node, x, y) {
    const point = node.inner.getWorldTransformMatrix().transformPoint(x, y);

    return { x: point.x / 2, y: point.y / 2 };
}

export function globalToLocal(node, x, y) {
    const point = node.inner.getWorldTransformMatrix().applyInverse(x * 2, y * 2);

    return { x: point.x, y: point.y };
}

export function tickClips(scene, root) {
    scene.gameState.tickCount++;
    advanceTree(root, scene.gameState.tickCount);
    runActions(scene);
    runEnterFrames(root);
    runActions(scene);
}

function advanceTree(clip, tick) {
    if(clip.bornTick === tick) {
        return;
    }

    clip.advance();
    for(const child of clip.children.slice()) {
        if(child instanceof Clip && !child.removed) {
            advanceTree(child, tick);
        }
    }
}

function runEnterFrames(clip) {
    if(clip.onEnterFrame != null) {
        clip.onEnterFrame(clip);
    }

    for(const child of clip.children.slice()) {
        if(child instanceof Clip && !child.removed) {
            runEnterFrames(child);
        }
    }
}

export function runActions(scene) {
    const queue = scene.gameState.actionQueue;
    let guard = 0;
    while(queue.length > 0 && guard < 5000) {
        const [clip, frame] = queue.shift();
        guard++;
        if(!clip.removed) {
            runFrameScript(scene, clip, frame);
        }
    }
}

function collectLeaves(node, out) {
    if(node.removed) {
        return out;
    }

    if(node instanceof Leaf || node instanceof TextNode) {
        out.push(node);
        return out;
    }

    const children = node instanceof ButtonNode ? node.allNodes() : node.children;
    for(const child of children) {
        collectLeaves(child, out);
    }

    return out;
}

function leafHitsPoint(scene, leaf, point) {
    const matrix = leaf.inner.getWorldTransformMatrix();
    const local = matrix.applyInverse(point.x, point.y);
    for(const image of leaf.images ?? []) {
        const scale = image.scaleX;
        const tileX = (local.x - image.x) / scale;
        const tileY = (local.y - image.y) / scale;
        if(tileX < 0 || tileY < 0 || tileX >= image.frame.width || tileY >= image.frame.height) {
            continue;
        }

        if(scene.textures.getPixelAlpha(Math.floor(tileX), Math.floor(tileY), ATLAS_KEY, image.frame.name) > 0) {
            return true;
        }
    }

    return false;
}

function isShown(node) {
    let current = node;
    while(current != null) {
        if(!current.holder.visible || current.removed) {
            return false;
        }

        current = current.parent;
    }

    return true;
}

function buttonsUnder(node, point, out) {
    if(node instanceof ButtonNode) {
        pushIfHit(node, point, out);
        return out;
    }

    if(!(node instanceof Clip)) {
        return out;
    }

    for(const child of node.children) {
        buttonsUnder(child, point, out);
    }

    return out;
}

function pushIfHit(button, point, out) {
    if(!isShown(button)) {
        return;
    }

    for(const leaf of collectLeaves({ removed: false, children: button.states.hit.nodes }, [])) {
        if(leafHitsPoint(button.scene, leaf, point)) {
            out.push(button);
            return;
        }
    }
}

export function buttonAt(root, x, y) {
    const found = buttonsUnder(root, { x: x, y: y }, []);

    return found.length > 0 ? found[found.length - 1] : null;
}

export function findButton(root, key) {
    for(const child of root.children) {
        if(child instanceof ButtonNode && child.key === key && isShown(child)) {
            return child;
        }
    }

    return null;
}
