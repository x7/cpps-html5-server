import questData from "../../../gamedata/closeups/rainbowPuffleQuest.json";
import eventEmitter from "../../../../util/eventEmitter";
import { sendRainbowPuffleQuestPacket } from "../../../../network/packets/quests/rainbowPuffleQuestPacket";
import { onJoinRoomTrigger } from "../../world/triggers/joinRoomTrigger";
import { SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST, SCENE_ROOM_PUFFLE_HOTEL_LOBBY, SCENE_ROOM_PUFFLE_HOTEL_ROOF, SCENE_ROOM_PUFFLE_HOTEL_SPA } from "../../sceneNames";
import {
    AVAILABLE,
    UNAVAILABLE,
    getBonusState,
    getCollectableState,
    getCurrentTaskIndex,
    getMinutesRemaining,
    isBonusItemOwned,
    isCannonAvailable,
    isNextTaskAvailable,
    isTaskComplete,
    isTaskJustCompleted,
    setTaskJustCompleted
} from "../../../quests/rainbowPuffleQuest";

const TASK_ROOMS = {
    1: SCENE_ROOM_PUFFLE_HOTEL_SPA,
    2: SCENE_ROOM_PUFFLE_HOTEL_SPA,
    3: SCENE_ROOM_PUFFLE_HOTEL_LOBBY,
    4: SCENE_ROOM_PUFFLE_HOTEL_ROOF
};

const NOTE_FRAMES = { NotReady: "NotReady", Ready: "Ready", JustComplete: "Claim", Claim: "Claim", Complete: "Complete" };
const CHECK_FRAMES = { NotReady: "CheckNotComplete", Ready: "CheckNotComplete", JustComplete: "CheckComplete", Claim: "CheckComplete", Complete: "CheckComplete" };
const COLLECT_FRAMES = ["Unavailable", "Available", "Collected"];

const noteLayouts = questData.noteLayouts;
const noteOrder = questData.noteOrder;

export function addNotePiece(scene, note, frame) {
    const piece = scene.add.sprite(-40, -40, "rainbowpufflequest", `rainbowpufflequest/${frame}`);
    piece.setOrigin(0, 0);
    piece.setData("frame", frame);
    note.add(piece);

    return piece;
}

export function addNoteZone(scene, note, button) {
    const zone = scene.add.zone(button.x, button.y, button.width, button.height);
    zone.setOrigin(0, 0);
    note.add(zone);

    return zone;
}

export function addNoteTimer(scene, note, task) {
    const timer = questData.timers[task];
    const text = scene.add.text(timer.x, timer.y, "00", {
        fontFamily: "CatseyeCyrillicBold",
        fontSize: "44px",
        color: "#333333"
    });
    note.add(text);

    return text;
}

export function openQuest(scene) {
    createCheckAnims(scene);
    scene.justCompleted = isTaskJustCompleted();
    scene.checkPlayed = false;
    scene.selectedTask = null;
    scene.shownMinutes = getMinutesRemaining();
    setTaskJustCompleted(false);

    scene.onQuestUpdate = () => refreshQuest(scene);
    eventEmitter.on("rainbow-puffle-quest", scene.onQuestUpdate);
    scene.events.once("shutdown", () => eventEmitter.off("rainbow-puffle-quest", scene.onQuestUpdate));
    scene.time.addEvent({ delay: 1000, loop: true, callback: () => tickTimer(scene) });

    scene.audioManager.play("rainbowpufflequest_openUI");
    refreshQuest(scene);
    sendRainbowPuffleQuestPacket("get", {});
}

export function refreshQuest(scene) {
    for(let i = 0; i < scene.taskNotes.length; i++) {
        updateTaskNote(scene, scene.taskNotes[i], i + 1);
    }

    updatePanels(scene);
    switchTask(scene, scene.selectedTask ?? getTaskToDisplay(), false);
}

export function switchTask(scene, selected, clicked) {
    for(let i = 0; i < scene.taskNotes.length; i++) {
        const task = i + 1;
        const taskNote = scene.taskNotes[i];
        const layout = noteLayouts[task][selected];
        const active = task === selected;

        taskNote.container.setPosition(layout.x, layout.y);
        taskNote.container.setScale(layout.scale);
        taskNote.container.setAngle(layout.angle);
        setNoteTint(taskNote, active);
        setNoteInput(taskNote, active);
    }

    const order = noteOrder[selected];
    for(let i = 0; i < order.length; i++) {
        scene.taskNotesGroup.bringToTop(scene.taskNotes[order[i] - 1].container);
    }

    playCheckmark(scene, scene.taskNotes[selected - 1]);
    if(clicked) {
        scene.selectedTask = selected;
        scene.audioManager.play("rainbowpufflequest_switchTask");
    }
}

export function collectCoins(scene, task) {
    const taskNote = scene.taskNotes[task - 1];
    scene.audioManager.play("rainbowpufflequest_checkmark");
    setReward(taskNote.coins, taskNote.coinsZone, `task${task}Coins`, 2);
    setNoteTint(taskNote, true);
    sendRainbowPuffleQuestPacket("collect_coins", { task: task - 1 });
}

export function collectItem(scene, task) {
    const taskNote = scene.taskNotes[task - 1];
    scene.audioManager.play("rainbowpufflequest_checkmark");
    setReward(taskNote.item, taskNote.itemZone, `task${task}Item`, 2);
    setNoteTint(taskNote, true);
    sendRainbowPuffleQuestPacket("collect_item", { task: task - 1 });
}

export function collectBonus(scene) {
    scene.audioManager.play("rainbowpufflequest_checkmark");
    scene.bonusPanel.setFrame(`rainbowpufflequest/bonusPanel${getBonusKind()}Unavailable`);
    scene.bonusButton.input.enabled = false;
    sendRainbowPuffleQuestPacket("collect_bonus", {});
}

export function goToTask(scene, task) {
    scene.sceneManager.stop(SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST);
    onJoinRoomTrigger(TASK_ROOMS[task]);
}

export function goToCannon(scene) {
    const spawn = questData.cannonSpawn;
    scene.sceneManager.stop(SCENE_CLOSEUP_RAINBOW_PUFFLE_QUEST);
    onJoinRoomTrigger(SCENE_ROOM_PUFFLE_HOTEL_ROOF, spawn.x, spawn.y);
}

function createCheckAnims(scene) {
    for(let task = 1; task <= scene.taskNotes.length; task++) {
        const key = `rainbowpufflequest_${task}_check`;
        if(scene.anims.exists(key)) {
            continue;
        }

        const frames = scene.anims.generateFrameNames("rainbowpufflequest", { prefix: `rainbowpufflequest/task${task}CheckCompleting`, start: 1, end: questData.checkFrames, zeroPad: 4 });
        scene.anims.create({ key: key, frames: frames, frameRate: 24 });
    }
}

function tickTimer(scene) {
    const minutes = getMinutesRemaining();
    if(minutes === scene.shownMinutes) {
        return;
    }

    scene.shownMinutes = minutes;
    refreshQuest(scene);
    if(minutes === 0) {
        sendRainbowPuffleQuestPacket("get", {});
    }
}

function updateTaskNote(scene, taskNote, task) {
    const state = NOTE_STATES[task](scene);
    const claiming = state === "Claim" || state === "JustComplete";
    const rewards = claiming || state === "Complete";

    taskNote.state = state;
    taskNote.note.setData("frame", `task${task}${NOTE_FRAMES[state]}`);
    taskNote.check.setData("frame", `task${task}${CHECK_FRAMES[state]}`);
    taskNote.check.visible = task !== 4 || state !== "NotReady";
    setReward(taskNote.coins, taskNote.coinsZone, `task${task}Coins`, getRewardState(task, "coin", rewards));
    setReward(taskNote.item, taskNote.itemZone, `task${task}Item`, getRewardState(task, "item", rewards));
    taskNote.goThere.visible = state === "Ready";
    taskNote.timer.visible = claiming;
    taskNote.timer.setText(String(getMinutesRemaining()).padStart(2, "0"));
}

function getRewardState(task, type, rewards) {
    if(!rewards) {
        return UNAVAILABLE;
    }

    return getCollectableState(task, type);
}

function setReward(piece, zone, prefix, state) {
    piece.setData("frame", prefix + COLLECT_FRAMES[state]);
    zone.setData("available", state === AVAILABLE);
}

function setNoteTint(taskNote, active) {
    for(const piece of taskNote.container.list) {
        const frame = piece.getData("frame");
        if(frame == null || (piece === taskNote.check && piece.anims.isPlaying)) {
            continue;
        }

        piece.setFrame(getPieceFrame(frame, active));
    }

    taskNote.timer.setColor(getTimerColor(active));
}

function setNoteInput(taskNote, active) {
    taskNote.note.input.enabled = !active;
    taskNote.goThere.input.enabled = active && taskNote.state === "Ready";
    taskNote.coinsZone.input.enabled = active && taskNote.coinsZone.getData("available");
    taskNote.itemZone.input.enabled = active && taskNote.itemZone.getData("available");
}

function playCheckmark(scene, taskNote) {
    if(taskNote.state !== "JustComplete" || scene.checkPlayed) {
        return;
    }

    scene.checkPlayed = true;
    taskNote.check.play(`rainbowpufflequest_${taskNote.check.getData("task")}_check`);
}

function getPieceFrame(frame, active) {
    if(active) {
        return `rainbowpufflequest/${frame}`;
    }

    return `rainbowpufflequest/${frame}Tinted`;
}

function getTimerColor(active) {
    if(active) {
        return "#333333";
    }

    return "#272f12";
}

function updatePanels(scene) {
    const light = getProgressLight();

    scene.bonusLight.setFrame(`rainbowpufflequest/bonusLight${light}`);
    scene.rainbowLight.setFrame(`rainbowpufflequest/rainbowLight${light}`);
    scene.bonusPanel.setFrame(`rainbowpufflequest/bonusPanel${getBonusKind()}${getAvailableFrame(getBonusState() === AVAILABLE)}`);
    scene.bonusButton.input.enabled = getBonusState() === AVAILABLE;
    scene.rainbowPanel.setFrame(`rainbowpufflequest/rainbowPanel${getAvailableFrame(isCannonAvailable())}`);
    scene.rainbowButton.input.enabled = isCannonAvailable();
}

function getProgressLight() {
    if(isTaskComplete(4)) {
        return 5;
    }

    return getCurrentTaskIndex() + 1;
}

function getBonusKind() {
    if(isBonusItemOwned()) {
        return "Coins";
    }

    return "Item";
}

function getAvailableFrame(available) {
    if(available) {
        return "Available";
    }

    return "Unavailable";
}

function getTaskToDisplay() {
    const current = getCurrentTaskIndex();
    if(current === 3 && isTaskComplete(4) && getBonusState() >= AVAILABLE) {
        return 4;
    }

    if(isNextTaskAvailable() || current === 0) {
        return current + 1;
    }

    return current;
}

function getClaimState(scene) {
    if(scene.justCompleted) {
        return "JustComplete";
    }

    return "Claim";
}

function getReadyState() {
    if(isNextTaskAvailable()) {
        return "Ready";
    }

    return "NotReady";
}

function getTask1State(scene) {
    if(!isTaskComplete(1)) {
        return "Ready";
    }

    if(getCurrentTaskIndex() >= 2 || isNextTaskAvailable()) {
        return "Complete";
    }

    return getClaimState(scene);
}

function getTask2State(scene) {
    const current = getCurrentTaskIndex();
    if(!isTaskComplete(2) && current < 1) {
        return "NotReady";
    }

    if(current === 1) {
        return getReadyState();
    }

    if(current === 3 || isNextTaskAvailable()) {
        return "Complete";
    }

    return getClaimState(scene);
}

function getTask3State(scene) {
    const current = getCurrentTaskIndex();
    if(!isTaskComplete(3) && current < 2) {
        return "NotReady";
    }

    if(current === 2) {
        return getReadyState();
    }

    if(current !== 3) {
        return "NotReady";
    }

    if(isTaskComplete(4) || isNextTaskAvailable()) {
        return "Complete";
    }

    return getClaimState(scene);
}

function getTask4State(scene) {
    const current = getCurrentTaskIndex();
    if(!isTaskComplete(4) && current < 3) {
        return "NotReady";
    }

    if(isTaskComplete(4) && isNextTaskAvailable()) {
        return "Complete";
    }

    if(current !== 3) {
        return "NotReady";
    }

    if(!isTaskComplete(4)) {
        return getReadyState();
    }

    return getClaimState(scene);
}

const NOTE_STATES = {
    1: getTask1State,
    2: getTask2State,
    3: getTask3State,
    4: getTask4State
};
