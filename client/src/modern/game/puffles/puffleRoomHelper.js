import Phaser from "phaser";
import { ClientPenguin } from "../penguin/clientPenguin";
import { SCENE_ROOM_BACKYARD, SCENE_ROOM_IGLOO, getBackyardRoom, getIglooRoom } from "../../../shared/game/igloo/iglooHelper";
import { getSceneManager } from "../../main";
import { IglooPuffle } from "./iglooPuffle";
import { getPuffleColour, loadPuffleSprite } from "./puffleHelper";

const CARE_FRAMES = { food: 31, care: 34, sleep: 25 };
const PLAY_FRAMES = { play: 27, superplay: 28 };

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

        const puffle = new IglooPuffle(scene, data, scene.puffleOwner === ClientPenguin.getClient().getUsername());
        const point = data.x != null ? data : getRandomPetPoint(scene);
        puffle.createPuffle(point.x, point.y);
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
    const room = backyard ? getBackyardRoom(owner) : getIglooRoom(owner);
    const key = backyard ? SCENE_ROOM_BACKYARD : SCENE_ROOM_IGLOO;
    const sceneManager = getSceneManager();
    if(ClientPenguin.getClient().getCurrentRoom() !== room || !sceneManager.isActive(key)) {
        return null;
    }

    const scene = sceneManager.get(key);
    if(scene.puffles == null) {
        return null;
    }

    return scene;
}

export function getOwnerPuffleScene(owner) {
    return getPuffleRoomScene(owner, false) ?? getPuffleRoomScene(owner, true);
}

export function getCareFrame(packet) {
    if(packet.type === "play") {
        return PLAY_FRAMES[packet.play] ?? PLAY_FRAMES.play;
    }

    return CARE_FRAMES[packet.type] ?? CARE_FRAMES.care;
}

export function getRandomPetPoint(scene) {
    const area = scene.getPetArea();
    if(area == null) {
        return { x: 760, y: 640 };
    }

    const [x, y, width, height] = area;
    const angle = Math.random() * Math.PI * 2;

    return {
        x: Math.round(x + Math.sin(angle) * (Math.random() * (width / 2))),
        y: Math.round(y + Math.cos(angle) * (Math.random() * (height / 2)))
    };
}
