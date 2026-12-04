import { enableRememberMeBoxes } from "../../loginHelper.js";
import { SCENE_LOGIN, SCENE_LOGIN_SHARED_PASSWORD } from "../../../sceneNames.js";

export function closeSavePasswordPrompt(scene, savePassword) {
    scene.time.delayedCall(0, () => {
        if(savePassword) {
            enableRememberMeBoxes(scene.sceneManager.get(SCENE_LOGIN));
        }

        scene.sceneManager.resume(SCENE_LOGIN);
        scene.sceneManager.stop(SCENE_LOGIN_SHARED_PASSWORD);
    });
}

export function showWarningImage(scene, index) {
    const allWarningImages = getWarningImages();
    const warningImage = allWarningImages[index];

    const image = warningImage.image;
    const text = warningImage.text;

    // Image
    const imageToDisplay = scene.add.image(image.x, image.y, image.image_parent, image.image_name);
    imageToDisplay.setOrigin(0, 0);
    imageToDisplay.setDepth(-1);

    // Text
    const textToDisplay = scene.add.image(text.x, text.y, text.image_parent, text.image_name);
    textToDisplay.setOrigin(0, 0);

    return {
        "image": imageToDisplay,
        "text": textToDisplay
    }
}

export function getWarningImages() {
    // Text
    const textX = 357.2;
    const textY = 304.3;

    const warnings = [
        {
            "image": {
                "image_parent": "savepassword",
                "image_name": "save-password/illustration1",
                "x": 291.2,
                "y": 233.3
            },
            "text": {
                "image_parent": "savepassword",
                "image_name": "save-password/message1",
                "x": textX,
                "y": textY
            }
        },
        {
            "image": {
                "image_parent": "savepassword",
                "image_name": "save-password/illustration2",
                "x": 272.2,
                "y": 217.3
            },
            "text": {
                "image_parent": "savepassword",
                "image_name": "save-password/message2",
                "x": textX,
                "y": textY
            }
        },
        {
            "image": {
                "image_parent": "savepassword",
                "image_name": "save-password/illustration3",
                "x": 306.2,
                "y": 255.3
            },
            "text": {
                "image_parent": "savepassword",
                "image_name": "save-password/message3",
                "x": textX,
                "y": textY
            }
        }
    ]

    return warnings;
}
