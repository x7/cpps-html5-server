import { SCENE_MAP } from "../../../sceneNames.js";
import { isNewTriggerEntry } from "../../triggers/triggerHelper.js";
import { getBuildingKey } from "./iglooAssets.js";

export function setupIglooDoor(scene) {
    scene.doorHovered = false;
    scene.input.on("pointermove", (pointer) => {
        setDoorHovered(scene, isOverDoor(scene, pointer));
    });

    scene.input.on("pointerup", (pointer) => {
        if(isOverDoor(scene, pointer)) {
            walkToExit(scene);
        }
    });

    scene.physics.world.on("worldstep", () => {
        checkExit(scene);
    });
}

function isOverDoor(scene, pointer) {
    return !scene.editing && isInFrame(scene, "door", pointer.worldX, pointer.worldY);
}

function setDoorHovered(scene, hovered) {
    if(scene.doorHovered === hovered) {
        return;
    }

    scene.doorHovered = hovered;
    scene.iglooLayers.door.setFrame(hovered ? "doorOver" : "door");
    scene.input.setDefaultCursor(hovered ? "pointer" : "default");
}

function walkToExit(scene) {
    const { x, y, cutWidth, cutHeight } = scene.iglooLayers.trigger.frame;
    scene.roomMouseMovementManager.movePlayer(x + cutWidth / 2, y + cutHeight / 2);
}

function checkExit(scene) {
    if(scene.movementManager == null || !isInFrame(scene, "trigger", scene.client.getX(), scene.client.getY())) {
        return;
    }

    if(isNewTriggerEntry(scene, "igloo_map")) {
        scene.sceneManager.launch(SCENE_MAP);
        scene.sceneManager.sendToTop(SCENE_MAP);
    }
}

function isInFrame(scene, frame, x, y) {
    const key = getBuildingKey(scene.igloo.building);
    if(!scene.textures.get(key).has(frame)) {
        return false;
    }

    return scene.textures.getPixelAlpha(Math.floor(x), Math.floor(y), key, frame) > 0;
}
