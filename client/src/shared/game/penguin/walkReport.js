const MIN_WALK_TIME = 500;

export function getGameClock(penguin) {
    return penguin.getPenguinContainer()?.scene?.game.loop.now ?? 0;
}

// uneven frames can't make a walk faster than the real time
export function getWalkDelta(penguin, walk, delta) {
    const timeLeft = getGameClock(penguin) - walk.startClock - walk.time;

    return Math.min(delta, Math.max(0, timeLeft));
}

export function reportWalk(penguin, walk, sendReport) {
    if(walk == null || !penguin.isLocalPlayer()) {
        return;
    }

    const arrived = penguin.getX() === walk.x && penguin.getY() === walk.y;
    if(!arrived && walk.time < MIN_WALK_TIME) {
        return;
    }

    sendReport(penguin.getX(), penguin.getY(), Math.round(walk.time), getGameClock(penguin));
}
