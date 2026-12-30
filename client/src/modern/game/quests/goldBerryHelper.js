import { getMyPenguin } from "../puffles/puffleTrickHelper";
import { setDigEnabled } from "../puffles/puffleDigHelper.js";
import { getRoomPlayer } from "../puffles/puffleHelper";
import { SCENE_INTERFACE_GOLD_BERRY_MACHINE, SCENE_INTERFACE_NUGGET_HUD } from "../scenes/sceneNames";
import { BERRY_FRAME } from "../scenes/world/rooms/petshop/berryStation.js";
import { isNewTriggerEntry } from "../scenes/world/triggers/triggerHelper";
import { getNuggets, showNuggetHud } from "./goldPuffleQuest.js";

export function onGoldBerryTrigger(scene) {
    if(isNewTriggerEntry(scene, "petshop_goldberry") && !getMyPenguin()?.walkingPuffle.isBusy()) {
        scene.sceneManager.launch(SCENE_INTERFACE_GOLD_BERRY_MACHINE);
    }
}

export function handleGoldBerry({ owner, puffle }) {
    const penguin = getRoomPlayer(owner);
    const walkingPuffle = penguin?.walkingPuffle;
    if(walkingPuffle?.puffle?.id !== puffle.id) {
        return;
    }

    Object.assign(walkingPuffle.puffle, puffle);
    if(!penguin.isLocalPlayer()) {
        feedPuffle(walkingPuffle, 0, () => walkingPuffle.showGlow());
        return;
    }

    const scene = walkingPuffle.holder?.scene;
    const station = scene?.berryStation;
    setDigEnabled(false);
    station?.feed();
    feedPuffle(walkingPuffle, BERRY_FRAME, () => {
        setDigEnabled(true);
        walkingPuffle.showGlow();
        if(scene?.berryStation === station && scene?.sys.isActive()) {
            showCounter(scene);
        }
    });
}

function feedPuffle(walkingPuffle, waitFrames, onDone) {
    if(!walkingPuffle.isShown()) {
        onDone();
        return;
    }

    walkingPuffle.playMeal(waitFrames, onDone);
}

function showCounter(scene) {
    if(!scene.sceneManager.isActive(SCENE_INTERFACE_NUGGET_HUD)) {
        showNuggetHud({ animated: true, isFirstTime: getNuggets() === 0 });
    }
}
