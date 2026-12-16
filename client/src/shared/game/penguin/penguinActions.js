import { loadClothingTexture } from "./clothingHelper.js";

const MOVES_PATH = "/shared/assets/penguin/actions";

export function loadSpecialMove(scene, frame, onLoad) {
    const key = `penguin_action_${frame}`;
    loadClothingTexture(scene, key, `${MOVES_PATH}/${frame}.json`, MOVES_PATH, () => {
        const firstFrame = scene.textures.getFrame(key, `penguin/body/${frame - 1};1`);
        onLoad({ key, frame, loopFrom: firstFrame.customData.loopFrom ?? 1 });
    });
}

export function playSpecialMove(body, overlay, move, repeat) {
    const isStillPose = !body.scene.textures.get(move.key).has(`penguin/body/${move.frame - 1};2`);

    playLayer(body, "body", move, isStillPose ? -1 : repeat);
    playLayer(overlay, "overlay", move, isStillPose ? -1 : repeat);
}

function playLayer(sprite, layer, move, repeat) {
    if(move.loopFrom === 1) {
        sprite.play(getMoveAnimation(sprite.scene, layer, move, "whole", repeat));
        return;
    }

    sprite.play(getMoveAnimation(sprite.scene, layer, move, "intro", 0));
    sprite.chain(getMoveAnimation(sprite.scene, layer, move, "loop", -1));
}

function getMoveAnimation(scene, layer, move, part, repeat) {
    const key = `${move.key}_${layer}_${part}_${repeat}`;
    if(scene.anims.exists(key)) {
        return key;
    }

    const texture = scene.textures.get(move.key);
    const prefix = `penguin/${layer}/${move.frame - 1};`;
    const firstFrame = part === "loop" ? move.loopFrom : 1;
    const endFrame = part === "intro" ? move.loopFrom : Infinity;
    const frames = [];
    for(let number = firstFrame; number < endFrame && texture.has(prefix + number); number++) {
        frames.push({ key: move.key, frame: prefix + number });
    }

    scene.anims.create({ key, frames, frameRate: 24, repeat });

    return key;
}
