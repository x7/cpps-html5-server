import { showForm } from "./newspaperForm.js";
import { addButton, addPiece } from "./newspaperPieces.js";

export function showOverlay(scene, name) {
    const overlay = createOverlay(scene);
    if(name === "submitYourContentForm") {
        showForm(scene, overlay);
        return;
    }

    const { image, closeArea, closeButton } = scene.newsData.overlays[name];
    addPiece(scene, overlay, image.frame, image.x, image.y);
    if(closeArea) {
        addCloseArea(scene, overlay, closeArea);
    }

    if(closeButton) {
        addButton(scene, overlay, closeButton.frame, closeButton.x, closeButton.y, () => {
            closeOverlay(scene);
        });
    }
}

function createOverlay(scene) {
    const overlay = scene.add.container(0, 0);

    const backdrop = scene.add.rectangle(0, 0, scene.scale.width, scene.scale.height, 0x000000, 0.5);
    backdrop.setOrigin(0, 0);
    backdrop.setInteractive();
    overlay.add(backdrop);

    scene.overlay = overlay;
    scene.overlayOpen = true;

    return overlay;
}

function addCloseArea(scene, overlay, area) {
    const zone = scene.add.zone(area.x, area.y, area.width, area.height);
    zone.setOrigin(0, 0);
    zone.setInteractive({ useHandCursor: true });
    overlay.add(zone);

    zone.on("pointerup", () => {
        closeOverlay(scene);
    });
}

export function closeOverlay(scene) {
    if(scene.formInput) {
        scene.formInput.destroy();
        scene.formInput = null;
    }

    scene.overlay.destroy();
    scene.overlay = null;
    scene.overlayOpen = false;
}
