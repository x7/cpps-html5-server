import { playEffect } from "./pufflescapeEffects.js";
import { localize, makeButton, newPart, placePart, showScreen } from "./pufflescapeHelper.js";
import { setFrameRate, Timer } from "./pufflescapeHud.js";
import { getNextLevel, reloadLevel, startNextLevel } from "./pufflescapeLevel.js";
import { TOTAL_LEVELS, showLevelSelect } from "./pufflescapeLevelSelect.js";
import { pauseGame, resumeGame } from "./pufflescapePauseScreen.js";
import { earnStamp } from "../../../../../shared/game/minigames/gameStamps.js";

const POP_IN_DELAY = 500;
const LEVEL_STAMPS = { 4: 432, 8: 433, 12: 434, 17: 435, 22: 436 };
const LAST_LEVEL_STAMP = 437;

const ICONS_PER_ROW = 7;

export function createWinScreen(game, name) {
    const clip = newPart(game, name);
    clip.addFrameScript(27, () => clip.stop());

    return { clip: clip, shown: false };
}

function createPanel(clip) {
    return { clip: clip, icons: [], popTimer: null };
}

function createPopIn(game, name, x, y) {
    const popIn = newPart(game, name);
    popIn.addFrameScript(7, () => popIn.stop());
    placePart(popIn, x, y, 2.2);
    popIn.gotoAndStop("off");

    return popIn;
}

function addPanelButton(clip, name, onClick) {
    const button = clip.getPart(name);
    makeButton(button, () => {
        button.gotoAndStop("_up");
        onClick();
    });
}

export function setupWinPanel(clip) {
    const game = clip.scene.gameState;
    const panel = createPanel(clip);
    game.ui.winPanel = panel;
    addPanelButton(clip, "retryButton", () => {
        reloadLevel(game);
        hideWinScreen(game);
    });

    addPanelButton(clip, "nextLevelButton", () => {
        startNextLevel(game);
        hideWinScreen(game);
    });

    addPanelButton(clip, "levelSelectButton", () => {
        showLevelSelect(game);
        game.sim.levelEnding = true;
        hideWinScreen(game);
    });

    panel.bunch = createPopIn(game, "art.PopInPuffleOBunch", 403, 244);
    clip.attachClip(panel.bunch);
    showUnlock(panel, false);
    clip.getPart("challengeUnlockText").text = localize("winscreen_unlock_text");
    clip.getPart("winscreen_goal_text").text = localize("winscreen_goal_text");
}

export function setupProgressBar(clip) {
    const puffle = clip.getPart("progressBar").getPart("bar").getPart("puffleContainer");
    puffle.gotoAndStop(2);
    puffle.gotoAndStop(1);
}

function showUnlock(panel, shown) {
    panel.clip.getPart("challengeUnlockText").visible = shown;
    panel.clip.getPart("challengeUnlockIcon").visible = shown;
}

function getProgressBar(panel) {
    return panel.clip.getPart("progressBar").getPart("progressBar");
}

function getProgressFrame(levelNumber) {
    return (levelNumber - 1) * 16;
}

function addPopIn(game, panel, x, y) {
    const popIn = createPopIn(game, "art.PopInPuffleO", x, y);
    panel.clip.attachClip(popIn);
    panel.icons.push(popIn);
}

function startPopIns(game, panel, count, delay, onComplete) {
    const icons = panel.icons.slice(0, count);
    panel.popTimer = new Timer(game, delay, count, () => {
        icons.shift().gotoAndPlay(1);
        playEffect(game, "PuffleOSingle");
    }, onComplete);
    panel.popTimer.start();
}

function clearPanel(panel) {
    for(const icon of panel.icons) {
        icon.detach();
    }

    panel.icons = [];
    panel.popTimer?.stop();
}

function hideScreen(game, screen) {
    setFrameRate(game, 45);
    screen.clip.detach();
    screen.clip.visible = false;
    screen.shown = false;
}

function formatTime(milliseconds) {
    return new Date(milliseconds).toISOString().slice(14, 19);
}

export function showWinScore(game, { normalCollectables, totalNormalCollectables, hardCollectable, timeToComplete }) {
    const { levelIcons, winPanel } = game.ui;
    const levelNumber = levelIcons[game.currentLevel.name].id + 1;
    const progressBar = getProgressBar(winPanel);
    const moveProgress = () => progressBar.gotoAndPlay(getProgressFrame(levelNumber));
    const showBunch = () => {
        winPanel.popTimer = new Timer(game, POP_IN_DELAY, 1, () => {
            showHardCollectable(game, winPanel);
            moveProgress();
        });
        winPanel.popTimer.start();
    };

    progressBar.gotoAndStop(getProgressFrame(levelNumber));
    winPanel.icons = [];
    winPanel.bunch.gotoAndStop("off");
    winPanel.clip.getPart("timeText").text = formatTime(timeToComplete);
    winPanel.clip.getPart("winscreen_level_text").text = localize("winscreen_level_text") + levelNumber + localize("winscreen_complete_text");
    for(let i = 0; i < totalNormalCollectables; i++) {
        addPopIn(game, winPanel, 286 + 32 * i, 244);
    }

    const onComplete = hardCollectable ? showBunch : moveProgress;
    if(normalCollectables === 0) {
        onComplete();
        return;
    }

    startPopIns(game, winPanel, normalCollectables, POP_IN_DELAY, onComplete);
}

function showHardCollectable(game, panel) {
    panel.bunch.gotoAndPlay(1);
    playEffect(game, "PuffleOBunch");
    if(!game.currentLevel.isChallenge) {
        showUnlock(panel, true);
    }
}

export function showWinScreen(game) {
    const { levelIcons, winPanel, winScreen } = game.ui;
    const { name, isChallenge } = game.currentLevel;
    const isLast = getNextLevel(game) == null;
    const stamp = LEVEL_STAMPS[levelIcons[name].id + 1];
    setFrameRate(game, 24);
    showScreen(game, winScreen);
    pauseGame(game);
    winPanel.clip.getPart("winningPuffle").gotoAndStop(game.puffle.colors.currentLabel);
    winPanel.clip.getPart("nextLevelButton").visible = !isLast && !isChallenge && name !== "LevelFrozenWater";
    earnStamp(stamp);
    if(isLast) {
        earnStamp(LAST_LEVEL_STAMP);
    }
}

export function hideWinScreen(game) {
    const { winPanel, winScreen } = game.ui;
    hideScreen(game, winScreen);
    clearPanel(winPanel);
    showUnlock(winPanel, false);
    resumeGame(game);
}

export function setupFinalPanel(clip) {
    const game = clip.scene.gameState;
    game.ui.finalPanel = createPanel(clip);
    makeButton(clip.getPart("levelSelectButton"), () => {
        showLevelSelect(game);
        game.sim.levelEnding = true;
        hideFinalScreen(game);
    });

    for(const name of ["winscreen_goal_text", "winscreen_congratulations_text"]) {
        clip.getPart(name).text = localize(name);
    }
}

export function showFinalScreen(game) {
    const { finalPanel, winScreenFinal } = game.ui;
    setFrameRate(game, 24);
    showScreen(game, winScreenFinal);
    finalPanel.clip.getPart("winningPuffle").gotoAndStop(game.puffle.colors.currentLabel);
    pauseGame(game);
    earnStamp(LAST_LEVEL_STAMP);
}

function hideFinalScreen(game) {
    hideScreen(game, game.ui.winScreenFinal);
    clearPanel(game.ui.finalPanel);
    resumeGame(game);
}

export function showFinalScore(game, { normalCollectables, totalNormalCollectables }) {
    const { finalPanel } = game.ui;
    const progressBar = getProgressBar(finalPanel);
    progressBar.gotoAndStop(getProgressFrame(TOTAL_LEVELS));
    finalPanel.icons = [];
    for(let i = 0; i < totalNormalCollectables; i++) {
        const row = Math.floor(i / ICONS_PER_ROW);
        addPopIn(game, finalPanel, 260 + 44 * (i % ICONS_PER_ROW), 195 + 52 * row);
    }

    if(normalCollectables > 0) {
        startPopIns(game, finalPanel, normalCollectables, 100, () => progressBar.gotoAndPlay(getProgressFrame(TOTAL_LEVELS)));
    }
}
