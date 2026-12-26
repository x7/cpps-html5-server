import { checkMember } from '../../../../../../shared/game/membership/membership.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { blendStones } from '../../../../../../shared/game/scenes/ninjaStones.js';
import { playSound } from '../roomSceneHelper.js';

const PATH_FULLY_OPEN = 39;
const PATH_STARTS_CLOSING = 106;
const NOTE_APPEARS = 25;
const NOTE_DISAPPEARS = 114;

const PATH_SOUNDS = [
    { sound: "dojohide_sound_268", frames: [2] },
    { sound: "dojohide_sound_273", frames: [4, 8, 123, 125] },
    { sound: "dojohide_sound_282", frames: [14, 120] },
    { sound: "dojohide_sound_288", frames: [17, 124] },
    { sound: "dojohide_sound_344", frames: [28, 108] }
];

export function isPathOpen(path) {
    return isPathBetween(path, PATH_FULLY_OPEN, PATH_STARTS_CLOSING);
}

function isPathBetween(path, start, end) {
    if(!path.anims.isPlaying) {
        return false;
    }

    const frame = getFrameNumber(path.anims.currentFrame);

    return frame >= start && frame <= end;
}

function getFrameNumber(animationFrame) {
    return Number(animationFrame.textureFrame.slice(-4));
}

export function setupPathNote(path, note, animKey) {
    const openFrameIndex = PATH_FULLY_OPEN - 2;
    let held = false;
    const updateNote = () => {
        note.input.enabled = held || isPathBetween(path, NOTE_APPEARS, NOTE_DISAPPEARS);
    };

    note.input.enabled = false;
    path.on("animationupdate", updateNote);
    path.on("animationcomplete", updateNote);

    note.on("pointerover", () => {
        if(!isPathBetween(path, PATH_FULLY_OPEN, NOTE_DISAPPEARS)) {
            return;
        }

        held = true;
        path.anims.pause(path.anims.currentAnim.frames[openFrameIndex]);
    });

    note.on("pointerout", () => {
        if(!held) {
            return;
        }

        held = false;
        path.play({ key: animKey, startFrame: openFrameIndex });
    });
}

export function showPathNote(scene, closeup, popup) {
    if(!checkMember(scene, popup)) {
        return;
    }

    scene.sceneManager.launch(closeup);
}

export function playPathSounds(scene, path) {
    const onFrame = (animation, frame) => {
        const frameNumber = getFrameNumber(frame);
        const pathSound = PATH_SOUNDS.find(({ frames }) => frames.includes(frameNumber));
        if(pathSound != null) {
            playSound(scene, pathSound.sound);
        }
    };

    path.on("animationstart", onFrame);
    path.on("animationupdate", onFrame);
}

export function hidePath(objects) {
    for(const object of objects) {
        object.visible = false;
        object.disableInteractive();
    }
}

export function setupStones(scene) {
    for(const [suit, [stone, light, ...glows]] of Object.entries(scene.stones)) {
        createAnimation({
            "scene": scene,
            "logicalAnimationKey": `dojohide_${suit}Stone`,
            "phaserAnimationKey": `dojohide_${suit}Stone_play`,
            "textureKey": "dojohidestones",
            "framePrefix": `dojohide/${suit}Stone`,
            "frames": Array.from({ length: 60 }, (_, i) => String(i + 1).padStart(4, "0")),
            "frameRate": 24,
            "repeat": -1
        });

        stone.play(`dojohide_${suit}Stone_play`);
        blendStones(scene, [light], glows);
    }
}
