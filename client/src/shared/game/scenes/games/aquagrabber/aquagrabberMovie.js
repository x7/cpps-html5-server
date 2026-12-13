import Phaser from "phaser";
import { ASSET_KEY, uiData, movieData } from "./aquagrabberData.js";
import { groupKey } from "./aquagrabberHelper.js";

const IDENTITY = [1, 0, 0, 1, 0, 0];
const EMPTY_BOX = null;
const DYNAMIC = 16384;
const EMPTY_TIMELINE = { states: [new Map()], total: 1, labels: {}, sounds: {}, stops: new Set() };
const timelines = new Map();
const CLIP_PROTO = {};
const alphaMaps = new Map();
let placeCounter = 1;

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

export function createMovie(scene, scripts, rootVars) {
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
    movie.root.vars = rootVars;
    scene.movie = movie;
    runQueue(movie);

    return movie;
}

function createClip(movie, parent, entry, depth) {
    const clip = Object.assign(Object.create(CLIP_PROTO), {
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
        dynamic: entry.dynamic === true,
        scripted: false,
        removed: false,
        visible: true,
        alpha: 1,
        frame: 1,
        playing: true,
        children: [],
        nameIndex: null,
        detached: new Set(),
        vars: {},
        events: null
    });

    if(parent != null && parent.kind === "sprite" && !clip.dynamic) {
        clip.events = getEvents(movie, `${parent.sprite}:${entry.pf}:${depth}`);
        bindMouseEvents(clip);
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

function bindMouseEvents(clip) {
    const names = { press: "onPress", release: "onRelease", rollOver: "onRollOver", rollOut: "onRollOut" };
    for(const [type, field] of Object.entries(names)) {
        const handler = clip.events?.[type];
        if(handler != null) {
            clip[field] = handler;
        }
    }
}

function hasMouse(clip) {
    return clip.onPress != null || clip.onRelease != null || clip.onRollOver != null || clip.onRollOut != null;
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
    const sprite = clip.sprite;
    clip.movie.queue.push(() => {
        if(clip.removed || clip.sprite !== sprite) {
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
    if(kept.length !== clip.children.length || kept.some((child, idx) => child !== clip.children[idx])) {
        clip.nameIndex = null;
    }

    clip.children = kept;
}

function sortChildren(children) {
    children.sort((first, second) => first.depth - second.depth);
}

function updateChild(child, entry) {
    if(!child.scripted) {
        child.matrix = entry.m.slice();
    }

    if(!child.scriptedColor) {
        child.color = entry.cx ?? null;
    }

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

function runQueue(movie) {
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
    prevFrame: (clip, path) => prevFrame(resolvePath(clip, path)),
    goto: (clip, path, frame, playing) => gotoFrame(resolvePath(clip, path), frame, playing),
    text: (clip, path, parts) => setText(resolvePath(clip, path), joinText(parts)),
    localize: (clip, path, textId) => localizeText(resolvePath(clip, path), getLocaleText(textId)),
    removeSelf: (clip) => removeMovieClip(clip),
    call: (clip, path, method) => {
        const target = resolvePath(clip, path);
        target?.vars[method]?.(target);
    },
    setVar: (clip, path, name, value) => setMember(resolvePath(clip, path), name, value),
    addVar: (clip, path, name, value) => {
        const target = resolvePath(clip, path);
        setMember(target, name, (getMember(target, name) ?? 0) + value);
    }
};

function joinText(parts) {
    return parts.map(([kind, value]) => kind === "t" ? getLocaleText(value) : value).join("");
}

export function getMember(clip, name) {
    if(clip == null) {
        return undefined;
    }

    if(name.startsWith("_")) {
        return clip[name];
    }

    return clip.vars[name];
}

export function setMember(clip, name, value) {
    if(clip == null) {
        return;
    }

    if(name.startsWith("_")) {
        clip[name] = value;
        return;
    }

    clip.vars[name] = value;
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

// _root.myGame is the game, which is our root
const PATH_STEPS = {
    this: (current) => current,
    _parent: (current) => current.parent,
    _root: (current) => current.movie.root,
    myGame: (current) => current === current.movie.root ? current : findMember(current, "myGame")
};

export function resolvePath(clip, path) {
    let current = clip;
    for(const name of path.split(".")) {
        if(current == null || name === "") {
            continue;
        }

        const step = PATH_STEPS[name];
        current = step == null ? findMember(current, name) : step(current);
    }

    return current;
}

function findMember(clip, name) {
    const child = findNamedChild(clip, name);
    if(child != null) {
        return child;
    }

    const value = clip.vars?.[name];

    return value?.movie != null ? value : null;
}

export function getLocaleText(id) {
    return uiData.strings[id] ?? "";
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

// as2 does not rerun the frame when you jump to the one you are on
function jumpTo(clip, frame, playing) {
    if(clip == null || clip.kind !== "sprite") {
        return;
    }

    clip.playing = playing;
    const target = Math.max(1, Math.min(resolveFrame(clip, frame), getTimeline(clip.sprite).total));
    if(!Number.isFinite(target) || target === clip.frame) {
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

export function prevFrame(clip) {
    if(clip == null) {
        return;
    }

    gotoAndStop(clip, clip.frame - 1);
}

// labels ignore case in as2, the swf even relies on that
function resolveFrame(clip, frame) {
    if(typeof frame !== "string") {
        return frame;
    }

    const labels = getTimeline(clip.sprite).labels;
    if(labels[frame] != null) {
        return labels[frame];
    }

    const wanted = frame.toLowerCase();
    const found = Object.keys(labels).find((label) => label.toLowerCase() === wanted);

    return found == null ? clip.frame : labels[found];
}

export function loadMovie(clip, rootName) {
    if(clip == null) {
        return;
    }

    for(const child of clip.children) {
        removeClip(child);
    }

    clip.children = [];
    clip.nameIndex = null;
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
    if(parent == null) {
        return null;
    }

    return addDynamic(parent, null, name, depth);
}

export function attachMovie(parent, exportName, name, depth) {
    if(parent == null) {
        return null;
    }

    const key = findExport(parent.library, exportName);
    if(key == null) {
        return null;
    }

    return addDynamic(parent, key, name, depth);
}

function findExport(library, exportName) {
    const exports = movieData.libraries[library].exports;
    if(exports[exportName] != null) {
        return exports[exportName];
    }

    const wanted = exportName.toLowerCase();
    for(const [name, key] of Object.entries(exports)) {
        if(name.toLowerCase() === wanted) {
            return key;
        }
    }

    return null;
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
    parent.nameIndex = null;

    return clip;
}

function clearDepth(parent, depth) {
    const old = parent.children.find((child) => child.depth === depth);
    if(old == null) {
        return;
    }

    removeClip(old);
    parent.children.splice(parent.children.indexOf(old), 1);
    parent.nameIndex = null;
}

export function removeMovieClip(clip) {
    if(clip == null || clip.removed || !clip.dynamic || clip.parent == null) {
        return;
    }

    removeClip(clip);
    const siblings = clip.parent.children;
    siblings.splice(siblings.indexOf(clip), 1);
    clip.parent.nameIndex = null;
}

export function getDepth(clip) {
    if(clip == null) {
        return undefined;
    }

    return clip.depth - DYNAMIC;
}

export function swapDepths(clip, target) {
    if(typeof target === "number") {
        moveToDepth(clip, target + DYNAMIC);
        return;
    }

    if(clip == null || target == null || clip.parent !== target.parent) {
        return;
    }

    markDynamic(clip);
    markDynamic(target);

    const depth = clip.depth;
    clip.depth = target.depth;
    target.depth = depth;
    sortChildren(clip.parent.children);
}

function moveToDepth(clip, depth) {
    if(clip == null || clip.parent == null) {
        return;
    }

    const occupant = clip.parent.children.find((child) => child.depth === depth && child !== clip);
    if(occupant != null) {
        swapDepths(clip, occupant);
        return;
    }

    markDynamic(clip);
    clip.depth = depth;
    sortChildren(clip.parent.children);
}

function markDynamic(clip) {
    if(clip.dynamic) {
        return;
    }

    clip.parent.detached.add(clip.placeId);
    clip.dynamic = true;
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
    if(clip.nameIndex == null) {
        clip.nameIndex = new Map();
        for(const child of clip.children) {
            if(child.name != null) {
                clip.nameIndex.set(child.name, child);
            }
        }
    }

    return clip.nameIndex.get(name) ?? null;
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

export function setColorTransform(clip, transform) {
    if(clip == null) {
        return;
    }

    const alpha = clip.color?.[3] ?? 1;
    clip.color = [transform.ra / 100, transform.ga / 100, transform.ba / 100, alpha, transform.rb, transform.gb, transform.bb, 0];
    clip.scriptedColor = true;
}

let measureContext = null;

function measure(field, size, text) {
    if(measureContext == null) {
        measureContext = document.createElement("canvas").getContext("2d");
    }

    measureContext.font = `${size}px ${ASSET_KEY}${field.font}`;

    return measureContext.measureText(text);
}

function lineHeight(field, size) {
    const metrics = measure(field, size, "Ag");

    return metrics.fontBoundingBoxAscent + metrics.fontBoundingBoxDescent;
}

export function getTextWidth(clip) {
    if(clip == null || clip.field == null) {
        return undefined;
    }

    return measure(clip.field, clip.size ?? clip.field.size, String(clip.text)).width;
}

function wrapLines(field, size, text, width) {
    let lines = 0;
    for(const paragraph of text.split("\n")) {
        let line = "";
        lines++;
        for(const word of paragraph.split(" ")) {
            const next = line === "" ? word : line + " " + word;
            if(line !== "" && measure(field, size, next).width > width) {
                lines++;
                line = word;
                continue;
            }

            line = next;
        }
    }

    return lines;
}

function textHeight(field, size, text) {
    const width = field.bounds[2] - field.bounds[0] - 4;
    const lines = field.multiline ? wrapLines(field, size, text, width) : 1;

    return lines * lineHeight(field, size) + (lines - 1) * field.leading;
}

function fits(field, size, text) {
    const width = field.bounds[2] - field.bounds[0];
    const height = field.bounds[3] - field.bounds[1];
    if(textHeight(field, size, text) + 4 > height) {
        return false;
    }

    return field.multiline || measure(field, size, text).width + 4 <= width;
}

// LocaleText.localizeField: set the text, then shrink the font a point at a time until it fits
export function localizeText(clip, value, verticalAlign) {
    if(clip == null) {
        return;
    }

    const field = clip.field;
    const text = String(value);
    clip.text = text;
    let size = field.size;
    while(size > 2 && !fits(field, size, text)) {
        size--;
    }

    clip.size = size;
    clip.offsetY = 0;
    if(field.multiline) {
        return;
    }

    const shift = lineHeight(field, field.size) - lineHeight(field, size) - 1;
    const offsets = { center: shift / 2, bottom: shift };
    clip.offsetY = offsets[verticalAlign] ?? 1;
}

export function setText(clip, value) {
    if(clip == null) {
        return;
    }

    clip.text = value;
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

export function getWidth(clip) {
    const box = clip == null ? null : collectBounds(clip, clip.matrix, EMPTY_BOX);
    if(box == null) {
        return 0;
    }

    return box[2] - box[0];
}

export function getHeight(clip) {
    const box = clip == null ? null : collectBounds(clip, clip.matrix, EMPTY_BOX);
    if(box == null) {
        return 0;
    }

    return box[3] - box[1];
}

export function getMouse(clip) {
    const inverse = invert(worldMatrix(clip));
    const { x, y } = clip.movie.mouse;

    return { x: inverse[0] * x + inverse[2] * y + inverse[4], y: inverse[1] * x + inverse[3] * y + inverse[5] };
}

// as2 style properties
Object.defineProperties(CLIP_PROTO, {
    _x: {
        get() {
            return this.matrix[4];
        },
        set(value) {
            setX(this, value);
        }
    },
    _y: {
        get() {
            return this.matrix[5];
        },
        set(value) {
            setY(this, value);
        }
    },
    _rotation: {
        get() {
            return getRotation(this);
        },
        set(value) {
            setRotation(this, value);
        }
    },
    _xscale: {
        get() {
            return getXScale(this);
        },
        set(value) {
            setXScale(this, value);
        }
    },
    _yscale: {
        get() {
            return getYScale(this);
        },
        set(value) {
            setYScale(this, value);
        }
    },
    _alpha: {
        get() {
            return getAlpha(this);
        },
        set(value) {
            setAlpha(this, value);
        }
    },
    _visible: {
        get() {
            return this.visible;
        },
        set(value) {
            this.visible = value == true;
        }
    },
    _width: {
        get() {
            return getWidth(this);
        },
        set(value) {
            const width = getWidth(this);
            if(width > 0) {
                setXScale(this, getXScale(this) * value / width);
            }
        }
    },
    _height: {
        get() {
            return getHeight(this);
        }
    },
    _xmouse: {
        get() {
            return getMouse(this).x;
        }
    },
    _ymouse: {
        get() {
            return getMouse(this).y;
        }
    },
    _currentframe: {
        get() {
            return this.frame;
        }
    },
    _totalframes: {
        get() {
            return getTimeline(this.sprite).total;
        }
    }
});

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

    // invisible hit shapes have no art, flash still counts them
    if(movieData.pieces[leafKey(clip)] == null) {
        return true;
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

    const hand = target != null && target.useHandCursor !== false;
    movie.scene.input.setDefaultCursor(hand ? "pointer" : "default");
    runQueue(movie);
}

export function pointerDown(movie, x, y) {
    pointerMove(movie, x, y);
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
    const sound = clip.sounds?.[state];
    if(sound != null) {
        clip.movie.scripts.playSound(sound);
    }
}

function fireButton(clip, type) {
    const handlers = { release: clip.onRelease, press: clip.onPress, rollOver: clip.onRollOver, rollOut: clip.onRollOut, dragOver: clip.onDragOver, dragOut: clip.onDragOut };
    if(handlers[type] != null) {
        handlers[type](clip);
    }

    clip.movie.scripts.buttons[clip.key]?.[type]?.(clip);
}

// rendering

export function createMovieView(scene, parent) {
    const container = scene.add.container(0, 0);
    parent.add(container);

    return { scene: scene, container: container, slots: [], missing: new Set(), used: new Set() };
}

export function renderMovie(movie, bodyColor) {
    const items = [];
    movie.view.missing.clear();
    movie.view.used.clear();
    const scale = uiData.stageScale;
    const screen = [0, 0, uiData.width, uiData.height];
    movie.hitList = [];
    collectItems(movie, movie.root, [scale, 0, 0, scale, 0, 0], { alpha: 1, effect: null, body: false, mask: null, shapeMask: null, screen: screen }, items);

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
        applyLeaf(view, slot, item, bodyColor);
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

let rectKeys = null;

function getMaskShape(clip, matrix) {
    if(clip.kind !== "leaf") {
        return null;
    }

    if(rectKeys == null) {
        rectKeys = new Set(movieData.rects);
    }

    const key = leafKey(clip);
    if(rectKeys.has(key) || movieData.pieces[key] == null) {
        return null;
    }

    return { key: key, matrix: matrix };
}

function collectItems(movie, clip, matrix, context, items) {
    if(!clip.visible || clip.alpha <= 0) {
        return;
    }

    const world = multiply(matrix, clip.matrix);
    const effect = composeEffect(context.effect, clip.color);
    const inner = {
        alpha: context.alpha * clip.alpha * (clip.color?.[3] ?? 1),
        effect: effect,
        body: context.body || clip.body,
        mask: context.mask,
        shapeMask: context.shapeMask,
        screen: context.screen
    };

    const collectors = { sprite: collectSprite, button: collectButton, text: collectText, leaf: collectLeaf };
    collectors[clip.kind](movie, clip, world, inner, items);
}

function collectSprite(movie, clip, world, context, items) {
    if(hasMouse(clip)) {
        const box = collectBounds(clip, world, EMPTY_BOX);
        if(box != null) {
            movie.hitList.push({ clip: clip, box: box });
        }
    }

    let mask = null;
    for(const child of clip.children) {
        if(mask != null && child.depth > mask.until) {
            mask = null;
        }

        if(child.clipDepth != null) {
            const maskWorld = multiply(world, child.matrix);
            mask = { until: child.clipDepth, box: collectBounds(child, maskWorld, EMPTY_BOX), shape: getMaskShape(child, maskWorld) };
            continue;
        }

        const childMask = mask == null ? context.mask : intersectBox(context.mask, mask.box);
        const shapeMask = mask?.shape ?? context.shapeMask;
        collectItems(movie, child, world, Object.assign({}, context, { mask: childMask, shapeMask: shapeMask }), items);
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
    const key = leafKey(clip);
    const local = movieData.bounds[clip.key];
    if(local != null && isOffscreen(transformBox(local, world), context.screen)) {
        return;
    }

    items.push({ key: key, matrix: world, alpha: context.alpha, effect: context.effect, body: context.body, mask: context.mask, shapeMask: context.shapeMask });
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

function composeEffect(outer, color) {
    if(color == null) {
        return outer;
    }

    const inner = { mult: [color[0], color[1], color[2]], add: [color[4], color[5], color[6]] };
    if(outer == null) {
        return inner;
    }

    return {
        mult: inner.mult.map((value, idx) => value * outer.mult[idx]),
        add: inner.add.map((value, idx) => value * outer.mult[idx] + outer.add[idx])
    };
}

function getEffect(effect) {
    if(effect == null) {
        return null;
    }

    const { mult, add } = effect;
    if(isNear(mult, 1, 0.01) && isNear(add, 0, 1)) {
        return null;
    }

    if(isNear(mult, 0, 0.01)) {
        return { mode: Phaser.TintModes.FILL, color: toColor(add[0], add[1], add[2]) };
    }

    if(isScreen(mult, add)) {
        return { mode: Phaser.TintModes.SCREEN, color: toColor(add[0], add[1], add[2]) };
    }

    if(isNear(mult, 1, 0.01) && add.every((value) => value >= 0)) {
        return { mode: Phaser.TintModes.ADD, color: toColor(add[0], add[1], add[2]) };
    }

    // TODO: mult and a positive offset together has no tint mode, the offset wins
    if(add.some((value) => value > 1)) {
        return { mode: Phaser.TintModes.ADD, color: toColor(add[0], add[1], add[2]) };
    }

    const folded = mult.map((value, idx) => (value + add[idx] / 255) * 255);

    return { mode: Phaser.TintModes.MULTIPLY, color: toColor(folded[0], folded[1], folded[2]) };
}

function applyEffect(color, effect) {
    if(effect == null) {
        return color;
    }

    const channels = [(color >> 16) & 255, (color >> 8) & 255, color & 255];
    const out = channels.map((value, idx) => value * effect.mult[idx] + effect.add[idx]);

    return toColor(out[0], out[1], out[2]);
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

function applyLeaf(view, slot, leaf, bodyColor) {
    const piece = movieData.pieces[leaf.key];
    if(piece == null || leaf.alpha <= 0) {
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
    setLeafTexture(view, image, leaf, textureKey, band, info);
    image.setRotation(parts.inner);
    image.setScale(1 / info.res);
    image.setPosition(cos * info.x - sin * info.y, sin * info.x + cos * info.y);
    image.setAlpha(Math.min(1, leaf.alpha));
    applyTint(image, leaf, bodyColor);
    slot.holder.setVisible(applyMask(image, leaf, info));
}

// shaped masks are cut into the piece on a canvas once, rectangles just crop
const MAX_MASK_VARIANTS = 12;
const maskVariants = new Map();
const liveMasks = new Map();

export function resetMaskedTextures() {
    maskVariants.clear();
    liveMasks.clear();
}

function setLeafTexture(view, image, leaf, textureKey, band, info) {
    const frameName = `${leaf.key}/${band}`;
    const masked = leaf.shapeMask == null ? null : getMaskedTexture(view, leaf, textureKey, frameName, info);
    if(masked == null) {
        image.setTexture(textureKey, frameName);
        return;
    }

    image.setTexture(masked);
}

function getMaskedTexture(view, leaf, textureKey, frameName, info) {
    const shape = leaf.shapeMask;
    const maskPiece = movieData.pieces[shape.key];
    const maskTexture = groupKey(maskPiece.g);
    const textures = view.scene.textures;
    if(!textures.exists(maskTexture)) {
        return null;
    }

    const maskBand = pickBand(maskPiece, Math.abs(decompose(shape.matrix).scaleX));
    const pair = `${ASSET_KEY}masked:${frameName}|${shape.key}/${maskBand}`;
    const relative = multiply(invert(leaf.matrix), shape.matrix).map((value) => value.toFixed(2)).join(",");
    const key = `${pair}|${relative}`;
    if(textures.exists(key)) {
        return key;
    }

    const masked = { textureKey, frameName, maskTexture, maskName: `${shape.key}/${maskBand}`, maskInfo: maskPiece.bands[maskBand] };
    const count = maskVariants.get(pair) ?? 0;
    if(count >= MAX_MASK_VARIANTS) {
        return redrawLiveMask(textures, `${pair}|live`, relative, leaf, info, masked);
    }

    maskVariants.set(pair, count + 1);
    textures.addCanvas(key, drawMasked(document.createElement("canvas"), textures, leaf, info, masked));

    return key;
}

// anything that keeps moving under its mask (the radar sweep) shares one canvas
function redrawLiveMask(textures, key, relative, leaf, info, masked) {
    const live = liveMasks.get(key);
    if(live != null && live.relative === relative && textures.exists(key)) {
        return key;
    }

    const canvas = live?.canvas ?? document.createElement("canvas");
    drawMasked(canvas, textures, leaf, info, masked);
    liveMasks.set(key, { canvas, relative });
    if(!textures.exists(key)) {
        textures.addCanvas(key, canvas);
        return key;
    }

    textures.get(key).refresh();

    return key;
}

function drawMasked(canvas, textures, leaf, info, masked) {
    const frame = textures.getFrame(masked.textureKey, masked.frameName);
    const maskFrame = textures.getFrame(masked.maskTexture, masked.maskName);
    canvas.width = frame.width;
    canvas.height = frame.height;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(frame.source.image, frame.cutX, frame.cutY, frame.width, frame.height, 0, 0, frame.width, frame.height);
    ctx.globalCompositeOperation = "destination-in";
    ctx.setTransform(...maskToLeafPixels(leaf, info, leaf.shapeMask, masked.maskInfo));
    ctx.drawImage(maskFrame.source.image, maskFrame.cutX, maskFrame.cutY, maskFrame.width, maskFrame.height, 0, 0, maskFrame.width, maskFrame.height);

    return canvas;
}

// mask pixels -> mask local -> world -> leaf local -> leaf pixels
function maskToLeafPixels(leaf, info, shape, maskInfo) {
    const maskPixels = [1 / maskInfo.res, 0, 0, 1 / maskInfo.res, maskInfo.x, maskInfo.y];
    const leafPixels = [info.res, 0, 0, info.res, -info.x * info.res, -info.y * info.res];

    return multiply(leafPixels, multiply(invert(leaf.matrix), multiply(shape.matrix, maskPixels)));
}

function applyTint(image, leaf, bodyColor) {
    if(leaf.body) {
        image.setTint(applyEffect(bodyColor, leaf.effect));
        image.setTintMode(Phaser.TintModes.FILL);

        return;
    }

    const tint = getEffect(leaf.effect);
    if(tint != null) {
        image.setTint(tint.color);
        image.setTintMode(tint.mode);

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
        if(slot.image.texture.key === textureKey) {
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
    const label = clip.textObject ?? createText(movie, clip);
    if(field.var != null) {
        clip.text = readBoundText(clip, field.var);
    }

    const size = clip.size ?? field.size;
    if(label.fontScale !== fontScale || label.fieldSize !== size) {
        setTextScale(label, field, fontScale, size);
    }

    if(label.text !== String(clip.text)) {
        label.setText(String(clip.text));
    }

    const [x0, y0, x1] = field.bounds;
    const anchors = { left: [x0 + 2, 0], right: [x1 - 2, 1], center: [(x0 + x1) / 2, 0.5], justify: [x0 + 2, 0] };
    const [localX, originX] = anchors[field.align];
    const localY = y0 + 2 + (clip.offsetY ?? 0);
    const matrix = item.matrix;
    label.setOrigin(originX, 0);
    label.setPosition(matrix[0] * localX + matrix[2] * localY + matrix[4], matrix[1] * localX + matrix[3] * localY + matrix[5]);
    label.setScale(parts.scaleX / fontScale, parts.scaleY / fontScale);
    label.setRotation(parts.outer + parts.inner);
    label.setAlpha(Math.min(1, item.alpha));
    label.setVisible(true);

    return label;
}

function readBoundText(clip, path) {
    const parts = path.split(".");
    const name = parts.pop();
    const target = resolvePath(clip.parent, parts.join("."));
    const value = target?.vars[name];
    if(value == null) {
        return "";
    }

    return String(value);
}

function createText(movie, clip) {
    const field = clip.field;
    const label = movie.scene.add.text(0, 0, String(clip.text), {
        fontFamily: ASSET_KEY + field.font,
        color: field.color,
        align: field.align === "justify" ? "left" : field.align
    });
    label.fontScale = 0;
    movie.view.container.add(label);
    movie.texts.add(clip);
    clip.textObject = label;

    return label;
}

function setTextScale(label, field, fontScale, size) {
    label.fontScale = fontScale;
    label.fieldSize = size;
    label.setFontSize(`${size * fontScale}px`);
    label.setLineSpacing(field.leading * fontScale);
    if(field.wrap) {
        label.setWordWrapWidth((field.bounds[2] - field.bounds[0] - 4) * fontScale, true);
    }
}
