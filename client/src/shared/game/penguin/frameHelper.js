const FIRST_SECRET_FRAME = 30;
const FREE_ITEM_DELAY = 1000 / 24;

export function getBodyPose(bodyFrame) {
    return bodyFrame.substring(bodyFrame.lastIndexOf("/") + 1).split(";")[0];
}

export function getSubFrame(bodyFrame) {
    return Number(bodyFrame.split(";")[1] ?? 1);
}

// a one frame chained loop past the first frame means the action is holding its end
export function isBodyHolding(body) {
    const anim = body.anims.currentAnim;
    if(anim == null || !body.anims.isPlaying) {
        return false;
    }

    return anim.frames.length === 1 && getSubFrame(body.frame.name) > 1;
}

export function getLoopFrame(texture, prefix, bodyFrame, tick, hold = false) {
    const base = getBodyPose(bodyFrame);
    if(texture.has(prefix + base)) {
        return prefix + base;
    }

    const count = countSubFrames(texture, prefix + base);
    if(count === 0) {
        return null;
    }

    const data = texture.get(`${prefix}${base};1`)?.customData;
    const index = data?.seq == null ? getLoopIndex(tick, count, hold ? count : data?.loopFrom ?? 1) : getSeqIndex(data.seq, data.seqLoop, tick);
    const frame = `${prefix}${base};${index}`;

    return texture.has(frame) ? frame : null;
}

function getSeqIndex(seq, loopStart, tick) {
    const idx = tick - 1;
    if(idx < seq.length) {
        return seq[idx];
    }

    return seq[loopStart + (idx - loopStart) % (seq.length - loopStart)];
}

function getLoopIndex(tick, count, loopFrom) {
    if(tick <= count) {
        return tick;
    }

    return loopFrom + (tick - loopFrom) % (count - loopFrom + 1);
}

function getItemFrame(texture, itemId, bodyFrame, tick, hold = false) {
    return resolveItemFrame(texture, itemId, bodyFrame, (pose) => getLoopFrame(texture, `clothing/${itemId}/`, `/${pose}`, tick, hold));
}

export function getFreeItemFrame(texture, itemId, body, tick) {
    const pose = getBodyPose(body.frame.name);
    if(Number(pose) >= FIRST_SECRET_FRAME) {
        return null;
    }

    const count = countSubFrames(texture, `clothing/${itemId}/${pose}`);
    const bodyName = body.frame.name.split(";")[0];
    if(count <= Math.max(countSubFrames(body.texture, bodyName), 1)) {
        return null;
    }

    return `clothing/${itemId}/${pose};${(tick - 1) % count + 1}`;
}

export function createFreeItemClock(scene, penguin) {
    penguin.freeTick = { pose: null, count: 0 };

    return scene.time.addEvent({
        delay: FREE_ITEM_DELAY,
        loop: true,
        callback: () => {
            if(penguin.penguinContainer == null || penguin.body == null) {
                return;
            }

            const pose = getBodyPose(penguin.body.frame.name);
            const last = penguin.freeTick;
            penguin.freeTick = pose === last.pose ? { pose, count: last.count + 1 } : { pose, count: 1 };
            for(const sprite of Object.values(penguin.clothing)) {
                penguin.syncSlot(sprite);
            }
        }
    });
}

export function getItemFrameFor(penguin, sprite) {
    const free = getFreeItemFrame(sprite.texture, sprite.itemId, penguin.body, penguin.freeTick?.count ?? 1);
    if(free != null) {
        return free;
    }

    return getPenguinItemFrame(sprite.texture, sprite.itemId, penguin.body.frame.name, penguin.itemTick.count, isBodyHolding(penguin.body));
}

export function getPenguinItemFrame(texture, itemId, bodyFrame, tick, hold = false) {
    if(Number(getBodyPose(bodyFrame)) < FIRST_SECRET_FRAME) {
        return getSyncedItemFrame(texture, itemId, bodyFrame);
    }

    return getItemFrame(texture, itemId, bodyFrame, tick, hold);
}

function getSyncedItemFrame(texture, itemId, bodyFrame) {
    const sub = getSubFrame(bodyFrame);

    return resolveItemFrame(texture, itemId, bodyFrame, (pose) => getClampedFrame(texture, `clothing/${itemId}/${pose}`, sub));
}

function resolveItemFrame(texture, itemId, bodyFrame, pick) {
    const pose = getBodyPose(bodyFrame);
    const frame = pick(pose);
    if(frame != null || Number(pose) < FIRST_SECRET_FRAME) {
        return frame;
    }

    return pick(getLastPose(texture, `clothing/${itemId}/`));
}

function getClampedFrame(texture, base, sub) {
    if(texture.has(base)) {
        return base;
    }

    const count = countSubFrames(texture, base);
    if(count === 0) {
        return null;
    }

    return `${base};${Math.min(sub, count)}`;
}

function getLastPose(texture, prefix) {
    texture.lastPoses ??= {};
    if(texture.lastPoses[prefix] != null) {
        return texture.lastPoses[prefix];
    }

    let last = 0;
    for(const name of texture.getFrameNames()) {
        if(!name.startsWith(prefix)) {
            continue;
        }

        last = Math.max(last, Number(getBodyPose(name)));
    }

    texture.lastPoses[prefix] = last;

    return last;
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
