import eventEmitter from "../../util/eventEmitter";
import { ClientPenguin } from "../penguin/clientPenguin";
import { getMyPenguin } from "../puffles/puffleTrickHelper";
import { sendRainbowPuffleQuestPacket } from "../../network/packets/quests/rainbowPuffleQuestPacket";
import { isNewTriggerEntry } from "../scenes/world/triggers/triggerHelper";
import { onJoinRoomTrigger } from "../scenes/world/triggers/joinRoomTrigger";
import { SCENE_CLOSEUP_RAINBOW_CANNON_PROMPT, SCENE_ROOM_CLOUD_FOREST } from "../scenes/sceneNames";
import { canStartTask, isCannonAvailable, isQuestMember } from "./rainbowPuffleQuest";

export const PUFFLE_STAND = 0;
export const PUFFLE_SIT_SOUTHWEST = 17;
export const PUFFLE_SIT_SOUTHEAST = 23;
export const PUFFLE_DANCE = 25;
export const PUFFLE_HOP_SOUTH = 70;
export const PUFFLE_HOP_NORTH = 74;
export const PUFFLE_SLEEP = 78;

export const STATION_TIME = 5000;
export const LONG_STATION_TIME = 7000;

const CLIP_FOLDER = "hotelcare";
const CANNON_SPAWN = { x: 590, y: 600 };

export function setupHotelStations(scene, stations) {
    scene.hotelStations = [];
    for(const station of stations) {
        const state = { ...station, lastStep: null, run: null };
        scene.hotelStations.push(state);
        scene.triggers.push([station.trigger, () => stepStation(scene, state)]);
    }

    const check = () => checkStations(scene);
    scene.events.on("postupdate", check);
    scene.events.once("shutdown", () => {
        scene.events.off("postupdate", check);
        for(const state of scene.hotelStations) {
            endStation(scene, state);
        }
    });
    sendRainbowPuffleQuestPacket("get", {});
}

export function trackCannonStatus(scene, status) {
    const update = () => {
        status.sprite.setFrame(getCannonStatusFrame());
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

    // TODO: non-members got their own oops prompt here, we only have the locked one
    if(!isQuestMember() || !isCannonAvailable()) {
        scene.sceneManager.launch(SCENE_CLOSEUP_RAINBOW_CANNON_PROMPT);
        return;
    }

    const penguin = getMyPenguin();
    const client = ClientPenguin.getClient();
    client.movementLocked = true;
    penguin?.setVisible(false);
    playEffect(cannon, () => {
        client.movementLocked = false;
        onJoinRoomTrigger(SCENE_ROOM_CLOUD_FOREST, CANNON_SPAWN.x, CANNON_SPAWN.y);
    });
}

export function playEffect(effect, onComplete) {
    if(effect.idle != null) {
        effect.idle.visible = false;
    }

    effect.sprite.visible = true;
    effect.sprite.play(effect.key);
    if(onComplete != null) {
        effect.sprite.once(`animationcomplete-${effect.key}`, onComplete);
    }
}

export function stopEffect(effect) {
    effect.sprite.off(`animationcomplete-${effect.key}`);
    effect.sprite.stop();
    effect.sprite.visible = false;
    if(effect.idle != null) {
        effect.idle.visible = true;
    }
}

export function completeHotelTask(task) {
    if(!canStartTask(task)) {
        return;
    }

    sendRainbowPuffleQuestPacket("task_complete", { task: task - 1 });
}

function getCannonStatusFrame() {
    if(isCannonAvailable()) {
        return "cannonstatus/0002";
    }

    return "cannonstatus/0001";
}

function stepStation(scene, state) {
    state.lastStep = scene.physicsSteps;
    if(state.run != null || scene.movementManager.isMoving(scene.client)) {
        return;
    }

    const penguin = getMyPenguin();
    const puffle = penguin?.walkingPuffle;
    if(puffle == null || !puffle.isShown() || puffle.isBusy() || state.used) {
        return;
    }

    beginStation(scene, state, puffle);
}

function checkStations(scene) {
    for(const state of scene.hotelStations) {
        if(state.run == null) {
            continue;
        }

        if(scene.physicsSteps - state.lastStep > 1 || scene.movementManager.isMoving(scene.client)) {
            endStation(scene, state);
        }
    }
}

function beginStation(scene, state, puffle) {
    const run = { puffle: puffle, timer: null };
    state.run = run;
    state.used = state.once === true;
    const finish = () => {
        if(state.run === run) {
            completeHotelTask(state.task);
        }
    };

    if(state.startSound != null) {
        scene.audioManager.play(state.startSound);
    }

    if(state.pose != null) {
        puffle.setStationPose(state.pose);
    }

    if(state.clip != null) {
        const clipDone = state.completeOnClip ? finish : () => {};
        puffle.playClip(CLIP_FOLDER, `${state.clip};`, null, null, clipDone);
    }

    if(state.effect != null) {
        playEffect(state.effect, finish);
    }

    for(const effect of state.loops ?? []) {
        playEffect(effect, null);
    }

    if(state.duration != null) {
        run.timer = scene.time.delayedCall(state.duration, finish);
    }

    if(state.sound != null) {
        scene.audioManager.play(state.sound);
        scene.audioManager.setLoop(state.sound, true);
    }

    // TODO: show the puffle stats bar widget when a station finishes
}

function endStation(scene, state) {
    const run = state.run;
    if(run == null) {
        return;
    }

    state.run = null;
    run.timer?.remove();
    if(state.sound != null && scene.audioManager.isPlaying(state.sound)) {
        scene.audioManager.stop(state.sound);
    }
    if(state.pose != null) {
        run.puffle.setStationPose(null);
    }

    if(state.clip != null) {
        run.puffle.finishClip(run.puffle.clip);
    }

    if(state.effect != null) {
        stopEffect(state.effect);
    }

    for(const effect of state.loops ?? []) {
        stopEffect(effect);
    }
}
