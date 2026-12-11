import { showFeatureNotAdded } from "../../error/errorHelper";
import { sendPuffleActionPacket } from "../../../../network/packets/puffle/pufflePacket";
import { SCENE_INTERFACE_PUFFLE_CARE } from "../../sceneNames";
import { addCareImage, addCareText, getCareBounds, setCareButton, tweenBrightness } from "./careImageHelper";
import { showReturnDialog } from "./careReturnHelper";

const PAPERS = {
    offset: -300,
    time: 350,
    quickTime: 250,
    backgroundBrightness: 1.07,
    iconBrightness: 1.25,
    documents: { x: 52, y: 184, scale: 0.989 },
    walk: { x: 52, y: 256, scale: 1 },
    text: { x: 93, y: 146, font: "cpBurbankSmallBold", size: 18, color: "#1284A8", width: 190 },
    flyout: { x: 178, y: 104 }
};

const PAPER_ICONS = [
    { name: "certificate", x: 40, y: 69.5 },
    { name: "puffledig", x: 174, y: 69.5 },
    { name: "giveback", x: 307.8, y: 69.5 }
];

export function createPaperMenu(scene) {
    const menu = scene.add.container(0, PAPERS.offset);
    menu.setAlpha(0);
    const background = addCareImage(scene, 0, 0, "paperMenu/background");
    const flyout = createFlyout(scene);
    const documents = createPaperButton(scene, background, "documents", PAPERS.documents);
    const walk = createPaperButton(scene, background, "walk", PAPERS.walk);
    menu.add([
        flyout,
        background,
        addCareImage(scene, 0, 0, "paperMenu/label"),
        documents,
        walk,
        addCareImage(scene, 0, 0, "paperMenu/top"),
        addCareText(scene, PAPERS.text, "Pet Papers")
    ]);

    scene.careFlyout = flyout;
    documents.on("pointerup", () => toggleFlyout(scene));
    walk.on("pointerup", () => walkPuffle(scene));
    scene.input.on("pointerdown", (pointer, targets) => {
        if(!targets.includes(documents) && !targets.some((target) => isInside(target, flyout))) {
            hideCareFlyout(scene);
        }
    });

    scene.tweens.add({ targets: menu, y: 0, alpha: 1, duration: PAPERS.time, ease: "Quad.easeInOut" });

    return menu;
}

function createPaperButton(scene, background, frame, style) {
    const button = addCareImage(scene, style.x, style.y, `${frame}/1`);
    button.setScale(style.scale);
    setCareButton(button);
    button.on("pointerover", () => {
        button.setFrame(`pufflecare/${frame}/2`);
        tweenBrightness(background, PAPERS.backgroundBrightness);
        tweenBrightness(button, PAPERS.iconBrightness);
    });

    button.on("pointerout", () => {
        button.setFrame(`pufflecare/${frame}/1`);
        tweenBrightness(background, 1);
        tweenBrightness(button, 1);
    });

    button.on("pointerdown", () => button.setFrame(`pufflecare/${frame}/3`));
    button.on("pointerup", () => button.setFrame(`pufflecare/${frame}/2`));

    return button;
}

function createFlyout(scene) {
    const bounds = getCareBounds(scene, "flyout");
    const background = addCareImage(scene, 0, 0, "flyout");
    background.setInteractive({ pixelPerfect: true });
    const flyout = scene.add.container(-bounds.width, PAPERS.flyout.y, [background]);
    flyout.setAlpha(0);
    flyout.visible = false;
    flyout.hiddenX = -bounds.width;

    for(const style of PAPER_ICONS) {
        flyout.add(createPaperIcon(scene, style));
    }

    return flyout;
}

function createPaperIcon(scene, style) {
    const over = addCareImage(scene, style.x, style.y, "paperButton/over");
    const out = addCareImage(scene, style.x, style.y, "paperButton/out");
    const icon = addCareImage(scene, 0, 0, `paperIcon/${style.name}`);
    const button = getCareBounds(scene, "paperButton/out");
    const art = getCareBounds(scene, `paperIcon/${style.name}`);
    icon.x = style.x + button.x + Math.floor((button.width - art.width) / 2) - art.x;
    icon.y = style.y + button.y + Math.floor((button.height - art.height) / 2) - art.y;

    over.visible = false;
    setCareButton(out);
    out.on("pointerover", () => {
        over.visible = true;
        out.visible = false;
    });

    over.on("pointerout", () => {
        over.visible = false;
        out.visible = true;
    });

    setCareButton(over);
    over.on("pointerup", () => PAPER_ACTIONS[style.name](scene));

    return scene.add.container(0, 0, [out, over, icon]);
}

const PAPER_ACTIONS = {
    // TODO: port puffle_certificate.swf and puffle_treasure_infographic.swf
    certificate: () => showFeatureNotAdded(),
    puffledig: () => showFeatureNotAdded(),
    giveback: (scene) => {
        hideCareFlyout(scene);
        showReturnDialog(scene);
    }
};

function toggleFlyout(scene) {
    const flyout = scene.careFlyout;
    if(flyout.visible) {
        hideCareFlyout(scene);
        return;
    }

    flyout.visible = true;
    scene.tweens.killTweensOf(flyout);
    scene.tweens.add({ targets: flyout, x: PAPERS.flyout.x, alpha: 1, duration: PAPERS.quickTime });
}

export function hideCareFlyout(scene) {
    const flyout = scene.careFlyout;
    if(flyout == null || !flyout.visible) {
        return;
    }

    scene.tweens.killTweensOf(flyout);
    scene.tweens.add({
        targets: flyout,
        x: flyout.x + flyout.hiddenX,
        alpha: 0,
        duration: PAPERS.quickTime,
        onComplete: () => {
            flyout.visible = false;
        }
    });
}

function isInside(target, container) {
    let parent = target.parentContainer;
    while(parent != null) {
        if(parent === container) {
            return true;
        }

        parent = parent.parentContainer;
    }

    return false;
}

function walkPuffle(scene) {
    sendPuffleActionPacket(scene.puffle.id, "walk", { walking: true });
    scene.sceneManager.stop(SCENE_INTERFACE_PUFFLE_CARE);
}
