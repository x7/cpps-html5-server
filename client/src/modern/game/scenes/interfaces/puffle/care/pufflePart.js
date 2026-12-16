export function createPart(sprites, animations) {
    const part = { sprites, animations, frame: 1, playing: false, onStop: null };
    part.lastFrame = getLastFrame(sprites[0].texture, animations[0]);

    return part;
}

export function getLastFrame(texture, animation) {
    let lastFrame = 1;
    while(texture.has(`${animation}/${lastFrame + 1}`)) {
        lastFrame++;
    }

    return lastFrame;
}

export function playPart(part, frame, onStop = null) {
    part.playing = true;
    part.onStop = onStop;
    showFrame(part, frame);
}

export function playNextFrame(part) {
    if(part.playing) {
        showFrame(part, part.frame >= part.lastFrame ? 1 : part.frame + 1);
    }
}

export function showFrame(part, frame) {
    setFrame(part, frame);
    const { goto, gotoStop, stop } = part.sprites[0].frame.customData;
    if(goto != null) {
        setFrame(part, goto);
    }

    if(goto == null ? stop : gotoStop) {
        stopPart(part);
    }
}

function setFrame(part, frame) {
    part.frame = frame;
    part.sprites.forEach((sprite, index) => sprite.setFrame(`${part.animations[index]}/${frame}`));
}

function stopPart(part) {
    const { onStop } = part;
    part.playing = false;
    part.onStop = null;
    onStop?.();
}

export function getMiddleStop({ sprites, animations, lastFrame }) {
    const { texture } = sprites[0];
    for(let frame = 2; frame < lastFrame; frame++) {
        if(texture.get(`${animations[0]}/${frame}`).customData.stop) {
            return frame;
        }
    }

    return 1;
}
