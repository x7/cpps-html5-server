const TASK_COUNT = 4;

export const UNAVAILABLE = 0;
export const AVAILABLE = 1;
export const COLLECTED = 2;

let questState = null;
let receivedAt = 0;
let taskJustCompleted = false;

export function setQuestState(state) {
    questState = state;
    receivedAt = Date.now();
}

export function hasQuestState() {
    return questState != null;
}

export function getCurrentTaskIndex() {
    if(questState == null) {
        return 0;
    }

    return questState.currTask;
}

export function isTaskComplete(task) {
    if(questState == null) {
        return false;
    }

    return questState.tasks[task - 1].completed;
}

export function getMinutesRemaining() {
    if(questState == null) {
        return 0;
    }

    const remaining = questState.remaining - (Date.now() - receivedAt);
    if(remaining <= 0) {
        return 0;
    }

    return Math.ceil(remaining / 60000);
}

export function isNextTaskAvailable() {
    return questState != null && getMinutesRemaining() === 0;
}

export function getCollectableState(task, type) {
    if(questState == null) {
        return UNAVAILABLE;
    }

    return questState.tasks[task - 1][type];
}

export function getBonusState() {
    if(questState == null) {
        return UNAVAILABLE;
    }

    return questState.bonus;
}

export function isBonusItemOwned() {
    return questState != null && questState.bonusItemOwned;
}

export function isCannonAvailable() {
    return questState != null && questState.cannon;
}

export function isRainbowAdoptable() {
    return questState != null && questState.adoptable;
}

export function isQuestMember() {
    return questState != null && questState.member;
}

export function canStartTask(task) {
    return getCurrentTaskIndex() === task - 1 && isNextTaskAvailable() && !isTaskComplete(task);
}

export function getTaskCount() {
    return TASK_COUNT;
}

export function setTaskJustCompleted(completed) {
    taskJustCompleted = completed;
}

export function isTaskJustCompleted() {
    return taskJustCompleted;
}
