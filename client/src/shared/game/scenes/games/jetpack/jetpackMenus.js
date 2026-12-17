import { createSound, loadGroups, playMusicClips, releaseGroups, stopAllSounds, stopMusic } from "../movie/movieGameHelper.js";
import { getLocaleText } from "../movie/moviePlayer.js";
import { named, sendStamp } from "./jetpackGame.js";
import { STAMPS } from "./jetpackEffects.js";

function prefetchLevel(scene) {
    const state = scene.gameState;
    const groups = [`level${state.levelNum}`];
    if(state.levelNum === 5) {
        groups.push("finale");
    }

    releaseGroups(scene, scene.ui.commonGroups.concat(groups));
    state.levelReady = false;
    loadGroups(scene, groups, () => {
        state.levelReady = true;
    });
}

export function startMusic(scene) {
    const { prefix, path, volume } = scene.ui.music;
    const clips = path.map((track) => prefix + track);
    stopMusic(scene);
    playMusicClips(scene, clips, volume, (index) => index + 1 < clips.length ? index + 1 : 1);
}

export function createSounds(scene) {
    const state = scene.gameState;
    state.coin_sfx = createSound(scene, "dingSound", 60);
    state.explosion_sfx = createSound(scene, "explosionSound", 70);
    state.toonHit_sfx = createSound(scene, "toonHitSound", 100);
    state.warning_sfx = createSound(scene, "warningSound", 50);
    state.rocket_sfx = createSound(scene, "rocketSound", 100);
    state.rocket_sfx.start(true);
    state.fuel_sfx = createSound(scene, "fuelSound", 100);
    state.lifeUp_sfx = createSound(scene, "1upSound", 100);
}

export function titleFrame(scene, clip) {
    const state = scene.gameState;
    clip.stop();
    state.coins = 0;
    state.lives = 2;
    state.fuelCollectedTotal = 0;
    state.roomNum = 1;
    state.levelNum = scene.savedLevel;
    state.continued = scene.savedLevel > 1;
    state.earnedCoinStamp = false;
    clip.createEmpty("borderSwap", 10);
    clip.createEmpty("interFaceSwap", 5);
    named(clip, "border_mc")?.swapWith(named(clip, "borderSwap"));
    named(clip, "interFace_mc")?.swapWith(named(clip, "interFaceSwap"));
    state.coinsCollected = 0;
    state.livesCollected = 0;
    state.puffleCoins = 0;

    startMusic(scene);
    const title = named(clip, "titleScreen");
    named(title, "localeTitle").load("title");
    named(title, "java1").load("java");
    named(title, "java2").load("java");
    clip.gotoAndStop(2);
}

export function menuFrame(scene, clip) {
    named(clip, "buttonStart").setText(getLocaleText("menu_start", true));
    named(clip, "buttonInstructions").setText(getLocaleText("menu_instructions", true));
    named(clip, "key_btn").onRelease = () => {
        clip.gotoAndStop("preload");
    };
    named(clip, "instruct_btn").onRelease = () => {
        named(clip, "instructions_mc").nextFrame();
    };
    clip.stop();
}

export function preloadFrame(scene, clip) {
    const state = scene.gameState;
    stopAllSounds(scene);
    const gameClip = clip.createEmpty("game_mc", 1);
    state.myGame = { mc: gameClip };
    gameClip.load(`level${state.levelNum}`);
    prefetchLevel(scene);
    named(clip, "loadingMC.levelText").setText(String(state.levelNum));
    clip.gotoAndStop("checkload1");
    clip.play();
}

export function checkLoadFrame(scene, clip) {
    if(scene.gameState.levelReady) {
        clip.gotoAndStop("levelLoaded");
        clip.play();
    }

    named(clip, "loadingMC.levelText").setText(String(scene.gameState.levelNum));
}

export function loadedFrame(scene, clip) {
    named(clip, "loadingMC.levelText").setText(String(scene.gameState.levelNum));
}

export function levelCompleteFrame(scene, clip) {
    clip.stop();
    clearLevel(scene, clip);
}

export function gameOverFrame(scene, clip) {
    clearLevel(scene, clip);
    clip.stop();
}

function clearLevel(scene, clip) {
    const state = scene.gameState;
    const gameClip = state.myGame.mc;
    stopAllSounds(scene);
    named(gameClip, "hazards_mc")?.remove();
    named(gameClip, "tiles_mc")?.remove();
    named(gameClip, "player_mc")?.remove();
    named(gameClip, "puffle_mc")?.remove();
    named(clip, "messages").remove();
    named(clip, "interFace_mc").visible = false;
    state.fuelBonus = Math.floor(state.fuelTank / 2);
    state.totalCoins = state.fuelBonus + state.coins;
}

export function gameCompleteFrame(scene, clip) {
    const state = scene.gameState;
    clip.stop();
    clearLevel(scene, clip);
    // the bonus is for finishing all five levels in one go
    if(state.totalCoins === 0 && !state.continued) {
        clip.gotoAndStop("superBonus");
        sendStamp(scene, STAMPS.acePilot);
        sendStamp(scene, STAMPS.kerching);

        return;
    }

    clip.gotoAndStop("gameEnd");
}

export function superBonusFrame(scene, clip) {
    clip.stop();
    scene.gameState.totalCoins = 1000;
}

export function crashSceneFrame(clip) {
    clip.stop();
    const button = named(clip, "button");
    if(button != null) {
        button.onRelease = () => clip.nextFrame();
    }
}

export function instructionsFrame(scene, clip) {
    const labels = [
        ["labelBadStuff2", "help_badstuff_title", true],
        ["labelControls2", "help_controls_title", true],
        ["labelGoodStuff2", "help_goodstuff_title", true],
        ["labelLanding2", "help_landing_title", true],
        ["labelBadStuffContent2", "help_badstuff_content", false],
        ["labelControlsContent2", "help_controls_content", false],
        ["labelGoodStuffContent2", "help_goodstuff_content", false],
        ["labelLandingContent2", "help_landing_content", false],
        ["oneUpPack.oneUp2", "game_1UP", false],
        ["buttonStart", "menu_start", true]
    ];
    for(const [path, id, upper] of labels) {
        named(clip, path).setText(getLocaleText(id, upper));
    }

    named(clip, "javaBag").load("coffee");
    named(clip, "key_btn").onRelease = () => {
        clip.parent.gotoAndStop("preload");
    };
}

export function messageDone(scene, clip) {
    clip.stop();
    scene.gameState.messagePlaying = false;
}

function tallyLabels(clip) {
    named(clip, "labelCoins").setText(getLocaleText("menu_coins_collected", false));
    named(clip, "labelFuel")?.setText(getLocaleText("menu_extra_fuel", false));
    named(clip, "labelTotalCoins")?.setText(getLocaleText("menu_coins_total", false));
}

export function tallyCoins(scene, clip) {
    tallyLabels(clip);
    named(clip, "coinsText").setText(String(scene.gameState.coins));
}

export function tallyFuel(scene, clip) {
    tallyCoins(scene, clip);
    named(clip, "fuelText").setText(String(scene.gameState.fuelBonus));
}

export function tallyTotal(scene, clip) {
    tallyFuel(scene, clip);
    named(clip, "totalCoinsText").setText(String(scene.gameState.totalCoins));
}

export function coinStamp(scene) {
    const state = scene.gameState;
    if(state.totalCoins >= scene.ui.totals.gameCoins && !state.earnedCoinStamp) {
        sendStamp(scene, STAMPS.kerching);
        state.earnedCoinStamp = true;
    }
}

function tallyFinish(scene, clip) {
    tallyLabels(clip);
    named(clip, "labelFinish")?.setText(getLocaleText("menu_finish", true));
    clip.stop();
}

export function tallyContinue(scene, clip) {
    const state = scene.gameState;
    tallyFinish(scene, clip);
    named(clip, "labelContinue")?.setText(getLocaleText("menu_continue", true));
    named(clip, "continue_btn").onRelease = () => {
        state.levelNum += 1;
        state.coins = state.totalCoins;
        clip.parent?.gotoAndStop("preload");
    };
}

export function bonusText(scene, clip) {
    const text = getLocaleText("menu_bonus_text1", false) + "\n\n" + getLocaleText("menu_bonus_text2", false).replace("%0", "1000");
    named(clip, "labelBonusText")?.setText(text);
}
