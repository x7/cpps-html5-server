export function getBodyPose(bodyFrame) {
    return bodyFrame.substring(bodyFrame.lastIndexOf("/") + 1).split(";")[0];
}

export function getLoopFrame(texture, prefix, bodyFrame, tick) {
    const base = getBodyPose(bodyFrame);
    if(texture.has(prefix + base)) {
        return prefix + base;
    }

    const count = countSubFrames(texture, prefix + base);
    if(count === 0) {
        return null;
    }

    const loopFrom = texture.get(`${prefix}${base};1`).customData.loopFrom ?? 1;

    return `${prefix}${base};${getLoopIndex(tick, count, loopFrom)}`;
}

function getLoopIndex(tick, count, loopFrom) {
    if(tick <= count) {
        return tick;
    }

    return loopFrom + (tick - loopFrom) % (count - loopFrom + 1);
}

export function advanceTick(tick, body) {
    const pose = getBodyPose(body.frame.name);
    if(pose !== tick.pose || !body.anims.isPlaying) {
        return { pose, count: 1 };
    }

    return { pose, count: tick.count + 1 };
}

function countSubFrames(texture, frame) {
    texture.subFrameCounts ??= {};
    if(texture.subFrameCounts[frame] != null) {
        return texture.subFrameCounts[frame];
    }

    let count = 0;
    while(texture.has(`${frame};${count + 1}`)) {
        count++;
    }

    texture.subFrameCounts[frame] = count;

    return count;
}
