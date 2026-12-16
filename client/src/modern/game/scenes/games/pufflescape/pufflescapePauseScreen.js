import { localize } from "./pufflescapeData.js";
import { reloadLevel } from "./pufflescapeLevelLoader.js";
import { showLevelSelect } from "./pufflescapeLevelSelect.js";
import { makeButton, newPart, showScreen } from "./pufflescapeParts.js";
import { pauseGame, resumeGame } from "./pufflescapePause.js";

const LAST_LEVEL_NUMBER = 23;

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
    menu.getPart("levelText").text = localize("pausescreen_levelnum_text") + Math.min(levelNumber, LAST_LEVEL_NUMBER);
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
