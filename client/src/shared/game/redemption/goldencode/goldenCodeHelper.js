import { addButtonStates } from "../../scenes/buttonHelper.js";
import { FRAME_TIME, HOVER_LIFT, PARTS_ATLAS, SHARED_ATLAS } from "./goldenCodeData.js";

export function openView(scene) {
    scene.viewTimer?.remove();
    scene.view?.destroy();
    scene.view = scene.add.container(0, 0);

    return scene.view;
}

export function addPart(scene, parent, name) {
    const isVersionPart = scene.textures.get(PARTS_ATLAS).has(`${PARTS_ATLAS}/${name}`);
    const atlas = isVersionPart ? PARTS_ATLAS : SHARED_ATLAS;
    const part = scene.add.sprite(0, 0, atlas, `${atlas}/${name}`);
    part.setOrigin(0, 0);
    parent.add(part);

    return part;
}

export function addButton(scene, parent, name, onClick) {
    const button = addPart(scene, parent, name);
    button.setInteractive({ pixelPerfect: true, useHandCursor: true });
    addButtonStates(button, button.frame.name);
    button.on("pointerup", onClick);

    return button;
}

export function addCorners(scene, view, onClose) {
    addPart(scene, view, "badge");
    addButton(scene, view, "close", onClose);
}

export function addShade(scene, view) {
    const shade = scene.add.rectangle(0, 0, 1520, 960, 0x000000);
    shade.setOrigin(0, 0);
    view.add(shade);

    return shade;
}

export function addChoice(scene, view, name, onClick) {
    const choice = scene.add.container(0, 0);
    const card = addPart(scene, choice, name);
    view.add(choice);

    if(onClick == null) {
        return choice;
    }

    // the hit area stays in place, otherwise the lifted card flickers at its bottom edge
    const { x, y, w, h } = card.frame.data.spriteSourceSize;
    const hit = scene.add.zone(x + w / 2, y + h / 2, w, h);
    hit.setInteractive({ useHandCursor: true });
    view.add(hit);

    hit.on("pointerover", () => {
        choice.y = -HOVER_LIFT;
    });

    hit.on("pointerout", () => {
        choice.y = 0;
    });

    hit.on("pointerup", onClick);

    return choice;
}

export function playFrames(scene, lastFrame, onFrame) {
    let frame = 1;
    onFrame(frame);

    scene.viewTimer = scene.time.addEvent({
        delay: FRAME_TIME,
        repeat: lastFrame - 2,
        callback: () => {
            frame++;
            onFrame(frame);
        }
    });
}
