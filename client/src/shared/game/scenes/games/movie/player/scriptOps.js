import { jumpTo } from "./clips.js";
import { getMember, resolvePath, setMember } from "./paths.js";
import { getLocaleText } from "./movieState.js";
import { localizeText } from "./movieText.js";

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
