import { setFrameRate } from "./pufflescapeClock.js";
import { localize } from "./pufflescapeData.js";
import { showLevelSelect } from "./pufflescapeLevelSelect.js";
import { makeButton, showScreen } from "./pufflescapeParts.js";
import { pauseGame, resumeGame } from "./pufflescapePause.js";
import { addPopIn, clearPanel, createPanel, getProgressBar, getProgressFrame, hideScreen, startPopIns } from "./pufflescapeWinScreen.js";

const POP_IN_DELAY = 100;
const ICONS_PER_ROW = 7;
const LAST_LEVEL_NUMBER = 23;
const LAST_LEVEL_STAMP = 437;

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
    game.stamps.add(LAST_LEVEL_STAMP);
}

function hideFinalScreen(game) {
    hideScreen(game, game.ui.winScreenFinal);
    clearPanel(game.ui.finalPanel);
    resumeGame(game);
}

export function showFinalScore(game, { normalCollectables, totalNormalCollectables }) {
    const { finalPanel } = game.ui;
    const progressBar = getProgressBar(finalPanel);
    progressBar.gotoAndStop(getProgressFrame(LAST_LEVEL_NUMBER));
    finalPanel.icons = [];
    for(let i = 0; i < totalNormalCollectables; i++) {
        const row = Math.floor(i / ICONS_PER_ROW);
        addPopIn(game, finalPanel, 260 + 44 * (i % ICONS_PER_ROW), 195 + 52 * row);
    }

    if(normalCollectables > 0) {
        startPopIns(game, finalPanel, normalCollectables, POP_IN_DELAY, () => progressBar.gotoAndPlay(getProgressFrame(LAST_LEVEL_NUMBER)));
    }
}
