// the bits of the flash player the game leans on: Timer, getTimer, sounds and the frame clock
import { ASSET_KEY } from "./pufflescapeData.js";

const MAX_CATCHUP = 250;

export class Timer {
    constructor(game, delay, repeatCount = 0) {
        this.game = game;
        this.delay = delay;
        this.repeatCount = repeatCount;
        this.currentCount = 0;
        this.running = false;
        this.nextAt = 0;
        this.listeners = { timer: [], timerComplete: [] };
    }

    addEventListener(type, fn) {
        if(!this.listeners[type].includes(fn)) {
            this.listeners[type].push(fn);
        }
    }

    removeEventListener(type, fn) {
        const idx = this.listeners[type].indexOf(fn);
        if(idx >= 0) {
            this.listeners[type].splice(idx, 1);
        }
    }

    hasEventListener(type) {
        return this.listeners[type].length > 0;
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

    fire() {
        this.currentCount++;
        this.nextAt += this.delay;
        for(const fn of this.listeners.timer.slice()) {
            fn(this);
        }

        if(this.repeatCount <= 0 || this.currentCount < this.repeatCount || !this.running) {
            return;
        }

        this.stop();
        for(const fn of this.listeners.timerComplete.slice()) {
            fn(this);
        }
    }
}

// getTimer() and new Date().getTime() both read the game clock
export function getTimer(game) {
    return Math.floor(game.now);
}

// HostAccess.getHost().requestFPS
export function requestFPS(game, fps) {
    if(game.fps === fps) {
        return;
    }

    game.fps = fps;
    game.nextFrameAt = game.now + 1000 / fps;
}

function earliestTimer(game) {
    let ret = null;
    for(const timer of game.timers) {
        if(ret == null || timer.nextAt < ret.nextAt) {
            ret = timer;
        }
    }

    return ret;
}

// timers and frames run in the order they come due, like the player's event loop
export function runClock(game, delta, onFrame) {
    game.clock += Math.min(delta, MAX_CATCHUP);
    for(let guard = 0; guard < 400; guard++) {
        const timer = earliestTimer(game);
        const frameDue = timer == null || game.nextFrameAt <= timer.nextAt;
        const at = frameDue ? game.nextFrameAt : timer.nextAt;
        if(at > game.clock) {
            return;
        }

        game.now = at;
        if(!frameDue) {
            timer.fire();
            continue;
        }

        game.nextFrameAt += 1000 / game.fps;
        onFrame();
    }

    // way behind, drop the backlog
    game.now = game.clock;
    game.nextFrameAt = game.clock + 1000 / game.fps;
}

// sounds -------------------------------------------------------------------

// volumeMultiple from the sound classes, missing means 1
const VOLUME_MULTIPLE = {
    DoorOpen: 0.7,
    DoorUnlock: 2,
    PuffleFall: 0.5,
    PuffleOBunch: 1,
    PuffleOFinal: 1,
    PuffleOSingle: 1
};

export function playSound(game, key, volume = 1) {
    const sound = game.scene.sound.add(ASSET_KEY + key);
    sound.once("complete", () => {
        sound.destroy();
    });

    sound.play({ volume: volume });

    return sound;
}

// SoundManager.play: one copy at the fractional volume, then one full copy per whole unit
export function playEffect(game, key) {
    const multiple = VOLUME_MULTIPLE[key] ?? 1;
    const whole = Math.floor(multiple);
    const frac = multiple - whole;
    if(frac > 0) {
        playSound(game, key, frac);
    }

    for(let i = 0; i < whole; i++) {
        playSound(game, key, 1);
    }
}

// MusicManager
export function createMusic(game) {
    const tracks = {};
    for(const key of ["GameplayLoop", "FastGameplayLoop", "GameplayIntro"]) {
        tracks[key] = game.scene.sound.add(ASSET_KEY + key);
    }

    // GameplayIntro.soundChannelCompleteHandler
    tracks.GameplayIntro.on("complete", () => {
        if(game.music.playing.GameplayIntro === tracks.GameplayIntro) {
            playMusic(game, "GameplayLoop", true);
        }
    });

    return { tracks: tracks, playing: {} };
}

export function playMusic(game, key, loop = false) {
    const music = game.music;
    for(const name in music.playing) {
        music.playing[name].stop();
    }

    music.playing = {};
    const track = music.tracks[key];
    track.play({ loop: loop, volume: 1 });
    music.playing[key] = track;
}

export function playOrContinue(game, key, loop = false) {
    const playing = game.music.playing;
    if(playing[key] != null) {
        return;
    }

    if(key === "GameplayIntro" && playing.GameplayLoop != null) {
        return;
    }

    playMusic(game, key, loop);
}

export function changeVolume(game, key, volume) {
    const track = game.music.playing[key];
    if(track == null || volume < 0 || volume > 1) {
        return false;
    }

    track.setVolume(volume);

    return true;
}

export function stopAllMusic(game) {
    for(const name in game.music.playing) {
        game.music.playing[name].stop();
    }

    game.music.playing = {};
}

export function stopGameSounds(game) {
    for(const sound of game.scene.sound.getAll()) {
        if(sound.key.startsWith(ASSET_KEY)) {
            sound.destroy();
        }
    }
}
