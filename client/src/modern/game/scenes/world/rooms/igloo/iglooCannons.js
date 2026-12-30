import { SCENE_GAME_PUFFLE_LAUNCH } from "../../../sceneNames.js";
import { onGamePromptTrigger } from "../../triggers/gameTrigger.js";
import { runTrigger } from "../roomSceneHelper.js";

const CANNONS = [683, 684];

// Puffle Launch cannons, walk onto one to play

export function setupIglooCannons(scene) {
    let hovered = null;
    let outline = null;

    scene.input.on("pointermove", (pointer) => {
        const cannon = scene.editing ? null : findCannon(scene, isOverCannon, pointer.worldX, pointer.worldY);
        if(cannon === hovered) {
            return;
        }

        outline?.destroy();
        hovered = cannon;
        outline = cannon == null ? null : addOutline(scene, cannon);
    });

    scene.physics.world.on("worldstep", () => {
        checkCannons(scene);
    });
}

function checkCannons(scene) {
    if(scene.movementManager == null || scene.editing) {
        return;
    }

    const cannon = findCannon(scene, isOnTrigger, scene.client.getX(), scene.client.getY());
    if(cannon == null) {
        return;
    }

    runTrigger(scene, () => {
        onGamePromptTrigger(scene, "igloo_cannon", "Would you like to play Puffle Launch?", SCENE_GAME_PUFFLE_LAUNCH, { cannonId: cannon.data.id });
    });
}

function findCannon(scene, isAt, x, y) {
    return scene.furniture.find((item) => CANNONS.includes(item.data.id) && isAt(item, x, y)) ?? null;
}

function isOverCannon(item, x, y) {
    const { rotation, frame } = item.data;

    return isInFrame(item, `art/${rotation}/${frame}`, x, y) || isInFrame(item, `outline/${rotation}`, x, y) || isOnTrigger(item, x, y);
}

function isOnTrigger(item, x, y) {
    return isInFrame(item, `trigger/${item.data.rotation}`, x, y);
}

function isInFrame({ art, container }, frame, x, y) {
    const { textures } = art.scene;

    return textures.getPixelAlpha(Math.floor(x - container.x - art.x), Math.floor(y - container.y - art.y), art.texture.key, frame) > 0;
}

function addOutline(scene, { art, container, data }) {
    const outline = scene.add.image(art.x, art.y, art.texture.key, `outline/${data.rotation}`);
    outline.setOrigin(0, 0);
    container.addAt(outline, container.getIndex(art));

    return outline;
}
