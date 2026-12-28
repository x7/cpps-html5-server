import eventEmitter from "../../util/eventEmitter";
import { ClientPenguin } from "../penguin/clientPenguin";
import { getMyPenguin } from "../puffles/puffleTrickHelper";
import { isNewTriggerEntry } from "../scenes/world/triggers/triggerHelper";
import { onJoinRoomTrigger } from "../scenes/world/triggers/joinRoomTrigger";
import { SCENE_CLOSEUP_RAINBOW_CANNON_PROMPT, SCENE_ROOM_CLOUD_FOREST } from "../scenes/sceneNames";
import { isCannonAvailable, isQuestMember } from "./rainbowPuffleQuest";
import { playEffect } from "./stationEffects.js";
import { checkMember } from "../../../shared/game/membership/membership.js";

export function trackCannonStatus(scene, status) {
    const update = () => {
        status.sprite.setFrame(isCannonAvailable() ? "cannonstatus/0002" : "cannonstatus/0001");
        status.sprite.visible = isQuestMember();
        status.idle.visible = !isQuestMember();
    };

    eventEmitter.on("rainbow-puffle-quest", update);
    scene.events.once("shutdown", () => eventEmitter.off("rainbow-puffle-quest", update));
    update();
}

export function onRainbowCannonTrigger(scene, cannon) {
    if(!isNewTriggerEntry(scene, SCENE_CLOSEUP_RAINBOW_CANNON_PROMPT)) {
        return;
    }

    if(!checkMember(scene, "puffle_rainbow")) {
        return;
    }

    if(!isCannonAvailable()) {
        scene.sceneManager.launch(SCENE_CLOSEUP_RAINBOW_CANNON_PROMPT);
        return;
    }

    fireCannon(cannon);
}

function fireCannon(cannon) {
    const client = ClientPenguin.getClient();
    client.movementLocked = true;
    getMyPenguin()?.setVisible(false);
    playEffect(cannon, () => {
        client.movementLocked = false;
        onJoinRoomTrigger(SCENE_ROOM_CLOUD_FOREST, 590, 600);
    });
}
