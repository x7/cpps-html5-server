import { findNamedChild, jumpTo } from "./clips.js";
import { current, getLocaleText } from "./movieData.js";
import { localizeText } from "./movieText.js";

const SCRIPT_PROPERTIES = {
    _x: ["x", 1],
    _y: ["y", 1],
    _rotation: ["angle", 1],
    _xscale: ["scaleX", 100],
    _yscale: ["scaleY", 100],
    _alpha: ["alpha", 100],
    _width: ["width", 1],
    _height: ["height", 1],
    _visible: ["visible", null]
};

const PATH_STEPS = {
    "": (clip) => clip,
    this: (clip) => clip,
    _parent: (clip) => clip.parent,
    _root: (clip) => current.options.shellRoot ? clip.movie.scripts.globals._root : clip.movie.root
};

const OPS = {
    stop: (clip, path) => resolvePath(clip, path)?.stop(),
    play: (clip, path) => resolvePath(clip, path)?.play(),
    nextFrame: (clip, path) => resolvePath(clip, path)?.nextFrame(),
    prevFrame: (clip, path) => resolvePath(clip, path)?.prevFrame(),
    goto: (clip, path, frame, playing) => {
        const target = resolvePath(clip, path);
        if(target != null) {
            jumpTo(target, frame, playing);
        }
    },
    hide: (clip) => {
        clip.visible = false;
    },
    text: (clip, path, text, upperCase) => resolvePath(clip, path)?.setText(readText(text, upperCase)),
    localize: (clip, path, textId) => localizeText(resolvePath(clip, path), getLocaleText(textId)),
    load: (clip, path, spriteKey) => resolvePath(clip, path)?.load(spriteKey),
    stopRandom: (clip, range, first) => clip.gotoAndStop(random(range) + first),
    playRandom: (clip, range, first) => clip.gotoAndPlay(random(range) + first),
    removeSelf: (clip) => {
        clip.stop();
        clip.remove();
    },
    call: (clip, path, method) => {
        const target = resolvePath(clip, path);
        target?.vars[method]?.(target);
    },
    setVar: (clip, path, name, value) => {
        const target = resolvePath(clip, path);
        if(target != null) {
            setMember(target, name, value);
        }
    },
    addVar: (clip, path, name, value) => {
        const target = resolvePath(clip, path);
        if(target != null) {
            setMember(target, name, (getMember(target, name) ?? 0) + value);
        }
    }
};

export function findMember(clip, name) {
    if(clip.vars == null) {
        return clip[name]?.movie == null ? null : clip[name];
    }

    const member = findNamedChild(clip, name) ?? clip.vars[name];

    return member?.movie == null ? null : member;
}

export function resolvePath(clip, path) {
    let target = clip;
    for(const name of path.split(".")) {
        if(target == null) {
            return null;
        }

        target = PATH_STEPS[name] == null ? findMember(target, name) : PATH_STEPS[name](target);
    }

    return target;
}

export function isProperty(name) {
    return SCRIPT_PROPERTIES[name] != null;
}

export function getMember(clip, name) {
    if(!isProperty(name)) {
        return clip.vars[name];
    }

    const [property, units] = SCRIPT_PROPERTIES[name];

    return units == null ? clip[property] : clip[property] * units;
}

export function setMember(clip, name, value) {
    if(!isProperty(name)) {
        clip.vars[name] = value;
        return;
    }

    const [property, units] = SCRIPT_PROPERTIES[name];
    clip[property] = units == null ? Boolean(value) : value / units;
}

function readText(text, upperCase) {
    if(!Array.isArray(text)) {
        return getLocaleText(text, upperCase);
    }

    return text.map(([type, value]) => type === "t" ? getLocaleText(value) : value).join("");
}

export function runOps(clip, ops) {
    for(const [name, ...values] of ops) {
        const run = clip.movie.scripts.ops?.[name] ?? OPS[name];
        run(clip, ...values);
    }
}

export function random(range) {
    return Math.floor(Math.random() * range);
}
