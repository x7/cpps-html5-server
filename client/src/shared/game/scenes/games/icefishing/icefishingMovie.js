import Phaser from "phaser";
import { uiData, movieData } from "./icefishingData.js";

const IDENTITY = [1, 0, 0, 1, 0, 0];
const EMPTY_BOX = null;
const timelines = new Map();
let placeCounter = 1;

// timelines

function getTimeline(spriteKey) {
    const cached = timelines.get(spriteKey);
    if(cached != null) {
        return cached;
    }

    const raw = movieData.sprites[spriteKey];
    const states = [];
    let current = new Map();
    for(let i = 0; i < raw.frames.length; i++) {
        current = new Map(current);
        for(const placement of raw.frames[i]) {
            applyPlacement(current, placement, i + 1);
        }

        states.push(current);
    }

    if(states.length === 0) {
        states.push(new Map());
    }

    const timeline = {
        states: states,
        total: states.length,
        labels: raw.labels ?? {},
        sounds: raw.sounds ?? {},
        stops: new Set(raw.stops ?? [])
    };
    timelines.set(spriteKey, timeline);

    return timeline;
}

function applyPlacement(state, placement, frame) {
    if(placement.rm) {
        state.delete(placement.d);
        return;
    }

    const old = state.get(placement.d);
    const fields = pickFields(placement);
    if(placement.mv && old != null && (placement.c == null || placement.c === old.c)) {
        state.set(placement.d, Object.assign({}, old, fields));
        return;
    }

    const base = placement.mv && old != null ? old : { m: IDENTITY, cx: null, r: 0 };
    state.set(placement.d, Object.assign({}, base, fields, { pid: placeCounter++, pf: frame }));
}

function pickFields(placement) {
    const fields = {};
    for(const field of ["c", "m", "cx", "r", "n", "cd", "b"]) {
        if(placement[field] != null) {
            fields[field] = placement[field];
        }
    }

    return fields;
}

function kindOf(key) {
    if(movieData.sprites[key] != null) {
        return "sprite";
    }

    if(movieData.texts[key] != null) {
        return "text";
    }

    if(movieData.buttons[key] != null) {
        return "button";
    }

    return "leaf";
}

// clips

export function createMovie(scene, scripts) {
    const movie = {
        scene: scene,
        scripts: scripts,
        queue: [],
        mouse: { x: 0, y: 0 },
        hover: null,
        pressed: null,
        hitList: [],
        texts: new Set(),
        view: null,
        root: null
    };
    movie.root = createClip(movie, null, { c: "root", m: IDENTITY, pid: 0, pf: 1 }, 0);
    runQueue(movie);

    return movie;
}

function createClip(movie, parent, entry, depth) {
    const clip = {
        movie: movie,
        parent: parent,
        depth: depth,
        key: entry.c,
        kind: kindOf(entry.c),
        placeId: entry.pid,
        placeFrame: entry.pf,
        name: entry.n ?? null,
        matrix: entry.m.slice(),
        color: entry.cx ?? null,
        ratio: entry.r ?? 0,
        clipDepth: entry.cd ?? null,
        body: entry.b === 1,
        scripted: false,
        removed: false,
        visible: true,
        alpha: 1,
        frame: 1,
        playing: true,
        children: [],
        events: null
    };

    if(parent != null && parent.kind === "sprite") {
        clip.events = movie.scripts.clipEvents[`${parent.sprite}:${entry.pf}:${depth}`] ?? null;
    }

    setupClip(clip);

    return clip;
}

function setupClip(clip) {
    if(clip.kind === "sprite") {
        clip.sprite = clip.key;
        enterFrame(clip, 1);
        queueLoad(clip);

        return;
    }

    if(clip.kind === "text") {
        clip.field = movieData.texts[clip.key];
        clip.text = clip.field.text;

        return;
    }

    if(clip.kind === "button") {
        setupButton(clip);
    }
}

function setupButton(clip) {
    const button = movieData.buttons[clip.key];
    clip.state = "u";
    clip.sounds = button.sounds ?? {};
    clip.records = [];
    for(const record of button.records) {
        const child = createClip(clip.movie, clip, { c: record.c, m: record.m, cx: record.cx, pid: 0, pf: 1 }, record.d);
        child.states = record.s;
        clip.records.push(child);
    }
}

function queueLoad(clip) {
    const load = clip.events?.load;
    if(load == null) {
        return;
    }

    clip.movie.queue.push(() => {
        load(clip);
    });
}

function enterFrame(clip, frame) {
    const timeline = getTimeline(clip.sprite);
    clip.frame = Math.max(1, Math.min(frame, timeline.total));
    if(timeline.stops.has(clip.frame)) {
        clip.playing = false;
    }

    queueFrameScript(clip);
    syncDisplay(clip, timeline.states[clip.frame - 1]);
    playFrameSounds(clip, timeline);
}

function queueFrameScript(clip) {
    const script = clip.movie.scripts.frames[clip.sprite]?.[clip.frame];
    if(script == null) {
        return;
    }

    const frame = clip.frame;
    clip.movie.queue.push(() => {
        if(clip.removed || clip.frame !== frame) {
            return;
        }

        script(clip);
    });
}

function playFrameSounds(clip, timeline) {
    const sounds = timeline.sounds[clip.frame];
    if(sounds == null) {
        return;
    }

    for(const sound of sounds) {
        clip.movie.scripts.playSound(sound);
    }
}

function syncDisplay(clip, state) {
    const kept = [];
    const keptDepths = new Set();
    for(const child of clip.children) {
        const entry = state.get(child.depth);
        if(entry == null || entry.pid !== child.placeId) {
            removeClip(child);
            continue;
        }

        updateChild(child, entry);
        kept.push(child);
        keptDepths.add(child.depth);
    }

    for(const [depth, entry] of state) {
        if(keptDepths.has(depth)) {
            continue;
        }

        kept.push(createClip(clip.movie, clip, entry, depth));
    }

    kept.sort((first, second) => first.depth - second.depth);
    clip.children = kept;
}

function updateChild(child, entry) {
    if(!child.scripted) {
        child.matrix = entry.m.slice();
    }

    child.color = entry.cx ?? null;
    child.ratio = entry.r ?? 0;
}

function removeClip(clip) {
    clip.removed = true;
    if(clip.textObject != null) {
        clip.textObject.destroy();
        clip.textObject = null;
        clip.movie.texts.delete(clip);
    }

    for(const child of clip.children) {
        removeClip(child);
    }

    for(const record of clip.records ?? []) {
        removeClip(record);
    }

    if(clip.movie.hover === clip) {
        clip.movie.hover = null;
    }
}

export function runQueue(movie) {
    // TODO: actions that keep queueing each other would spin here, the swf never does that
    while(movie.queue.length > 0) {
        const action = movie.queue.shift();
        action();
    }
}

// playback

export function play(clip) {
    if(clip == null) {
        return;
    }

    clip.playing = true;
}

export function stop(clip) {
    if(clip == null) {
        return;
    }

    clip.playing = false;
}

export function gotoAndStop(clip, frame) {
    if(clip == null || clip.kind !== "sprite") {
        return;
    }

    clip.playing = false;
    enterFrame(clip, resolveFrame(clip, frame));
}

export function gotoAndPlay(clip, frame) {
    if(clip == null || clip.kind !== "sprite") {
        return;
    }

    clip.playing = true;
    enterFrame(clip, resolveFrame(clip, frame));
}

export function nextFrame(clip) {
    gotoAndStop(clip, clip.frame + 1);
}

function resolveFrame(clip, frame) {
    if(typeof frame === "string") {
        return getTimeline(clip.sprite).labels[frame] ?? clip.frame;
    }

    return frame;
}

export function loadClip(clip, spriteKey) {
    if(clip == null) {
        return;
    }

    for(const child of clip.children) {
        removeClip(child);
    }

    clip.children = [];
    clip.kind = "sprite";
    clip.sprite = spriteKey;
    clip.playing = true;
    enterFrame(clip, 1);
}

export function tickMovie(movie) {
    advance(movie.root);
    runEnterFrames(movie.root);
    runQueue(movie);
}

function advance(clip) {
    if(clip.kind === "button") {
        for(const record of clip.records) {
            advance(record);
        }

        return;
    }

    if(clip.kind !== "sprite") {
        return;
    }

    const existing = clip.children.slice();
    const timeline = getTimeline(clip.sprite);
    if(clip.playing && timeline.total > 1) {
        enterFrame(clip, clip.frame % timeline.total + 1);
    }

    for(const child of existing) {
        if(!child.removed) {
            advance(child);
        }
    }
}

function runEnterFrames(clip) {
    if(clip.removed) {
        return;
    }

    clip.events?.enterFrame?.(clip);
    clip.onEnterFrame?.();
    for(const child of clip.children.slice()) {
        runEnterFrames(child);
    }
}

// properties

export function getChild(clip, path) {
    let current = clip;
    for(const name of path.split(".")) {
        if(current == null) {
            return null;
        }

        current = findNamedChild(current, name);
    }

    return current;
}

function findNamedChild(clip, name) {
    for(const child of clip.children) {
        if(child.name === name) {
            return child;
        }
    }

    return null;
}

export function setX(clip, value) {
    clip.matrix[4] = value;
    clip.scripted = true;
}

export function setY(clip, value) {
    clip.matrix[5] = value;
    clip.scripted = true;
}

function getYScale(clip) {
    return Math.hypot(clip.matrix[2], clip.matrix[3]) * 100;
}

export function setYScale(clip, value) {
    const current = getYScale(clip);
    clip.scripted = true;
    if(current === 0) {
        clip.matrix[2] = 0;
        clip.matrix[3] = value / 100;

        return;
    }

    clip.matrix[2] *= value / current;
    clip.matrix[3] *= value / current;
}

export function getMouse(clip) {
    const inverse = invert(worldMatrix(clip));
    const mouse = clip.movie.mouse;

    return {
        x: inverse[0] * mouse.x + inverse[2] * mouse.y + inverse[4],
        y: inverse[1] * mouse.x + inverse[3] * mouse.y + inverse[5]
    };
}

function worldMatrix(clip) {
    let matrix = IDENTITY;
    for(let current = clip; current != null; current = current.parent) {
        matrix = multiply(current.matrix, matrix);
    }

    return matrix;
}

function invert(matrix) {
    const [a, b, c, d, x, y] = matrix;
    const determinant = a * d - b * c;

    return [d / determinant, -b / determinant, -c / determinant, a / determinant, (c * y - d * x) / determinant, (b * x - a * y) / determinant];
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

// bounds

export function hitTest(first, second) {
    if(first == null || second == null) {
        return false;
    }

    const box = getBounds(first);
    const other = getBounds(second);
    if(box == null || other == null) {
        return false;
    }

    return box[0] <= other[2] && other[0] <= box[2] && box[1] <= other[3] && other[1] <= box[3];
}

export function getBounds(clip) {
    const parentMatrix = clip.parent == null ? IDENTITY : worldMatrix(clip.parent);

    return collectBounds(clip, multiply(parentMatrix, clip.matrix), EMPTY_BOX);
}

function collectBounds(clip, matrix, box) {
    if(clip.kind === "sprite") {
        return collectListBounds(clip.children, matrix, box);
    }

    if(clip.kind === "button") {
        return collectListBounds(clip.records, matrix, box);
    }

    const local = clip.kind === "text" ? clip.field.bounds : movieData.bounds[clip.key];
    if(local == null) {
        return box;
    }

    return growBox(box, transformBox(local, matrix));
}

function collectListBounds(clips, matrix, box) {
    let bounds = box;
    for(const clip of clips) {
        bounds = collectBounds(clip, multiply(matrix, clip.matrix), bounds);
    }

    return bounds;
}

function transformBox(local, matrix) {
    const [x0, y0, x1, y1] = local;
    const xs = [];
    const ys = [];
    for(const [x, y] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) {
        xs.push(matrix[0] * x + matrix[2] * y + matrix[4]);
        ys.push(matrix[1] * x + matrix[3] * y + matrix[5]);
    }

    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

function growBox(box, other) {
    if(box == null) {
        return other;
    }

    return [Math.min(box[0], other[0]), Math.min(box[1], other[1]), Math.max(box[2], other[2]), Math.max(box[3], other[3])];
}

// input

export function pointerMove(movie, x, y) {
    const scale = uiData.stageScale;
    movie.mouse.x = x / scale;
    movie.mouse.y = y / scale;

    const target = findButton(movie, x, y);
    if(target === movie.hover) {
        return;
    }

    const old = movie.hover;
    movie.hover = target;
    if(old != null) {
        setButtonState(old, "u");
        fireButton(old, "rollOut");
    }

    if(target != null) {
        setButtonState(target, movie.pressed === target ? "d" : "o");
        playButtonSound(target, "over");
        fireButton(target, "rollOver");
    }

    movie.scene.input.setDefaultCursor(target != null ? "pointer" : "default");
    runQueue(movie);
}

export function pointerDown(movie, x, y) {
    pointerMove(movie, x, y);
    fireMouseDown(movie.root);
    if(movie.hover != null) {
        movie.pressed = movie.hover;
        setButtonState(movie.hover, "d");
        playButtonSound(movie.hover, "down");
    }

    runQueue(movie);
}

export function pointerUp(movie, x, y) {
    pointerMove(movie, x, y);
    const pressed = movie.pressed;
    movie.pressed = null;
    if(pressed == null || pressed !== movie.hover || pressed.removed) {
        return;
    }

    setButtonState(pressed, "o");
    fireButton(pressed, "release");
    runQueue(movie);
}

function findButton(movie, x, y) {
    for(let i = movie.hitList.length - 1; i >= 0; i--) {
        const hit = movie.hitList[i];
        if(!hit.clip.removed && x >= hit.box[0] && x <= hit.box[2] && y >= hit.box[1] && y <= hit.box[3]) {
            return hit.clip;
        }
    }

    return null;
}

function setButtonState(clip, state) {
    clip.state = state;
}

function playButtonSound(clip, state) {
    const sound = clip.sounds[state];
    if(sound != null) {
        clip.movie.scripts.playSound(sound);
    }
}

function fireButton(clip, type) {
    const handlers = { release: clip.onRelease, rollOver: clip.onRollOver, rollOut: clip.onRollOut };
    if(handlers[type] != null) {
        handlers[type]();
    }

    clip.movie.scripts.buttons[clip.key]?.[type]?.(clip);
}

function fireMouseDown(clip) {
    if(clip.removed) {
        return;
    }

    clip.events?.mouseDown?.(clip);
    clip.onMouseDown?.();
    for(const child of clip.children.slice()) {
        fireMouseDown(child);
    }
}

// rendering

export function createMovieView(scene, parent) {
    const container = scene.add.container(0, 0);
    parent.add(container);

    return { scene: scene, container: container, slots: [] };
}

export function renderMovie(movie, bodyColor) {
    const items = [];
    const scale = uiData.stageScale;
    movie.hitList = [];
    collectItems(movie, movie.root, [scale, 0, 0, scale, 0, 0], { alpha: 1, effect: null, body: false, mask: null }, items);

    const view = movie.view;
    const ordered = [];
    const shown = new Set();
    let slotIndex = 0;
    for(const item of items) {
        if(item.clip != null) {
            ordered.push(applyText(movie, item));
            shown.add(item.clip);
            continue;
        }

        if(slotIndex >= view.slots.length) {
            view.slots.push(createSlot(view));
        }

        const slot = view.slots[slotIndex++];
        applyLeaf(slot, item, bodyColor);
        ordered.push(slot.holder);
    }

    for(let i = slotIndex; i < view.slots.length; i++) {
        view.slots[i].holder.setVisible(false);
        ordered.push(view.slots[i].holder);
    }

    for(const clip of movie.texts) {
        if(!shown.has(clip)) {
            clip.textObject.setVisible(false);
            ordered.push(clip.textObject);
        }
    }

    view.container.list.length = 0;
    view.container.list.push(...ordered);
}

function collectItems(movie, clip, matrix, context, items) {
    if(!clip.visible) {
        return;
    }

    const world = multiply(matrix, clip.matrix);
    const effect = getEffect(clip.color) ?? context.effect;
    const inner = {
        alpha: context.alpha * clip.alpha * (clip.color?.[3] ?? 1),
        effect: effect,
        body: context.body || clip.body,
        mask: context.mask
    };

    const collectors = { sprite: collectSprite, button: collectButton, text: collectText, leaf: collectLeaf };
    collectors[clip.kind](movie, clip, world, inner, items);
}

function collectSprite(movie, clip, world, context, items) {
    let mask = null;
    for(const child of clip.children) {
        if(mask != null && child.depth > mask.until) {
            mask = null;
        }

        if(child.clipDepth != null) {
            mask = { until: child.clipDepth, box: collectBounds(child, multiply(world, child.matrix), EMPTY_BOX) };
            continue;
        }

        const childMask = mask == null ? context.mask : intersectBox(context.mask, mask.box);
        collectItems(movie, child, world, Object.assign({}, context, { mask: childMask }), items);
    }
}

function collectButton(movie, clip, world, context, items) {
    let hitBox = null;
    for(const record of clip.records) {
        if(record.states.includes("h")) {
            hitBox = collectBounds(record, multiply(world, record.matrix), hitBox);
        }

        if(record.states.includes(clip.state)) {
            collectItems(movie, record, world, context, items);
        }
    }

    if(hitBox != null) {
        movie.hitList.push({ clip: clip, box: hitBox });
    }
}

function collectText(movie, clip, world, context, items) {
    items.push({ clip: clip, matrix: world, alpha: context.alpha });
}

function collectLeaf(movie, clip, world, context, items) {
    let key = clip.key;
    if(movieData.pieces[key] == null) {
        key = `${clip.key}_${clip.ratio}`;
    }

    items.push({ key: key, matrix: world, alpha: context.alpha, effect: context.effect, body: context.body, mask: context.mask });
}

function intersectBox(box, other) {
    if(box == null) {
        return other;
    }

    return [Math.max(box[0], other[0]), Math.max(box[1], other[1]), Math.min(box[2], other[2]), Math.min(box[3], other[3])];
}

function getEffect(color) {
    if(color == null) {
        return null;
    }

    const mult = [color[0], color[1], color[2]];
    const add = [color[4], color[5], color[6]];
    if(isNear(mult, 1, 0.01) && isNear(add, 0, 1)) {
        return null;
    }

    if(isNear(mult, 0, 0.01)) {
        return { mode: Phaser.TintModes.FILL, color: toColor(add[0], add[1], add[2]) };
    }

    if(isScreen(mult, add)) {
        return { mode: Phaser.TintModes.SCREEN, color: toColor(add[0], add[1], add[2]) };
    }

    if(isNear(add, 0, 1)) {
        return { mode: Phaser.TintModes.MULTIPLY, color: toColor(mult[0] * 255, mult[1] * 255, mult[2] * 255) };
    }

    return null;
}

function isNear(values, target, tolerance) {
    for(const value of values) {
        if(Math.abs(value - target) >= tolerance) {
            return false;
        }
    }

    return true;
}

function isScreen(mult, add) {
    for(let i = 0; i < 3; i++) {
        if(Math.abs(mult[i] - (1 - add[i] / 255)) >= 0.02) {
            return false;
        }
    }

    return true;
}

function toColor(red, green, blue) {
    return (toChannel(red) << 16) | (toChannel(green) << 8) | toChannel(blue);
}

function toChannel(value) {
    return Math.max(0, Math.min(255, Math.round(value)));
}

function createSlot(view) {
    const holder = view.scene.add.container(0, 0);
    const image = view.scene.add.image(0, 0, "icefishing");
    image.setOrigin(0, 0);
    holder.add(image);
    view.container.add(holder);

    return { holder, image };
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

function pickBand(piece, scale) {
    const band = Math.max(0, Math.floor(2 * Math.log2(piece.max / scale) + 1e-6));
    for(const option of [band, band - 1, band + 1, band - 2]) {
        if(piece.bands[option] != null) {
            return option;
        }
    }

    for(const band in piece.bands) {
        return Number(band);
    }

    return 0;
}

function applyLeaf(slot, leaf, bodyColor) {
    const piece = movieData.pieces[leaf.key];
    if(piece == null || leaf.alpha <= 0) {
        slot.holder.setVisible(false);
        return;
    }

    const parts = decompose(leaf.matrix);
    const band = pickBand(piece, Math.abs(parts.scaleX));
    const info = piece.bands[band];
    const cos = Math.cos(parts.inner);
    const sin = Math.sin(parts.inner);
    slot.holder.setVisible(true);
    slot.holder.setPosition(leaf.matrix[4], leaf.matrix[5]);
    slot.holder.setRotation(parts.outer);
    slot.holder.setScale(parts.scaleX, parts.scaleY);

    const image = slot.image;
    image.setFrame(`${leaf.key}/${band}`);
    image.setRotation(parts.inner);
    image.setScale(1 / info.res);
    image.setPosition(cos * info.x - sin * info.y, sin * info.x + cos * info.y);
    image.setAlpha(Math.min(1, leaf.alpha));
    applyTint(image, leaf, bodyColor);
    slot.holder.setVisible(applyMask(image, leaf, parts, info));
}

function applyTint(image, leaf, bodyColor) {
    if(leaf.body) {
        image.setTint(bodyColor);
        image.setTintMode(Phaser.TintModes.FILL);

        return;
    }

    if(leaf.effect != null) {
        image.setTint(leaf.effect.color);
        image.setTintMode(leaf.effect.mode);

        return;
    }

    image.clearTint();
    image.setTintMode(Phaser.TintModes.MULTIPLY);
}

function applyMask(image, leaf, parts, info) {
    const flat = Math.abs(parts.outer) < 1e-4 && Math.abs(parts.inner) < 1e-4;
    if(leaf.mask == null || !flat) {
        image.setCrop();
        return true;
    }

    const [left, top, right, bottom] = leaf.mask;
    const originX = leaf.matrix[4] + parts.scaleX * info.x;
    const originY = leaf.matrix[5] + parts.scaleY * info.y;
    const unitX = parts.scaleX / info.res;
    const unitY = parts.scaleY / info.res;
    const cropX = [(left - originX) / unitX, (right - originX) / unitX].sort((first, second) => first - second);
    const cropY = [(top - originY) / unitY, (bottom - originY) / unitY].sort((first, second) => first - second);
    const frameWidth = image.frame.width;
    const frameHeight = image.frame.height;
    const x0 = Math.max(0, cropX[0]);
    const y0 = Math.max(0, cropY[0]);
    const x1 = Math.min(frameWidth, cropX[1]);
    const y1 = Math.min(frameHeight, cropY[1]);

    if(x1 <= x0 || y1 <= y0) {
        return false;
    }

    image.setCrop(x0, y0, x1 - x0, y1 - y0);

    return true;
}

// text fields

function applyText(movie, item) {
    const clip = item.clip;
    const field = clip.field;
    const parts = decompose(item.matrix);
    const fontScale = Math.max(0.25, Math.round(Math.abs(parts.scaleY) * 4) / 4);
    const label = clip.textObject ?? createText(movie, clip);
    if(label.fontScale !== fontScale) {
        setTextScale(label, field, fontScale);
    }

    if(label.text !== String(clip.text)) {
        label.setText(String(clip.text));
    }

    const [x0, y0, x1] = field.bounds;
    const anchors = { left: [x0 + 2, 0], right: [x1 - 2, 1], center: [(x0 + x1) / 2, 0.5], justify: [x0 + 2, 0] };
    const [localX, originX] = anchors[field.align];
    const localY = y0 + 2;
    const matrix = item.matrix;
    label.setOrigin(originX, 0);
    label.setPosition(matrix[0] * localX + matrix[2] * localY + matrix[4], matrix[1] * localX + matrix[3] * localY + matrix[5]);
    label.setScale(parts.scaleX / fontScale, parts.scaleY / fontScale);
    label.setRotation(parts.outer + parts.inner);
    label.setAlpha(Math.min(1, item.alpha));
    label.setVisible(true);

    return label;
}

function createText(movie, clip) {
    const field = clip.field;
    const label = movie.scene.add.text(0, 0, String(clip.text), {
        fontFamily: field.font,
        color: field.color,
        align: field.align === "justify" ? "left" : field.align
    });
    label.fontScale = 0;
    movie.view.container.add(label);
    movie.texts.add(clip);
    clip.textObject = label;

    return label;
}

function setTextScale(label, field, fontScale) {
    label.fontScale = fontScale;
    label.setFontSize(`${field.size * fontScale}px`);
    label.setLineSpacing(field.leading * fontScale);
    if(field.wrap) {
        label.setWordWrapWidth((field.bounds[2] - field.bounds[0] - 4) * fontScale, true);
    }
}
