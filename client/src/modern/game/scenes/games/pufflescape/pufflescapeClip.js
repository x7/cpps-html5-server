import Phaser from "phaser";
import { ASSET_KEY, libraries } from "./pufflescapeData.js";
import { playSound } from "./pufflescapeRuntime.js";

const RADIANS = Math.PI / 180;
const NO_COLOR = [1, 1, 1, 1, 0, 0, 0, 0];
const EMPTY_CLIP = { frames: 1, labels: {}, entries: [], frameStates: [[]] };
// class name -> constructor body, for symbols the timeline creates on its own
export const classHooks = {};

function newContainer(scene) {
    return new Phaser.GameObjects.Container(scene, 0, 0);
}

// phaser puts anything taken out of a container back on the scene list, keep it off
function takeOut(container, obj) {
    container.remove(obj, false);
    obj.removeFromDisplayList();
}

function emptyContainer(container) {
    const list = [...container.list];
    container.removeAll(false);
    for(const obj of list) {
        obj.removeFromDisplayList();
    }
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
    for(let i = 0; i < 4; i++) {
        ret.push(outer[i] * inner[i]);
    }

    for(let i = 0; i < 4; i++) {
        ret.push(outer[i] * inner[i + 4] + outer[i + 4]);
    }

    return ret;
}

function channelsToColor(red, green, blue) {
    const clamp = (value) => Math.max(0, Math.min(255, Math.round(value)));

    return (clamp(red) << 16) | (clamp(green) << 8) | clamp(blue);
}

function multiplyMatrix(outer, inner) {
    const [a, b, c, d, tx, ty] = outer;
    const [e, f, g, h, ux, uy] = inner;

    return [a * e + c * f, b * e + d * f, a * g + c * h, b * g + d * h, a * ux + c * uy + tx, b * ux + d * uy + ty];
}

function applyPoint(matrix, x, y) {
    return { x: matrix[0] * x + matrix[2] * y + matrix[4], y: matrix[1] * x + matrix[3] * y + matrix[5] };
}

function invertMatrix(matrix) {
    const [a, b, c, d, tx, ty] = matrix;
    const det = a * d - b * c;
    if(Math.abs(det) < 1e-12) {
        return null;
    }

    return [d / det, -b / det, -c / det, a / det, (c * ty - d * tx) / det, (b * tx - a * ty) / det];
}

class DisplayNode {
    constructor(scene, lib) {
        this.scene = scene;
        this.lib = lib;
        this.parent = null;
        this.holder = newContainer(scene);
        this.inner = newContainer(scene);
        this.holder.add(this.inner);
        this.name = "";
        this.depth = 0;
        this.timeline = false;
        this.placeKey = null;
        this.locked = false;
        this.colorLocked = false;
        this.clipDepth = null;
        this.maskGroup = null;
        this.ownColor = null;
        this.alphaValue = 1;
        this.removed = false;
        this.mouseEnabled = true;
        this.listeners = {};
        this.glow = null;
        this.blurKey = null;
        this.maskNode = null;
        this.maskUses = 0;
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
        // a mirror ends up in the skew and both scales stay positive, same as flash reads them back
        transform.rotationY = Math.atan2(-c, d);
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

    // matrix from this node to the stage (760x480)
    concatenatedMatrix() {
        let ret = this.getMatrix();
        let node = this.parent;
        while(node != null) {
            ret = multiplyMatrix(node.getMatrix(), ret);
            node = node.parent;
        }

        return ret;
    }

    localToGlobal(x, y) {
        return applyPoint(this.concatenatedMatrix(), x, y);
    }

    globalToLocal(x, y) {
        const inverse = invertMatrix(this.concatenatedMatrix());
        if(inverse == null) {
            return { x: 0, y: 0 };
        }

        return applyPoint(inverse, x, y);
    }

    get x() {
        return this.transform.x;
    }

    set x(value) {
        this.locked = true;
        this.transform.x = Number(value);
        this.holder.x = this.transform.x;
    }

    get y() {
        return this.transform.y;
    }

    set y(value) {
        this.locked = true;
        this.transform.y = Number(value);
        this.holder.y = this.transform.y;
    }

    get scaleX() {
        return this.transform.scaleX;
    }

    set scaleX(value) {
        this.locked = true;
        this.transform.scaleX = Number(value);
        this.applyTransform();
    }

    get scaleY() {
        return this.transform.scaleY;
    }

    set scaleY(value) {
        this.locked = true;
        this.transform.scaleY = Number(value);
        this.applyTransform();
    }

    // flash rotation in degrees, -180..180
    get rotation() {
        let ret = this.transform.rotationX / RADIANS;
        ret = ((ret + 180) % 360 + 360) % 360 - 180;

        return ret;
    }

    set rotation(value) {
        this.locked = true;
        let deg = ((Number(value) + 180) % 360 + 360) % 360 - 180;
        const skew = this.transform.rotationY - this.transform.rotationX;
        this.transform.rotationX = deg * RADIANS;
        this.transform.rotationY = deg * RADIANS + skew;
        this.applyTransform();
    }

    get width() {
        const rect = this.boundsInParent();

        return rect == null ? 0 : rect[2] - rect[0];
    }

    set width(value) {
        const bounds = this.localBounds();
        if(bounds == null || bounds[2] - bounds[0] <= 0) {
            return;
        }

        this.scaleX = Number(value) / (bounds[2] - bounds[0]);
    }

    get height() {
        const rect = this.boundsInParent();

        return rect == null ? 0 : rect[3] - rect[1];
    }

    set height(value) {
        const bounds = this.localBounds();
        if(bounds == null || bounds[3] - bounds[1] <= 0) {
            return;
        }

        this.scaleY = Number(value) / (bounds[3] - bounds[1]);
    }

    boundsInParent() {
        return transformRect(this.localBounds(), this.getMatrix());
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
        return this.alphaValue;
    }

    set alpha(value) {
        this.alphaValue = Number(value);
        this.refreshAlpha();
    }

    refreshAlpha() {
        const colorAlpha = this.ownColor == null ? 1 : this.ownColor[3];
        this.holder.setAlpha(Math.max(0, Math.min(1, this.alphaValue * colorAlpha)));
    }

    setColor(color) {
        const values = color ?? NO_COLOR;
        const plain = values[0] === 1 && values[1] === 1 && values[2] === 1 && values[3] === 1 && values[4] === 0 && values[5] === 0 && values[6] === 0;
        const rgb = plain ? null : values;
        if(JSON.stringify(rgb) === JSON.stringify(this.ownColor)) {
            return;
        }

        this.ownColor = rgb;
        this.refreshAlpha();
        this.refreshColor();
    }

    // ColorTransform.color = rgb
    setRGB(color) {
        this.colorLocked = true;
        const alpha = this.ownColor == null ? 1 : this.ownColor[3];
        this.setColor([0, 0, 0, alpha, (color >> 16) & 0xff, (color >> 8) & 0xff, color & 0xff, 0]);
    }

    setBlur(blur) {
        const key = blur == null ? null : blur.join(",");
        if(key === this.blurKey) {
            return;
        }

        this.blurKey = key;
        this.rebuildFilters(blur);
    }

    // GlowFilter(color, alpha, blurX, blurY, strength); null clears it
    setGlow(glow) {
        this.glow = glow;
        this.rebuildFilters(this.blurKey == null ? null : this.blurKey.split(",").map(Number));
    }

    rebuildFilters(blur) {
        if(this.holder.filters != null) {
            this.holder.filters.internal.clear();
        }

        if(blur == null && this.glow == null) {
            return;
        }

        this.holder.enableFilters();
        if(blur != null) {
            this.holder.filters.internal.addBlur(1, blur[0] / 4, blur[1] / 4, 1, 0xffffff, blur[2] * 2);
        }

        if(this.glow != null) {
            const glow = this.glow;
            this.holder.filters.internal.addGlow(glow.color, Math.min(8, glow.strength * 2), 0, 1, false, 10, glow.blur);
        }
    }

    // DisplayObject.mask, the mask itself stops drawing while it's used as one
    get mask() {
        return this.maskNode;
    }

    set mask(node) {
        if(this.maskNode != null) {
            this.holder.filters?.external.clear();
            setMaskUse(this.maskNode, -1);
        }

        this.maskNode = node;
        if(node == null) {
            return;
        }

        setMaskUse(node, 1);
        this.holder.enableFilters();
        this.holder.filters.external.addMask(node.holder, false, this.scene.cameras.main, "world");
    }

    effectiveColor() {
        const parentColor = this.parent == null ? NO_COLOR : this.parent.effectiveColor();

        return composeColor(parentColor, this.ownColor);
    }

    refreshColor() {
    }

    addEventListener(type, fn) {
        if(this.listeners[type] == null) {
            this.listeners[type] = [];
        }

        if(!this.listeners[type].includes(fn)) {
            this.listeners[type].push(fn);
        }
    }

    removeEventListener(type, fn) {
        const list = this.listeners[type];
        if(list == null) {
            return;
        }

        const idx = list.indexOf(fn);
        if(idx >= 0) {
            list.splice(idx, 1);
        }
    }

    hasEventListener(type) {
        return (this.listeners[type] ?? []).length > 0;
    }

    destroy() {
        if(this.maskGroup != null) {
            emptyContainer(this.maskGroup);
            this.maskGroup.destroy();
        }

        markRemoved(this);
        this.holder.destroy();
    }
}

function setMaskUse(node, delta) {
    node.maskUses += delta;
    if(node.parent == null) {
        return;
    }

    node.parent.orderDirty = true;
    node.parent.rebuildOrder();
}

function markRemoved(node) {
    node.removed = true;
    for(const child of node.children ?? []) {
        markRemoved(child);
    }
}

function transformRect(bounds, matrix) {
    if(bounds == null) {
        return null;
    }

    let ret = null;
    for(const [x, y] of [[bounds[0], bounds[1]], [bounds[2], bounds[1]], [bounds[0], bounds[3]], [bounds[2], bounds[3]]]) {
        const point = applyPoint(matrix, x, y);
        ret = mergeRect(ret, [point.x, point.y, point.x, point.y]);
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

function boundsKey(key) {
    if(key.startsWith("m")) {
        return key.split("_")[0];
    }

    return key;
}

class Leaf extends DisplayNode {
    constructor(scene, lib, key) {
        super(scene, lib);
        this.key = null;
        this.images = [];
        this.overlays = [];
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
        const tiles = this.lib.pieces[key] ?? [];
        for(const tile of tiles) {
            const image = this.scene.make.image({ x: tile[1], y: tile[2], key: this.lib.atlas, frame: tile[0], add: false });
            image.setOrigin(0, 0);
            image.setScale(1 / tile[5]);
            this.inner.add(image);
            this.images.push(image);
        }

        this.refreshColor();
    }

    localBounds() {
        return this.lib.bounds[boundsKey(this.key)] ?? null;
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
            const overlay = this.scene.make.image({ x: image.x, y: image.y, key: this.lib.atlas, frame: image.frame.name, add: false });
            overlay.setOrigin(0, 0);
            overlay.setScale(image.scaleX);
            overlay.setTint(channelsToColor(color[4], color[5], color[6]));
            overlay.setTintMode(Phaser.TintModes.FILL);
            overlay.setBlendMode(Phaser.BlendModes.ADD);
            this.inner.add(overlay);
            this.overlays.push(overlay);
        }
    }

    hitsLocal(x, y) {
        const outline = this.lib.hitShapes?.[this.key];
        if(outline != null && insideSegments(outline, x, y)) {
            return true;
        }

        for(const image of this.images) {
            const tileX = (x - image.x) / image.scaleX;
            const tileY = (y - image.y) / image.scaleY;
            if(tileX < 0 || tileY < 0 || tileX >= image.width || tileY >= image.height) {
                continue;
            }

            if(this.scene.textures.getPixelAlpha(Math.floor(tileX), Math.floor(tileY), this.lib.atlas, image.frame.name) > 0) {
                return true;
            }
        }

        return false;
    }
}

// even-odd test against a flat segment list, for fills drawn with alpha 0
function insideSegments(segs, x, y) {
    let inside = false;
    for(let i = 0; i < segs.length; i += 4) {
        const [x1, y1, x2, y2] = [segs[i], segs[i + 1], segs[i + 2], segs[i + 3]];
        if((y1 > y) === (y2 > y)) {
            continue;
        }

        if(x < x1 + (y - y1) * (x2 - x1) / (y2 - y1)) {
            inside = !inside;
        }
    }

    return inside;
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

// some exported fonts only carry a few glyphs, fall back to the full copy of the same face
const FONT_FALLBACK = { BurbankSmallBold: "cpBurbankSmallBold" };

function fontStack(name) {
    const backup = FONT_FALLBACK[name];
    if(backup == null) {
        return ASSET_KEY + name;
    }

    return `${ASSET_KEY}${name}, ${ASSET_KEY}${backup}`;
}

// flash.display.Graphics, curves are flattened
class GraphicsNode extends DisplayNode {
    constructor(scene, lib) {
        super(scene, lib);
        this.gfx = scene.make.graphics({ add: false });
        this.inner.add(this.gfx);
        this.commands = [];
        this.line = null;
        this.fill = null;
        this.path = [];
        this.pen = { x: 0, y: 0 };
        this.hitRects = [];
    }

    clear() {
        this.gfx.clear();
        this.line = null;
        this.fill = null;
        this.path = [];
        this.hitRects = [];
    }

    lineStyle(thickness, color = 0, alpha = 1) {
        this.flushPath();
        this.line = { thickness, color, alpha };
    }

    beginFill(color, alpha = 1) {
        this.flushPath();
        this.fill = { color, alpha };
    }

    endFill() {
        this.flushPath();
        this.fill = null;
    }

    moveTo(x, y) {
        this.strokePath();
        this.pen = { x, y };
        this.path = [{ x, y }];
    }

    lineTo(x, y) {
        if(this.path.length === 0) {
            this.path.push({ ...this.pen });
        }

        this.pen = { x, y };
        this.path.push({ x, y });
    }

    curveTo(cx, cy, x, y) {
        if(this.path.length === 0) {
            this.path.push({ ...this.pen });
        }

        const start = this.pen;
        for(let i = 1; i <= 8; i++) {
            const t = i / 8;
            const u = 1 - t;
            this.path.push({ x: u * u * start.x + 2 * u * t * cx + t * t * x, y: u * u * start.y + 2 * u * t * cy + t * t * y });
        }

        this.pen = { x, y };
    }

    drawRect(x, y, w, h) {
        this.flushPath();
        this.hitRects.push([x, y, x + w, y + h]);
        if(this.fill != null && this.fill.alpha > 0) {
            this.gfx.fillStyle(this.fill.color, this.fill.alpha);
            this.gfx.fillRect(x, y, w, h);
        }

        if(this.line != null) {
            this.gfx.lineStyle(this.line.thickness, this.line.color, this.line.alpha);
            this.gfx.strokeRect(x, y, w, h);
        }
    }

    drawCircle(x, y, radius) {
        this.flushPath();
        if(this.fill != null) {
            this.gfx.fillStyle(this.fill.color, this.fill.alpha);
            this.gfx.fillCircle(x, y, radius);
        }

        if(this.line != null) {
            this.gfx.lineStyle(this.line.thickness, this.line.color, this.line.alpha);
            this.gfx.strokeCircle(x, y, radius);
        }
    }

    strokePath() {
        if(this.line == null || this.path.length < 2) {
            return;
        }

        this.gfx.lineStyle(this.line.thickness, this.line.color, this.line.alpha);
        this.gfx.strokePoints(this.path, false);
    }

    flushPath() {
        if(this.fill != null && this.path.length > 2) {
            this.gfx.fillStyle(this.fill.color, this.fill.alpha);
            this.gfx.fillPoints(this.path, true);
        }

        this.strokePath();
        this.path = [];
    }

    localBounds() {
        let ret = null;
        for(const rect of this.hitRects) {
            ret = mergeRect(ret, rect);
        }

        return ret;
    }

    hitsLocal(x, y) {
        for(const rect of this.hitRects) {
            if(x >= rect[0] && y >= rect[1] && x <= rect[2] && y <= rect[3]) {
                return true;
            }
        }

        return false;
    }
}

class TextNode extends DisplayNode {
    constructor(scene, lib, ref) {
        super(scene, lib);
        this.def = lib.texts[ref];
        this.label = createLabel(scene, this.def);
        this.inner.add(this.label);
        this.value = "";
        this.selectable = true;
        this.colorValue = this.def.color ?? "#000000";
        this.text = this.def.text;
    }

    get text() {
        return this.value;
    }

    set text(value) {
        this.value = String(value ?? "").replace(/\r\n?/g, "\n");
        this.label.setColor(this.colorValue);
        this.label.setText(this.value);
    }

    get textColor() {
        return parseInt(this.colorValue.slice(1), 16);
    }

    set textColor(color) {
        this.colorValue = "#" + Number(color).toString(16).padStart(6, "0");
        this.label.setColor(this.colorValue);
    }

    localBounds() {
        return this.def.bounds;
    }

    hitsLocal(x, y) {
        const bounds = this.def.bounds;

        return x >= bounds[0] && y >= bounds[1] && x <= bounds[2] && y <= bounds[3];
    }
}

// flash line height comes from the font's own ascent and descent
function lineHeight(def) {
    return (def.ascent + def.descent) * def.size;
}

function createLabel(scene, def) {
    const width = def.bounds[2] - def.bounds[0] - 4 - def.leftMargin - def.rightMargin;
    const style = {
        fontFamily: fontStack(def.font),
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
    measureCtx.font = `${MEASURE_SIZE}px ${fontStack(def.font)}`;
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

function createNode(scene, lib, entry) {
    const ref = entry[1];
    const extra = entry[4] ?? {};
    const node = buildNode(scene, lib, ref, extra);
    node.depth = entry[0];
    node.timeline = true;
    node.placeKey = entry[2];
    node.ref = ref;
    node.name = extra.n ?? `instance${entry[0]}`;
    node.clipDepth = extra.k ?? null;
    node.setMatrix(entry[3]);
    node.setColor(extra.c ?? null);
    node.setBlur(extra.f ?? null);

    return node;
}

function buildNode(scene, lib, ref, extra) {
    if(typeof ref === "number") {
        return new Clip(scene, lib, String(ref));
    }

    const kind = ref[0];
    if(kind === "m") {
        return new Leaf(scene, lib, `${ref}_${extra.r ?? 0}`);
    }

    if(kind === "e") {
        return new TextNode(scene, lib, ref);
    }

    return new Leaf(scene, lib, ref);
}

export class Clip extends DisplayNode {
    constructor(scene, lib, key, def) {
        super(scene, lib);
        this.key = key;
        this.def = def ?? lib.clips[key];
        this.currentFrame = 0;
        this.playing = true;
        this.children = [];
        this.mouseChildren = true;
        this.buttonMode = false;
        this.frameScripts = {};
        this.enterFrame = [];
        this.graphicsNode = null;
        this.orderDirty = true;
        this.bornTick = scene.gameState.tickCount;
        this.showFrame(1);
        // linked as3 classes run their constructor once the first frame is built
        const cls = lib.classNames?.[key];
        if(cls != null && classHooks[cls] != null) {
            classHooks[cls](this);
        }
    }

    get totalFrames() {
        return this.def.frames;
    }

    get currentLabel() {
        let ret = null;
        let best = 0;
        for(const [label, frame] of Object.entries(this.def.labels)) {
            if(frame <= this.currentFrame && frame >= best) {
                best = frame;
                ret = label;
            }
        }

        return ret;
    }

    get numChildren() {
        return this.children.length;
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

    // as3 runs the target frame's script during the goto
    jumpTo(target) {
        const frame = this.resolveFrame(target);
        if(frame == null || this.removed) {
            return;
        }

        if(frame === this.currentFrame) {
            return;
        }

        this.showFrame(frame);
        runActions(this.scene);
    }

    play() {
        this.playing = true;
    }

    stop() {
        this.playing = false;
    }

    nextFrame() {
        this.gotoAndStop(Math.min(this.def.frames, this.currentFrame + 1));
    }

    advance() {
        if(!this.playing || this.def.frames <= 1) {
            return;
        }

        const next = this.currentFrame >= this.def.frames ? 1 : this.currentFrame + 1;
        this.showFrame(next);
    }

    showFrame(frame) {
        this.currentFrame = frame;
        this.scene.gameState.actionQueue.push([this, frame]);
        this.applyState(this.def.frameStates[frame - 1]);
        const sounds = this.def.sounds?.[frame];
        if(sounds != null) {
            for(const id of sounds) {
                playSound(this.scene.gameState, "s" + id);
            }
        }
    }

    // MovieClip.addFrameScript(index, fn), index is zero based
    addFrameScript(idx, fn) {
        this.frameScripts[idx + 1] = fn;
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
        if(!child.timeline) {
            return;
        }

        if(entry != null && entry[2] === child.placeKey && entry[1] === child.ref) {
            return;
        }

        this.removeChild(child);
        child.destroy();
    }

    placeEntry(entry) {
        const existing = this.timelineChild(entry[0]);
        if(existing == null) {
            const node = createNode(this.scene, this.lib, entry);
            this.insertTimeline(node);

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
            if(child.timeline && child.depth === depth) {
                return child;
            }
        }

        return null;
    }

    // keep timeline children in depth order, code-added ones stay where they were put
    insertTimeline(node) {
        node.parent = this;
        let idx = this.children.length;
        for(let i = 0; i < this.children.length; i++) {
            const other = this.children[i];
            if(other.timeline && other.depth > node.depth) {
                idx = i;
                break;
            }
        }

        if(idx === this.children.length) {
            idx = this.lastTimelineIndex() + 1;
        }

        this.children.splice(idx, 0, node);
        this.orderDirty = true;
    }

    lastTimelineIndex() {
        let ret = -1;
        for(let i = 0; i < this.children.length; i++) {
            if(this.children[i].timeline) {
                ret = i;
            }
        }

        return ret;
    }

    addChild(node) {
        return this.addChildAt(node, this.children.length);
    }

    addChildAt(node, idx) {
        if(node.parent != null) {
            node.parent.removeChild(node);
        }

        node.parent = this;
        node.timeline = false;
        node.removed = false;
        this.children.splice(Math.min(idx, this.children.length), 0, node);
        this.orderDirty = true;
        this.rebuildOrder();
        node.refreshColor();

        return node;
    }

    removeChild(node) {
        const idx = this.children.indexOf(node);
        if(idx < 0) {
            return node;
        }

        this.children.splice(idx, 1);
        node.parent = null;
        takeOut(this.inner, node.holder);
        this.orderDirty = true;
        this.rebuildOrder();

        return node;
    }

    contains(node) {
        let current = node;
        while(current != null) {
            if(current === this) {
                return true;
            }

            current = current.parent;
        }

        return false;
    }

    getChildAt(idx) {
        return this.children[idx] ?? null;
    }

    getChildIndex(node) {
        return this.children.indexOf(node);
    }

    getChildByName(name) {
        for(const child of this.children) {
            if(child.name === name) {
                return child;
            }
        }

        return null;
    }

    swapChildren(first, second) {
        const a = this.children.indexOf(first);
        const b = this.children.indexOf(second);
        if(a < 0 || b < 0) {
            return;
        }

        this.children[a] = second;
        this.children[b] = first;
        this.orderDirty = true;
        this.rebuildOrder();
    }

    // flash.display.Graphics drawn under the children
    get graphics() {
        if(this.graphicsNode == null) {
            this.graphicsNode = new GraphicsNode(this.scene, this.lib);
            this.graphicsNode.parent = this;
            this.orderDirty = true;
            this.rebuildOrder();
        }

        return this.graphicsNode;
    }

    rebuildOrder() {
        if(!this.orderDirty) {
            return;
        }

        this.orderDirty = false;
        emptyContainer(this.inner);
        if(this.graphicsNode != null) {
            this.inner.add(this.graphicsNode.holder);
        }

        let group = null;
        let maskLimit = -1;
        for(const child of this.children) {
            if(child.clipDepth != null && child.timeline) {
                group = maskGroupOf(this, child);
                maskLimit = child.clipDepth;
                continue;
            }

            if(group != null && child.timeline && child.depth <= maskLimit) {
                group.add(child.holder);
                continue;
            }

            // a code mask isn't drawn but still needs its parent chain for the transform
            if(child.maskUses > 0) {
                child.holder.parentContainer = this.inner;
                continue;
            }

            this.inner.add(child.holder);
        }
    }

    refreshColor() {
        for(const child of this.children) {
            child.refreshColor();
        }
    }

    localBounds() {
        let ret = null;
        if(this.graphicsNode != null) {
            ret = mergeRect(ret, this.graphicsNode.localBounds());
        }

        for(const child of this.children) {
            if(child.clipDepth != null) {
                continue;
            }

            ret = mergeRect(ret, child.boundsInParent());
        }

        return ret;
    }

    // path like "a.b.c" through named children
    find(path) {
        let target = this;
        for(const part of path.split(".")) {
            if(target == null || target.getChildByName == null) {
                return null;
            }

            target = target.getChildByName(part);
        }

        return target;
    }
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
    emptyContainer(group);
    clip.inner.add(group);
    maskNode.holder.parentContainer = clip.inner;

    return group;
}

// new LinkedClass() for a symbol of a library
export function newSymbol(scene, libName, className) {
    const lib = libraries[libName];
    const id = lib.symbols[className];
    if(id == null) {
        return new Clip(scene, lib, "empty", EMPTY_CLIP);
    }

    return new Clip(scene, lib, String(id));
}

export function newEmptyClip(scene, libName = "Main") {
    return new Clip(scene, libraries[libName], "empty", EMPTY_CLIP);
}

// the root timeline of a loaded swf
export function newRoot(scene, libName) {
    const lib = libraries[libName];

    return new Clip(scene, lib, "root");
}

export function createStage(scene, layer) {
    const stage = new Clip(scene, libraries.Main, "empty", EMPTY_CLIP);
    stage.holder.setScale(2);
    layer.add(stage.holder);

    return stage;
}

// as3 order: playheads move, ENTER_FRAME goes out, then the frame scripts run
export function tickClips(scene, root) {
    scene.gameState.tickCount++;
    advanceTree(root, scene.gameState.tickCount);
    runEnterFrames(root);
    runActions(scene);
}

function advanceTree(clip, tick) {
    if(clip.bornTick !== tick) {
        clip.advance();
    }

    for(const child of clip.children.slice()) {
        if(child instanceof Clip && !child.removed) {
            advanceTree(child, tick);
        }
    }
}

function runEnterFrames(clip) {
    for(const fn of clip.enterFrame.slice()) {
        fn(clip);
    }

    for(const child of clip.children.slice()) {
        if(child instanceof Clip && child.parent === clip) {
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
        if(!clip.removed && clip.currentFrame === frame) {
            runFrameScript(clip, frame);
        }
    }
}

function runFrameScript(clip, frame) {
    const custom = clip.frameScripts[frame];
    if(custom != null) {
        custom.call(clip, clip);
        return;
    }

    if(clip.def.stops != null && clip.def.stops.includes(frame)) {
        clip.stop();
    }

    if(clip.def.removes != null && clip.def.removes.includes(frame) && clip.parent != null) {
        clip.parent.removeChild(clip);
    }
}

// mouse ------------------------------------------------------------------

// a hit inside a clip that can't take it, the parent gets it unless a lower sibling is hit
const PROPAGATE = { propagate: true };

function withParent(res, parent) {
    if(res !== PROPAGATE && parent.mouseChildren !== false) {
        return res;
    }

    return parent.mouseEnabled !== false ? { hit: parent } : PROPAGATE;
}

function shapeHit(node, x, y) {
    const local = node.globalToLocal(x, y);

    return node.hitsLocal(local.x, local.y);
}

// one child of a clip: null, PROPAGATE or { hit }
function pickChild(clip, child, x, y) {
    if(child instanceof Clip) {
        return pickClip(child, x, y);
    }

    if(!child.holder.visible || !shapeHit(child, x, y)) {
        return null;
    }

    if(child instanceof TextNode) {
        return child.mouseEnabled !== false ? { hit: child } : null;
    }

    return clip.mouseEnabled !== false ? { hit: clip } : PROPAGATE;
}

// any shape of the node under the point, mouse flags don't matter
function touches(node, x, y) {
    if(!(node instanceof Clip)) {
        return shapeHit(node, x, y);
    }

    if(node.graphicsNode != null && shapeHit(node.graphicsNode, x, y)) {
        return true;
    }

    return node.children.some((child) => child.clipDepth == null && touches(child, x, y));
}

// timeline masks: child -> the clipDepth layer covering it
function maskLayers(clip) {
    const ret = new Map();
    let mask = null;
    for(const child of clip.children) {
        if(child.clipDepth != null && child.timeline) {
            mask = child;
            continue;
        }

        if(mask != null && child.timeline && child.depth <= mask.clipDepth) {
            ret.set(child, mask);
        }
    }

    return ret;
}

function pickClip(clip, x, y) {
    if(!clip.holder.visible) {
        return null;
    }

    const masks = maskLayers(clip);
    let found = null;
    for(let i = clip.children.length - 1; i >= 0; i--) {
        const child = clip.children[i];
        if(child.clipDepth != null || child.maskUses > 0) {
            continue;
        }

        // masked parts only count inside the mask
        if(masks.has(child) && !touches(masks.get(child), x, y)) {
            continue;
        }

        const res = pickChild(clip, child, x, y);
        if(res === PROPAGATE) {
            found = res;
            continue;
        }

        if(res != null) {
            return withParent(res, clip);
        }
    }

    if(clip.graphicsNode != null && found == null) {
        found = pickChild(clip, clip.graphicsNode, x, y);
    }

    if(found == null) {
        return null;
    }

    return found === PROPAGATE ? withParent(found, clip) : found;
}

// topmost interactive object under the point, null for the stage
export function hitTarget(stage, x, y) {
    const res = pickClip(stage, x, y);
    if(res == null || res === PROPAGATE) {
        return null;
    }

    return res.hit;
}

// bubbles from the target up to the stage
export function dispatchMouse(target, type) {
    let current = target;
    while(current != null) {
        for(const fn of (current.listeners[type] ?? []).slice()) {
            fn({ target: target, currentTarget: current, type: type });
        }

        current = current.parent;
    }
}

export function wantsHand(target) {
    let current = target;
    while(current != null) {
        if(current.buttonMode) {
            return true;
        }

        current = current.parent;
    }

    return false;
}

export { TextNode, Leaf, GraphicsNode, DisplayNode };
