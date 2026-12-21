const animationKeys = {};

export function createAnimation({
    scene,
    logicalAnimationKey,
    phaserAnimationKey,
    textureKey,
    framePrefix,
    frames,
    framesExtension = "",
    frame_ranges: frameRanges = false,
    frame_ranges_start: frameRangesStart = 0,
    frame_ranges_end: frameRangesEnd = 0,
    frameRate,
    repeat,
    repeatDelay = 0
}) {
    const sceneManager = scene.game.registry.get("sceneManager");
    if(sceneManager.get(scene.sys.settings.key) == null) {
        return;
    }

    if(scene.anims.exists(phaserAnimationKey) && animationKeys[logicalAnimationKey]?.includes(phaserAnimationKey)) {
        return;
    }

    if(frameRanges) {
        const frameNumber = frames[0];
        frames = [];
        for(let i = frameRangesStart; i <= frameRangesEnd; i++) {
            frames.push(`${frameNumber};${i}`);
        }
    }

    scene.anims.create({
        key: phaserAnimationKey,
        frames: frames.map((number) => ({ key: textureKey, frame: `${framePrefix}${number}${framesExtension}` })),
        frameRate: frameRate,
        repeat: repeat,
        repeatDelay: repeatDelay
    });

    animationKeys[logicalAnimationKey] = [...animationKeys[logicalAnimationKey] ?? [], phaserAnimationKey];
}

export function getAnimation(logicalAnimationKey) {
    return animationKeys[logicalAnimationKey];
}

export function animationExist(scene, key) {
    return scene.anims.exists(key);
}
