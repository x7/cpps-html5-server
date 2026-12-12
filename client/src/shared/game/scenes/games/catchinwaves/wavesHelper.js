import { ASSET_KEY, wavesData } from "./wavesData.js";

function nothing() {
}

export const NULL_CLIP = {
    removed: true,
    named: {},
    vars: {},
    children: [],
    get x() {
        return undefined;
    },
    set x(value) {
    },
    get y() {
        return undefined;
    },
    set y(value) {
    },
    get xscale() {
        return undefined;
    },
    set xscale(value) {
    },
    get yscale() {
        return undefined;
    },
    set yscale(value) {
    },
    get rotation() {
        return undefined;
    },
    set rotation(value) {
    },
    get visible() {
        return undefined;
    },
    set visible(value) {
    },
    get text() {
        return undefined;
    },
    set text(value) {
    },
    get currentFrame() {
        return undefined;
    },
    gotoAndStop: nothing,
    gotoAndPlay: nothing,
    play: nothing,
    stop: nothing,
    nextFrame: nothing,
    prevFrame: nothing
};

export function mc(base, path) {
    let target = base;
    for(const part of path.split(".")) {
        if(target == null || target.removed || target.named == null) {
            return NULL_CLIP;
        }

        target = part === "_parent" ? target.parent : target.named[part];
    }

    if(target == null || target.removed) {
        return NULL_CLIP;
    }

    return target;
}

export function colorChannels(color) {
    return [(color >> 16) & 0xff, (color >> 8) & 0xff, color & 0xff];
}

export function setBodyColor(scene, node) {
    if(node == null || node.removed || node.setColor == null) {
        return;
    }

    node.setColor([0, 0, 0, 1, ...scene.gameState.bodyChannels, 0]);
}

export function isKeyDown(game, code) {
    return game.keys[code] === true;
}

export function soundKey(name) {
    return ASSET_KEY + name;
}

export function playSound(scene, name) {
    const key = soundKey(name);
    if(!scene.cache.audio.exists(key)) {
        return;
    }

    const sound = scene.sound.add(key);
    sound.once("complete", () => sound.destroy());
    sound.play();
}

export function setupMusic(scene) {
    scene.gameState.music = scene.sound.add(soundKey("backgroundLoop"), { loop: true, volume: 0.75 });
    scene.gameState.music.play();
}

// only the game's own sounds, the paused room music has to keep its place
function stopGameSounds(scene) {
    for(const sound of [...scene.sound.getAllPlaying()]) {
        if(sound.key.startsWith(ASSET_KEY)) {
            sound.stop();
            sound.destroy();
        }
    }
}

export function releaseGame(scene) {
    const game = scene.gameState;
    if(game.closed) {
        return;
    }

    game.closed = true;
    game.music?.destroy();
    game.music = null;
    stopGameSounds(scene);
    scene.input.setDefaultCursor("default");
    scene.showWorld();
}

export function closeGame(scene) {
    if(scene.gameState.closed) {
        return;
    }

    releaseGame(scene);
    scene.sceneManager.stop(scene.sys.settings.key);
}

export function random(range) {
    return Math.floor(Math.random() * range);
}

export function localeText(key) {
    return wavesData.locale[key];
}
