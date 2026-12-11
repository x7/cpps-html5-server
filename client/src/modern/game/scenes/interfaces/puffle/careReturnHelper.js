import { getPuffleBaseColour } from "../../../puffles/puffleHelper";
import { sendPuffleActionPacket } from "../../../../network/packets/puffle/pufflePacket";
import { SCENE_INTERFACE_PUFFLE_CARE } from "../../sceneNames";
import { addCareButtonStates, addCareImage, addCareText } from "./careImageHelper";

const CENTRE = { x: 760, y: 480 };
const DIALOG = { time: 250, shrink: 0.5 };
const BUTTON_SCALE = { x: 0.853, y: 1.019 };
const BUTTONS = {
    yes: { x: 603.6, y: 638, textX: 604, textY: 635.3, label: "Yes" },
    no: { x: 918.6, y: 638, textX: 919.1, textY: 635.3, label: "No" },
    ok: { x: 761, y: 638, textX: 758.9, textY: 634, label: "Ok" }
};

const BUTTON_TEXT = { font: "cpBurbankSmallBold", size: 44, color: "#FFFFFF", width: 265.6, originY: 0.5 };
const PROMPT_TEXT = { x: 761.1, y: 430, font: "cpBurbankSmall", size: 40, color: "#000000", width: 542.2 };
const SUCCESS_TEXT = { x: 757.1, y: 345, font: "cpBurbankSmall", size: 36, color: "#000000", width: 542.2 };

export function showReturnDialog(scene) {
    if(scene.careDialog != null) {
        return;
    }

    const puffle = scene.puffle;
    const dialog = createDialog(scene, "return/back");
    const text = `Are you sure you want to return ${puffle.name} to its natural habitat?`;
    dialog.inner.add([
        addCareImage(scene, 0, 0, `return/icon/${getPuffleBaseColour(puffle)}`),
        addCareText(scene, PROMPT_TEXT, text)
    ]);

    addDialogButton(scene, dialog, BUTTONS.yes, () => confirmReturn(scene, dialog));
    addDialogButton(scene, dialog, BUTTONS.no, () => closeDialog(scene, dialog));
}

export function showReturnSuccess(scene) {
    if(scene.careDialog != null) {
        scene.careDialog.destroy();
        scene.careDialog = null;
    }

    const dialog = createDialog(scene, "success/back");
    dialog.inner.add(addCareText(scene, SUCCESS_TEXT, "Your puffle was returned successfully."));
    addDialogButton(scene, dialog, BUTTONS.ok, () => scene.sceneManager.stop(SCENE_INTERFACE_PUFFLE_CARE));
}

function createDialog(scene, back) {
    const dialog = scene.add.container(CENTRE.x, CENTRE.y);
    const blocker = scene.add.rectangle(-CENTRE.x, -CENTRE.y, CENTRE.x * 2, CENTRE.y * 2, 0x000000, 0.001);
    blocker.setOrigin(0, 0);
    blocker.setInteractive();

    const inner = scene.add.container(-CENTRE.x, -CENTRE.y, [addCareImage(scene, 0, 0, back)]);
    dialog.add([blocker, inner]);
    dialog.inner = inner;
    dialog.setAlpha(0);
    scene.careDialogLayer.add(dialog);
    scene.careDialog = dialog;
    scene.tweens.add({ targets: dialog, alpha: 1, duration: DIALOG.time });

    return dialog;
}

function addDialogButton(scene, dialog, style, callback) {
    const button = addCareImage(scene, style.x, style.y, "dialogButton/up");
    button.setScale(BUTTON_SCALE.x, BUTTON_SCALE.y);
    addCareButtonStates(button, "dialogButton");
    button.on("pointerup", callback);

    const label = addCareText(scene, { ...BUTTON_TEXT, x: style.textX, y: style.textY }, style.label);
    dialog.inner.add([button, label]);
}

function confirmReturn(scene, dialog) {
    const puffle = scene.puffle;
    if(puffle.hat > 0) {
        sendPuffleActionPacket(puffle.id, "hat", { hat: 0 });
    }

    scene.tweens.add({
        targets: dialog,
        alpha: 0,
        scale: DIALOG.shrink,
        duration: DIALOG.time,
        onComplete: () => {
            dialog.destroy();
            scene.careDialog = null;
            sendPuffleActionPacket(puffle.id, "return", {});
        }
    });
}

function closeDialog(scene, dialog) {
    scene.tweens.add({
        targets: dialog,
        alpha: 0,
        duration: DIALOG.time,
        onComplete: () => {
            dialog.destroy();
            scene.careDialog = null;
        }
    });
}
