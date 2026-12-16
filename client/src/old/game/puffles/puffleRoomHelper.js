import { ASSET_TYPES } from "../../../shared/game/assets/assetTypes.js";
import { isOwnIgloo } from "../../../shared/game/igloo/iglooHelper.js";
import { ClientPenguin } from "../penguin/clientPenguin.js";
import { sendPuffleMovePacket } from "../../network/packets/penguin/pufflePacket.js";
import { pickFloorSpot } from "../../../shared/game/igloo/iglooFloor.js";
import { isFurnitureArea } from "../../../shared/game/igloo/iglooAreas.js";
import { PLACEMENT } from "../../../shared/game/igloo/iglooFurniture.js";
import { PUFFLE_COLOURS, Puffle } from "./puffle.js";
import { cancelPuffleInteraction } from "./puffleFurnitureAnimation.js";

export function queuePuffleAssets(scene, puffles) {
    for(const type of new Set(puffles.map((puffle) => puffle.type))) {
        const colour = PUFFLE_COLOURS[type] ?? PUFFLE_COLOURS[0];
        scene.assetManager.load({ scene, type: ASSET_TYPES.MULTIATLAS, name: `puffle_${colour}`, paths: [`assets/puffles/sprites/${colour}.json`] });
    }
}

export function createIglooPuffles(scene) {
    const owned = isOwnIgloo(ClientPenguin.getClient());
    scene.puffles = new Map();

    for(const data of scene.puffleList) {
        const puffle = new Puffle(scene, data, owned);
        puffle.createPuffle(data.x, data.y);
        scene.puffles.set(data.id, puffle);
    }

    keepPufflesInIgloo(scene);
}

export function keepPufflesInIgloo(scene) {
    for(const puffle of scene.puffles?.values() ?? []) {
        if(isOnFloor(scene, puffle.sprite.x, puffle.sprite.y)) {
            continue;
        }

        const point = pickFloorSpot(scene);
        cancelPuffleInteraction(puffle);
        puffle.stopMoving();
        puffle.sprite.setPosition(point.x, point.y);
        puffle.updateDepth();
        if(puffle.owned) {
            sendPuffleMovePacket(puffle.data.id, point.x, point.y);
        }
    }
}

function isOnFloor(scene, x, y) {
    if(!x || !y) {
        return false;
    }

    return isFurnitureArea(scene, scene.iglooAreasKey, PLACEMENT.pet, x, y) && scene.collisionMap.isWalkable(x, y);
}

export function updatePuffle(scene, packet) {
    const puffle = scene.puffles?.get(packet.puffle_id);
    if(puffle == null) {
        return;
    }

    puffle.setStats(packet.puffle);
    if(packet.frame != null) {
        puffle.showFrame(packet.frame);
    }

    const item = scene.furniture[packet.furniture];
    if(packet.interact != null && item != null) {
        puffle.interact(item);
    }
}

export function movePuffle(scene, puffleId, x, y) {
    scene.puffles?.get(puffleId)?.moveTo(x, y);
}

export function showPuffleFrame(scene, puffleId, frame) {
    scene.puffles?.get(puffleId)?.showFrame(frame);
}

export function setPufflesEditing(scene, editing) {
    for(const puffle of scene.puffles?.values() ?? []) {
        cancelPuffleInteraction(puffle);
        puffle.stopMoving();
        puffle.stopBrain();
        puffle.setHidden(editing);
        if(!editing) {
            puffle.startBrain();
        }
    }
}
