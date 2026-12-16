import { isThrowFrame } from "./penguinFrames.js";

const LOOP_FOREVER = -1;

export const ACTIONS = {
    wave: { frame: 25, repeat: 0 },
    dance: { frame: 26, repeat: LOOP_FOREVER }
};

const WAVE_ARM_FROM = 5;
const WAVE_ARM_TIMES = 4;

export function getFrameAnimation(scene, textureKey, layer, frame) {
    const key = `${textureKey}_${layer}_${frame}`;
    if(scene.anims.exists(key)) {
        return key;
    }

    const texture = scene.textures.get(textureKey);
    const prefix = `${textureKey}/${layer}/${frame - 1};`;
    const frames = [];
    for(let number = 1; texture.has(prefix + number); number++) {
        frames.push({ key: textureKey, frame: prefix + number });
    }

    if(frame === ACTIONS.wave.frame) {
        repeatWave(frames);
    }

    scene.anims.create({ key, frames, frameRate: 24, repeat: getRepeat(frame) });

    return key;
}

function repeatWave(frames) {
    const armWave = frames.slice(WAVE_ARM_FROM - 1);
    for(let times = 1; times < WAVE_ARM_TIMES; times++) {
        frames.push(...armWave);
    }
}

function getRepeat(frame) {
    const playsOnce = frame === ACTIONS.wave.frame || isThrowFrame(frame);

    return playsOnce ? 0 : LOOP_FOREVER;
}
