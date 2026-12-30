import Phaser from "phaser";
import { getSceneManager } from "../../main";
import { sendPufflePacket } from "../../network/packets/puffle/pufflePacket";
import { SCENE_ROOM_BACKYARD, SCENE_ROOM_IGLOO } from "../../../shared/game/igloo/iglooHelper";
import { getMyWalkingPuffle } from "./puffleHelper";
import { isPuffleGolden } from "../quests/goldPuffleQuest.js";

const DIG_DELAY = 60000;
const GOLDEN_DIG_DELAY = 50000;
const SEARCH_EMOTE_CHANCE = 25;

let lastDigTime = Date.now();

export function onPlayerMoveDone(penguin) {
    if(!canHunt(penguin)) {
        return;
    }

    const golden = isPuffleGolden();
    if(Date.now() >= lastDigTime + (golden ? GOLDEN_DIG_DELAY : DIG_DELAY)) {
        lastDigTime = Date.now();
        sendPufflePacket("dig", { command: false });
        return;
    }

    // TODO: skip when the puffle stands in water once rooms have environment hit areas
    if(Phaser.Math.Between(1, 100) <= SEARCH_EMOTE_CHANCE) {
        penguin.walkingPuffle.showEmote(golden ? "nuggetSearch" : "digSearch");
    }
}

function canHunt(penguin) {
    if(!penguin.isLocalPlayer() || getMyWalkingPuffle() == null || !penguin.walkingPuffle.isShown()) {
        return false;
    }

    const sceneManager = getSceneManager();

    return !sceneManager.isActive(SCENE_ROOM_IGLOO) && !sceneManager.isActive(SCENE_ROOM_BACKYARD);
}
