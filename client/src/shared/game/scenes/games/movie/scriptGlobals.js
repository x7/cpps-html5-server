import { random } from "./moviePlayer.js";
import { isClip } from "./scriptClips.js";

class ClipColor {
    constructor(clip) {
        this.clip = clip;
    }

    setTransform({ ra: red = 100, ga: green = 100, ba: blue = 100, rb: addRed = 0, gb: addGreen = 0, bb: addBlue = 0 }) {
        if(!isClip(this.clip)) {
            return;
        }

        const percents = [red, green, blue];
        const added = [addRed, addGreen, addBlue];
        const isPlain = percents.every((value) => value === 100) && added.every((value) => value === 0);
        this.clip.tint = isPlain ? null : { mult: percents.map((value) => value / 100), add: added };
    }

    setRGB(color) {
        if(!isClip(this.clip)) {
            return;
        }

        this.clip.tint = { mult: [0, 0, 0], add: [(color >> 16) & 255, (color >> 8) & 255, color & 255] };
    }
}

function createSoundClass(playSound) {
    return class {
        attachSound(name) {
            this.name = name;
        }

        start(offset, loops = 1) {
            this.playing = playSound(this.name, loops);
        }

        stop() {
            this.playing?.stop();
        }
    };
}

function createListeners() {
    const listeners = new Set();

    return {
        addListener: (listener) => listeners.add(listener),
        removeListener: (listener) => listeners.delete(listener),
        send: (name) => [...listeners].forEach((listener) => listener[name]?.())
    };
}

export function createGlobals({ scene, playSound, stopAllSounds }) {
    const keyboard = { ...createListeners(), code: 0, getCode: () => keyboard.code };
    const globals = {
        Key: keyboard,
        Mouse: createListeners(),
        Math: Math,
        String: String,
        Object: Object,
        Array: Array,
        Color: ClipColor,
        Sound: createSoundClass(playSound),
        random: random,
        stopAllSounds: stopAllSounds,
        getTimer: () => scene.time.now,
        setInterval: (callback, delay) => scene.time.addEvent({ delay: delay, loop: true, callback: () => callback() }),
        clearInterval: (timer) => timer?.remove(),
        updateAfterEvent: () => {}
    };
    globals._global = globals;

    return globals;
}
