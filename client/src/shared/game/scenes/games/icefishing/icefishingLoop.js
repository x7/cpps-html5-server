import { getLocaleText } from "../movie/moviePlayer.js";
import { find, getTimer, setText } from "./icefishingState.js";

export function engineLoop(scene) {
    const state = scene.gameState;
    const rules = scene.ui.rules;
    if(state.fishCaught < rules.maxFish && state.levelBlock === false && state.gameRunning === true) {
        gameSpeed(scene);
    }

    for(const tip of rules.levelTips) {
        endOfLevel(scene, tip.level, tip.fish, getLocaleText(tip.tip));
    }

    const bigFish = find(scene, "bigFish");
    if(state.fishCaught === rules.maxFish && bigFish != null && bigFish.frame === 1) {
        find(scene, "bigFishApproach")?.play();
    }
}

function endOfLevel(scene, level, numberOfFish, tip) {
    const state = scene.gameState;
    if(state.fishCaught !== numberOfFish || state.level !== level) {
        return;
    }

    const puffle = find(scene, "puffle");
    puffle?.play();
    puffle.visible = true;
    setText(puffle, "obj.levelTip", tip);
    state.levelBlock = true;
}

export function levelUp(scene) {
    const state = scene.gameState;
    state.level++;
    state.speed -= scene.ui.rules.speedStep;
    state.levelBlock = false;
    find(scene, "puffle").visible = false;
}

function gameSpeed(scene) {
    const state = scene.gameState;
    state.speedTimer = getTimer(scene);
    if(state.speedTimer - state.timer >= state.speed) {
        state.timer = state.speedTimer;
        groupChoose(scene);
    }

    groupPlay(scene);
}

function groupChoose(scene) {
    const state = scene.gameState;
    const range = scene.ui.rules.levelGroups[state.level];
    if(range == null) {
        return;
    }

    state.groups = Math.floor(Math.random() * (range.last - range.first + 1)) + range.first;
}

function groupPlay(scene) {
    const group = scene.ui.groups[scene.gameState.groups];
    if(group == null) {
        return;
    }

    for(const { after, launch } of group) {
        launchAfter(scene, after, launch);
    }
}

function launchAfter(scene, delay, name) {
    const state = scene.gameState;
    const elapsed = state.speedTimer - state.timer;
    if(elapsed < delay || elapsed > delay + scene.ui.rules.chooseWindow) {
        return;
    }

    if(name.startsWith("kicker")) {
        launchKicker(scene, name);
        return;
    }

    if(canLaunch(scene, name)) {
        find(scene, name).play();
    }
}

function canLaunch(scene, name) {
    const state = scene.gameState;
    if(name === "oneup") {
        return state.lives < scene.ui.rules.lives;
    }

    if(name.startsWith("fin")) {
        return !state.sharkActive;
    }

    if(name.startsWith("crab")) {
        return !state.crabActive;
    }

    if(name.startsWith("grayfish")) {
        return state.fishCaught < scene.ui.rules.grayFishLimit && state.grayFishMode;
    }

    return true;
}

function launchKicker(scene, name) {
    const state = scene.gameState;
    if(state[`${name}Move`]) {
        return;
    }

    const kicker = find(scene, name);
    const range = scene.ui.rules.kickerY;
    kicker.child("obj").gotoAndStop(Math.round(Math.random() + 1));
    kicker.y = Math.random() * range.spread + range.base;
    state[`${name}Move`] = true;
}
