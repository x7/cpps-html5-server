import { Clip } from "./clip.js";
import { IDENTITY } from "./matrix.js";
import { current, DYNAMIC_DEPTH, findLabel, getKind, getLibrary, getTimeline } from "./movieData.js";
import { runOps } from "./scripts.js";

const MOUSE_HANDLERS = { press: "onPress", release: "onRelease", rollOver: "onRollOver", rollOut: "onRollOut" };

export function createMovie(scene, scripts, { rootName = "root", rootVars = {} } = {}) {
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
    movie.root = createClip(movie, null, { c: rootName, m: IDENTITY, pid: 0, pf: 1 }, 0);
    movie.root.vars = rootVars;
    scene.movie = movie;
    runQueue(movie);

    return movie;
}

function createClip(movie, parent, entry, depth) {
    const clip = new Clip({
        movie: movie,
        parent: parent,
        depth: depth,
        key: entry.c,
        kind: getKind(entry.c),
        library: getLibrary(entry.c, parent),
        placeId: entry.pid,
        name: entry.n ?? null,
        matrix: entry.m.slice(),
        placement: null,
        color: entry.cx ?? null,
        ratio: entry.r ?? 0,
        clipDepth: entry.cd ?? null,
        body: entry.b === 1,
        glow: entry.gl ?? null,
        bodyColor: null,
        tint: null,
        dynamic: entry.dynamic === true,
        moved: false,
        recolored: false,
        removed: false,
        maskedBy: null,
        isMask: false,
        hitArea: null,
        visible: true,
        alpha: 1,
        frame: 1,
        playing: true,
        children: [],
        namedChildren: null,
        detached: new Set(),
        vars: {},
        events: {}
    });

    if(parent?.kind === "sprite" && !clip.dynamic) {
        clip.events = getEvents(movie, `${parent.sprite}:${entry.pf}:${depth}`);
        bindMouseEvents(clip);
    }

    setupClip(clip);

    return clip;
}

function getEvents(movie, key) {
    const events = {};
    for(const [type, ops] of Object.entries(current.movie.scripts?.events[key] ?? {})) {
        events[type] = createScript(ops);
    }

    return { ...events, ...movie.scripts.clipEvents[key] };
}

function bindMouseEvents(clip) {
    for(const [type, handler] of Object.entries(MOUSE_HANDLERS)) {
        if(clip.events[type] != null) {
            clip[handler] = clip.events[type];
        }
    }
}

function setupClip(clip) {
    if(clip.kind === "sprite") {
        clip.sprite = clip.key;
        enterFrame(clip, 1);
        queueLoad(clip);
    }

    if(clip.kind === "text") {
        setupText(clip);
    }

    if(clip.kind === "button") {
        setupButton(clip);
    }
}

function setupText(clip) {
    clip.field = current.movie.texts[clip.key];
    clip.text = clip.field.text;

    const name = clip.field.var;
    if(current.options.keepFieldText && name != null && clip.parent.vars[name] === undefined) {
        clip.parent.vars[name] = clip.text;
    }
}

function setupButton(clip) {
    const button = current.movie.buttons[clip.key];
    clip.state = "u";
    clip.sounds = button.sounds ?? {};
    clip.records = button.records.map((record) => {
        const child = createClip(clip.movie, clip, { c: record.c, m: record.m, cx: record.cx, pid: 0, pf: 1 }, record.d);
        child.states = record.s;

        return child;
    });
}

function createScript(ops) {
    return Array.isArray(ops) ? (clip) => runOps(clip, ops) : null;
}

function queueLoad(clip) {
    const load = clip.events.load;
    if(load == null) {
        return;
    }

    clip.movie.queue.push(() => {
        if(!clip.removed) {
            load(clip);
        }
    });
}

export function runQueue(movie) {
    while(movie.queue.length > 0) {
        const action = movie.queue.shift();
        action();
    }
}

function enterFrame(clip, frame) {
    const timeline = getTimeline(clip.sprite);
    clip.frame = Math.max(1, Math.min(frame, timeline.total));
    if(timeline.stops.has(clip.frame)) {
        clip.playing = false;
    }

    queueFrameScript(clip);
    syncChildren(clip, timeline.states[clip.frame - 1]);
    for(const sound of timeline.sounds[clip.frame] ?? []) {
        clip.movie.scripts.playSound(sound);
    }
}

function queueFrameScript(clip) {
    const { sprite, frame } = clip;
    const key = `${sprite}:${frame}`;
    const ops = current.movie.scripts?.frames[key];
    const script = clip.movie.scripts.frames[key] ?? createScript(ops);
    if(script == null) {
        return;
    }

    clip.movie.queue.push(() => {
        const leftFrame = clip.frame !== frame && !current.options.runsSkippedFrames;
        if(clip.removed || clip.sprite !== sprite || leftFrame) {
            return;
        }

        script(clip);
    });
}

function syncChildren(clip, state) {
    const children = [];
    const usedDepths = new Set();
    for(const child of clip.children) {
        const entry = state.get(child.depth);
        if(child.dynamic) {
            children.push(child);
            continue;
        }

        if(entry?.pid !== child.placeId) {
            removeClip(child);
            continue;
        }

        updateChild(child, entry);
        children.push(child);
        usedDepths.add(child.depth);
    }

    for(const [depth, entry] of state) {
        if(!usedDepths.has(depth) && !clip.detached.has(entry.pid)) {
            children.push(createClip(clip.movie, clip, entry, depth));
        }
    }

    setChildren(clip, children);
}

function updateChild(child, entry) {
    if(!child.moved) {
        child.matrix = entry.m.slice();
    }

    if(!child.recolored) {
        child.color = entry.cx ?? null;
    }

    child.ratio = entry.r ?? 0;
    child.glow = entry.gl ?? null;
}

function setChildren(clip, children) {
    children.sort((first, second) => first.depth - second.depth);
    clip.children = children;
    clip.namedChildren = null;
}

function removeClip(clip) {
    clip.removed = true;
    if(clip.textObject != null) {
        clip.textObject.destroy();
        clip.textObject = null;
        clip.movie.texts.delete(clip);
    }

    for(const child of [...clip.children, ...clip.records ?? []]) {
        removeClip(child);
    }

    if(clip.movie.hover === clip) {
        clip.movie.hover = null;
    }
}

export function tickMovie(movie) {
    advance(movie.root);
    runEnterFrames(movie.root);
    runQueue(movie);
}

function advance(clip) {
    const children = clip.kind === "button" ? clip.records : clip.children.slice();
    if(clip.kind === "sprite" && clip.playing && clip.totalFrames > 1) {
        enterFrame(clip, clip.frame % clip.totalFrames + 1);
    }

    for(const child of children) {
        if(!child.removed) {
            advance(child);
        }
    }
}

function runEnterFrames(clip) {
    if(clip.removed) {
        return;
    }

    clip.events.enterFrame?.(clip);
    clip.onEnterFrame?.(clip);
    for(const child of clip.children.slice()) {
        runEnterFrames(child);
    }
}

export function jumpTo(clip, frame, playing) {
    if(clip.kind !== "sprite") {
        return;
    }

    clip.playing = playing;
    const wanted = typeof frame === "string" ? findLabel(clip.sprite, frame) ?? clip.frame : frame;
    const target = Math.max(1, Math.min(wanted, clip.totalFrames));
    if(Number.isNaN(target) || target === clip.frame && !current.options.replaysSameFrame) {
        return;
    }

    enterFrame(clip, target);
}

export function loadSprite(clip, spriteKey) {
    for(const child of clip.children) {
        removeClip(child);
    }

    Object.assign(clip, {
        children: [],
        namedChildren: null,
        detached: new Set(),
        vars: {},
        onEnterFrame: null,
        kind: "sprite",
        sprite: spriteKey,
        library: getLibrary(spriteKey, clip.parent)
    });
    clip.playing = true;
    enterFrame(clip, 1);
}

export function getChild(clip, path) {
    return path.split(".").reduce((parent, name) => parent == null ? null : findNamedChild(parent, name), clip);
}

export function findNamedChild(clip, name) {
    clip.namedChildren ??= indexChildren(clip.children);

    return clip.namedChildren.get(name) ?? null;
}

function indexChildren(children) {
    const ordered = current.options.firstNameWins ? children.slice().reverse() : children;

    return new Map(ordered.filter((child) => child.name != null).map((child) => [child.name, child]));
}

export function duplicate(clip, name, depth) {
    const copy = addChild(clip.parent, clip.key, name, depth, clip);
    copy.color = clip.color;
    copy.recolored = clip.recolored;

    return copy;
}

export function addChild(parent, key, name, depth, source) {
    const realDepth = depth + DYNAMIC_DEPTH;
    const existing = findChildAt(parent, realDepth);
    if(existing != null) {
        removeClip(existing);
        dropChild(existing);
    }

    const matrix = source?.matrix ?? IDENTITY;
    const clip = createClip(parent.movie, parent, { c: key, m: matrix, n: name, pid: 0, pf: 1, dynamic: true }, realDepth);
    if(source != null) {
        clip.events = source.events;
        queueLoad(clip);
    }

    setChildren(parent, [...parent.children, clip]);

    return clip;
}

function findChildAt(parent, depth) {
    return parent.children.find((child) => child.depth === depth);
}

function dropChild(clip) {
    setChildren(clip.parent, clip.parent.children.filter((child) => child !== clip));
}

export function drop(clip) {
    if(clip.parent != null && !clip.removed && clip.dynamic) {
        removeClip(clip);
        dropChild(clip);
    }
}

export function swapToDepth(clip, depth) {
    if(!Number.isFinite(depth)) {
        return;
    }

    const realDepth = depth + DYNAMIC_DEPTH;
    const occupant = findChildAt(clip.parent, realDepth);
    if(occupant != null) {
        swapDepths(clip, occupant);
        return;
    }

    makeDynamic(clip);
    clip.depth = realDepth;
    setChildren(clip.parent, clip.parent.children);
}

export function swapDepths(clip, target) {
    if(clip.parent !== target?.parent) {
        return;
    }

    makeDynamic(clip);
    makeDynamic(target);
    [clip.depth, target.depth] = [target.depth, clip.depth];
    setChildren(clip.parent, clip.parent.children);
}

function makeDynamic(clip) {
    if(clip.dynamic) {
        return;
    }

    clip.parent.detached.add(clip.placeId);
    clip.dynamic = true;
}
