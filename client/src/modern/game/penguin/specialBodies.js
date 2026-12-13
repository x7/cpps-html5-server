const SPECIAL_BODIES = { "herbert": { item: 1737, throwFrame: 60, bubbleY: -57 } };

export function getSpecialBody(username) {
    return SPECIAL_BODIES[username.toLowerCase()];
}

export function getSpecialAnimation(scene, itemId, bodyKey) {
    const key = `${bodyKey}_${itemId}`;
    if(scene.anims.exists(key)) {
        return key;
    }

    const source = scene.anims.get(bodyKey);
    const first = source.frames[0].textureFrame;
    const pose = first.substring(first.lastIndexOf("/") + 1).split(";")[0];
    const texture = scene.textures.get(`clothing_${itemId}`);
    const prefix = `clothing/${itemId}/${pose}`;

    const frames = [];
    for(let i = 1; texture.has(`${prefix};${i}`); i++) {
        frames.push({ key: texture.key, frame: `${prefix};${i}` });
    }

    if(frames.length === 0) {
        frames.push({ key: texture.key, frame: prefix });
    }

    scene.anims.create({ key, frames, frameRate: source.frameRate, repeat: source.repeat });

    return key;
}
