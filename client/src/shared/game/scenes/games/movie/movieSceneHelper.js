import { createGlobals, createScripts } from "./actionScript.js";
import { createMovie, createMovieView, destroyMasks, listGroups, releaseGroup, renderMovie } from "./moviePlayer.js";

const PAGES_AHEAD = 2;

// sounds

export function playSound(scene, name, loops = 1) {
    const key = scene.assetKey + name;
    if(!scene.cache.audio.exists(key)) {
        return null;
    }

    const sound = scene.sound.add(key);
    let left = loops;
    sound.on("complete", () => {
        left--;
        if(left > 0 && !scene.closed) {
            sound.play();
            return;
        }

        sound.destroy();
    });
    sound.play();

    return sound;
}

export function stopAllSounds(scene) {
    const playing = scene.sound.getAllPlaying().filter((sound) => sound.key.startsWith(scene.assetKey));
    for(const sound of playing) {
        sound.stop();
        sound.destroy();
    }
}

// movie

export function startMovie(scene, parent, movieData, shell, extras) {
    const hooks = {
        scene: scene,
        playSound: (name, loops) => playSound(scene, name, loops),
        stopAllSounds: () => stopAllSounds(scene),
        shell: shell
    };
    hooks.globals = Object.assign(createGlobals(hooks), { _root: shell }, extras);

    const movie = createMovie(scene, createScripts(movieData.scripts.code, hooks));
    movie.view = createMovieView(scene, parent);

    return movie;
}

export function sendInput(movie, device, name) {
    movie.scripts.globals[device].send(name);
}

// atlas groups

export function queueGroup(scene, group) {
    scene.load.multiatlas(scene.assetKey + group, `${scene.assetPath}/atlas/${group}.json`, `${scene.assetPath}/atlas/`);
}

function hasGroup(scene, group) {
    return scene.textures.exists(scene.assetKey + group);
}

function loadGroups(scene, groups) {
    const wanted = groups.filter((group) => !hasGroup(scene, group) && !scene.loadingGroups.has(group));
    if(wanted.length === 0) {
        return;
    }

    for(const group of wanted) {
        scene.loadingGroups.add(group);
        scene.load.once(`filecomplete-multiatlas-${scene.assetKey}${group}`, () => {
            scene.loadingGroups.delete(group);
        });
        queueGroup(scene, group);
    }

    scene.load.start();
}

function releaseGroups(scene, keep) {
    for(const group of listGroups()) {
        if(!keep.includes(group) && hasGroup(scene, group)) {
            releaseGroup(scene.movie, group);
        }
    }
}

export function releaseAllGroups(scene) {
    destroyMasks(scene.movie.view);
    releaseGroups(scene, []);
}

export function updateGroups(scene, ui) {
    const { frame } = scene.movie.root;
    if(scene.pageFrame !== frame) {
        scene.pageFrame = frame;
        const groups = ui.pages.slice(frame - 1, frame + PAGES_AHEAD).flat();
        releaseGroups(scene, ui.commonGroups.concat(groups));
        loadGroups(scene, groups);
    }

    loadGroups(scene, [...scene.movie.view.missing]);
}

export function render(scene) {
    renderMovie(scene.movie, scene.bodyColor);
}
