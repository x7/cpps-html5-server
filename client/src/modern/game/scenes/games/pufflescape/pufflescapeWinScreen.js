import { setFrameRate, Timer } from "./pufflescapeClock.js";
import { localize } from "./pufflescapeData.js";
import { getNextLevel, reloadLevel, startNextLevel } from "./pufflescapeLevelLoader.js";
import { showLevelSelect } from "./pufflescapeLevelSelect.js";
import { makeButton, newPart, placePart, showScreen } from "./pufflescapeParts.js";
import { pauseGame, resumeGame } from "./pufflescapePause.js";
import { playEffect } from "./pufflescapeSounds.js";

const POP_IN_SCALE = 2.2;
const POP_IN_DELAY = 500;
const PROGRESS_FRAMES_PER_LEVEL = 16;
const LEVEL_STAMPS = { 4: 432, 8: 433, 12: 434, 17: 435, 22: 436 };
const LAST_LEVEL_STAMP = 437;

export function createWinScreen(game, name) {
    const clip = newPart(game, name);
    clip.addFrameScript(27, () => clip.stop());

    return { clip: clip, shown: false };
}

export function createPanel(clip) {
    return { clip: clip, icons: [], popTimer: null };
}

function createPopIn(game, name, x, y) {
    const popIn = newPart(game, name);
    popIn.addFrameScript(7, () => popIn.stop());
    placePart(popIn, x, y, POP_IN_SCALE);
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

export function getProgressBar(panel) {
    return panel.clip.getPart("progressBar").getPart("progressBar");
}

export function getProgressFrame(levelNumber) {
    return (levelNumber - 1) * PROGRESS_FRAMES_PER_LEVEL;
}

export function addPopIn(game, panel, x, y) {
    const popIn = createPopIn(game, "art.PopInPuffleO", x, y);
    panel.clip.attachClip(popIn);
    panel.icons.push(popIn);
}

export function startPopIns(game, panel, count, delay, onComplete) {
    const icons = panel.icons.slice(0, count);
    panel.popTimer = new Timer(game, delay, count, () => {
        icons.shift().gotoAndPlay(1);
        playEffect(game, "PuffleOSingle");
    }, onComplete);
    panel.popTimer.start();
}

export function clearPanel(panel) {
    for(const icon of panel.icons) {
        icon.detach();
    }

    panel.icons = [];
    panel.popTimer?.stop();
}

export function hideScreen(game, screen) {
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
    if(stamp != null) {
        game.stamps.add(stamp);
    }

    if(isLast) {
        game.stamps.add(LAST_LEVEL_STAMP);
    }
}

export function hideWinScreen(game) {
    const { winPanel, winScreen } = game.ui;
    hideScreen(game, winScreen);
    clearPanel(winPanel);
    showUnlock(winPanel, false);
    resumeGame(game);
}
