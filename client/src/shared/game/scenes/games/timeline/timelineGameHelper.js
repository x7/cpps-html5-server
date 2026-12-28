import { ASSET_TYPES } from "../../../assets/assetTypes.js";
import { ButtonNode } from "./player/buttonNode.js";
import { findMouseTarget } from "./player/timelineHits.js";
import { runActions } from "./player/timelinePlayer.js";

export function preloadTimeline(scene) {
    const { assetManager, assetKey, assetPath, fileName } = scene;
    const dataKey = assetKey + "data";
    assetManager.load({
        scene: scene,
        type: ASSET_TYPES.MULTIATLAS,
        name: scene.timeline.atlasKey,
        paths: [`${assetPath}/${fileName}.json`]
    });

    assetManager.load({
        scene: scene,
        type: ASSET_TYPES.JSON,
        name: dataKey,
        paths: [`${assetPath}/${fileName}Data.json`]
    });

    for(const font of scene.fonts) {
        assetManager.load({
            scene: scene,
            type: ASSET_TYPES.FONT,
            name: font,
            paths: [`${scene.fontPath}/${font}.ttf`]
        });
    }

    if(scene.cache.json.exists(dataKey)) {
        queueSounds(scene, scene.cache.json.get(dataKey).sounds);
        return;
    }

    scene.load.once("filecomplete-json-" + dataKey, (key, type, data) => {
        queueSounds(scene, data.sounds);
    });
}

function queueSounds(scene, sounds) {
    for(const sound of sounds) {
        const key = scene.assetKey + sound;
        if(!scene.cache.audio.exists(key)) {
            scene.load.audio(key, `${scene.assetPath}/sound/${sound}.mp3`);
        }
    }
}

export function createTimelineGame(scene) {
    const data = scene.cache.json.get(scene.assetKey + "data");
    for(const clip of Object.values(data.clips)) {
        clip.frameStates ??= clip.states.flatMap(([count, entries]) => Array(count).fill(entries));
    }

    data.atlasKey = scene.timeline.atlasKey;
    scene.timeline.data = data;

    return {
        scene: scene,
        actionQueue: [],
        tickCount: 0,
        tickAccumulator: 0,
        bodyColor: scene.getBodyColor(),
        mouseX: 0,
        mouseY: 0,
        pointerSeen: false,
        hoverTarget: null,
        pressedTarget: null,
        music: null,
        closed: false
    };
}

export function setTargetState(scene, target, state) {
    if(target == null || target.removed) {
        return;
    }

    if(target instanceof ButtonNode) {
        target.setState(state);
        return;
    }

    target.gotoAndStop(state === "up" ? 1 : 2);
}

export function findHover(scene) {
    const game = scene.gameState;
    const target = findMouseTarget(game.root, game.mouseX * 2, game.mouseY * 2);
    if(game.hoverTarget === target) {
        return;
    }

    setTargetState(scene, game.hoverTarget, "up");
    game.hoverTarget = target;
    setTargetState(scene, target, game.pressedTarget === target ? "down" : "over");
    runActions(scene);

    const showsHand = target != null && target.useHandCursor !== false;
    scene.input.setDefaultCursor(showsHand ? "pointer" : "default");
}

export function trackPointer(scene, pointer) {
    const game = scene.gameState;
    game.mouseX = pointer.x / 2;
    game.mouseY = pointer.y / 2;
    game.pointerSeen = true;
    findHover(scene);
}

export function runButton(scene, target) {
    scene.timeline.buttonScripts[target.key]?.(target.parent, scene.gameState, target);
    runActions(scene);
}

export function clickTarget(scene, pointer) {
    const game = scene.gameState;
    const pressed = game.pressedTarget;
    game.pressedTarget = null;
    if(pressed == null || pressed.removed) {
        return;
    }

    if(pressed !== game.hoverTarget) {
        setTargetState(scene, pressed, "up");
        runActions(scene);

        return;
    }

    setTargetState(scene, pressed, "over");
    runButton(scene, pressed);
    if(game.closed) {
        return;
    }

    game.hoverTarget = null;
    trackPointer(scene, pointer);
    if(pressed instanceof ButtonNode && pressed !== game.hoverTarget) {
        setTargetState(scene, pressed, "up");
    }
}

export function playSound(scene, name, volume = 1) {
    const key = scene.assetKey + name;
    if(!scene.cache.audio.exists(key)) {
        return null;
    }

    const sound = scene.sound.add(key, { volume: volume });
    sound.once("complete", () => sound.destroy());
    sound.play();

    return sound;
}

export function playMusic(scene, name, volume, loop = true) {
    stopMusic(scene);
    const music = scene.sound.add(scene.assetKey + name, { loop: loop, volume: volume });
    scene.gameState.music = music;
    music.play();

    return music;
}

export function stopMusic(scene) {
    const { music } = scene.gameState;
    scene.gameState.music = null;
    music?.stop();
    music?.destroy();
}

export function releaseTimeline(scene) {
    if(scene.gameState.closed) {
        return;
    }

    scene.gameState.closed = true;
    stopMusic(scene);
    for(const sound of scene.sound.getAllPlaying().filter((playing) => playing.key.startsWith(scene.assetKey))) {
        sound.stop();
        sound.destroy();
    }

    scene.input.setDefaultCursor("default");
    scene.showWorld();
}

export function getText({ scene }, key, ...values) {
    const text = scene.timeline.data.locale[key] ?? "";

    return values.reduce((filled, value, index) => filled.replaceAll(`%${index}`, String(value)), text);
}
