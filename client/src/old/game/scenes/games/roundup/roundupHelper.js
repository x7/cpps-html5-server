import levelData from '../../../gamedata/games/roundup/levels.json';
import { SCENE_GAME_PUFFLE_ROUNDUP } from '../../sceneNames.js';
import { hideRoom, showRoom } from '../gameHelper.js';

const board = levelData.rules.board;

const MASKS = {
    penMask: { x: 678, y: 548 },
    wallMask: { x: 590, y: 493 }
};

export const FONTS = ["cpCCComicrazy", "cpCCComicrazyBoldItal", "cpBurbankSmall"];

export const STYLES = {
    title: { fontFamily: "cpCCComicrazy", fontSize: "56px", color: "#ffffff", align: "center", lineSpacing: 6, wordWrap: { width: 584 } },
    titlePlay: { fontFamily: "cpCCComicrazy", fontSize: "44px", color: "#ffcc00" },
    label: { fontFamily: "cpCCComicrazyBoldItal", fontSize: "40px", color: "#ffffff" },
    smallLabel: { fontFamily: "cpCCComicrazyBoldItal", fontSize: "34px", color: "#ffffff" },
    body: { fontFamily: "cpBurbankSmall", fontSize: "28px", color: "#000000", align: "center", wordWrap: { width: 583 } },
    narrowBody: { fontFamily: "cpBurbankSmall", fontSize: "28px", color: "#000000", align: "center", wordWrap: { width: 386 } },
    play: { fontFamily: "cpCCComicrazyBoldItal", fontSize: "48px", color: "#ffcc00" },
    hud: { fontFamily: "cpCCComicrazy", fontSize: "28px", color: "#ffffff" },
    timer: { fontFamily: "cpCCComicrazy", fontSize: "28px", color: "#000000" },
    endTitle: { fontFamily: "cpCCComicrazy", fontSize: "48px", color: "#ffffff" },
    endLine: { fontFamily: "cpCCComicrazy", fontSize: "26px", color: "#000000" },
    endSmall: { fontFamily: "cpCCComicrazy", fontSize: "22px", color: "#000000" },
    playMore: { fontFamily: "cpCCComicrazy", fontSize: "30px", color: "#ffcc00" },
    finish: { fontFamily: "cpCCComicrazy", fontSize: "30px", color: "#66ccff" }
};

export function playSound(scene, key) {
    scene.sound.play(key);
}

export function showScreen(scene, screen) {
    scene.titleGroup.visible = screen === "title";
    scene.instructionsGroup.visible = screen === "instructions";
    scene.gameGroup.visible = screen === "game";
    scene.hudGroup.visible = screen === "game";
    scene.endGroup.visible = screen === "end";
    scene.panel.visible = screen !== "game";
}

export function addHighlight(scene, button, sound) {
    button.alpha = 0.001;
    button.setInteractive({ useHandCursor: true });

    button.on("pointerover", () => {
        button.alpha = 1;
        if(sound) {
            playSound(scene, sound);
        }
    });

    button.on("pointerout", () => {
        button.alpha = 0.001;
    });

    button.on("pointerup", () => {
        button.alpha = 0.001;
    });
}

export function toScreen(x, y) {
    return [(board.x + x) * board.scale, (board.y + y) * board.scale];
}

export function toBoard(x, y) {
    return [x / board.scale - board.x, y / board.scale - board.y];
}

export function readMasks(scene) {
    scene.masks = {};
    for(const name of Object.keys(MASKS)) {
        scene.masks[name] = readMask(scene, name);
    }
}

function readMask(scene, name) {
    const frame = scene.textures.getFrame("roundup", name);
    const canvas = document.createElement("canvas");
    canvas.width = frame.cutWidth;
    canvas.height = frame.cutHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(frame.source.image, frame.cutX, frame.cutY, frame.cutWidth, frame.cutHeight, 0, 0, frame.cutWidth, frame.cutHeight);

    return { width: canvas.width, height: canvas.height, data: ctx.getImageData(0, 0, canvas.width, canvas.height).data };
}

export function hitMask(scene, name, x, y) {
    const [screenX, screenY] = toScreen(x, y);
    const mask = scene.masks[name];
    const px = Math.floor(screenX - MASKS[name].x);
    const py = Math.floor(screenY - MASKS[name].y);
    if(px < 0 || py < 0 || px >= mask.width || py >= mask.height) {
        return false;
    }

    return mask.data[(py * mask.width + px) * 4 + 3] > 0;
}

export function createPetAnimations(scene) {
    levelData.pets.forEach((pet, kind) => {
        pet.loops.forEach((loop, idx) => {
            createPetAnimation(scene, kind, idx + 1, loop);
        });
    });
}

function createPetAnimation(scene, kind, frame, length) {
    const key = `roundup_pet${kind}_${frame}`;
    if(scene.anims.exists(key)) {
        return;
    }

    scene.anims.create({
        key: key,
        frames: scene.anims.generateFrameNames("roundup", { prefix: `pet${kind}_${frame}_`, start: 1, end: length }),
        frameRate: levelData.rules.frameRate,
        repeat: -1
    });
}

export function setupGame(scene) {
    hideRoom(scene);
}

export function closeGame(scene) {
    showRoom(scene);

    scene.sceneManager.stop(SCENE_GAME_PUFFLE_ROUNDUP);
}
