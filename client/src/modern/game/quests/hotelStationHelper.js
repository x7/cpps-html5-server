import { getMyPenguin } from "../puffles/puffleTrickHelper";
import { RoomStatsBar } from "../puffles/puffleStatsBar.js";
import { sendPufflePacket } from "../../network/packets/puffle/pufflePacket";
import { sendRainbowPuffleQuestPacket } from "../../network/packets/quests/rainbowPuffleQuestPacket";
import { canStartTask } from "./rainbowPuffleQuest";
import { playEffect, stopEffect } from "./stationEffects.js";

export const PUFFLE_STAND = 0;
export const PUFFLE_SIT_SOUTHWEST = 17;
export const PUFFLE_SIT_SOUTHEAST = 23;
export const PUFFLE_DANCE = 25;
export const PUFFLE_HOP_SOUTH = 70;
export const PUFFLE_HOP_NORTH = 74;
export const PUFFLE_SLEEP = 78;

export const STATION_TIME = 5000;
export const LONG_STATION_TIME = 7000;

const TASK_STATS = ["play", "clean", "food", "rest"];

export function setupHotelStations(scene, stations) {
    scene.hotelStations = stations.map((station) => ({ ...station, lastStep: null, visit: null, used: false }));
    for(const station of scene.hotelStations) {
        scene.triggers.push([station.trigger, () => onStationTrigger(scene, station)]);
    }

    const statsBar = new RoomStatsBar(scene);
    scene.statsBar = statsBar;
    const updateStations = (time, delta) => {
        leaveFinishedStations(scene);
        statsBar.update(delta);
    };
    scene.events.on("postupdate", updateStations);
    scene.events.once("shutdown", () => {
        scene.events.off("postupdate", updateStations);
        scene.statsBar = null;
        for(const station of scene.hotelStations) {
            endVisit(scene, station);
        }
    });

    sendRainbowPuffleQuestPacket("get", {});
}

function onStationTrigger(scene, station) {
    station.lastStep = scene.physicsSteps;
    if(station.visit != null || station.used || scene.movementManager.isMoving(scene.client)) {
        return;
    }

    const puffle = getMyPenguin()?.walkingPuffle;
    if(puffle == null || !puffle.isShown() || puffle.isBusy()) {
        return;
    }

    startVisit(scene, station, puffle);
}

function leaveFinishedStations(scene) {
    const isMoving = scene.movementManager.isMoving(scene.client);
    for(const station of scene.hotelStations) {
        const steppedOff = scene.physicsSteps - station.lastStep > 1;
        if(steppedOff || isMoving) {
            endVisit(scene, station);
        }
    }
}

function startVisit(scene, station, puffle) {
    const visit = { puffle: puffle, timer: null };
    station.visit = visit;
    station.used = station.once === true;

    const finishTask = () => {
        if(station.visit === visit) {
            completeTask(station.task);
        }
    };

    startSounds(scene, station);
    startPuffle(station, puffle, finishTask);
    if(station.effect != null) {
        playEffect(station.effect, finishTask);
    }

    for(const effect of station.loops ?? []) {
        playEffect(effect);
    }

    if(station.duration != null) {
        visit.timer = scene.time.delayedCall(station.duration, finishTask);
    }
}

function startSounds(scene, station) {
    if(station.startSound != null) {
        scene.audioManager.play(station.startSound);
    }

    if(station.sound != null) {
        scene.audioManager.play(station.sound);
        scene.audioManager.setLoop(station.sound, true);
    }
}

function startPuffle(station, puffle, finishTask) {
    if(station.pose != null) {
        puffle.setStationPose(station.pose);
    }

    if(station.clip != null) {
        const onClipDone = station.completeOnClip ? finishTask : () => {};
        puffle.playHotelClip(station.clip, onClipDone);
    }
}

function endVisit(scene, station) {
    if(station.visit == null) {
        return;
    }

    const { puffle, timer } = station.visit;
    station.visit = null;
    timer?.remove();
    stopPuffle(station, puffle);

    if(station.sound != null && scene.audioManager.isPlaying(station.sound)) {
        scene.audioManager.stop(station.sound);
    }

    if(station.effect != null) {
        stopEffect(station.effect);
    }

    for(const effect of station.loops ?? []) {
        stopEffect(effect);
    }
}

function stopPuffle(station, puffle) {
    if(station.pose != null) {
        puffle.setStationPose(null);
    }

    if(station.clip != null) {
        puffle.finishClip(puffle.clip);
    }
}

function completeTask(task) {
    sendPufflePacket("station", { stat: TASK_STATS[task - 1] });
    if(canStartTask(task)) {
        sendRainbowPuffleQuestPacket("task_complete", { task: task - 1 });
    }
}
