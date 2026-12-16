import { createStage } from "./player/displayPlayer.js";
import { createButtons } from "./pufflescapeButtons.js";
import { createDrag } from "./pufflescapeDrag.js";
import { createHud, startHud } from "./pufflescapeHud.js";
import { createInstructions } from "./pufflescapeInstructions.js";
import { createLevelSelect, fillLevelSelect } from "./pufflescapeLevelSelect.js";
import { createPauseScreen } from "./pufflescapePauseScreen.js";
import { createPuffle } from "./pufflescapePuffle.js";
import { createPuffleSelect, showPuffleSelect } from "./pufflescapePuffleSelect.js";
import { createSimulation } from "./pufflescapeSimulation.js";
import { createMusic, stopAllSounds } from "./pufflescapeSounds.js";
import { createWinScreen } from "./pufflescapeWinScreen.js";

export function createGame(scene, layer, puffleColors) {
    const { client } = scene.sceneManager.getCurrentScene();
    const game = {
        scene: scene,
        actionQueue: [],
        tickCount: 0,
        timers: new Set(),
        clock: 0,
        now: 0,
        frameRate: 45,
        nextFrameAt: 1000 / 45,
        keys: {},
        mouseX: 0,
        mouseY: 0,
        hoverTarget: null,
        pressedTarget: null,
        pointerSeen: false,
        handCursor: false,
        ended: false,
        currentLevel: null,
        currentLevelInfo: null,
        loadingLevel: null,
        screenshot: null,
        stamps: new Set(client.getStamps()),
        ui: {
            finalScore: { normalCollectables: 0, totalNormalCollectables: 21, hardCollectable: false, timeToComplete: null },
            levelIcons: {},
            normalLevelIcons: []
        }
    };
    scene.gameState = game;
    game.main = createStage(scene, layer);
    game.music = createMusic(game);
    game.sim = createSimulation(game);
    game.puffle = createPuffle(game);
    game.hud = createHud(game);

    const { ui } = game;
    Object.assign(ui, createButtons(game));
    ui.levelSelect = createLevelSelect(game);
    ui.instructions = createInstructions(game);
    ui.puffleSelect = createPuffleSelect(game, puffleColors);
    for(const clip of [ui.hudButton.clip, ui.pauseButton, ui.levelSelect.clip, ui.gameFrame]) {
        game.main.attachClip(clip);
    }

    game.sim.stepTimer.start();
    game.drag = createDrag(game);
    startHud(game);
    ui.pauseScreen = createPauseScreen(game);
    fillLevelSelect(game);
    ui.winScreen = createWinScreen(game, "ui.WinScreen");
    ui.winScreenFinal = createWinScreen(game, "ui.WinScreenFinal");
    showPuffleSelect(game);
}

export function endGame(game) {
    game.sim.endingGame = true;
    game.timers.clear();
    stopAllSounds(game);
    game.main.visible = false;
    game.ended = true;
    game.scene.sendGameOver(game.ui.levelSelect.coins);
}
