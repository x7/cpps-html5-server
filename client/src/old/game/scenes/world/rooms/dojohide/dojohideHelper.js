import { checkMember, isMember } from '../../../../../../shared/game/membership/membership.js';
import { AMULET } from '../../../../../../shared/game/penguin/amulet.js';
import { createAnimation } from '../../../../../../shared/animations/animations.js';
import { blendStones } from '../../../../../../shared/game/scenes/ninjaStones.js';
import { ClientPenguin } from '../../../../penguin/clientPenguin.js';
import { onJoinRoomTrigger } from '../../triggers/joinRoomTrigger.js';
import { playSound } from '../roomSceneHelper.js';

const PATH_FULLY_OPEN = 39;
const PATH_STARTS_CLOSING = 106;
const PATH_ALMOST_DOWN = 126;
const STAIRS_APPEAR = 22;
const NOTE_APPEARS = 25;
const BUTTONS_DISAPPEAR = 114;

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
    if(!isPathUp(path)) {
        return false;
    }

    const frame = getFrameNumber(path.anims.currentFrame);

    return frame >= start && frame <= end;
}

function isPathUp(path) {
    return path.anims.isPlaying || path.anims.isPaused;
}

function getFrameNumber(animationFrame) {
    return Number(animationFrame.textureFrame.slice(-4));
}

function hasAmulet() {
    return ClientPenguin.getClient().ownsItem(AMULET);
}

export function risePath(path, animKey) {
    if(isPathUp(path) && path.anims.currentFrame.index < PATH_ALMOST_DOWN) {
        return;
    }

    path.setData("open", isMember() && hasAmulet());
    path.play(animKey);
}

export function setupDoor(path, door, suit) {
    const updateDoor = (animation, frame) => {
        const doorFrame = `dojohide/${suit}Door${frame.textureFrame.slice(-4)}`;
        door.visible = path.getData("open") && door.texture.has(doorFrame);
        if(door.visible) {
            door.setFrame(doorFrame);
        }
    };

    path.on("animationstart", updateDoor);
    path.on("animationupdate", updateDoor);
}

export function setupPathStairs(path, stairs, animKey) {
    setupPathButton(path, stairs, animKey, () => isPathBetween(path, STAIRS_APPEAR, BUTTONS_DISAPPEAR));
}

export function setupPathNote(path, note, animKey) {
    setupPathButton(path, note, animKey, () => !path.getData("open") && isPathBetween(path, NOTE_APPEARS, BUTTONS_DISAPPEAR));
}

function setupPathButton(path, button, animKey, isShown) {
    const openFrameIndex = PATH_FULLY_OPEN - 2;
    let held = false;
    const updateButton = () => {
        button.input.enabled = held || isShown();
    };

    button.input.enabled = false;
    path.on("animationupdate", updateButton);
    path.on("animationcomplete", updateButton);

    button.on("pointerover", () => {
        if(!isPathBetween(path, PATH_FULLY_OPEN, BUTTONS_DISAPPEAR)) {
            return;
        }

        held = true;
        path.anims.pause(path.anims.currentAnim.frames[openFrameIndex]);
    });

    button.on("pointerout", () => {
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

export function enterPath(scene, path, closeup, popup, room, x, y) {
    if(!isPathOpen(path)) {
        return;
    }

    if(!isMember() || !hasAmulet()) {
        showPathNote(scene, closeup, popup);
        return;
    }

    onJoinRoomTrigger(scene, room, x, y);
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
