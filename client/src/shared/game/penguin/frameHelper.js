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

    const loopFrom = texture.get(`${prefix}${base};1`)?.customData.loopFrom ?? 1;
    const frame = `${prefix}${base};${getLoopIndex(tick, count, loopFrom)}`;

    return texture.has(frame) ? frame : null;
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
    texture.subFrameCounts ??= buildSubFrameCounts(texture);

    return texture.subFrameCounts[frame] ?? 0;
}

function buildSubFrameCounts(texture) {
    const counts = {};
    for(const name of texture.getFrameNames()) {
        const pos = name.lastIndexOf(";");
        if(pos === -1) {
            continue;
        }

        const base = name.slice(0, pos);
        counts[base] = Math.max(counts[base] ?? 0, Number(name.slice(pos + 1)));
    }

    return counts;
}
