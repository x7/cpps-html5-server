import symbols from "../../../gamedata/games/cardjitsu/symbols.json";
import { createGameMovie, hasGroup, playFrameSound, queueGroup, startMovie } from "../movie/movieGameHelper.js";
import { MovieGameScene } from "../movie/movieGameScene.js";

const MERGED_KINDS = ["sprites", "buttons", "texts", "bounds", "grids", "pieces"];

const BELTS = [
    { name: "white", colour: 0xffffff },
    { name: "yellow", colour: 0xffff00 },
    { name: "orange", colour: 0xff6600 },
    { name: "green", colour: 0x33cc00 },
    { name: "blue", colour: 0x0033cc },
    { name: "red", colour: 0xcc0000 },
    { name: "purple", colour: 0x6600ff },
    { name: "brown", colour: 0x663300 },
    { name: "black", colour: 0x444444 }
];

export const NINJA_RANK = BELTS.length + 1;

export function getBelt(rank) {
    return BELTS[Math.min(rank, BELTS.length) - 1];
}

export function startCards(scene, rootName, groups, scripts, onReady) {
    scene.ui = scene.cache.json.get(scene.assetKey + "ui");
    scene.loadingGroups = new Set();
    scene.startGame = (movieHolder) => {
        startMovie(scene, movieHolder, { playSound: (sound) => playFrameSound(scene, sound), ...scripts }, { rootName, names: scene.symbols });
        onReady(scene.movie);
    };

    loadCardGroups(scene, groups, () => {
        scene.hideWorld();
        createGameMovie(scene);
        listenToInput(scene);
    });
}

function listenToInput(scene) {
    for(const event of ["pointermove", "pointerdown", "pointerup"]) {
        scene.input.on(event, () => {
            scene.sceneManager.swallowInput();
        });
    }

    scene.events.once("shutdown", () => {
        releaseSounds(scene);
    });
}

function queueSounds(scene, group) {
    for(const [name, file] of Object.entries(scene.ui.groupSounds[group] ?? {})) {
        if(!scene.cache.audio.exists(scene.assetKey + name)) {
            scene.load.audio(scene.assetKey + name, `${scene.assetPath}/sound/${file}`);
        }
    }
}

function releaseSounds(scene) {
    for(const sounds of Object.values(scene.ui.groupSounds)) {
        for(const name of Object.keys(sounds)) {
            scene.cache.audio.remove(scene.assetKey + name);
        }
    }
}

function getMergedGroups(scene) {
    const movieData = scene.cache.json.get(scene.assetKey + "movie");
    movieData.mergedGroups ??= new Set(["common"]);

    return movieData.mergedGroups;
}

export function loadCardGroups(scene, groups, onLoaded) {
    const mergedGroups = getMergedGroups(scene);
    const missing = groups.filter((group) => !mergedGroups.has(group) || !hasGroup(scene, group));
    if(missing.length === 0) {
        onLoaded();
        return;
    }

    for(const group of missing) {
        queueGroup(scene, group);
        queueSounds(scene, group);
        if(!mergedGroups.has(group)) {
            scene.load.json(getDataKey(scene, group), `${scene.getGroupFolder(group).path}/data/groups/${group}.json`);
        }
    }

    scene.load.once("complete", () => {
        mergeGroups(scene, missing);
        if(!scene.closed) {
            onLoaded();
        }
    });
    scene.load.start();
}

function getDataKey(scene, group) {
    return `${scene.assetKey}data_${group}`;
}

function mergeGroups(scene, groups) {
    const movieData = scene.cache.json.get(scene.assetKey + "movie");
    const mergedGroups = getMergedGroups(scene);
    for(const group of groups.filter((name) => !mergedGroups.has(name))) {
        const data = scene.cache.json.get(getDataKey(scene, group));
        for(const kind of MERGED_KINDS) {
            Object.assign(movieData[kind], data[kind]);
        }

        movieData.rects.push(...data.rects);
        mergedGroups.add(group);
        scene.cache.json.remove(getDataKey(scene, group));
    }
}

export function showQuitMessage(scene) {
    const room = scene.sceneManager.get(scene.room);
    const message = scene.quitMessage;
    if(message == null || room == null) {
        return;
    }

    room.events.once("sceneReady", () => scene.showMessage(message, () => {}));
}

export function tweenClip(scene, clip, seconds, props, onComplete) {
    if(clip == null) {
        return;
    }

    clip.tween?.stop();
    clip.tween = scene.tweens.add({
        targets: clip,
        ...props,
        duration: seconds * 1000,
        ease: "Quad.easeOut",
        onComplete: () => {
            clip.tween = null;
            onComplete?.();
        }
    });
}

export function playOnce(clip, lastFrame, onEnd) {
    clip.onEnterFrame = () => {
        if(clip.frame >= lastFrame) {
            clip.onEnterFrame = null;
            clip.stop();
            onEnd?.();
        }
    };
}

export class Clock {
    constructor(scene, world, onTimeUp) {
        this.scene = scene;
        this.mc = world;
        this.onTimeUp = onTimeUp;
        this.timer = null;
        this.mc.visible = false;
    }

    start() {
        this.end();
        this.left = 20;
        this.mc.visible = true;
        this.mc.child("timer_txt").setText(String(this.left));
        this.timer = this.scene.time.addEvent({ delay: 1000, loop: true, callback: () => this.tick() });
    }

    end() {
        this.terminate();
        this.mc.child("timer_txt").setText("");
        this.mc.gotoAndStop(1);
        this.mc.visible = false;
    }

    tick() {
        this.left--;
        this.mc.child("timer_txt").setText(String(this.left));
        this.mc.nextFrame();
        if(this.left > 0) {
            return;
        }

        this.end();
        this.onTimeUp();
    }

    terminate() {
        this.timer?.remove();
        this.timer = null;
    }
}

export class Sequence {
    constructor(scene) {
        this.scene = scene;
        this.queue = [];
        this.running = false;
        this.timer = null;
    }

    addFunction(callback) {
        this.queue.push({ type: "function", fn: callback });
        this.start();
    }

    addDelay(milliseconds) {
        this.queue.push({ type: "delay", ms: milliseconds });
        this.start();
    }

    addMovie(clip, frame, playing) {
        this.queue.push({ type: "movie", clip: clip, frame: frame, playing: playing });
        this.start();
    }

    start() {
        if(this.running) {
            return;
        }

        this.running = true;
        this.execute();
    }

    cancel() {
        this.running = false;
        this.queue = [];
        this.timer?.remove();
        this.timer = null;
    }

    execute() {
        this.timer = null;
        while(this.queue.length > 0 && this.running) {
            const entry = this.queue.shift();
            if(entry.type === "delay") {
                this.timer = this.scene.time.delayedCall(entry.ms, () => this.execute());
                return;
            }

            this.run(entry);
        }

        this.running = false;
    }

    run(entry) {
        if(entry.type === "function") {
            entry.fn();
            return;
        }

        if(entry.playing) {
            entry.clip?.gotoAndPlay(entry.frame);
            return;
        }

        entry.clip?.gotoAndStop(entry.frame);
    }
}

export class CardJitsuMovieScene extends MovieGameScene {
    constructor(key) {
        super(key);
        this.symbols = symbols;
        this.setMovie({
            assetKey: "cardjitsu_",
            assetPath: "/shared/assets/games/cardjitsu",
            atlasPrefix: "cardjitsu-",
            options: { masks: "groups", tints: "folded", exactLabels: true, firstNameWins: true, keepFieldText: true }
        });
    }
}
