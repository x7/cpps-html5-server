import levelData from '../../../gamedata/games/roundup/levels.json';

const board = levelData.rules.board;

const DIRECTIONS = 8;
const MASKS = {
    penMask: { x: 678, y: 548 },
    wallMask: { x: 590, y: 493 }
};

export const ASSET_PATH = "/shared/assets";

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
            scene.sound.play(sound);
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
    return { x: (board.x + x) * board.scale, y: (board.y + y) * board.scale };
}

export function toBoard(x, y) {
    return { x: x / board.scale - board.x, y: y / board.scale - board.y };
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

    const context = canvas.getContext("2d");
    context.drawImage(frame.source.image, frame.cutX, frame.cutY, frame.cutWidth, frame.cutHeight, 0, 0, frame.cutWidth, frame.cutHeight);

    return { width: canvas.width, height: canvas.height, data: context.getImageData(0, 0, canvas.width, canvas.height).data };
}

export function hitMask(scene, name, x, y) {
    const point = toScreen(x, y);
    const mask = scene.masks[name];
    const pointX = Math.floor(point.x - MASKS[name].x);
    const pointY = Math.floor(point.y - MASKS[name].y);
    if(pointX < 0 || pointY < 0 || pointX >= mask.width || pointY >= mask.height) {
        return false;
    }

    return mask.data[(pointY * mask.width + pointX) * 4 + 3] > 0;
}

export function createPetAnimations(scene) {
    for(const color of Object.keys(levelData.puffles)) {
        for(let direction = 1; direction <= DIRECTIONS; direction++) {
            createPetAnimation(scene, color, `still${direction}`);
            createPetAnimation(scene, color, `run${direction}`);
        }
    }
}

function createPetAnimation(scene, color, move) {
    const key = `roundup_${color}_${move}`;
    if(scene.anims.exists(key)) {
        return;
    }

    const prefix = `${color}/${move}/`;
    const frameCount = scene.textures.get("roundup").getFrameNames().filter((name) => name.startsWith(prefix)).length;
    scene.anims.create({
        key: key,
        frames: scene.anims.generateFrameNames("roundup", { prefix: prefix, start: 1, end: frameCount }),
        frameRate: levelData.rules.frameRate,
        repeat: -1
    });
}
