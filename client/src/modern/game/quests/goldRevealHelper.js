import { getSceneManager } from "../../main";
import { sendGoldPuffleQuestPacket } from "../../network/packets/quests/goldPuffleQuestPacket.js";
import { checkMember } from "../../../shared/game/membership/membership.js";
import { getRoomPlayer } from "../puffles/puffleHelper";
import { SCENE_CLOSEUP_GOLD_JACKHAMMER_PROMPT, SCENE_ROOM_CAVE_MINE } from "../scenes/sceneNames";
import { isNewTriggerEntry } from "../scenes/world/triggers/triggerHelper";
import { hasAllNuggets, hasMaxPuffles } from "./goldPuffleQuest.js";

export function onJackhammerTrigger(scene) {
    if(!isNewTriggerEntry(scene, "cavemine_goldpuffle") || !checkMember(scene, "gold_quest")) {
        return;
    }

    if(hasMaxPuffles() || !hasAllNuggets()) {
        scene.sceneManager.launch(SCENE_CLOSEUP_GOLD_JACKHAMMER_PROMPT);
        return;
    }

    sendGoldPuffleQuestPacket("reveal");
}

export function handleGoldReveal(owner) {
    const penguin = getRoomPlayer(owner);
    const room = getSceneManager().get(SCENE_ROOM_CAVE_MINE);
    if(penguin != null && room?.sys.isActive()) {
        room.goldReveal?.play(penguin);
    }
}
