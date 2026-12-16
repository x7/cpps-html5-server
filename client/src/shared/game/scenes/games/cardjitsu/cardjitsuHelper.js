import movieNames from "../../../gamedata/games/cardjitsu/movieNames.json";
import { createGameMovie, hasGroup, playSound, queueGroup, startMovie } from "../movie/movieGameHelper.js";

const MERGED_KINDS = ["sprites", "buttons", "texts", "bounds", "grids", "pieces"];
const mergedGroups = new Set(["common"]);

export function startCards(scene, rootName, groups, scripts, onReady) {
    scene.ui = scene.cache.json.get(scene.assetKey + "ui");
    scene.loadingGroups = new Set();
    scene.startGame = (movieHolder) => {
        startMovie(scene, movieHolder, { playSound: (name) => playSound(scene, name), ...scripts }, { rootName, names: movieNames });
        onReady(scene.movie);
    };

    loadCardGroups(scene, groups, () => {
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
            scene.load.audio(scene.assetKey + name, `${scene.assetPath}/snd/${file}`);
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

export function loadCardGroups(scene, groups, onLoaded) {
    const missing = groups.filter((group) => !mergedGroups.has(group) || !hasGroup(scene, group));
    if(missing.length === 0) {
        onLoaded();
        return;
    }

    for(const group of missing) {
        queueGroup(scene, group);
        queueSounds(scene, group);
        if(!mergedGroups.has(group)) {
            scene.load.json(getDataKey(scene, group), `${scene.assetPath}/data/groups/${group}.json`);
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
