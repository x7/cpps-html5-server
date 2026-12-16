const PROPERTIES = ["x", "y", "scaleX", "scaleY", "angle", "height", "visible", "totalFrames", "currentFrame", "useHandCursor"];
const METHODS = ["gotoAndStop", "gotoAndPlay", "play", "stop", "nextFrame", "prevFrame", "remove", "setColor", "setTint", "setTextColor", "setDepth", "swapWith", "attachPiece", "drawLine"];

class MissingClip {
    get removed() {
        return true;
    }

    get vars() {
        return {};
    }

    get children() {
        return [];
    }

    get text() {
        return "";
    }

    set text(value) {}
}

for(const name of PROPERTIES) {
    Object.defineProperty(MissingClip.prototype, name, { get: () => undefined, set: () => {} });
}

for(const name of METHODS) {
    MissingClip.prototype[name] = () => {};
}

const MISSING_CLIP = new MissingClip();

export function getClip(clip, path) {
    if(clip == null || clip.removed) {
        return MISSING_CLIP;
    }

    const found = clip.find(path);

    return found == null || found.removed ? MISSING_CLIP : found;
}
