import Phaser from "phaser";
import { getSceneManager } from "../../main";
import { sendPufflePacket } from "../../network/packets/puffle/pufflePacket";
import { SCENE_ROOM_BACKYARD, SCENE_ROOM_IGLOO } from "../../../shared/game/igloo/iglooHelper";
import { getMyWalkingPuffle } from "./puffleHelper";

const ONE_MINUTE = 60000;
const SEARCH_EMOTE_CHANCE = 25;

let lastDigTime = Date.now();

export function onPlayerMoveDone(penguin) {
    if(!canHunt(penguin)) {
        return;
    }

    if(Date.now() >= lastDigTime + ONE_MINUTE) {
        lastDigTime = Date.now();
        sendPufflePacket("dig", { command: false });
        return;
    }

    // TODO: skip when the puffle stands in water once rooms have environment hit areas
    if(Phaser.Math.Between(1, 100) <= SEARCH_EMOTE_CHANCE) {
        penguin.walkingPuffle.showEmote("digSearch");
    }
}

function canHunt(penguin) {
    if(!penguin.isLocalPlayer() || getMyWalkingPuffle() == null || !penguin.walkingPuffle.isShown()) {
        return false;
    }

    const sceneManager = getSceneManager();

    return !sceneManager.isActive(SCENE_ROOM_IGLOO) && !sceneManager.isActive(SCENE_ROOM_BACKYARD);
}
