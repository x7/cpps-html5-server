import { addButtonStates } from "../../buttonHelper.js";

export function getAtlas(scene, frame) {
    const isInIssue = scene.issueKey != null && scene.textures.get(scene.issueKey).has(frame);

    return isInIssue ? scene.issueKey : scene.shellKey;
}

export function addPiece(scene, parent, name, x, y) {
    const frame = `newspaper/${name}`;
    const image = scene.add.image(x, y, getAtlas(scene, frame), frame);
    image.setOrigin(0, 0);
    parent.add(image);

    return image;
}

export function addButton(scene, parent, name, x, y, onClick) {
    const button = addPiece(scene, parent, name, x, y);
    button.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(button, `newspaper/${name}`);
    button.on("pointerup", onClick);

    return button;
}
