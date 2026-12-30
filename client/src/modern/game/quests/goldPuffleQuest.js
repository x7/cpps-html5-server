import { getSceneManager } from "../../main";
import eventEmitter from "../../util/eventEmitter";
import { getMyPuffles, getMyWalkingPuffle } from "../puffles/puffleHelper";
import { getMyPenguin } from "../puffles/puffleTrickHelper";
import { SCENE_INTERFACE_GOLD_QUEST, SCENE_INTERFACE_NUGGET_HUD, SCENE_ROOM_CAVE_MINE } from "../scenes/sceneNames";

export const NUGGETS_NEEDED = 15;
const MAX_PUFFLES = 75;
const COMPLETED_DELAY = 8000;

let nuggets = null;

export function setNuggets(amount) {
    const justCompleted = nuggets != null && nuggets < NUGGETS_NEEDED && amount >= NUGGETS_NEEDED;
    nuggets = amount;
    eventEmitter.emit("gold-nuggets");
    if(justCompleted) {
        setTimeout(showCompletion, COMPLETED_DELAY);
    }
}

function showCompletion() {
    const isRevealing = getMyPenguin()?.walkingPuffle.hidden;
    if(hasAllNuggets() && !isRevealing && !getSceneManager().hasBlockingScene()) {
        openGoldQuest({ showsCompletion: true });
    }
}

export function getNuggets() {
    return nuggets ?? 0;
}

export function hasAllNuggets() {
    return getNuggets() >= NUGGETS_NEEDED;
}

export function hasMaxPuffles() {
    return getMyPuffles().length >= MAX_PUFFLES;
}

export function isPuffleGolden() {
    return getMyWalkingPuffle()?.golden === true;
}

export function openGoldQuest(options = {}) {
    getSceneManager().launch(SCENE_INTERFACE_GOLD_QUEST, options);
}

// nugget counter
export function refreshNuggetHud() {
    if(getSceneManager().getCurrentScene()?.scene.key === SCENE_ROOM_CAVE_MINE || isPuffleGolden()) {
        showNuggetHud();
        return;
    }

    hideNuggetHud();
}

export function showNuggetHud(options = {}) {
    getSceneManager().launch(SCENE_INTERFACE_NUGGET_HUD, options);
}

export function hideNuggetHud() {
    getSceneManager().stop(SCENE_INTERFACE_NUGGET_HUD);
}
