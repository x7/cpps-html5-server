const MAX_DELTA = 250;
const MAX_EVENTS = 400;

export class Timer {
    constructor(game, delay, repeatCount, onTick, onComplete) {
        this.game = game;
        this.delay = delay;
        this.repeatCount = repeatCount;
        this.onTick = onTick;
        this.onComplete = onComplete;
        this.currentCount = 0;
        this.running = false;
        this.nextAt = 0;
    }

    start() {
        if(this.running) {
            return;
        }

        this.running = true;
        this.nextAt = this.game.now + this.delay;
        this.game.timers.add(this);
    }

    stop() {
        this.running = false;
        this.game.timers.delete(this);
    }

    reset() {
        this.stop();
        this.currentCount = 0;
    }

    restart() {
        this.reset();
        this.start();
    }

    get progress() {
        return this.currentCount / this.repeatCount;
    }

    fire() {
        this.currentCount++;
        this.nextAt += this.delay;
        this.onTick?.();
        if(this.repeatCount > 0 && this.currentCount >= this.repeatCount && this.running) {
            this.stop();
            this.onComplete?.();
        }
    }
}

export function getTime(game) {
    return Math.floor(game.now);
}

export function setFrameRate(game, frameRate) {
    if(game.frameRate === frameRate) {
        return;
    }

    game.frameRate = frameRate;
    game.nextFrameAt = game.now + 1000 / frameRate;
}

function getNextTimer(game) {
    let nextTimer = null;
    for(const timer of game.timers) {
        if(nextTimer == null || timer.nextAt < nextTimer.nextAt) {
            nextTimer = timer;
        }
    }

    return nextTimer;
}

export function runClock(game, delta, onFrame) {
    game.clock += Math.min(delta, MAX_DELTA);
    for(let i = 0; i < MAX_EVENTS; i++) {
        const timer = getNextTimer(game);
        const isFrame = timer == null || game.nextFrameAt <= timer.nextAt;
        const eventTime = isFrame ? game.nextFrameAt : timer.nextAt;
        if(eventTime > game.clock) {
            return;
        }

        game.now = eventTime;
        if(!isFrame) {
            timer.fire();
            continue;
        }

        game.nextFrameAt += 1000 / game.frameRate;
        onFrame();
    }

    game.now = game.clock;
    game.nextFrameAt = game.clock + 1000 / game.frameRate;
}
