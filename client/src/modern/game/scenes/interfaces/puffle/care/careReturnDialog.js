import { getPuffleBaseColour } from "../../../../puffles/puffleHelper";
import { sendPuffleActionPacket } from "../../../../../network/packets/puffle/pufflePacket";
import { SCENE_INTERFACE_PUFFLE_CARE } from "../../../sceneNames";
import { CARE_TEXTURE, addCareImage, addCareText, setCareButton } from "./careImageHelper";

const FADE_TIME = 250;
const CLOSING_SCALE = 0.5;

const BUTTON_Y = 638;
const LABEL_Y = 635;
const YES_X = 604;
const OK_X = 760;
const NO_X = 919;
const BUTTON_STYLE = { fontFamily: "cpBurbankSmallBold", fontSize: "44px", color: "#FFFFFF" };

const QUESTION_Y = 430;
const SUCCESS_Y = 345;
const QUESTION_STYLE = {
    fontFamily: "cpBurbankSmall",
    fontSize: "40px",
    color: "#000000",
    align: "center",
    wordWrap: { width: 542 }
};
const SUCCESS_STYLE = { ...QUESTION_STYLE, fontSize: "36px" };

export function showReturnDialog(scene) {
    if(scene.careDialog != null) {
        return;
    }

    const { puffle } = scene;
    const question = `Are you sure you want to return ${puffle.name} to its natural habitat?`;
    createDialog(scene, [
        addCareImage(scene, 0, 0, "return/back"),
        addCareImage(scene, 0, 0, `return/icon/${getPuffleBaseColour(puffle)}`),
        addCareText(scene, scene.scale.width / 2, QUESTION_Y, question, QUESTION_STYLE),
        ...createButton(scene, YES_X, "Yes", () => returnPuffle(scene)),
        ...createButton(scene, NO_X, "No", () => closeDialog(scene))
    ]);
}

export function showReturnSuccess(scene) {
    scene.careDialog?.destroy();
    createDialog(scene, [
        addCareImage(scene, 0, 0, "success/back"),
        addCareText(scene, scene.scale.width / 2, SUCCESS_Y, "Your puffle was returned successfully.", SUCCESS_STYLE),
        ...createButton(scene, OK_X, "Ok", () => scene.sceneManager.stop(SCENE_INTERFACE_PUFFLE_CARE))
    ]);
}

function createDialog(scene, parts) {
    const { width, height } = scene.scale;
    const blocker = scene.add.rectangle(0, 0, width, height, 0x000000, 0.001);
    blocker.setInteractive();

    const content = scene.add.container(-width / 2, -height / 2, parts);
    const dialog = scene.add.container(width / 2, height / 2, [blocker, content]);
    dialog.setAlpha(0);
    scene.careDialogLayer.add(dialog);
    scene.careDialog = dialog;
    scene.tweens.add({ targets: dialog, alpha: 1, duration: FADE_TIME });
}

function createButton(scene, x, text, onClick) {
    const button = scene.add.sprite(x, BUTTON_Y, CARE_TEXTURE, "pufflecare/dialogButton/up");
    button.setScale(0.85, 1);
    setCareButton(button);
    button.on("pointerover", () => button.setFrame("pufflecare/dialogButton/over"));
    button.on("pointerout", () => button.setFrame("pufflecare/dialogButton/up"));
    button.on("pointerdown", () => button.setFrame("pufflecare/dialogButton/down"));
    button.on("pointerup", () => {
        button.setFrame("pufflecare/dialogButton/over");
        onClick();
    });

    const label = addCareText(scene, x, LABEL_Y, text, BUTTON_STYLE);
    label.setOrigin(0.5, 0.5);

    return [button, label];
}

function closeDialog(scene, scale = 1, onClosed = null) {
    const dialog = scene.careDialog;
    scene.tweens.add({
        targets: dialog,
        alpha: 0,
        scale,
        duration: FADE_TIME,
        onComplete: () => {
            dialog.destroy();
            scene.careDialog = null;
            onClosed?.();
        }
    });
}

function returnPuffle(scene) {
    const { puffle } = scene;
    if(puffle.hat > 0) {
        sendPuffleActionPacket(puffle.id, "hat", { hat: 0 });
    }

    closeDialog(scene, CLOSING_SCALE, () => sendPuffleActionPacket(puffle.id, "return", {}));
}
