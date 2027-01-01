import { addButton, addChoice, addCorners, addPart, addShade, openView, playFrames } from "./goldenCodeHelper.js";
import { PARTS_ATLAS, SENSEI_POSES } from "./goldenCodeData.js";

const SPARKLE = "goldencode_sparkle";
const WELCOME_FRAMES = 60;
const END_FRAMES = 6;

export function showWelcome(scene) {
    const view = openView(scene);
    const bubble = addPart(scene, view, "bubble");
    const sensei = addPart(scene, view, "sensei1");
    const next = addButton(scene, view, "welcomeNext", () => leaveWelcome(scene));
    const shade = addShade(scene, view);
    addCorners(scene, view, () => scene.quitCode());

    playFrames(scene, WELCOME_FRAMES, (frame) => {
        shade.alpha = Math.max(0, 1 - (frame - 1) / 6);
        sensei.setFrame(`goldencode/sensei${SENSEI_POSES.find(({ from }) => frame >= from).pose}`);
        sensei.setTint(getSenseiTint(frame));
        bubble.visible = frame >= 45;
        next.alpha = Math.max(0, (frame - 51) / 9);
    });
}

function getSenseiTint(frame) {
    const light = frame < 7 ? 0.37 : Math.min(1, 0.57 + (frame - 7) * 0.018);

    return Math.round(light * 255) * 0x010101;
}

function leaveWelcome(scene) {
    if(Object.keys(scene.ranks).length === 0) {
        scene.pickReward("cards");
        return;
    }

    showChoices(scene);
}

export function showChoices(scene) {
    const view = openView(scene);
    const cards = addChoice(scene, view, "choose/cards", () => scene.pickReward("cards"));
    addPart(scene, cards, "choose/sparkle1").play(getSparkle(scene));

    scene.addLevelChoice(view);
    addPart(scene, view, "chooseHeader");
    addCorners(scene, view, () => scene.quitCode());
}

function getSparkle(scene) {
    if(!scene.anims.exists(SPARKLE)) {
        scene.anims.create({
            key: SPARKLE,
            frames: scene.anims.generateFrameNames(PARTS_ATLAS, { prefix: `${PARTS_ATLAS}/choose/sparkle`, start: 1, end: 5 }),
            frameRate: 12,
            repeat: -1
        });
    }

    return SPARKLE;
}

export function showPaths(scene) {
    const view = openView(scene);
    scene.addPathChoices(view);

    addButton(scene, view, "back", () => showChoices(scene));
    addPart(scene, view, "chooseHeader");
    addCorners(scene, view, () => scene.quitCode());
}

export function showEnd(scene, path) {
    const view = openView(scene);
    const shade = addShade(scene, view);
    const bubble = addPart(scene, view, `endBubble/${path}`);
    shade.alpha = 0.5;

    addPart(scene, view, "endSensei");
    addButton(scene, view, "endCode", () => scene.enterAnotherCode());
    addButton(scene, view, "endPlay", () => scene.leaveRedemption());
    addCorners(scene, view, () => scene.leaveRedemption());

    playFrames(scene, END_FRAMES, (frame) => {
        bubble.alpha = Math.max(0, (frame - 3) / 3);
    });
}
