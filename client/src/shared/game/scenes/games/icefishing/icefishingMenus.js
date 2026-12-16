import { getLocaleText } from "../movie/moviePlayer.js";
import { levelUp } from "./icefishingLoop.js";
import { fillText, find, hide, setText, yOffset } from "./icefishingState.js";

export function gameOver(scene) {
    const state = scene.gameState;
    state.gameRunning = false;
    find(scene, "hook").visible = false;

    const gameOverClip = find(scene, "gameOver_mc");
    gameOverClip.visible = true;
    if(state.grayFishMode) {
        gameOverClip?.gotoAndStop(2);
        setText(gameOverClip, "fishNum", getGrayScore(scene));

        return;
    }

    setText(gameOverClip, "fishNum", fillText("ui_fishcaught", [String(state.fishCaught)]));
}

export function getGrayScore(scene) {
    const state = scene.gameState;
    const coins = scene.ui.rules.coins;
    const orange = fillText("ingame_yellowfishscore", [String(state.orangeFishTotal), String(state.orangeFishTotal * coins.orange)]);
    const gray = fillText("ingame_grayfishscore", [String(state.grayFishTotal), String(state.grayFishTotal * coins.gray)]);

    return `${orange}\n${gray}`;
}

export function getBigFishScore(scene) {
    const state = scene.gameState;
    const coins = scene.ui.rules.coins;
    const bonus = getLocaleText("ingame_bigfishscore");
    if(!state.grayFishMode) {
        const fish = fillText("ingame_yellowfishscore", [String(state.fishCaught), String(state.fishCaught * coins.orange)]);
        const total = fillText("ingame_totalcoins", [String(state.fishCaught * coins.orange + coins.bigFish)]);

        return `${fish}\n${bonus}\n${total}`;
    }

    const total = state.orangeFishTotal * coins.orange + state.grayFishTotal * coins.gray + coins.bigFish;

    return `${getGrayScore(scene)}\n${bonus}\n${fillText("ingame_totalcoins", [String(total)])}`;
}

export function finishGame(scene, bonus = 0) {
    const state = scene.gameState;
    if(state.finished) {
        return;
    }

    state.finished = true;
    const coins = scene.ui.rules.coins;
    scene.sendGameOver((state.orangeFishTotal ?? 0) * coins.orange + (state.grayFishTotal ?? 0) * coins.gray + bonus);
}

export function exitGame(scene) {
    finishGame(scene);
    scene.gameState.gameRunning = false;
}

export function stopHidingHotspot(clip) {
    clip.stop();
    hide(clip, "hotspot");
}

export function resetToStart(clip) {
    clip.parent?.gotoAndStop(1);
}

export function resetFlee(scene, clip) {
    clip.gotoAndStop(1);
    clip.x = scene.ui.rules.hookFallHome;
}

export function setCollectLabel(clip) {
    if(clip.localisedText != null) {
        setText(clip, "label", clip.localisedText);
    }

    clip.stop();
}

export function setupWindow(clip, title) {
    setText(clip, "gameOver", title);
    setText(clip, "collectCoins.label", getLocaleText("ingame_collectcoins"));
    clip.child("collectCoins").localisedText = getLocaleText("ingame_collectcoins");
    clip.stop();
}

export function hideBigFishSpots(clip) {
    stopHidingHotspot(clip);
    hide(clip, "disthotspot");
}

export function startJelly(clip) {
    clip.y = 250 + yOffset(200);
    clip.child("obj")?.play();
}

export function parkOneupText(clip) {
    clip.x = 1000;
    clip.y = 100;
}

export function markSharkActive(scene) {
    scene.gameState.sharkActive = true;
}

export function finishPuffle(scene, clip) {
    levelUp(scene);
    clip.gotoAndStop(1);
}

export function hideGameOver(clip) {
    clip.visible = false;
}

export function releaseShark(scene, side) {
    const shark = find(scene, `shark${side}`);
    shark?.setY(300 + yOffset(100));
    scene.gameState[`shark${side}Move`] = true;
}

export function setupStartScreen(scene, clip) {
    setText(clip, "play_txt", getLocaleText("title_play").toUpperCase());
    setText(clip, "instructions_txt", getLocaleText("title_instructions").toUpperCase());
    clip.child("play_btn").onRelease = () => {
        clip.parent.play();
    };

    clip.child("btn_instructions").onRelease = () => {
        clip.gotoAndStop(2);
    };

    clip.child("btn_exit").onRelease = () => {
        exitGame(scene);
    };

    clip.stop();
}

export function setupInstructionsPage(clip) {
    clip.stop();
    setText(clip, "play_txt", getLocaleText("title_play").toUpperCase());
    clip.child("btn_play").onRelease = () => {
        clip.parent.play();
    };
}

export function setupInstructions(clip) {
    const titles = { move_txt: "move_title", catch_txt: "catch_title", hints_txt: "hints_title", danger_txt: "danger_title" };
    for(const [name, id] of Object.entries(titles)) {
        setText(clip, name, getLocaleText(id).toUpperCase());
    }

    const texts = {
        help_raise: "help_raise",
        help_bucket: "help_bucket",
        fluffy_txt: "fluffy_instructions_screen",
        mullet_txt: "mullet_instructions_screen",
        worms_txt: "worms_instructions_screen",
        four_coins_txt: "four_coins",
        one_hundred_txt: "one_hundred_coins",
        one_life: "one_life",
        "ice_box.fish": "fish_txt",
        "ice_box2.fish": "fish_txt"
    };

    for(const [name, id] of Object.entries(texts)) {
        setText(clip, name, getLocaleText(id));
    }
}

export function setupIcebox(clip) {
    setText(clip, "fishNum", "0");
    setText(clip, "fish", fillText("ingame_fishies", [""]) + " ");
    clip.stop();
}
