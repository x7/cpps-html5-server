import { createSound, loadGroups, playMusicClips, releaseGroups, stopAllSounds, stopMusic } from "../movie/movieGameHelper.js";
import { getLocaleText } from "../movie/moviePlayer.js";
import { STAMPS } from "./jetpackEffects.js";
import { checkMember } from "../../../membership/membership.js";
import { recordEvent } from "../../../minigames/gameRecorder.js";
import { earnStamp } from "../../../minigames/gameStamps.js";
import { trackEarned } from "../../../minigames/gameTracker.js";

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
    const music = scene.ui.music;
    const clips = [];
    for(const track of music.path) {
        clips.push(music.prefix + track);
    }

    stopMusic(scene);
    playMusicClips(scene, clips, music.volume, (index) => index + 1 < clips.length ? index + 1 : 1);
}

export function createSounds(scene) {
    const sounds = {
        coin: createSound(scene, "dingSound", 60),
        explosion: createSound(scene, "explosionSound", 70),
        toonHit: createSound(scene, "toonHitSound", 100),
        warning: createSound(scene, "warningSound", 50),
        rocket: createSound(scene, "rocketSound", 100)
    };
    sounds.rocket.start(true);
    sounds.fuel = createSound(scene, "fuelSound", 100);
    sounds.lifeUp = createSound(scene, "1upSound", 100);
    scene.gameState.sounds = sounds;
}

export function titleFrame(scene, clip) {
    const state = scene.gameState;
    clip.stop();
    state.coins = 0;
    state.lives = 2;
    state.fuelCollectedTotal = 0;
    state.levelNum = scene.savedLevel;
    state.continued = scene.savedLevel > 1;
    state.earnedCoinStamp = false;
    clip.createEmpty("borderSwap", 10);
    clip.createEmpty("interFaceSwap", 5);
    clip.child("border_mc")?.swapWith(clip.child("borderSwap"));
    clip.child("interFace_mc")?.swapWith(clip.child("interFaceSwap"));
    state.coinsCollected = 0;
    state.livesCollected = 0;
    state.puffleCoins = 0;

    startMusic(scene);
    const title = clip.child("titleScreen");
    title.child("localeTitle").load("title");
    title.child("java1").load("java");
    title.child("java2").load("java");
    clip.gotoAndStop(2);
}

export function menuFrame(clip) {
    clip.child("buttonStart").setText(getLocaleText("menu_start", true));
    clip.child("buttonInstructions").setText(getLocaleText("menu_instructions", true));
    clip.child("key_btn").onRelease = () => {
        clip.gotoAndStop("preload");
    };
    clip.child("instruct_btn").onRelease = () => {
        clip.child("instructions_mc").nextFrame();
    };
    clip.stop();
}

export function preloadFrame(scene, clip) {
    const state = scene.gameState;
    stopAllSounds(scene);
    const worldClip = clip.createEmpty("game_mc", 1);
    state.world = { clip: worldClip };
    worldClip.load(`level${state.levelNum}`);
    prefetchLevel(scene);
    clip.child("loadingMC.levelText").setText(String(state.levelNum));
    clip.gotoAndStop("checkload1");
    clip.play();
}

export function checkLoadFrame(scene, clip) {
    if(scene.gameState.levelReady) {
        clip.gotoAndStop("levelLoaded");
        clip.play();
    }

    clip.child("loadingMC.levelText").setText(String(scene.gameState.levelNum));
}

export function loadedFrame(scene, clip) {
    clip.child("loadingMC.levelText").setText(String(scene.gameState.levelNum));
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
    const worldClip = state.world.clip;
    stopAllSounds(scene);
    worldClip.child("hazards_mc")?.remove();
    worldClip.child("tiles_mc")?.remove();
    worldClip.child("player_mc")?.remove();
    worldClip.child("puffle_mc")?.remove();
    clip.child("messages").remove();
    clip.child("interFace_mc").visible = false;
    state.fuelBonus = Math.floor(state.fuelTank / 2);
    state.totalCoins = state.fuelBonus + state.coins;
    recordEvent("fuel", state.fuelBonus);
    trackEarned("fuel", state.fuelBonus);
}

export function gameCompleteFrame(scene, clip) {
    const state = scene.gameState;
    clip.stop();
    clearLevel(scene, clip);
    if(state.totalCoins === 0 && !state.continued) {
        clip.gotoAndStop("superBonus");
        earnStamp(STAMPS.acePilot);
        earnStamp(STAMPS.kerching);

        return;
    }

    clip.gotoAndStop("gameEnd");
}

export function superBonusFrame(scene, clip) {
    clip.stop();
    scene.gameState.totalCoins = 1000;
    recordEvent("superBonus");
    trackEarned("superBonus", 1000);
}

export function crashSceneFrame(clip) {
    clip.stop();
    const button = clip.child("button");
    if(button != null) {
        button.onRelease = () => clip.nextFrame();
    }
}

export function instructionsFrame(clip) {
    clip.child("labelBadStuff2").setText(getLocaleText("help_badstuff_title", true));
    clip.child("labelControls2").setText(getLocaleText("help_controls_title", true));
    clip.child("labelGoodStuff2").setText(getLocaleText("help_goodstuff_title", true));
    clip.child("labelLanding2").setText(getLocaleText("help_landing_title", true));
    clip.child("labelBadStuffContent2").setText(getLocaleText("help_badstuff_content", false));
    clip.child("labelControlsContent2").setText(getLocaleText("help_controls_content", false));
    clip.child("labelGoodStuffContent2").setText(getLocaleText("help_goodstuff_content", false));
    clip.child("labelLandingContent2").setText(getLocaleText("help_landing_content", false));
    clip.child("oneUpPack.oneUp2").setText(getLocaleText("game_1UP", false));
    clip.child("buttonStart").setText(getLocaleText("menu_start", true));
    clip.child("javaBag").load("coffee");
    clip.child("key_btn").onRelease = () => {
        clip.parent.gotoAndStop("preload");
    };
}

export function messageDone(scene, clip) {
    clip.stop();
    scene.gameState.messagePlaying = false;
}

function tallyLabels(clip) {
    clip.child("labelCoins").setText(getLocaleText("menu_coins_collected", false));
    clip.child("labelFuel")?.setText(getLocaleText("menu_extra_fuel", false));
    clip.child("labelTotalCoins")?.setText(getLocaleText("menu_coins_total", false));
}

export function tallyCoins(scene, clip) {
    tallyLabels(clip);
    clip.child("coinsText").setText(String(scene.gameState.coins));
}

export function tallyFuel(scene, clip) {
    tallyCoins(scene, clip);
    clip.child("fuelText").setText(String(scene.gameState.fuelBonus));
}

export function tallyTotal(scene, clip) {
    tallyFuel(scene, clip);
    clip.child("totalCoinsText").setText(String(scene.gameState.totalCoins));
}

export function coinStamp(scene) {
    const state = scene.gameState;
    if(state.totalCoins >= scene.ui.totals.gameCoins && !state.earnedCoinStamp) {
        earnStamp(STAMPS.kerching);
        state.earnedCoinStamp = true;
    }
}

export function tallyContinue(scene, clip) {
    const state = scene.gameState;
    tallyLabels(clip);
    clip.child("labelFinish")?.setText(getLocaleText("menu_finish", true));
    clip.stop();
    clip.child("labelContinue")?.setText(getLocaleText("menu_continue", true));
    clip.child("continue_btn").onRelease = () => {
        if(!checkMember(scene, "game_jetpack")) {
            return;
        }

        state.levelNum += 1;
        state.coins = state.totalCoins;
        clip.parent?.gotoAndStop("preload");
    };
}

export function bonusText(clip) {
    const text = getLocaleText("menu_bonus_text1", false) + "\n\n" + getLocaleText("menu_bonus_text2", false).replace("%0", "1000");
    clip.child("labelBonusText")?.setText(text);
}
