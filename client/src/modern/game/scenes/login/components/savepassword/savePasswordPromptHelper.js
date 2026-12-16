import { enableRememberMeBoxes } from "../../loginHelper.js";
import { SCENE_LOGIN, SCENE_LOGIN_SHARED_PASSWORD } from "../../../sceneNames.js";

const WARNING_TIME = 5000;

const WARNINGS = [
    { illustration: "save-password/illustration1", message: "save-password/message1", x: 291.2, y: 233.3 },
    { illustration: "save-password/illustration2", message: "save-password/message2", x: 272.2, y: 217.3 },
    { illustration: "save-password/illustration3", message: "save-password/message3", x: 306.2, y: 255.3 }
];

export function closeSavePasswordPrompt(scene, savePassword) {
    scene.time.delayedCall(0, () => {
        if(savePassword) {
            enableRememberMeBoxes(scene.sceneManager.get(SCENE_LOGIN));
        }

        scene.sceneManager.resume(SCENE_LOGIN);
        scene.sceneManager.stop(SCENE_LOGIN_SHARED_PASSWORD);
    });
}

export function startWarningImages(scene) {
    let warningIndex = 0;
    let warningImages = showWarningImage(scene, warningIndex);

    scene.time.addEvent({
        delay: WARNING_TIME,
        loop: true,
        callback: () => {
            for(const image of warningImages) {
                image.destroy();
            }

            warningIndex = (warningIndex + 1) % WARNINGS.length;
            warningImages = showWarningImage(scene, warningIndex);
        }
    });
}

function showWarningImage(scene, warningIndex) {
    const warning = WARNINGS[warningIndex];
    const illustration = scene.add.image(warning.x, warning.y, "savepassword", warning.illustration);
    illustration.setOrigin(0, 0);
    illustration.setDepth(-1);

    const message = scene.add.image(357.2, 304.3, "savepassword", warning.message);
    message.setOrigin(0, 0);

    return [illustration, message];
}
