import { startScriptedMovie } from '../../../../../../shared/game/scenes/games/movie/movieSceneHelper.js';
import { countTicks, stopAllSounds } from '../../../../../../shared/game/scenes/games/movie/movieGameHelper.js';
import { createMovieView, destroyMasks, hitTestPoint, pointerDown, pointerMove, pointerUp, renderLayers, runQueue, tickMovie, useMovie } from '../../../../../../shared/game/scenes/games/movie/moviePlayer.js';
import { getRoomDepth } from '../../../../../../shared/game/roomDepth.js';
import { SCENE_CLOSEUP_EPF_WELCOME, SCENE_CLOSEUP_FIELD_OPS, SCENE_FIELD_OP_COMPLETE, SCENE_GAME_FIELD_OP } from '../../../sceneNames.js';
import { FOREGROUND_DEPTH } from '../roomScene.js';

const COVER_SCENES = [SCENE_CLOSEUP_EPF_WELCOME, SCENE_CLOSEUP_FIELD_OPS, SCENE_GAME_FIELD_OP, SCENE_FIELD_OP_COMPLETE];

export function startRoomMovie(scene) {
    scene.ui = scene.cache.json.get(scene.assetKey + "ui");
    useRoomMovie(scene);
    scene.movie = startScriptedMovie(scene, scene.children);

    const { root } = scene.movie;
    scene.collisionMap = { isWalkable: (x, y) => !hitTestPoint(root.child("block_mc"), x / 2, y / 2) };
    scene.triggers = findTriggers(scene, root.child("triggers_mc"));
    scene.layers = createLayers(scene, root.children);
    renderLayers(scene.movie, scene.layers);

    onPointer(scene, "pointermove", pointerMove);
    onPointer(scene, "pointerdown", pointerDown);
    onPointer(scene, "pointerup", pointerUp);
    listenInRoom(scene, "snowball-land", (...landing) => scene.landSnowball(...landing));
    scene.events.once("shutdown", () => closeRoomMovie(scene));
}

function closeRoomMovie(scene) {
    stopAllSounds(scene);
    scene.input.setDefaultCursor("default");
    for(const { view } of scene.layers) {
        destroyMasks(view);
    }
}

function useRoomMovie(scene) {
    useMovie(scene.ui, scene.cache.json.get(scene.assetKey + "movie"), scene.assetKey, scene.movieOptions);
}

function createLayers(scene, clips) {
    const layers = clips.map((clip) => {
        const view = createMovieView(scene, scene.children);
        const depth = getClipDepth(clip);
        view.container.setDepth(depth);

        return { clip, view, depth };
    });

    return layers.sort((first, second) => first.depth - second.depth);
}

function getClipDepth(clip) {
    if(clip.name === "interface_mc") {
        return FOREGROUND_DEPTH + 1;
    }

    if(clip.name === "foreground_mc") {
        return FOREGROUND_DEPTH;
    }

    if(clip.x > 0 && clip.y > 0) {
        return getRoomDepth(clip.y * 2, Math.floor(clip.x));
    }

    return clip.depth / 10000;
}

function findTriggers(scene, triggers) {
    const clips = triggers.children.filter((clip) => clip.vars.triggerFunction != null);

    return clips.reverse().map((clip) => [clip, () => runInMovie(scene, () => clip.vars.triggerFunction())]);
}

function onPointer(scene, name, sendPointer) {
    scene.input.on(name, ({ worldX, worldY }) => runInMovie(scene, () => sendPointer(scene.movie, worldX, worldY)));
}

export function listenInRoom(scene, name, listener) {
    const listen = (...args) => runInMovie(scene, () => listener(...args));
    scene.events.on(name, listen);
    scene.events.once("shutdown", () => scene.events.off(name, listen));
}

function runInMovie(scene, action) {
    if(isRoomCovered(scene)) {
        return;
    }

    useRoomMovie(scene);
    action();
    runQueue(scene.movie);
}

function isRoomCovered(scene) {
    return !scene.sys.settings.visible || COVER_SCENES.some((key) => scene.sceneManager.isActive(key));
}

export function startRoomScripts(scene) {
    runInMovie(scene, () => scene.movie.root.vars.startRoom?.());
    scene.events.emit("room-initiated");
}

export function hitSnowballTarget(scene, x, y) {
    const snowball = { _x: x / 2, _y: y / 2, _visible: true };
    scene.movie.root.vars.handleThrow?.(snowball);

    return !snowball._visible;
}

export function updateRoomMovie(scene) {
    if(isRoomCovered(scene)) {
        scene.wasCovered = true;
        return;
    }

    if(scene.wasCovered) {
        scene.wasCovered = false;
        scene.events.emit("room-uncovered");
    }

    const ticks = countTicks(scene, scene.game.loop.delta);
    if(ticks === 0) {
        return;
    }

    useRoomMovie(scene);
    for(let i = 0; i < ticks; i++) {
        tickMovie(scene.movie);
    }

    renderLayers(scene.movie, scene.layers);
}
