import { findNamedChild } from "./clips.js";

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
    _root: (clip) => clip.movie.root
};

export function findMember(clip, name) {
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

export function getMember(clip, name) {
    if(SCRIPT_PROPERTIES[name] == null) {
        return clip.vars[name];
    }

    const [property, units] = SCRIPT_PROPERTIES[name];

    return units == null ? clip[property] : clip[property] * units;
}

export function setMember(clip, name, value) {
    if(SCRIPT_PROPERTIES[name] == null) {
        clip.vars[name] = value;
        return;
    }

    const [property, units] = SCRIPT_PROPERTIES[name];
    clip[property] = units == null ? value : value / units;
}
