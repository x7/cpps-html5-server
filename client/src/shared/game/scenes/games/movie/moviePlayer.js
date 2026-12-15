import Phaser from "phaser";

const IDENTITY = [1, 0, 0, 1, 0, 0];
const EMPTY_BOX = null;
const SHADOW_PAD = 4;
export const DYNAMIC = 16384;
const EMPTY_TIMELINE = { states: [new Map()], total: 1, labels: {}, sounds: {}, stops: new Set() };
const timelines = new Map();
const alphaMaps = new Map();
let placeCounter = 1;
let uiData = null;
let movieData = null;
let assetKey = "";

export function useMovie(ui, movie, key) {
    uiData = ui;
    assetKey = key;
    if(movieData === movie) {
        return;
    }

    movieData = movie;
    timelines.clear();
    alphaMaps.clear();
}

function groupKey(group) {
    return assetKey + group;
}

// timelines

function getTimeline(spriteKey) {
    if(spriteKey == null) {
        return EMPTY_TIMELINE;
    }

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
        labels: lowerKeys(raw.labels ?? {}),
        sounds: raw.sounds ?? {},
        stops: new Set(raw.stops ?? [])
    };
    timelines.set(spriteKey, timeline);

    return timeline;
}

function lowerKeys(labels) {
    return Object.fromEntries(Object.entries(labels).map(([name, frame]) => [name.toLowerCase(), frame]));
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
    for(const field of ["c", "m", "cx", "r", "n", "cd", "b", "gl"]) {
        if(placement[field] != null) {
            fields[field] = placement[field];
        }
    }

    return fields;
}

function kindOf(key) {
    if(key == null || movieData.sprites[key] != null) {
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

function libraryOf(key, parent) {
    for(const [prefix, library] of Object.entries(movieData.libraries)) {
        if(library.root === key) {
            return prefix;
        }
    }

    if(key == null) {
        return parent?.library ?? "";
    }

    return /^[A-Z]*/.exec(key)[0];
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
        library: libraryOf(entry.c, parent),
        placeId: entry.pid,
        placeFrame: entry.pf,
        name: entry.n ?? null,
        matrix: entry.m.slice(),
        props: null,
        color: entry.cx ?? null,
        ratio: entry.r ?? 0,
        clipDepth: entry.cd ?? null,
        body: entry.b === 1,
        glow: entry.gl === 1,
        bodyColor: null,
        tint: null,
        dynamic: entry.dynamic === true,
        scripted: false,
        removed: false,
        visible: true,
        alpha: 1,
        frame: 1,
        playing: true,
        children: [],
        detached: new Set(),
        vars: {},
        events: null
    };

    if(parent != null && parent.kind === "sprite" && !clip.dynamic) {
        clip.events = getEvents(movie, `${parent.sprite}:${entry.pf}:${depth}`);
    }

    setupClip(clip);

    return clip;
}

function getEvents(movie, key) {
    const data = movieData.scripts.events[key];
    if(data == null) {
        return null;
    }

    const events = {};
    for(const [type, ops] of Object.entries(data)) {
        events[type] = ops === "custom" ? movie.scripts.clipEvents[key]?.[type] : (clip) => runOps(clip, ops);
    }

    return events;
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
        initFieldVar(clip);

        return;
    }

    if(clip.kind === "button") {
        setupButton(clip);
    }
}

function initFieldVar(clip) {
    const name = clip.field.var;
    if(name != null && clip.parent.vars[name] === undefined) {
        clip.parent.vars[name] = clip.text;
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
        if(!clip.removed) {
            load(clip);
        }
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
    const key = `${clip.sprite}:${clip.frame}`;
    const ops = movieData.scripts.frames[key];
    if(ops == null) {
        return;
    }

    const script = ops === "custom" ? clip.movie.scripts.frames[key] : (target) => runOps(target, ops);
    const frame = clip.frame;
    const sprite = clip.sprite;
    clip.movie.queue.push(() => {
        if(clip.removed || clip.frame !== frame || clip.sprite !== sprite) {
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
        if(child.dynamic) {
            kept.push(child);
            continue;
        }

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
        if(keptDepths.has(depth) || clip.detached.has(entry.pid)) {
            continue;
        }

        kept.push(createClip(clip.movie, clip, entry, depth));
    }

    sortChildren(kept);
    clip.children = kept;
}

function sortChildren(children) {
    children.sort((first, second) => first.depth - second.depth);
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

// script ops

const BUILTIN_OPS = {
    stop: (clip, path) => stop(resolvePath(clip, path)),
    play: (clip, path) => play(resolvePath(clip, path)),
    nextFrame: (clip, path) => nextFrame(resolvePath(clip, path)),
    goto: (clip, path, frame, playing) => gotoFrame(resolvePath(clip, path), frame, playing),
    hide: (clip) => {
        clip.visible = false;
    },
    text: (clip, path, parts) => setText(resolvePath(clip, path), joinText(parts)),
    load: (clip, path, media) => loadMovie(resolvePath(clip, path), media),
    stopRandom: (clip, range, base) => gotoAndStop(clip, random(range) + base),
    playRandom: (clip, range, base) => gotoAndPlay(clip, random(range) + base),
    removeSelf: (clip) => {
        stop(clip);
        removeMovieClip(clip);
    }
};

function joinText(parts) {
    return parts.map(([kind, value]) => kind === "t" ? getLocaleText(value) : value).join("");
}

function runOps(clip, ops) {
    for(const [name, ...args] of ops) {
        const handler = BUILTIN_OPS[name] ?? clip.movie.scripts.ops[name];
        handler(clip, ...args);
    }
}

function gotoFrame(clip, frame, playing) {
    if(playing) {
        gotoAndPlay(clip, frame);
        return;
    }

    gotoAndStop(clip, frame);
}

export function resolvePath(clip, path) {
    let current = clip;
    for(const name of path.split(".")) {
        if(current == null || name === "") {
            continue;
        }

        current = name === "_parent" ? current.parent : findNamedChild(current, name);
    }

    return current;
}

export function getLocaleText(id, upper) {
    const text = uiData.strings[id] ?? "";
    if(upper) {
        return text.toUpperCase();
    }

    return text;
}

export function random(range) {
    return Math.floor(Math.random() * range);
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
    jumpTo(clip, frame, false);
}

export function gotoAndPlay(clip, frame) {
    jumpTo(clip, frame, true);
}

function jumpTo(clip, frame, playing) {
    if(clip == null || clip.kind !== "sprite") {
        return;
    }

    clip.playing = playing;
    const target = resolveFrame(clip, frame);
    if(target === clip.frame) {
        return;
    }

    enterFrame(clip, target);
}

export function nextFrame(clip) {
    if(clip == null) {
        return;
    }

    gotoAndStop(clip, clip.frame + 1);
}

function resolveFrame(clip, frame) {
    if(typeof frame === "string") {
        return getTimeline(clip.sprite).labels[frame.toLowerCase()] ?? clip.frame;
    }

    return frame;
}

export function loadMovie(clip, rootName) {
    if(clip == null) {
        return;
    }

    for(const child of clip.children) {
        removeClip(child);
    }

    clip.children = [];
    clip.detached = new Set();
    clip.vars = {};
    clip.onEnterFrame = null;
    clip.kind = "sprite";
    clip.sprite = rootName;
    clip.library = libraryOf(rootName, clip.parent);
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
    if(clip.onEnterFrame != null) {
        clip.onEnterFrame(clip);
    }

    for(const child of clip.children.slice()) {
        runEnterFrames(child);
    }
}

// dynamic clips

export function createEmptyMovieClip(parent, name, depth) {
    return addDynamic(parent, null, name, depth);
}

export function attachMovie(parent, exportName, name, depth) {
    const key = movieData.libraries[parent.library].exports[exportName];

    return addDynamic(parent, key, name, depth);
}

export function duplicateMovieClip(clip, name, depth) {
    if(clip == null || clip.parent == null) {
        return null;
    }

    const copy = addDynamic(clip.parent, clip.key, name, depth, clip);
    copy.color = clip.color;

    return copy;
}

function addDynamic(parent, key, name, depth, source) {
    const realDepth = depth + DYNAMIC;
    clearDepth(parent, realDepth);

    const matrix = source == null ? IDENTITY : source.matrix;
    const clip = createClip(parent.movie, parent, { c: key, m: matrix, n: name, pid: 0, pf: 1, dynamic: true }, realDepth);
    if(source != null) {
        clip.events = source.events;
        queueLoad(clip);
    }

    parent.children.push(clip);
    sortChildren(parent.children);

    return clip;
}

function clearDepth(parent, depth) {
    const old = parent.children.find((child) => child.depth === depth);
    if(old == null) {
        return;
    }

    removeClip(old);
    parent.children.splice(parent.children.indexOf(old), 1);
}

export function removeMovieClip(clip) {
    if(clip == null || clip.removed || !clip.dynamic || clip.parent == null) {
        return;
    }

    removeClip(clip);
    const siblings = clip.parent.children;
    siblings.splice(siblings.indexOf(clip), 1);
}

function detach(clip) {
    if(clip.dynamic) {
        return;
    }

    clip.parent.detached.add(clip.placeId);
    clip.dynamic = true;
}

export function swapToDepth(clip, depth) {
    if(clip?.parent == null || !Number.isFinite(depth)) {
        return;
    }

    const realDepth = depth + DYNAMIC;
    const other = clip.parent.children.find((child) => child.depth === realDepth);
    if(other != null && other !== clip) {
        swapDepths(clip, other);
        return;
    }

    detach(clip);
    clip.depth = realDepth;
    sortChildren(clip.parent.children);
}

export function swapDepths(clip, target) {
    if(clip == null || target == null || clip.parent !== target.parent) {
        return;
    }

    detach(clip);
    detach(target);

    const depth = clip.depth;
    clip.depth = target.depth;
    target.depth = depth;
    sortChildren(clip.parent.children);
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

export function findNamedChild(clip, name) {
    let found = null;
    for(const child of clip.children) {
        if(child.name === name) {
            found = child;
        }
    }

    return found;
}

export function getMouse(clip) {
    const { x, y } = clip.movie.mouse;
    const inverse = invert(worldMatrix(clip));

    return [inverse[0] * x + inverse[2] * y + inverse[4], inverse[1] * x + inverse[3] * y + inverse[5]];
}

export function getSize(clip) {
    const box = collectBounds(clip, clip.matrix, EMPTY_BOX);

    return box == null ? [0, 0] : [box[2] - box[0], box[3] - box[1]];
}

export function hasFrame(clip, frame) {
    if(typeof frame === "string") {
        return getTimeline(clip.sprite).labels[frame.toLowerCase()] != null;
    }

    return frame >= 1;
}

export function getTotalFrames(clip) {
    return getTimeline(clip.sprite).total;
}

function getProps(clip) {
    if(clip.props != null) {
        return clip.props;
    }

    const [a, b, c, d, x, y] = clip.matrix;
    const flip = a * d - b * c < 0 ? -1 : 1;
    clip.props = {
        x: x,
        y: y,
        xscale: Math.hypot(a, b) * 100,
        yscale: Math.hypot(c, d) * 100 * flip,
        rotation: Math.atan2(b, a) * 180 / Math.PI
    };

    return clip.props;
}

function setProp(clip, name, value) {
    const props = getProps(clip);
    props[name] = value;
    if(name === "rotation") {
        props.rotation = normalizeAngle(value);
    }

    const angle = props.rotation * Math.PI / 180;
    const xscale = props.xscale / 100;
    const yscale = props.yscale / 100;
    clip.matrix = [Math.cos(angle) * xscale, Math.sin(angle) * xscale, -Math.sin(angle) * yscale, Math.cos(angle) * yscale, props.x, props.y];
    clip.scripted = true;
}

function normalizeAngle(value) {
    let angle = value % 360;
    if(angle > 180) {
        angle -= 360;
    }

    if(angle < -180) {
        angle += 360;
    }

    return angle;
}

export function getX(clip) {
    return clip?.matrix[4];
}

export function getY(clip) {
    return clip?.matrix[5];
}

export function setX(clip, value) {
    setPosition(clip, 4, "x", value);
}

export function setY(clip, value) {
    setPosition(clip, 5, "y", value);
}

function setPosition(clip, idx, name, value) {
    if(clip == null || !Number.isFinite(value)) {
        return;
    }

    clip.matrix[idx] = value;
    if(clip.props != null) {
        clip.props[name] = value;
    }

    clip.scripted = true;
}

export function getRotation(clip) {
    return readProp(clip, "rotation");
}

export function setRotation(clip, value) {
    writeProp(clip, "rotation", value);
}

export function getXScale(clip) {
    return readProp(clip, "xscale");
}

export function setXScale(clip, value) {
    writeProp(clip, "xscale", value);
}

export function getYScale(clip) {
    return readProp(clip, "yscale");
}

export function setYScale(clip, value) {
    writeProp(clip, "yscale", value);
}

function readProp(clip, name) {
    if(clip == null) {
        return undefined;
    }

    return getProps(clip)[name];
}

function writeProp(clip, name, value) {
    if(clip == null || !Number.isFinite(value)) {
        return;
    }

    setProp(clip, name, value);
}

export function getAlpha(clip) {
    if(clip == null) {
        return undefined;
    }

    return clip.alpha * 100;
}

export function setAlpha(clip, value) {
    if(clip == null || !Number.isFinite(value)) {
        return;
    }

    clip.alpha = value / 100;
}

export function setText(clip, value) {
    if(clip == null) {
        return;
    }

    clip.text = value;
    if(clip.field?.var != null) {
        clip.parent.vars[clip.field.var] = value;
    }
}

export function setTextColor(clip, color) {
    clip.field = Object.assign({}, clip.field, { color: color });
    clip.textObject?.first.setColor(color);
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

// shape hit tests

export function hitTestPoint(clip, x, y) {
    if(clip == null || clip.removed) {
        return false;
    }

    const parentMatrix = clip.parent == null ? IDENTITY : worldMatrix(clip.parent);

    return pointInClip(clip, multiply(parentMatrix, clip.matrix), x, y);
}

function pointInClip(clip, matrix, x, y) {
    if(clip.kind === "sprite") {
        return pointInList(clip.children, matrix, x, y);
    }

    if(clip.kind === "button") {
        return pointInList(clip.records, matrix, x, y);
    }

    if(clip.kind !== "leaf") {
        return false;
    }

    const local = movieData.bounds[clip.key];
    if(local == null) {
        return false;
    }

    const box = transformBox(local, matrix);
    if(x < box[0] || x > box[2] || y < box[1] || y > box[3]) {
        return false;
    }

    return pieceAlpha(clip, invert(matrix), x, y) >= 64;
}

function pointInList(clips, matrix, x, y) {
    for(const clip of clips) {
        if(pointInClip(clip, multiply(matrix, clip.matrix), x, y)) {
            return true;
        }
    }

    return false;
}

function pieceAlpha(clip, inverse, x, y) {
    const key = leafKey(clip);
    const piece = movieData.pieces[key];
    if(piece == null) {
        return 0;
    }

    const band = pickBand(piece, piece.max);
    const info = piece.bands[band];
    const localX = inverse[0] * x + inverse[2] * y + inverse[4];
    const localY = inverse[1] * x + inverse[3] * y + inverse[5];
    if(!clip.movie.scene.textures.exists(groupKey(piece.g))) {
        return 0;
    }

    const map = getAlphaMap(clip.movie.scene, groupKey(piece.g), `${key}/${band}`);
    const pixelX = Math.floor((localX - info.x) * info.res);
    const pixelY = Math.floor((localY - info.y) * info.res);
    if(pixelX < 0 || pixelY < 0 || pixelX >= map.width || pixelY >= map.height) {
        return 0;
    }

    return map.data[pixelY * map.width + pixelX];
}

function getAlphaMap(scene, textureKey, frameName) {
    const cached = alphaMaps.get(frameName);
    if(cached != null) {
        return cached;
    }

    const frame = scene.textures.getFrame(textureKey, frameName);
    const canvas = document.createElement("canvas");
    canvas.width = frame.width;
    canvas.height = frame.height;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(frame.source.image, frame.cutX, frame.cutY, frame.width, frame.height, 0, 0, frame.width, frame.height);

    const pixels = context.getImageData(0, 0, frame.width, frame.height).data;
    const data = new Uint8Array(frame.width * frame.height);
    for(let i = 0; i < data.length; i++) {
        data[i] = pixels[i * 4 + 3];
    }

    const map = { width: frame.width, height: frame.height, data: data };
    alphaMaps.set(frameName, map);

    return map;
}

function leafKey(clip) {
    if(movieData.pieces[clip.key] != null) {
        return clip.key;
    }

    return `${clip.key}_${clip.ratio}`;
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

function mouseEvent(clip, type) {
    if(clip.removed) {
        return;
    }

    clip.events?.[type]?.(clip);
    for(const child of clip.children ?? []) {
        mouseEvent(child, type);
    }
}

export function pointerDown(movie, x, y) {
    pointerMove(movie, x, y);
    mouseEvent(movie.root, "mouseDown");
    if(movie.hover != null) {
        movie.pressed = movie.hover;
        setButtonState(movie.hover, "d");
        playButtonSound(movie.hover, "down");
        fireButton(movie.hover, "press");
    }

    runQueue(movie);
}

export function pointerUp(movie, x, y) {
    pointerMove(movie, x, y);
    mouseEvent(movie.root, "mouseUp");
    runQueue(movie);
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
    const handlers = { release: clip.onRelease, press: clip.onPress, rollOver: clip.onRollOver, rollOut: clip.onRollOut };
    if(handlers[type] != null) {
        handlers[type](clip);
    }

    clip.movie.scripts.buttons[clip.key]?.[type]?.(clip);
}

// rendering

export function createMovieView(scene, parent) {
    const container = scene.add.container(0, 0);
    parent.add(container);

    return { scene: scene, container: container, slots: [], maskGroups: new Map(), tintGroups: new Map(), missing: new Set(), used: new Set() };
}

export function renderMovie(movie, bodyColor) {
    const items = [];
    movie.view.missing.clear();
    movie.view.used.clear();
    const scale = uiData.stageScale;
    const screen = [0, 0, uiData.width, uiData.height];
    movie.hitList = [];
    collectItems(movie, movie.root, [scale, 0, 0, scale, 0, 0], { alpha: 1, effect: null, body: false, bodyColor: bodyColor, mask: null, shape: null, tint: null, outline: false, screen: screen }, items);

    const view = movie.view;
    const ordered = [];
    const shown = new Set();
    const groups = new Set();
    let slotIndex = 0;
    startTintGroups(view);
    for(const item of items) {
        const list = item.tint == null ? ordered : getTintList(view, item.tint, ordered);
        if(item.clip != null) {
            list.push(applyText(movie, item));
            shown.add(item.clip);
            continue;
        }

        if(item.shape != null) {
            addMaskedLeaf(view, item, groups, list);
            continue;
        }

        if(slotIndex >= view.slots.length) {
            view.slots.push(createSlot(view));
        }

        const slot = view.slots[slotIndex++];
        applyLeaf(view, slot, item);
        list.push(slot.holder);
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

    finishMaskGroups(view, groups, ordered);
    finishTintGroups(view, ordered);
    view.container.list.length = 0;
    view.container.list.push(...ordered);
}

// colour transforms on a whole clip

function startTintGroups(view) {
    for(const group of view.tintGroups.values()) {
        group.used = false;
        group.container.list.length = 0;
    }
}

function getTintList(view, clip, ordered) {
    const group = view.tintGroups.get(clip) ?? createTintGroup(view, clip);
    if(!group.used) {
        group.used = true;
        group.filter.colorMatrix.set(tintMatrix(clip.tint));
        group.container.setVisible(true);
        ordered.push(group.container);
    }

    return group.container.list;
}

function createTintGroup(view, clip) {
    const container = view.scene.add.container(0, 0);
    view.container.add(container);
    container.enableFilters();

    const group = { container: container, filter: container.filters.external.addColorMatrix(), used: false };
    view.tintGroups.set(clip, group);

    return group;
}

function tintMatrix(tint) {
    const [red, green, blue] = tint.mult;
    const [redAdd, greenAdd, blueAdd] = tint.add;

    return [red, 0, 0, 0, redAdd, 0, green, 0, 0, greenAdd, 0, 0, blue, 0, blueAdd, 0, 0, 0, 1, 0];
}

function finishTintGroups(view, ordered) {
    for(const [clip, group] of view.tintGroups) {
        if(clip.removed) {
            group.container.list.length = 0;
            group.container.destroy();
            view.tintGroups.delete(clip);
            continue;
        }

        if(!group.used) {
            group.container.setVisible(false);
            ordered.push(group.container);
        }
    }
}

// shape masks

function addMaskedLeaf(view, item, groups, ordered) {
    const group = getMaskGroup(view, item.shape.clip);
    if(!groups.has(group)) {
        groups.add(group);
        group.used = 0;
        group.container.setVisible(true);
        ordered.push(group.container);
        applyLeaf(view, group.maskSlot, { key: leafKey(item.shape.clip), matrix: item.shape.world, alpha: 1, effect: null, body: false, mask: null });
    }

    if(group.used >= group.slots.length) {
        group.slots.push(createGroupSlot(view, group.container));
    }

    const slot = group.slots[group.used++];
    applyLeaf(view, slot, item);
}

function getMaskGroup(view, maskClip) {
    const cached = view.maskGroups.get(maskClip);
    if(cached != null) {
        return cached;
    }

    const container = view.scene.add.container(0, 0);
    view.container.add(container);
    const maskHolder = view.scene.make.container({ x: 0, y: 0 }, false);
    const maskImage = view.scene.make.image({ key: "__DEFAULT" }, false);
    maskImage.setOrigin(0, 0);
    maskHolder.add(maskImage);
    container.enableFilters();
    container.filters.external.addMask(maskHolder);

    const group = { container: container, maskSlot: { holder: maskHolder, image: maskImage }, slots: [], used: 0 };
    view.maskGroups.set(maskClip, group);

    return group;
}

function createGroupSlot(view, container) {
    const holder = view.scene.add.container(0, 0);
    const image = view.scene.add.image(0, 0, "__DEFAULT");
    image.setOrigin(0, 0);
    holder.add(image);
    container.add(holder);

    return { holder, image };
}

function finishMaskGroups(view, groups, ordered) {
    for(const [maskClip, group] of view.maskGroups) {
        if(maskClip.removed) {
            group.container.destroy();
            group.maskSlot.holder.destroy();
            view.maskGroups.delete(maskClip);
            continue;
        }

        if(!groups.has(group)) {
            group.container.setVisible(false);
            ordered.push(group.container);
            continue;
        }

        for(let i = group.used; i < group.slots.length; i++) {
            group.slots[i].holder.setVisible(false);
        }
    }
}

function collectItems(movie, clip, matrix, context, items) {
    if(!clip.visible || clip.alpha <= 0) {
        return;
    }

    const world = multiply(matrix, clip.matrix);
    const effect = getEffect(clip.color) ?? context.effect;
    const inner = {
        alpha: context.alpha * clip.alpha * (clip.color?.[3] ?? 1),
        effect: effect,
        body: context.body || clip.body,
        bodyColor: clip.bodyColor ?? context.bodyColor,
        mask: context.mask,
        shape: context.shape,
        tint: clip.tint == null ? context.tint : clip,
        outline: context.outline,
        screen: context.screen
    };

    const collect = { sprite: collectSprite, button: collectButton, text: collectText, leaf: collectLeaf }[clip.kind];
    if(clip.glow && !context.outline) {
        collect(movie, clip, world, Object.assign({}, inner, { outline: true }), items);
    }

    collect(movie, clip, world, inner, items);
}

function collectSprite(movie, clip, world, context, items) {
    addSpriteHit(movie, clip, world);

    let mask = null;
    for(const child of clip.children) {
        if(mask != null && child.depth > mask.until) {
            mask = null;
        }

        if(child.clipDepth != null) {
            mask = createMask(child, multiply(world, child.matrix));
            continue;
        }

        collectItems(movie, child, world, maskedContext(context, mask), items);
    }
}

function addSpriteHit(movie, clip, world) {
    if(clip.onRelease == null && clip.onPress == null) {
        return;
    }

    const box = collectBounds(clip, world, EMPTY_BOX);
    if(box != null) {
        movie.hitList.push({ clip: clip, box: box });
    }
}

function createMask(clip, world) {
    if(clip.kind === "leaf" && !rectShapes().has(clip.key)) {
        return { until: clip.clipDepth, box: null, shape: { clip: clip, world: world } };
    }

    return { until: clip.clipDepth, box: collectBounds(clip, world, EMPTY_BOX), shape: null };
}

function rectShapes() {
    movieData.rectSet ??= new Set(movieData.rects);

    return movieData.rectSet;
}

function maskedContext(context, mask) {
    if(mask == null) {
        return context;
    }

    if(mask.shape != null) {
        return Object.assign({}, context, { shape: mask.shape });
    }

    return Object.assign({}, context, { mask: intersectBox(context.mask, mask.box) });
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
    if(context.outline) {
        return;
    }

    items.push({ clip: clip, matrix: world, alpha: context.alpha, tint: context.tint });
}

function collectLeaf(movie, clip, world, context, items) {
    const key = leafKey(clip);
    const local = movieData.bounds[clip.key];
    if(local != null && isOffscreen(transformBox(local, world), context.screen)) {
        return;
    }

    const leaf = { key: key, matrix: world, alpha: context.alpha, effect: context.effect, body: context.body, bodyColor: context.bodyColor, mask: context.mask, shape: context.shape, tint: context.tint };
    if(context.outline) {
        Object.assign(leaf, { key: key + "g", effect: null, body: false });
    }

    items.push(leaf);
}

function isOffscreen(box, screen) {
    return box[2] < screen[0] || box[0] > screen[2] || box[3] < screen[1] || box[1] > screen[3];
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
    const image = view.scene.add.image(0, 0, "__DEFAULT");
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

function applyLeaf(view, slot, leaf) {
    const piece = movieData.pieces[leaf.key];
    if(piece == null || piece.hit || leaf.alpha <= 0) {
        slot.holder.setVisible(false);
        return;
    }

    const textureKey = groupKey(piece.g);
    if(!view.scene.textures.exists(textureKey)) {
        view.missing.add(piece.g);
        slot.holder.setVisible(false);

        return;
    }

    view.used.add(piece.g);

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
    image.setTexture(textureKey, `${leaf.key}/${band}`);
    image.setRotation(parts.inner);
    image.setScale(1 / info.res);
    image.setPosition(cos * info.x - sin * info.y, sin * info.x + cos * info.y);
    image.setAlpha(Math.min(1, leaf.alpha));
    applyTint(image, leaf);
    slot.holder.setVisible(applyMask(image, leaf, info));
}

function applyTint(image, leaf) {
    if(leaf.body) {
        image.setTint(leaf.bodyColor);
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

function applyMask(image, leaf, info) {
    if(leaf.mask == null) {
        image.setCrop();
        return true;
    }

    const inverse = invert(leaf.matrix);
    const [left, top, right, bottom] = leaf.mask;
    const xs = [];
    const ys = [];
    for(const [x, y] of [[left, top], [right, top], [left, bottom], [right, bottom]]) {
        xs.push((inverse[0] * x + inverse[2] * y + inverse[4] - info.x) * info.res);
        ys.push((inverse[1] * x + inverse[3] * y + inverse[5] - info.y) * info.res);
    }

    const x0 = Math.max(0, Math.min(...xs));
    const y0 = Math.max(0, Math.min(...ys));
    const x1 = Math.min(image.frame.width, Math.max(...xs));
    const y1 = Math.min(image.frame.height, Math.max(...ys));
    if(x1 <= x0 || y1 <= y0) {
        return false;
    }

    image.setCrop(x0, y0, x1 - x0, y1 - y0);

    return true;
}

export function destroyMasks(view) {
    for(const group of view.maskGroups.values()) {
        group.maskSlot.holder.destroy();
    }

    view.maskGroups.clear();
}

export function listGroups() {
    const groups = new Set();
    for(const piece of Object.values(movieData.pieces)) {
        groups.add(piece.g);
    }

    return groups;
}

export function releaseGroup(movie, group) {
    const textureKey = groupKey(group);
    for(const slot of movie.view.slots) {
        if(slot.image.active && slot.image.texture.key === textureKey) {
            slot.image.setTexture("__DEFAULT");
            slot.holder.setVisible(false);
        }
    }

    for(const frameName of alphaMaps.keys()) {
        if(movieData.pieces[frameName.split("/")[0]]?.g === group) {
            alphaMaps.delete(frameName);
        }
    }

    movie.scene.textures.remove(textureKey);
}

// text fields

function applyText(movie, item) {
    const clip = item.clip;
    const field = clip.field;
    const parts = decompose(item.matrix);
    const fontScale = Math.max(0.25, Math.round(Math.abs(parts.scaleY) * 4) / 4);
    const holder = clip.textObject ?? createText(movie, clip);
    const label = holder.first;
    if(label.fontScale !== fontScale) {
        setTextScale(label, field, fontScale);
    }

    const value = readFieldText(movie, clip);
    if(label.text !== value) {
        label.setText(value);
    }

    const [x0, y0, x1] = field.bounds;
    const edge = getTextEdge(field);
    const anchors = { left: [x0 + 2 - edge, 0], right: [x1 - 2 + edge, 1], center: [(x0 + x1) / 2, 0.5], justify: [x0 + 2 - edge, 0] };
    const [localX, originX] = anchors[field.align];
    const localY = y0 + 2 - edge;
    const { matrix } = item;
    const cos = Math.cos(parts.inner);
    const sin = Math.sin(parts.inner);
    label.setOrigin(originX, 0);
    label.setPosition(cos * localX - sin * localY, sin * localX + cos * localY);
    label.setRotation(parts.inner);
    label.setScale(1 / fontScale);
    label.setAlpha(Math.min(1, item.alpha));

    holder.setPosition(matrix[4], matrix[5]);
    holder.setRotation(parts.outer);
    holder.setScale(parts.scaleX, parts.scaleY);
    holder.setVisible(true);

    return holder;
}

function readFieldText(movie, clip) {
    if(clip.field.var == null) {
        return String(clip.text);
    }

    return String(clip.parent.vars[clip.field.var] ?? "");
}

function createText(movie, clip) {
    const field = clip.field;
    const label = movie.scene.add.text(0, 0, String(clip.text), {
        fontFamily: field.font,
        color: field.color,
        align: field.align === "justify" ? "left" : field.align
    });
    label.fontScale = 0;
    const holder = movie.scene.add.container(0, 0, [label]);
    movie.view.container.add(holder);
    movie.texts.add(clip);
    clip.textObject = holder;

    return holder;
}

function setTextScale(label, field, fontScale) {
    label.fontScale = fontScale;
    label.setFontSize(`${field.size * fontScale}px`);
    setTextEffects(label, field, fontScale);
    label.setLineSpacing(field.leading * fontScale);
    if(field.wrap) {
        label.setWordWrapWidth((field.bounds[2] - field.bounds[0] - 4) * fontScale, true);
    }
}

function getTextEdge(field) {
    const outline = (field.stroke?.[0] ?? 0) / 2;

    return field.shadow == null ? outline : outline + SHADOW_PAD;
}

function setTextEffects(label, field, fontScale) {
    if(field.stroke != null) {
        const [width, color] = field.stroke;
        label.setStroke(color, width * fontScale);
    }

    if(field.shadow != null) {
        const [x, y, color] = field.shadow;
        label.setShadow(x * fontScale, y * fontScale, color, 0, field.stroke != null, field.stroke == null);
        label.setPadding(SHADOW_PAD * fontScale);
    }

    if(field.metrics != null) {
        const [ascent, descent] = field.metrics.map((value) => value * field.size * fontScale);
        label.style.metrics = { ascent: ascent, descent: descent, fontSize: ascent + descent };
    }
}
