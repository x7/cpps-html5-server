const ACTION_PATH = "/shared/assets/penguin/actions";
const NO_ACTION_ART = [31, 64];

export function hasActionArt(secret) {
    return !NO_ACTION_ART.includes(secret);
}

export function loadSecretAction(scene, secret, loadTexture, callback) {
    const key = `penguin_action_${secret}`;
    loadTexture(scene, key, `${ACTION_PATH}/${secret}.json`, ACTION_PATH, () => {
        const loopFrom = scene.textures.getFrame(key, `penguin/body/${secret - 1};1`).customData.loopFrom ?? 1;
        callback(key, loopFrom);
    });
}

export function playSecretAction(body, overlay, key, secret, loopFrom, repeat) {
    // a single frame action is a held pose, it stays until the penguin moves
    const held = !body.scene.textures.get(key).has(`penguin/body/${secret - 1};2`);
    const loop = held ? -1 : repeat;

    playActionLayer(body, key, "body", secret, loopFrom, loop);
    playActionLayer(overlay, key, "overlay", secret, loopFrom, loop);
}

function playActionLayer(sprite, textureKey, layer, secret, loopFrom, repeat) {
    const scene = sprite.scene;
    if(loopFrom === 1) {
        sprite.play(getActionAnimation(scene, textureKey, layer, secret, 1, Infinity, repeat));
        return;
    }

    sprite.play(getActionAnimation(scene, textureKey, layer, secret, 1, loopFrom, 0));
    sprite.chain(getActionAnimation(scene, textureKey, layer, secret, loopFrom, Infinity, -1));
}

function getActionAnimation(scene, textureKey, layer, secret, from, to, repeat) {
    const key = `${textureKey}_${layer}_${from}_${repeat}`;
    if(scene.anims.exists(key)) {
        return key;
    }

    const texture = scene.textures.get(textureKey);
    const prefix = `penguin/${layer}/${secret - 1};`;
    const frames = [];
    for(let sub = from; sub < to && texture.has(prefix + sub); sub++) {
        frames.push({ key: textureKey, frame: prefix + sub });
    }

    scene.anims.create({ key: key, frames: frames, frameRate: 24, repeat: repeat });

    return key;
}
