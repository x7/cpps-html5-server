import Phaser from "phaser";
import { ClientPenguin } from "../penguin/clientPenguin";
import { SCENE_ROOM_BACKYARD, SCENE_ROOM_IGLOO, getBackyardRoom, getIglooRoom } from "../../../shared/game/igloo/iglooHelper";
import { pickFloorSpot } from "../../../shared/game/igloo/iglooFloor.js";
import { getSceneManager } from "../../main";
import { IglooPuffle } from "./iglooPuffle";
import { getPuffleColour, loadPuffleSprite } from "./puffleHelper";

const CARE_FRAMES = {
    sleep: 25,
    play: 27,
    superplay: 28,
    food: 31,
    care: 34
};

export function createRoomPuffles(scene, owner, puffles) {
    scene.puffles = new Map();
    scene.puffleOwner = owner;
    for(const data of puffles ?? []) {
        addRoomPuffle(scene, data);
    }
}

export function addRoomPuffle(scene, data) {
    const colour = getPuffleColour(data);
    loadPuffleSprite(scene, "igloo", colour, () => {
        if(scene.puffles == null || scene.sys.settings.status >= Phaser.Scenes.SHUTDOWN) {
            return;
        }

        removeRoomPuffle(scene, data.id);

        const isMine = scene.puffleOwner === ClientPenguin.getClient().getUsername();
        const puffle = new IglooPuffle(scene, data, isMine);
        const spot = data.x != null ? data : pickFloorSpot(scene);
        puffle.createPuffle(spot.x, spot.y);
        scene.puffles.set(data.id, puffle);
    });
}

export function removeRoomPuffle(scene, puffleId) {
    const puffle = scene?.puffles?.get(puffleId);
    if(puffle == null) {
        return;
    }

    puffle.destroy();
    scene.puffles.delete(puffleId);
}

export function getPuffleRoomScene(owner, backyard) {
    if(backyard) {
        return getOpenRoomScene(getBackyardRoom(owner), SCENE_ROOM_BACKYARD);
    }

    return getOpenRoomScene(getIglooRoom(owner), SCENE_ROOM_IGLOO);
}

export function getOwnerPuffleScene(owner) {
    return getPuffleRoomScene(owner, false) ?? getPuffleRoomScene(owner, true);
}

export function getCareFrame(packet) {
    if(packet.type === "play" && packet.play === "superplay") {
        return CARE_FRAMES.superplay;
    }

    return CARE_FRAMES[packet.type] ?? CARE_FRAMES.care;
}

function getOpenRoomScene(room, sceneName) {
    const sceneManager = getSceneManager();
    if(ClientPenguin.getClient().getCurrentRoom() !== room || !sceneManager.isActive(sceneName)) {
        return null;
    }

    const scene = sceneManager.get(sceneName);

    return scene.puffles == null ? null : scene;
}
