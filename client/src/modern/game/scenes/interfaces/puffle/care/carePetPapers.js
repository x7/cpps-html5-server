import { sendPuffleActionPacket } from "../../../../../network/packets/puffle/pufflePacket";
import { SCENE_INTERFACE_PUFFLE_CARE } from "../../../sceneNames";
import { addCareImage, addCareText, setCareButton, tweenBrightness } from "./careImageHelper";
import { createPapersFlyout, hideFlyout, isPartOfFlyout, toggleFlyout } from "./carePapersFlyout";

const SLIDE_DISTANCE = 300;
const SLIDE_TIME = 350;
const BUTTON_X = 52;
const DOCUMENTS_Y = 184;
const WALK_Y = 256;
const MENU_OVER_BRIGHTNESS = 1.07;
const BUTTON_OVER_BRIGHTNESS = 1.25;

const TITLE = { x: 93, y: 146 };
const TITLE_STYLE = { fontFamily: "cpBurbankSmallBold", fontSize: "18px", color: "#1284A8" };

export function createPetPapers(scene) {
    const background = addCareImage(scene, 0, 0, "paperMenu/background");
    const documents = createPaperButton(scene, background, "documents", DOCUMENTS_Y);
    const walk = createPaperButton(scene, background, "walk", WALK_Y);
    scene.papersFlyout = createPapersFlyout(scene);

    documents.on("pointerup", () => toggleFlyout(scene));
    walk.on("pointerup", () => walkPuffle(scene));
    scene.input.on("pointerdown", (pointer, targets) => {
        if(!targets.includes(documents) && !targets.some((target) => isPartOfFlyout(scene, target))) {
            hideFlyout(scene);
        }
    });

    const menu = scene.add.container(0, -SLIDE_DISTANCE, [
        scene.papersFlyout,
        background,
        addCareImage(scene, 0, 0, "paperMenu/label"),
        documents,
        walk,
        addCareImage(scene, 0, 0, "paperMenu/top"),
        addCareText(scene, TITLE.x, TITLE.y, "Pet Papers", TITLE_STYLE)
    ]);
    menu.setAlpha(0);
    scene.tweens.add({ targets: menu, y: 0, alpha: 1, duration: SLIDE_TIME, ease: "Quad.easeInOut" });

    return menu;
}

function createPaperButton(scene, background, name, y) {
    const button = addCareImage(scene, BUTTON_X, y, `${name}/1`);
    setCareButton(button);
    button.on("pointerover", () => {
        button.setFrame(`pufflecare/${name}/2`);
        tweenBrightness(background, MENU_OVER_BRIGHTNESS);
        tweenBrightness(button, BUTTON_OVER_BRIGHTNESS);
    });

    button.on("pointerout", () => {
        button.setFrame(`pufflecare/${name}/1`);
        tweenBrightness(background, 1);
        tweenBrightness(button, 1);
    });

    button.on("pointerdown", () => button.setFrame(`pufflecare/${name}/3`));
    button.on("pointerup", () => button.setFrame(`pufflecare/${name}/2`));

    return button;
}

function walkPuffle(scene) {
    sendPuffleActionPacket(scene.puffle.id, "walk", { walking: true });
    scene.sceneManager.stop(SCENE_INTERFACE_PUFFLE_CARE);
}
