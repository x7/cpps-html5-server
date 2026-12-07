import { showFeatureNotAdded } from '../error/errorHelper.js';

// stopping mid click lets the same click reach the scenes below
function closeMenu(scene, sceneKey) {
    scene.time.delayedCall(0, () => {
        scene.sceneManager.stop(sceneKey);
    });
}

export function addMenuCloseEvents(scene, sceneKey, back, close) {
    const onClose = () => {
        closeMenu(scene, sceneKey);
    };

    back.on("pointerover", onClose);
    back.on("pointerup", onClose);
    close.on("pointerup", onClose);
}

export function addMenuButtons(scene, sceneKey, hover, buttons) {
    for(const [x, y, size] of buttons) {
        const button = scene.add.zone(x, y, size, size);
        button.setOrigin(0, 0);
        button.setInteractive({ useHandCursor: true });

        button.on("pointerover", () => {
            hover.setCrop(x - hover.x, y - hover.y, size, size);
            hover.visible = true;
        });

        button.on("pointerout", () => {
            hover.visible = false;
        });

        button.on("pointerup", () => {
            closeMenu(scene, sceneKey);
            showFeatureNotAdded();
        });
    }
}
