import Phaser from "phaser";
import { ATLAS_KEY, danceData } from "./danceData.js";
import { runFrameScript, MOUSE_CLIPS } from "./danceScripts.js";

const RADIANS = Math.PI / 180;
const TIMELINE_BASE = -16384;
const NO_COLOR = [1, 1, 1, 1, 0, 0, 0, 0];
const EMPTY_CLIP = { frames: 1, labels: {}, entries: [], frameStates: [[]] };
const ATLAS = ATLAS_KEY;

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
        this.colorLocked = false;
        this.clipDepth = null;
        this.maskGroup = null;
        this.ownColor = null;
        this.alphaValue = 1;
        this.colorAlpha = 1;
        this.blur = null;
        this.removed = false;
        this.transform = { x: 0, y: 0, scaleX: 1, scaleY: 1, rotationX: 0, rotationY: 0 };
    }

    setMatrix(matrix) {
        const [a, b, c, d, tx, ty] = matrix;
        const transform = this.transform;
        transform.x = tx;
        transform.y = ty;
        transform.scaleX = Math.hypot(a, b);
        transform.scaleY = Math.hypot(c, d);
        transform.rotationX = Math.atan2(b, a);
        transform.rotationY = Math.atan2(-c, d);
        if(a * d - b * c < 0) {
            transform.scaleY = -transform.scaleY;
            transform.rotationY = Math.atan2(c, -d);
        }

        this.applyTransform();
    }

    getMatrix() {
        const transform = this.transform;

        return [
            transform.scaleX * Math.cos(transform.rotationX),
            transform.scaleX * Math.sin(transform.rotationX),
            -transform.scaleY * Math.sin(transform.rotationY),
            transform.scaleY * Math.cos(transform.rotationY),
            transform.x,
            transform.y
        ];
    }

    applyTransform() {
        const parts = decompose(this.getMatrix());
        this.holder.setPosition(this.transform.x, this.transform.y);
        this.holder.setRotation(parts.outer);
        this.holder.setScale(parts.scaleX, parts.scaleY);
        this.inner.setRotation(parts.inner);
    }

    get x() {
        return this.transform.x;
    }

    set x(value) {
        if(Number.isNaN(Number(value))) {
            return;
        }

        this.locked = true;
        this.transform.x = Number(value);
        this.holder.x = this.transform.x;
    }

    get y() {
        return this.transform.y;
    }

    set y(value) {
        if(Number.isNaN(Number(value))) {
            return;
        }

        this.locked = true;
        this.transform.y = Number(value);
        this.holder.y = this.transform.y;
    }

    get xscale() {
        return this.transform.scaleX * 100;
    }

    set xscale(value) {
        this.locked = true;
        this.transform.scaleX = Number(value) / 100;
        this.applyTransform();
    }

    get yscale() {
        return this.transform.scaleY * 100;
    }

    set yscale(value) {
        this.locked = true;
        this.transform.scaleY = Number(value) / 100;
        this.applyTransform();
    }

    // _height, measured in the parent's space like flash does
    get height() {
        const bounds = this.localBounds();
        if(bounds == null) {
            return 0;
        }

        return (bounds[3] - bounds[1]) * Math.abs(this.transform.scaleY);
    }

    set height(value) {
        const bounds = this.localBounds();
        if(bounds == null || bounds[3] - bounds[1] <= 0) {
            return;
        }

        this.yscale = Number(value) / (bounds[3] - bounds[1]) * 100;
    }

    get width() {
        const bounds = this.localBounds();
        if(bounds == null) {
            return 0;
        }

        return (bounds[2] - bounds[0]) * Math.abs(this.transform.scaleX);
    }

    localBounds() {
        return null;
    }

    get visible() {
        return this.holder.visible;
    }

    set visible(value) {
        this.holder.setVisible(Boolean(value));
    }

    get alpha() {
        return this.alphaValue * 100;
    }

    set alpha(value) {
        if(Number.isNaN(Number(value))) {
            return;
        }

        this.alphaValue = Number(value) / 100;
        this.holder.setAlpha(this.alphaValue * this.colorAlpha);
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

    // Color.setRGB / ColorTransform.rgb
    setRGB(color) {
        this.colorLocked = true;
        this.setColor([0, 0, 0, this.colorAlpha, (color >> 16) & 0xff, (color >> 8) & 0xff, color & 0xff, 0]);
    }

    setBlur(blur) {
        const key = blur == null ? null : blur.join(",");
        if(key === this.blur) {
            return;
        }

        this.blur = key;
        if(this.holder.filters != null) {
            this.holder.filters.internal.clear();
        }

        if(blur == null) {
            return;
        }

        this.holder.enableFilters();
        this.holder.filters.internal.addBlur(1, blur[0] / 4, blur[1] / 4, 1, 0xffffff, blur[2] * 2);
    }

    effectiveColor() {
        const parentColor = this.parent == null ? NO_COLOR : this.parent.effectiveColor();

        return composeColor(parentColor, this.ownColor);
    }

    refreshColor() {
    }

    destroy() {
        if(this.maskGroup != null) {
            this.maskGroup.removeAll(false);
            this.maskGroup.destroy();
        }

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

function boundsKey(key) {
    if(key.startsWith("m")) {
        return key.split("_")[0];
    }

    return key;
}

class Leaf extends DisplayNode {
    constructor(scene, parent, key) {
        super(scene, parent);
        this.key = null;
        this.images = [];
        this.overlays = [];
        this.gridScale = null;
        this.setKey(key);
    }

    setKey(key) {
        if(key === this.key) {
            return;
        }

        this.key = key;
        this.inner.removeAll(true);
        this.images = [];
        this.overlays = [];
        const tiles = danceData.pieces[key] ?? [];
        for(const tile of tiles) {
            const image = this.scene.make.image({ x: tile[1], y: tile[2], key: ATLAS, frame: tile[0], add: false });
            image.setOrigin(0, 0);
            image.setScale(1 / tile[5]);
            this.inner.add(image);
            this.images.push(image);
        }

        this.refreshColor();
    }

    localBounds() {
        return danceData.bounds[boundsKey(this.key)] ?? null;
    }

    // 9-slice: corners keep their size, the middle stretches
    setGridScale(scaleX, scaleY, grid) {
        const tile = (danceData.pieces[this.key] ?? [])[0];
        const bounds = this.localBounds();
        if(tile == null || bounds == null) {
            return;
        }

        this.inner.removeAll(true);
        this.overlays = [];
        const res = tile[5];
        const left = tile[1] - (bounds[0] - bounds[0] * scaleX);
        const top = tile[2] - (bounds[1] - bounds[1] * scaleY);
        const right = tile[1] + tile[3] + (bounds[2] * scaleX - bounds[2]);
        const bottom = tile[2] + tile[4] + (bounds[3] * scaleY - bounds[3]);
        const insets = [(grid[0] - tile[1]) * res, (tile[1] + tile[3] - grid[2]) * res, (grid[1] - tile[2]) * res, (tile[2] + tile[4] - grid[3]) * res];
        const slice = new Phaser.GameObjects.NineSlice(this.scene, left, top, ATLAS, tile[0], (right - left) * res, (bottom - top) * res, ...insets);
        slice.setOrigin(0, 0);
        slice.setScale(1 / res);
        this.inner.add(slice);
        this.images = [slice];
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
            const overlay = this.scene.make.image({ x: image.x, y: image.y, key: ATLAS, frame: image.frame.name, add: false });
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
        this.def = danceData.texts.dynamic[ref];
        this.label = createLabel(scene, this.def);
        this.inner.add(this.label);
        this.value = "";
        this.text = this.def.text;
    }

    get text() {
        return this.value;
    }

    set text(value) {
        this.value = String(value ?? "").replace(/\r\n?/g, "\n");
        this.label.setColor(this.def.color ?? "#000000");
        this.label.setText(this.value);
    }

    // only the colour is used by the game
    setTextFormat(format) {
        if(format.color == null) {
            return;
        }

        this.label.setColor("#" + format.color.toString(16).padStart(6, "0"));
    }

    get textHeight() {
        if(this.value === "") {
            return 0;
        }

        const lines = this.label.getWrappedText(this.value).length;

        return lines * lineHeight(this.def) + (lines - 1) * this.def.leading;
    }

    localBounds() {
        return this.def.bounds;
    }
}

// flash line height comes from the font's own ascent and descent
function lineHeight(def) {
    return (def.ascent + def.descent) * def.size;
}

function createLabel(scene, def) {
    const width = def.bounds[2] - def.bounds[0] - 4 - def.leftMargin - def.rightMargin;
    const style = {
        fontFamily: def.font,
        fontSize: `${def.size}px`,
        color: def.color ?? "#000000",
        align: def.align,
        lineSpacing: def.leading,
        resolution: 2,
        metrics: { ascent: def.ascent * def.size, descent: def.descent * def.size, fontSize: lineHeight(def) }
    };

    if(def.wordWrap) {
        style.wordWrap = { callback: (text) => flashWrap(text, def, width) };
    }

    const origins = { left: 0, center: 0.5, right: 1, justify: 0 };
    const offsets = { left: 0, center: width / 2, right: width, justify: 0 };
    const left = def.bounds[0] + 2 + def.leftMargin;
    const label = scene.make.text({ x: left + offsets[def.align], y: def.bounds[1] + 2, text: "", style: style, add: false });
    label.setOrigin(origins[def.align], 0);
    if(def.glow != null) {
        label.setStroke(def.glow.color, Math.min(6, def.glow.blur));
        label.setShadow(0, 0, def.glow.color, def.glow.blur, true, true);
    }

    return label;
}

const MEASURE_SIZE = 2048;
let measureCtx = null;
let measureScale = 1;

// flash doesn't count the trailing space when it breaks a line, phaser does
function flashWrap(text, def, width) {
    if(measureCtx == null) {
        measureCtx = document.createElement("canvas").getContext("2d");
    }

    // chrome rounds glyph widths to whole pixels unless the font is huge
    measureCtx.font = `${MEASURE_SIZE}px ${def.font}`;
    measureScale = def.size * 20 / MEASURE_SIZE;
    const ret = [];
    for(const para of text.split("\n")) {
        ret.push(...wrapParagraph(para, width));
    }

    return ret;
}

// flash adds glyph advances in whole twips, rounded down
function twipsWidth(str) {
    let len = 0;
    for(const ch of str) {
        len += Math.floor(measureCtx.measureText(ch).width * measureScale);
    }

    return len / 20;
}

// leading spaces stay, the multiplayer menu item uses them to make room for the badge
function wrapParagraph(para, width) {
    const lines = [];
    const lead = para.match(/^ */)[0];
    let line = lead;
    for(const word of para.slice(lead.length).split(" ")) {
        const next = line.trim() === "" ? line + word : `${line} ${word}`;
        if(line.trim() !== "" && twipsWidth(next) > width) {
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
        this.def = danceData.buttons[key];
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
        this.useHandCursor = true;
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

    hitNodes() {
        return this.states.hit.nodes;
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
    const node = buildNode(scene, parent, ref, extra);
    node.depth = entry[0];
    node.sortDepth = TIMELINE_BASE + entry[0];
    node.placeKey = entry[2];
    node.name = extra.n ?? null;
    node.clipDepth = extra.k ?? null;
    node.setMatrix(entry[3]);
    node.setColor(extra.c ?? null);
    node.setBlur(extra.f ?? null);

    return node;
}

function buildNode(scene, parent, ref, extra) {
    if(typeof ref === "number") {
        return new Clip(scene, parent, String(ref));
    }

    const kind = ref[0];
    if(kind === "b") {
        return new ButtonNode(scene, parent, ref.slice(1));
    }

    if(kind === "m") {
        return new Leaf(scene, parent, `${ref}_${extra.r ?? 0}`);
    }

    if(kind === "e") {
        return new TextNode(scene, parent, ref);
    }

    return new Leaf(scene, parent, ref);
}

export class Clip extends DisplayNode {
    constructor(scene, parent, key, def) {
        super(scene, parent);
        this.key = key;
        this.def = def ?? danceData.clips[key];
        this.grid = danceData.grids[key] ?? null;
        this.currentFrame = 0;
        this.playing = true;
        this.children = [];
        this.named = {};
        this.vars = {};
        this.mouse = MOUSE_CLIPS.includes(key) ? true : null;
        this.onEnterFrame = null;
        this.orderDirty = true;
        this.bornTick = scene.gameState.tickCount;
        this.showFrame(1);
    }

    get totalFrames() {
        return this.def.frames;
    }

    resolveFrame(target) {
        if(typeof target === "number") {
            return Math.max(1, Math.min(this.def.frames, Math.floor(target)));
        }

        const asNumber = Number(target);
        if(target !== "" && !Number.isNaN(asNumber)) {
            return this.resolveFrame(asNumber);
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
            node.applyGrid?.();

            return;
        }

        const extra = entry[4] ?? {};
        if(!existing.locked) {
            existing.setMatrix(entry[3]);
        }

        if(!existing.colorLocked) {
            existing.setColor(extra.c ?? null);
        }

        existing.setBlur(extra.f ?? null);
        if(existing instanceof Leaf && extra.r != null) {
            existing.setKey(`${entry[1]}_${extra.r}`);
        }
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
        this.children.sort((left, right) => left.sortDepth - right.sortDepth);
        if(node.name != null) {
            this.named[node.name] = node;
        }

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
        let group = null;
        let maskLimit = -1;
        for(const child of this.children) {
            if(child.clipDepth != null) {
                group = maskGroupOf(this, child);
                maskLimit = child.clipDepth;
                continue;
            }

            if(group != null && !child.dynamic && child.depth <= maskLimit) {
                group.add(child.holder);
                continue;
            }

            this.inner.add(child.holder);
        }
    }

    applyTransform() {
        if(this.grid == null) {
            super.applyTransform();
            return;
        }

        this.applyGrid();
    }

    // scale9 clips keep their own scale out of the container and stretch the shape instead
    applyGrid() {
        if(this.grid == null || this.children == null) {
            return;
        }

        this.holder.setPosition(this.transform.x, this.transform.y);
        this.holder.setRotation(0);
        this.holder.setScale(Math.sign(this.transform.scaleX) || 1, Math.sign(this.transform.scaleY) || 1);
        for(const child of this.children) {
            if(child instanceof Leaf) {
                child.setGridScale(Math.abs(this.transform.scaleX), Math.abs(this.transform.scaleY), this.grid);
            }
        }
    }

    refreshColor() {
        refreshNodes(this.children);
    }

    localBounds() {
        let ret = null;
        for(const child of this.children) {
            ret = mergeRect(ret, childBounds(child));
        }

        return ret;
    }

    getNextHighestDepth() {
        let ret = 0;
        for(const child of this.children) {
            if(child.dynamic && child.depth >= ret) {
                ret = child.depth + 1;
            }
        }

        return ret;
    }

    find(path) {
        let target = this;
        for(const part of path.split(".")) {
            if(target == null || target.named == null) {
                return null;
            }

            target = part === "_parent" ? target.parent : target.named[part] ?? null;
        }

        return target;
    }
}

function childBounds(child) {
    const bounds = child.localBounds();
    if(bounds == null) {
        return null;
    }

    const [a, b, c, d, tx, ty] = child.getMatrix();
    let ret = null;
    for(const [x, y] of [[bounds[0], bounds[1]], [bounds[2], bounds[1]], [bounds[0], bounds[3]], [bounds[2], bounds[3]]]) {
        const px = a * x + c * y + tx;
        const py = b * x + d * y + ty;
        ret = mergeRect(ret, [px, py, px, py]);
    }

    return ret;
}

function mergeRect(rect, other) {
    if(other == null) {
        return rect;
    }

    if(rect == null) {
        return [...other];
    }

    return [Math.min(rect[0], other[0]), Math.min(rect[1], other[1]), Math.max(rect[2], other[2]), Math.max(rect[3], other[3])];
}

function maskGroupOf(clip, maskNode) {
    if(maskNode.maskGroup == null) {
        const group = newContainer(clip.scene);
        group.enableFilters();
        group.setFiltersFocusContext(true);
        group.filters.internal.addMask(maskNode.holder);
        maskNode.maskGroup = group;
    }

    const group = maskNode.maskGroup;
    group.removeAll(false);
    clip.inner.add(group);
    maskNode.holder.parentContainer = clip.inner;

    return group;
}

export function createRoot(scene, layer) {
    const root = new Clip(scene, null, "root");
    root.vars = scene.gameState;
    root.holder.setScale(2);
    layer.add(root.holder);

    return root;
}

function addDynamic(clip, node, name, depth) {
    const existing = dynamicChild(clip, depth);
    if(existing != null) {
        clip.removeChild(existing);
    }

    node.name = name;
    node.depth = depth;
    node.sortDepth = depth;
    node.dynamic = true;
    clip.addChild(node);
    clip.rebuildOrder();

    return node;
}

export function attachMovie(clip, symbol, name, depth) {
    const node = new Clip(clip.scene, clip, String(danceData.symbols[symbol]));
    node.ref = symbol;

    return addDynamic(clip, node, name, depth);
}

export function createEmptyMovieClip(clip, name, depth) {
    const node = new Clip(clip.scene, clip, "empty", EMPTY_CLIP);

    return addDynamic(clip, node, name, depth);
}

function dynamicChild(clip, depth) {
    for(const child of clip.children) {
        if(child.dynamic && child.depth === depth) {
            return child;
        }
    }

    return null;
}

export function removeMovieClip(node) {
    if(node == null || node.removed || !node.dynamic) {
        return;
    }

    node.parent.removeChild(node);
    node.parent.rebuildOrder();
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
        const tileX = (local.x - image.x) / image.scaleX;
        const tileY = (local.y - image.y) / image.scaleY;
        if(tileX < 0 || tileY < 0 || tileX >= image.width || tileY >= image.height) {
            continue;
        }

        if(image instanceof Phaser.GameObjects.NineSlice) {
            return true;
        }

        if(scene.textures.getPixelAlpha(Math.floor(tileX), Math.floor(tileY), ATLAS, image.frame.name) > 0) {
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

// buttons and clips with on(release) handlers, topmost last
function targetsUnder(node, point, out) {
    if(node instanceof ButtonNode) {
        pushIfHit(node, node.hitNodes(), point, out);
        return out;
    }

    if(!(node instanceof Clip)) {
        return out;
    }

    if(node.mouse != null) {
        pushIfHit(node, node.children, point, out);
        return out;
    }

    for(const child of node.children) {
        targetsUnder(child, point, out);
    }

    return out;
}

function pushIfHit(target, nodes, point, out) {
    if(!isShown(target)) {
        return;
    }

    for(const leaf of collectLeaves({ removed: false, children: nodes }, [])) {
        if(leafHitsPoint(target.scene, leaf, point)) {
            out.push(target);
            return;
        }
    }
}

export function targetAt(root, x, y) {
    const found = targetsUnder(root, { x: x, y: y }, []);

    return found.length > 0 ? found[found.length - 1] : null;
}

export function isButton(node) {
    return node instanceof ButtonNode;
}
