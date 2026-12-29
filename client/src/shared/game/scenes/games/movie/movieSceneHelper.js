import { isTypingInText } from "../../../inputs/textFocus.js";
import { createScripts } from "./actionScript.js";
import { loadGroups, playSound, releaseGroups, startMovie, stopAllSounds } from "./movieGameHelper.js";
import { runQueue } from "./moviePlayer.js";
import { createGlobals } from "./scriptGlobals.js";

export function startScriptedMovie(scene, parent) {
    const shell = scene.createShell();
    Object.defineProperties(shell, {
        _xmouse: { get: () => scene.movie?.mouse.x ?? 0 },
        _ymouse: { get: () => scene.movie?.mouse.y ?? 0 }
    });
    shell._parent = shell;

    const hooks = {
        scene: scene,
        playSound: (name, loops) => playSound(scene, name, { loops: loops }),
        stopAllSounds: () => stopAllSounds(scene),
        shell: shell
    };
    hooks.globals = Object.assign(createGlobals(hooks), { _root: shell }, scene.createExtras(shell));

    const { scripts } = scene.cache.json.get(scene.assetKey + "movie");

    const movieScripts = createScripts(scripts.code, hooks);
    scene.prepareScripts?.(movieScripts);

    return startMovie(scene, parent, movieScripts, { rootName: scene.rootName });
}

export function sendInput(movie, device, name) {
    movie.scripts.globals[device].send(name);
}

export function typeKey(movie, event) {
    if(event.ctrlKey || event.metaKey || event.altKey || isTypingInText()) {
        return;
    }

    if(event.key.length === 1) {
        event.preventDefault();
    }

    movie.scripts.globals.Key.code = event.keyCode;
    sendInput(movie, "Key", "onKeyDown");
    runQueue(movie);
}

export function updatePages(scene) {
    const { frame } = scene.movie.root;
    const { commonGroups, pages } = scene.ui;
    if(scene.pageFrame !== frame) {
        scene.pageFrame = frame;
        const groups = pages.slice(frame - 1, frame + 2).flat();
        releaseGroups(scene, commonGroups.concat(groups));
        loadGroups(scene, groups);
    }

    loadGroups(scene, [...scene.movie.view.missing]);
}
