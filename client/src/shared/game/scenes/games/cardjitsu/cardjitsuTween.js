import { getX, getXScale, getY, getYScale, setX, setXScale, setY, setYScale } from "./cardjitsuMovie.js";

const GETTERS = { x: getX, y: getY, xscale: getXScale, yscale: getYScale };
const SETTERS = { x: setX, y: setY, xscale: setXScale, yscale: setYScale };

export function tweenClip(scene, clip, seconds, props, onComplete, onStart) {
    if(clip == null) {
        return null;
    }

    const proxy = {};
    const target = {};
    for(const [name, value] of Object.entries(props)) {
        proxy[name] = GETTERS[name](clip);
        target[name] = value;
    }

    clip.tween?.stop();
    clip.tween = scene.tweens.add({
        targets: proxy,
        ...target,
        duration: seconds * 1000,
        ease: "Quad.easeOut",
        onStart: () => onStart?.(),
        onUpdate: () => applyProps(clip, proxy),
        onComplete: () => {
            applyProps(clip, proxy);
            clip.tween = null;
            onComplete?.();
        }
    });

    return clip.tween;
}

function applyProps(clip, values) {
    if(clip.removed) {
        return;
    }

    for(const [name, value] of Object.entries(values)) {
        SETTERS[name](clip, value);
    }
}
