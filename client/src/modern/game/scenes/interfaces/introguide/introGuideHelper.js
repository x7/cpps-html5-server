import Phaser from "phaser";
import { addButtonStates } from "../../../../../shared/game/scenes/buttonHelper";
import { ClientPenguin } from "../../../penguin/clientPenguin";
import { openQuestLog } from "../../../quests/introQuests.js";
import { SCENE_INTERFACE_INTRO_GUIDE, SCENE_MAP } from "../../sceneNames";

const FRAME = 1000 / 24;
const STAGE_HEIGHT = 960;
const TIP_SHIFT = -140;
const LOW_SHIFT = 100;

const POSES = {
    hello: { x: 353, y: 719 },
    talk: { x: 394, y: 715.5 },
    map: { x: 350, y: 711 },
    cheer: { x: 372.5, y: 638 }
};

const BUBBLE = { x: 954.5, y: 829 };
const TEXT = { x: 550, y: 740, width: 880, tipWidth: 747 };

const BUTTONS = {
    next: { x: 1400.5, y: 891 },
    ok: { x: 1372, y: 892 }
};

// icons fly out of the bubble to where they belong
const ICONS = {
    map: { path: [[1337, 825], [631, 332], [99.5, 880.5]], scale: 1.51, arrow: { x: 92, y: 766 }, over: { x: 0, y: 0 } },
    quest: { path: [[1341, 834.5], [1044, 576], [1358, 228], [1469, 285]], scale: 1.33 },
    clothes: { path: [[1212, 767], [1292, 645], [1426, 872]], scale: 1.31, arrow: { x: 1426, y: 800 }, over: { x: -20.5, y: 2 } },
    puffle: { path: [[1222, 789], [1320, 657], [1427, 876]], scale: 1.31, arrow: { x: 1426, y: 800 }, over: { x: 0.5, y: 0.5 } },
    igloo: { path: [[1206, 778], [1310, 635], [1426, 882]], scale: 1.31, arrow: { x: 1426, y: 800 }, over: { x: -0.5, y: 0 } }
};

const ICON_WAIT = 500;
const ICON_FLIGHT = FRAME * 27;
const GLOW_WAIT = 5000;

export function showStep(scene, isWaiting = false) {
    const step = scene.steps[scene.stepIndex];
    const isTip = step.icon != null && step.pose === "talk";
    const shift = isTip ? TIP_SHIFT : 0;
    const pose = POSES[step.pose];

    scene.guidePose.setFrame(`introguide/${step.pose}`);
    scene.guidePose.setPosition(pose.x + shift, pose.y + (step.low ? LOW_SHIFT : 0));
    scene.guideBubble.setPosition(BUBBLE.x + shift, BUBBLE.y);
    scene.guideText.setPosition(TEXT.x + shift, TEXT.y);
    scene.guideText.setWordWrapWidth(isTip ? TEXT.tipWidth : TEXT.width);
    scene.guideText.setText(step.text.replace("{username}", ClientPenguin.getClient().getUsername()));

    scene.guideBubble.visible = !isWaiting;
    scene.guideText.visible = !isWaiting;
    showButton(scene, isWaiting ? null : step.button);
    if(isWaiting) {
        return;
    }

    scene.sceneManager.sendToTop(SCENE_INTERFACE_INTRO_GUIDE);
    if(step.icon) {
        flyIcon(scene, step.icon);
    }
}

function showButton(scene, name) {
    const button = scene.guideButton;
    scene.glowTimer?.remove();
    scene.glow?.remove();
    scene.guideButtonLabel.visible = name === "ok";
    button.removeAllListeners();
    button.visible = name != null;
    if(name == null) {
        return;
    }

    const { x, y } = BUTTONS[name];
    button.setFrame(`introguide/${name}`);
    button.setPosition(x, y);
    button.setInteractive({ useHandCursor: true });
    scene.guideButtonLabel.setPosition(x, y);
    addButtonStates(button, `introguide/${name}`);
    button.on("pointerup", () => nextStep(scene));
    if(name === "next") {
        scene.glowTimer = scene.time.delayedCall(GLOW_WAIT, () => glowButton(scene));
    }
}

function glowButton(scene) {
    scene.glow = scene.tweens.add({
        targets: scene.guideButton,
        scale: 1.12,
        duration: FRAME * 14,
        ease: "Sine.easeInOut",
        yoyo: true,
        repeat: -1,
        onStop: () => scene.guideButton.setScale(1)
    });
}

export function nextStep(scene) {
    if(scene.leaving) {
        return;
    }

    if(scene.stepIndex + 1 >= scene.steps.length) {
        hideGuide(scene);
        return;
    }

    scene.stepIndex += 1;
    showStep(scene);
}

export function hideGuide(scene) {
    if(scene.leaving) {
        return;
    }

    scene.leaving = true;
    scene.guideButton.disableInteractive();
    scene.tweens.add({
        targets: scene.guide,
        y: STAGE_HEIGHT,
        delay: 250,
        duration: 300,
        ease: "Back.easeIn",
        onComplete: () => {
            scene.time.delayedCall(200, () => finishGuide(scene));
        }
    });
}

function finishGuide(scene) {
    const onDone = scene.onDone;
    scene.sceneManager.stop(SCENE_INTERFACE_INTRO_GUIDE);
    onDone?.();
}

function flyIcon(scene, name) {
    const { path, scale } = ICONS[name];
    const curve = new Phaser.Curves.Spline(path.map(([x, y]) => new Phaser.Math.Vector2(x, y)));
    const frame = `introguide/${name}Icon`;

    // guideIcon
    const icon = scene.add.image(path[0][0], path[0][1], "introguide", frame);
    icon.setScale(scale);

    const flight = { progress: 0 };
    scene.tweens.add({
        targets: flight,
        progress: 1,
        delay: ICON_WAIT,
        duration: ICON_FLIGHT,
        ease: "Sine.easeInOut",
        onUpdate: () => {
            const { x, y } = curve.getPoint(flight.progress);
            icon.setPosition(x, y);
            icon.setScale(Phaser.Math.Linear(scale, 1, flight.progress));
        },
        onComplete: () => landIcon(scene, name, icon)
    });
}

function landIcon(scene, name, icon) {
    if(name === "quest") {
        icon.destroy();
        openQuestLog({ guide: scene });
        return;
    }

    const arrow = addArrow(scene, ICONS[name].arrow, "introguide", "introguide/arrow");
    const { x, y } = icon;
    const { over } = ICONS[name];
    const frame = icon.frame.name;

    icon.setInteractive({ useHandCursor: true });
    icon.on("pointerover", () => {
        icon.setFrame(`${frame}Over`);
        icon.setPosition(x + over.x, y + over.y);
    });

    icon.on("pointerout", () => {
        icon.setFrame(frame);
        icon.setPosition(x, y);
    });

    icon.on("pointerup", () => {
        icon.destroy();
        arrow.destroy();
        onIconClick(scene, name);
    });
}

function onIconClick(scene, name) {
    if(name === "map") {
        scene.sceneManager.launch(SCENE_MAP);
        scene.sceneManager.sendToTop(SCENE_MAP);
        scene.sceneManager.sendToTop(SCENE_INTERFACE_INTRO_GUIDE);
    }

    nextStep(scene);
}

export function addArrow(scene, { x, y }, texture, frame, move = { y: y - 26 }) {
    const arrow = scene.add.image(x, y, texture, frame);
    scene.tweens.add({
        targets: arrow,
        ...move,
        duration: FRAME * 7,
        ease: "Sine.easeInOut",
        yoyo: true,
        repeat: -1
    });

    return arrow;
}
