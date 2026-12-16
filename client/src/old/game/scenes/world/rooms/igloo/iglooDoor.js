import Phaser from 'phaser';
import { SCENE_INTERFACE_MAP } from '../../../sceneNames.js';
import iglooTypes from '../../../../gamedata/world/iglooTypes.json';

export function setupIglooDoor(scene) {
    const { door } = scene.iglooLayers;
    door.setInteractive({ hitArea: new Phaser.Geom.Rectangle(0, 0, scene.scale.width, scene.scale.height), hitAreaCallback: isOverDoor, useHandCursor: true });
    door.on("pointerover", () => {
        door.setFrame("doorOver");
    });

    door.on("pointerout", () => {
        door.setFrame("door");
    });

    door.on("pointerup", () => {
        const { x, y } = iglooTypes[scene.igloo.type].doorSpot;
        scene.roomMouseMovement.movePlayer(x, y);
    });
}

export function setupIglooExit(scene) {
    const { trigger } = scene.iglooLayers;
    scene.triggers = scene.triggers.filter(([otherTrigger]) => otherTrigger !== trigger);
    if(!trigger.visible) {
        return;
    }

    scene.triggers.push([trigger, () => {
        scene.sceneManager.launch(SCENE_INTERFACE_MAP);
    }]);
}

function isOverDoor(hitArea, x, y, door) {
    const { textures } = door.scene;

    return ["door", "doorOver"].some((frame) => textures.getPixelAlpha(x, y, door.texture.key, frame) > 0);
}
