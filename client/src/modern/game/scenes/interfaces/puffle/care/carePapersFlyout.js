import { showCertificate } from "../../../catalogs/adopt/adoptCongratsHelper";
import { SCENE_INTERFACE_TREASURE_TIPS } from "../../../sceneNames";
import { addCareImage, addCentredCareImage, setCareButton } from "./careImageHelper";
import { showReturnDialog } from "./careReturnDialog";

const OPEN_X = 178;
const FLYOUT_Y = 104;
const FLYOUT_WIDTH = 448;
const SLIDE_TIME = 250;

const BUTTON_Y = 70;
const BUTTON_SPACING = 134;
const FIRST_BUTTON_X = 40;
const ICON_OFFSET = { x: 57, y: 41 };

const PAPERS = [
    { icon: "certificate", onClick: (scene) => showCertificate(scene.puffle) },
    { icon: "puffledig", onClick: (scene) => scene.sceneManager.launch(SCENE_INTERFACE_TREASURE_TIPS) },
    { icon: "giveback", onClick: showReturnDialog }
];

export function createPapersFlyout(scene) {
    const background = addCareImage(scene, 0, 0, "flyout");
    background.setInteractive({ pixelPerfect: true });

    const flyout = scene.add.container(-FLYOUT_WIDTH, FLYOUT_Y, [background]);
    flyout.setAlpha(0);
    flyout.visible = false;
    PAPERS.forEach(({ icon, onClick }, index) => {
        const x = FIRST_BUTTON_X + index * BUTTON_SPACING;
        const button = createButton(scene, x, onClick);
        flyout.add([button, addCentredCareImage(scene, x + ICON_OFFSET.x, BUTTON_Y + ICON_OFFSET.y, `paperIcon/${icon}`)]);
    });

    return flyout;
}

function createButton(scene, x, onClick) {
    const button = addCareImage(scene, x, BUTTON_Y, "paperButton/out");
    setCareButton(button);
    button.on("pointerover", () => button.setFrame("pufflecare/paperButton/over"));
    button.on("pointerout", () => button.setFrame("pufflecare/paperButton/out"));
    button.on("pointerup", () => {
        hideFlyout(scene);
        onClick(scene);
    });

    return button;
}

export function toggleFlyout(scene) {
    const flyout = scene.papersFlyout;
    if(flyout.visible) {
        hideFlyout(scene);
        return;
    }

    flyout.visible = true;
    scene.tweens.killTweensOf(flyout);
    scene.tweens.add({ targets: flyout, x: OPEN_X, alpha: 1, duration: SLIDE_TIME });
}

export function hideFlyout(scene) {
    const flyout = scene.papersFlyout;
    if(flyout == null || !flyout.visible) {
        return;
    }

    scene.tweens.killTweensOf(flyout);
    scene.tweens.add({
        targets: flyout,
        x: OPEN_X - FLYOUT_WIDTH,
        alpha: 0,
        duration: SLIDE_TIME,
        onComplete: () => {
            flyout.visible = false;
        }
    });
}

export function isPartOfFlyout(scene, target) {
    return target.parentContainer === scene.papersFlyout;
}
