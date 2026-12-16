import { resumeHudButton, raiseGameFrame } from "./pufflescapeButtons.js";
import { setMusicVolume } from "./pufflescapeEffects.js";
import { localize, makeButton, newPart, showScreen } from "./pufflescapeHelper.js";
import { getTime } from "./pufflescapeHud.js";
import { reloadLevel } from "./pufflescapeLevel.js";
import { TOTAL_LEVELS, showLevelSelect } from "./pufflescapeLevelSelect.js";

const TEXTS = ["tomove", "move", "tointeract", "interact", "togoodstuff", "goodstuff", "tohints", "hints"];

export function createPauseScreen(game) {
    const clip = newPart(game, "ui.PauseScreen");
    clip.x = 0;
    clip.y = 240;
    clip.addFrameScript(27, () => clip.stop());
    clip.addFrameScript(49, () => {
        clip.stop();
        closePauseScreen(game);
    });

    return { clip: clip, shown: false };
}

export function showPauseScreen(game) {
    const { levelIcons, pauseScreen } = game.ui;
    const levelNumber = levelIcons[game.currentLevel.name].id + 1;
    showScreen(game, pauseScreen);

    const menu = pauseScreen.clip.getPart("pauseMenu");
    menu.getPart("sleepingPuffle").gotoAndStop(game.puffle.colors.currentLabel);
    menu.getPart("levelText").text = localize("pausescreen_levelnum_text") + Math.min(levelNumber, TOTAL_LEVELS);
    pauseGame(game);
}

export function hidePauseScreen(game) {
    const { pauseScreen } = game.ui;
    pauseScreen.clip.mouseChildren = false;
    pauseScreen.clip.mouseEnabled = false;
    pauseScreen.shown = false;
    pauseScreen.clip.gotoAndPlay("back");
    resumeGame(game);
}

export function closePauseScreen(game) {
    const { pauseScreen } = game.ui;
    pauseScreen.clip.detach();
    pauseScreen.clip.visible = false;
    pauseScreen.shown = false;
    resumeGame(game);
}

export function setupReloadButton(clip) {
    const game = clip.scene.gameState;
    makeButton(clip, () => {
        reloadLevel(game);
        closePauseScreen(game);
    });
}

export function setupLevelSelectButton(clip) {
    const game = clip.scene.gameState;
    makeButton(clip, () => {
        showLevelSelect(game);
        game.sim.levelEnding = true;
        hidePauseScreen(game);
    });
}

export function showKeyExpired(game) {
    const clip = newPart(game, "ui.KeyExpiredUI");
    clip.x = 380;
    clip.y = 240;
    game.main.attachClip(clip);
    pauseGame(game);
    clip.getPart("keyexpired_timesup_text").text = localize("keyexpired_timesup_text");
    clip.getPart("levelSelectButton").on("click", () => clip.detach());
    clip.getPart("reloadButton").on("click", () => clip.detach());
}

export function pausePhysics(game) {
    setMusicVolume(game, 0.5);
    game.sim.paused = true;
}

export function pauseGame(game) {
    pausePhysics(game);
    if(game.currentLevel != null) {
        stopClips(game.currentLevel.clip);
    }

    stopClips(game.puffle.animations.clip);
    game.ui.hudButton.art.stop();
}

export function resumeGame(game) {
    const { currentLevel, puffle } = game;
    setMusicVolume(game, 1);
    game.sim.paused = false;
    if(currentLevel != null) {
        startClips(game, currentLevel.clip);
        currentLevel.lastUpdateTime = getTime(game);
    }

    startClips(game, puffle.animations.clip);
    resumeHudButton(game);
}

function stopClips(clip) {
    clip.stop();
    for(const child of clip.childClips) {
        stopClips(child);
    }
}

function startClips(game, clip) {
    const { collectable } = clip.vars;
    if(clip === game.puffle.clip || isGateParked(game, clip)) {
        return;
    }

    if(collectable != null) {
        startCollectable(game, collectable);
        return;
    }

    clip.play();
    for(const child of clip.childClips) {
        startClips(game, child);
    }
}

function startCollectable(game, { kind, clip }) {
    if(kind === "key") {
        clip.play();
        return;
    }

    if(clip.currentFrame !== 1) {
        return;
    }

    if(kind === "hard") {
        startClips(game, clip.getPart("hardPuffleOIdle"));
        return;
    }

    clip.getPart("puffleOIdle")?.play();
}

function isGateParked({ currentLevel }, clip) {
    return currentLevel != null && clip === currentLevel.gate && (clip.currentFrame === 1 || clip.currentFrame === clip.totalFrames);
}

export function createInstructions(game) {
    const clip = newPart(game, "ui.InstructionsScreen");
    clip.stop();
    makeButton(clip.getPart("playButton"), () => {
        game.ui.gameFrame.getPart("closeButton").visible = true;
        clip.detach();
    });

    for(const name of TEXTS.map((text) => `instructions_${text}_text`)) {
        clip.getPart(name).text = localize(name);
    }

    return clip;
}

export function showInstructions(game) {
    game.ui.gameFrame.getPart("closeButton").visible = false;
    game.main.attachClip(game.ui.instructions);
    raiseGameFrame(game);
}
