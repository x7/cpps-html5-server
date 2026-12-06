const animationKeys = {};

/*
    scene - scene you are creating it in
    logicalAnimationKey -
    phaserAnimationKey - The key that will you play it by (snowforts_flag_play)
    textureKey - key of the json pack its in (snowforts)
    framePrefix - prefix of the animation pngs (snowforts_orange_flag_castle_flag)
    frames - list of frames [ { } ]
    frame_ranges - if the animation uses ; in it
    frame_ranges_start - start of it
    frame_ranges_end - end of it
    framerate - fps u want
    repeat - if u want it to repeat (-1 for infinite)
    repeatDelay - ms to wait before each repeat
*/
export function createAnimation({
    scene,
    logicalAnimationKey,
    phaserAnimationKey,
    textureKey,
    framePrefix,
    frames,
    framesExtension = null,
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

    if(frameRanges) {
        const frameNumber = frames[0];
        frames = [];

        for(let i = frameRangesStart; i < frameRangesEnd + 1; i++) {
            frames.push(`${frameNumber};${i}`);
        }
    }

    frames = frames.map((number) => {
        let frame = { "key": textureKey, frame: `${framePrefix}${number}` };
        if(framesExtension) {
            frame.frame = `${frame.frame}${framesExtension}`;
        }

        return frame;
    });

    scene.anims.create({
        key: phaserAnimationKey,
        frames: frames,
        frameRate: frameRate,
        repeat: repeat,
        repeatDelay: repeatDelay
    });

    const doesExist = animationExist(scene, phaserAnimationKey);
    if(!doesExist) {
        console.log('Failed to create animation with key ' + phaserAnimationKey);
        return;
    }

    if(animationKeys[logicalAnimationKey] == undefined) {
        animationKeys[logicalAnimationKey] = [phaserAnimationKey];
        return;
    }

    const newAnimationFrames = [...animationKeys[logicalAnimationKey], ...[phaserAnimationKey]];
    animationKeys[logicalAnimationKey] = newAnimationFrames;
    console.log('added')
}

export function animationExist(scene, key) {
    return scene.anims.get(key) == undefined ? false : true;
}

export function getAnimation(key) {
    return animationKeys[key];
}