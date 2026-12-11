import { ClientPenguin } from '../../../../penguin/clientPenguin.js';
import { showFeatureNotAdded } from '../../../error/errorHelper.js';

const PATH_OPEN_START = 39;
const PATH_OPEN_END = 106;
const NOTE_START = 25;
const NOTE_HOLD = 39;
const NOTE_END = 114;

const PATH_SOUNDS = {
    "0002": "dojohide_sound_268",
    "0004": "dojohide_sound_273",
    "0008": "dojohide_sound_273",
    "0014": "dojohide_sound_282",
    "0017": "dojohide_sound_288",
    "0028": "dojohide_sound_344",
    "0108": "dojohide_sound_344",
    "0120": "dojohide_sound_282",
    "0123": "dojohide_sound_273",
    "0124": "dojohide_sound_288",
    "0125": "dojohide_sound_273"
};

export function isPathOpen(path) {
    return isPathBetween(path, PATH_OPEN_START, PATH_OPEN_END);
}

function isPathBetween(path, start, end) {
    if(!path.anims.isPlaying) {
        return false;
    }

    const frame = getPathFrame(path);

    return frame >= start && frame <= end;
}

function getPathFrame(path) {
    return Number(path.anims.currentFrame.textureFrame.slice(-4));
}

export function setupPathNote(path, note, animKey) {
    const holdIdx = NOTE_HOLD - 2;
    let held = false;
    const update = () => {
        note.input.enabled = held || isPathBetween(path, NOTE_START, NOTE_END);
    };

    note.input.enabled = false;
    path.on("animationupdate", update);
    path.on("animationcomplete", update);

    note.on("pointerover", () => {
        if(!isPathBetween(path, NOTE_HOLD, NOTE_END)) {
            return;
        }

        held = true;
        path.anims.pause(path.anims.currentAnim.frames[holdIdx]);
    });

    note.on("pointerout", () => {
        if(!held) {
            return;
        }

        held = false;
        path.play({ key: animKey, startFrame: holdIdx });
    });
}

export function showPathNote(scene, closeup) {
    if(!ClientPenguin.getClient().isMember()) {
        // TODO: oops_game_fire / oops_game_water membership popups
        showFeatureNotAdded();
        return;
    }

    scene.sceneManager.launch(closeup);
}

export function playPathSounds(scene, path) {
    const onFrame = (animation, frame) => {
        const key = PATH_SOUNDS[frame.textureFrame.slice(-4)];
        if(key == null) {
            return;
        }

        scene.playSound(key);
    };

    path.on("animationstart", onFrame);
    path.on("animationupdate", onFrame);
}

export function hidePath(objects) {
    for(let i = 0; i < objects.length; i++) {
        objects[i].visible = false;
        objects[i].disableInteractive();
    }
}
