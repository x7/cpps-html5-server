import { findNamedChild, getMember, hasFrame, hitTest, hitTestPoint, isProperty, setMember } from "./moviePlayer.js";

const CLIP_EVENTS = ["onEnterFrame", "onRelease", "onPress", "onRollOver", "onRollOut", "onReleaseOutside", "onDragOut"];

const READ_ONLY = {
    _xmouse: (clip) => clip.mouse.x,
    _ymouse: (clip) => clip.mouse.y,
    _currentframe: (clip) => clip.frame,
    _totalframes: (clip) => clip.totalFrames,
    _name: (clip) => clip.name,
    _parent: (clip) => clip.parent ?? clip.movie.scripts.shell
};

const CLIP_METHODS = {
    play: (clip) => clip.play(),
    stop: (clip) => clip.stop(),
    gotoAndStop: (clip, frame) => goToFrame(clip, frame, false),
    gotoAndPlay: (clip, frame) => goToFrame(clip, frame, true),
    nextFrame: (clip) => clip.nextFrame(),
    prevFrame: (clip) => goToFrame(clip, clip.frame - 1, false),
    hitTest: (clip, x, y) => isClip(x) ? hitTest(clip, x) : hitTestPoint(clip, x, y),
    attachMovie: (clip, exportName, name, depth) => clip.attach(exportName, name, depth),
    duplicateMovieClip: (clip, name, depth) => clip.duplicate(name, depth),
    swapDepths: (clip, target) => isClip(target) ? clip.swapWith(target) : clip.setLayer(target),
    createEmptyMovieClip: (clip, name, depth) => clip.createEmpty(name, depth),
    getNextHighestDepth: (clip) => clip.nextLayer,
    removeMovieClip: removeClip
};

export function isClip(value) {
    return value?.movie != null && value.kind != null;
}

function goToFrame(clip, frame, playing) {
    const target = typeof frame === "string" && !hasFrame(clip, frame) ? Number(frame) : frame;
    if(clip.kind !== "sprite" || !hasFrame(clip, target)) {
        return;
    }

    if(playing) {
        clip.gotoAndPlay(target);
        return;
    }

    clip.gotoAndStop(target);
}

function removeClip(clip, target = clip) {
    const removed = typeof target === "string" ? findNamedChild(clip, target) : target;
    removed?.remove();
}

export function listMembers(clip) {
    const names = clip.children.map((child) => child.name).filter((name) => name != null);

    return [...Object.keys(clip.vars), ...names];
}

export function readMember(target, name) {
    if(!isClip(target)) {
        return target?.[name];
    }

    const property = target.movie.scripts.properties?.[name];
    if(property?.get != null) {
        return property.get(target);
    }

    if(READ_ONLY[name] != null) {
        return READ_ONLY[name](target);
    }

    if(isProperty(name) || name in target.vars) {
        return getMember(target, name);
    }

    if(name === "text" && target.kind === "text") {
        return target.text;
    }

    return findNamedChild(target, String(name)) ?? undefined;
}

export function writeMember(target, name, value) {
    if(target == null) {
        return;
    }

    if(!isClip(target)) {
        target[name] = value;
        return;
    }

    if(name === "text" && target.kind === "text") {
        target.setText(value);
        return;
    }

    const property = target.movie.scripts.properties?.[name];
    if(property?.set != null) {
        property.set(target, value);
        return;
    }

    setMember(target, name, value);
    if(CLIP_EVENTS.includes(name)) {
        target[name] = value == null ? null : () => value.call(target);
    }
}

export function deleteMember(target, name) {
    if(!isClip(target)) {
        return delete target?.[name];
    }

    if(CLIP_EVENTS.includes(name)) {
        target[name] = null;
    }

    return delete target.vars[name];
}

export function callMethod(target, name, values) {
    const method = readMember(target, name);

    return typeof method === "function" ? method.apply(target, values) : callClipMethod(target, name, values);
}

export function callClipMethod(target, name, values) {
    if(!isClip(target)) {
        return undefined;
    }

    const method = target.movie.scripts.clipMethods?.[name] ?? CLIP_METHODS[name];

    return method?.(target, ...values);
}
